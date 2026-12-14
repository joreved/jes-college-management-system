import express from 'express';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import multer from 'multer';
import { PDFDocument } from 'pdf-lib';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db.js';
import { isWithinCollegeGeofence } from './server/geofence.js';
import { verifyFaceIdentity } from './server/faceVerification.js';
import { askBscItAI } from './server/geminiService.js';
import { storeSyllabusPdf, resolveLocalPdfPath } from './server/firebaseStorage.js';
import {
  attachAuthUser,
  requireAuth,
  requireRole,
  signSessionToken,
  setSessionCookie,
  clearSessionCookie,
  type AuthenticatedRequest
} from './server/auth.js';
import { UserRole, AcademicYear } from './src/types';

dotenv.config();

const SYLLABUS_STORAGE_ROOT = path.resolve(process.cwd(), 'storage', 'syllabus');
const ALLOWED_SYLLABUS_REMOTE_HOSTS = new Set([
  'firebasestorage.googleapis.com',
  'storage.googleapis.com'
]);

function isPrivateOrLocalHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '0.0.0.0' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  if (/^127\./.test(lower) || /^10\./.test(lower) || /^192\.168\./.test(lower) || /^169\.254\./.test(lower)) {
    return true;
  }
  const match172 = lower.match(/^172\.(\d+)\./);
  if (match172) {
    const second = Number(match172[1]);
    if (second >= 16 && second <= 31) return true;
  }
  return false;
}

function isAllowedRemoteSyllabusUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    if (isPrivateOrLocalHostname(parsed.hostname)) return false;
    return ALLOWED_SYLLABUS_REMOTE_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(attachAuthUser);

  // --- AUTOMATIC FIRESTORE MIGRATION ON BOOT DISABLED ---
  // Connected directly to the populated remote Firestore database.
  // Boot migration is disabled to prevent overwriting or duplicating existing records.

  // --- SERVE PDF.JS WORKER FOR IN-BROWSER EMBEDDED PDF CANVAS VIEWER ---
  app.get('/pdf.worker.min.js', (_req, res) => {
    const workerPath = path.join(process.cwd(), 'node_modules', 'pdfjs-dist', 'build', 'pdf.worker.min.js');
    if (fs.existsSync(workerPath)) {
      res.setHeader('Content-Type', 'application/javascript');
      res.sendFile(workerPath);
    } else {
      res.status(404).send('Worker not found');
    }
  });

  // --- HEALTH CHECK ---
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      college: 'J.E.S. Shankarrao Butte Patil (B.Sc. IT College)',
      database: 'Firestore',
      timestamp: new Date().toISOString()
    });
  });

  // --- AUTHENTICATION ROUTE ---
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { userId, password, expectedRole } = req.body;
      if (typeof userId !== 'string' || typeof password !== 'string' || !userId.trim() || !password) {
        return res.status(400).json({ error: 'User ID and password are required.' });
      }

      const user = await db.validateUserCredentials(userId, password);
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials. Please check your User ID / Email and password.' });
      }

      if (expectedRole && user.role !== expectedRole) {
        return res.status(403).json({ error: `Access denied. Role mismatch for ${expectedRole}.` });
      }

      const token = signSessionToken(user);
      setSessionCookie(req, res, token);

      await db.logAudit(user.id, user.name, user.role, 'USER_LOGIN', `User ${user.id} logged in successfully as ${user.role}`, req.ip);

      return res.json({
        success: true,
        user,
        token
      });
    } catch (err: any) {
      return res.status(400).json({ error: err.message || 'Authentication failed.' });
    }
  });

  // --- CURRENT SESSION ROUTE ---
  app.get('/api/auth/me', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const user = await db.getUserById(req.authUser!.id);
      if (!user || user.status === 'INACTIVE') {
        clearSessionCookie(req, res);
        return res.status(401).json({ error: 'Session expired. Please sign in again.' });
      }
      const token = signSessionToken(user);
      return res.json({ user, token });
    } catch {
      return res.status(401).json({ error: 'Unable to verify session.' });
    }
  });

  // --- LOGOUT ROUTE ---
  app.post('/api/auth/logout', async (req: AuthenticatedRequest, res) => {
    try {
      const sessionUserId = req.authUser?.id;
      if (sessionUserId) {
        try {
          const user = await db.getUserById(sessionUserId);
          if (user) {
            await db.logAudit(user.id, user.name, user.role, 'USER_LOGOUT', `User ${user.id} logged out`, req.ip);
          }
        } catch (e) {}
      }
      clearSessionCookie(req, res);
      return res.json({ success: true, message: 'Logged out successfully.' });
    } catch (err: any) {
      clearSessionCookie(req, res);
      return res.json({ success: true, message: 'Logged out.' });
    }
  });

  // --- STUDENT REGISTRATION ROUTE ---
  app.post('/api/auth/register-student', async (req, res) => {
    try {
      const { name, email, mobile, studentId, password, confirmPassword, academicYear, division, rollNumber } = req.body;

      if (!name || !email || !mobile || !studentId || !password || !academicYear || !division || rollNumber === undefined || rollNumber === '') {
        return res.status(400).json({ error: 'All fields are required.' });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({ error: 'Password and Confirm Password do not match.' });
      }

      if (password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }

      const registeredUser = await db.registerStudent({
        name,
        email,
        mobile,
        studentId,
        password,
        academicYear,
        division,
        rollNumber: parseInt(rollNumber)
      });

      return res.status(201).json({
        success: true,
        message: 'Student registered successfully!',
        user: registeredUser
      });
    } catch (err: any) {
      return res.status(400).json({ error: err.message || 'Registration failed.' });
    }
  });

  // --- TEACHER REGISTRATION ROUTE ---
  app.post('/api/auth/register-teacher', async (req, res) => {
    try {
      const { name, email, mobile, teacherId, password, confirmPassword } = req.body;

      if (!name || !email || !mobile || !teacherId || !password) {
        return res.status(400).json({ error: 'All fields are required.' });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({ error: 'Password and Confirm Password do not match.' });
      }

      if (password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }

      if (mobile.trim().length < 10) {
        return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      }

      const registeredUser = await db.registerTeacher({
        name,
        email,
        mobile,
        teacherId,
        password
      });

      return res.status(201).json({
        success: true,
        message: 'Teacher registered successfully!',
        user: registeredUser
      });
    } catch (err: any) {
      return res.status(400).json({ error: err.message || 'Registration failed.' });
    }
  });

  // --- USER MANAGEMENT ROUTES (Super Admin, Principal & Teacher read) ---
  app.get('/api/users', requireRole('TEACHER', 'PRINCIPAL', 'SUPER_ADMIN'), async (_req, res) => {
    try {
      const users = await db.getUsers();
      res.json(users);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/users/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const isPrivileged = ['TEACHER', 'PRINCIPAL', 'SUPER_ADMIN'].includes(req.authUser!.role);
      if (!isPrivileged && req.authUser!.id !== req.params.id) {
        return res.status(403).json({ error: 'Access denied.' });
      }
      const user = await db.getUserById(req.params.id);
      if (!user) return res.status(404).json({ error: 'User not found.' });
      res.json(user);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/users', requireRole('PRINCIPAL', 'SUPER_ADMIN'), async (req: AuthenticatedRequest, res) => {
    try {
      const { id, studentId, name, role, email, mobile, academicYear, division, rollNumber, teacherCode, password } = req.body;
      const requestedRole = (role || 'STUDENT') as UserRole;

      if ((requestedRole === 'SUPER_ADMIN' || requestedRole === 'PRINCIPAL') && req.authUser!.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ error: 'Only Super Admin can create administrative accounts.' });
      }

      const newUser = await db.addUser({
        id: id || studentId,
        studentId,
        name,
        role: requestedRole,
        email,
        mobile,
        academicYear,
        division,
        rollNumber: rollNumber ? parseInt(rollNumber) : undefined,
        teacherCode,
        password
      });

      await db.logAudit(
        req.authUser!.id,
        req.authUser!.name,
        req.authUser!.role,
        'USER_CREATE',
        `Created account ${newUser?.id} (${requestedRole}) for ${name}`
      );

      res.status(201).json(newUser);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/users/:id', requireRole('PRINCIPAL', 'SUPER_ADMIN'), async (req: AuthenticatedRequest, res) => {
    try {
      const { actorId, actorName, actorRole, ...updates } = req.body;
      if ((updates.role === 'SUPER_ADMIN' || updates.role === 'PRINCIPAL') && req.authUser!.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ error: 'Only Super Admin can assign administrative roles.' });
      }
      if (updates.rollNumber) updates.rollNumber = parseInt(updates.rollNumber);
      const updatedUser = await db.updateUser(req.params.id, updates);

      await db.logAudit(
        req.authUser!.id,
        req.authUser!.name,
        req.authUser!.role,
        'USER_UPDATE',
        `Updated user details for ${req.params.id}`
      );

      res.json(updatedUser);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/users/:id', requireRole('PRINCIPAL', 'SUPER_ADMIN'), async (req: AuthenticatedRequest, res) => {
    try {
      if (req.params.id === req.authUser!.id) {
        return res.status(400).json({ error: 'You cannot delete your own active administrative account.' });
      }
      const deletedUser = await db.deleteUser(req.params.id);

      await db.logAudit(
        req.authUser!.id,
        req.authUser!.name,
        req.authUser!.role,
        'USER_DELETE',
        `Deleted user account ${req.params.id}`
      );

      res.json({ message: `User ${req.params.id} deleted successfully.`, user: deletedUser });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/users/:id/deactivate', requireRole('PRINCIPAL', 'SUPER_ADMIN'), async (req: AuthenticatedRequest, res) => {
    try {
      if (req.params.id === req.authUser!.id) {
        return res.status(400).json({ error: 'You cannot deactivate your own active account.' });
      }
      const deactivatedUser = await db.deactivateUser(req.params.id);

      await db.logAudit(
        req.authUser!.id,
        req.authUser!.name,
        req.authUser!.role,
        'USER_DEACTIVATE',
        `Deactivated user account ${req.params.id} (Historical records preserved)`
      );

      res.json({ message: `User ${req.params.id} deactivated successfully.`, user: deactivatedUser });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/users/:id/reactivate', requireRole('PRINCIPAL', 'SUPER_ADMIN'), async (req: AuthenticatedRequest, res) => {
    try {
      const reactivatedUser = await db.reactivateUser(req.params.id);

      await db.logAudit(
        req.authUser!.id,
        req.authUser!.name,
        req.authUser!.role,
        'USER_REACTIVATE',
        `Reactivated user account ${req.params.id}`
      );

      res.json({ message: `User ${req.params.id} reactivated successfully.`, user: reactivatedUser });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // --- ATTENDANCE SYSTEM ROUTES ---
  app.get('/api/attendance', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const { userId, date, academicYear, role } = req.query;
      const effectiveUserId = req.authUser!.role === 'STUDENT' ? req.authUser!.id : (userId as string);
      const records = await db.getAttendance({
        userId: effectiveUserId,
        date: date as string,
        academicYear: academicYear as AcademicYear,
        role: role as string
      });
      res.json(records);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/attendance/mark', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const { userId, capturedImageData, latitude, longitude } = req.body;
      const settings = await db.getCollegeSettings();

      const targetUserId = req.authUser!.role === 'STUDENT' ? req.authUser!.id : (userId || req.authUser!.id);
      if (!targetUserId) return res.status(400).json({ error: 'User ID is required.' });

      const user = await db.getUserById(targetUserId);
      if (!user) return res.status(404).json({ error: 'User record not found.' });

      // 1. Timezone-aware date and Sunday restriction using Asia/Kolkata timezone (Section 12)
      const istDateString = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
      const istDate = new Date(istDateString);
      const dayOfWeek = istDate.getDay(); // 0 is Sunday

      if (dayOfWeek === 0 && settings.disableSundayAttendance) {
        return res.status(400).json({
          error: 'Attendance is unavailable on Sunday because the college is closed.'
        });
      }

      const year = istDate.getFullYear();
      const month = String(istDate.getMonth() + 1).padStart(2, '0');
      const day = String(istDate.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      const timeStr = istDate.toTimeString().split(' ')[0];

      // 2. Duplicate Attendance Check (Section 13)
      const existingAttendance = await db.getAttendance({ userId, date: dateStr });
      if (existingAttendance.length > 0) {
        return res.status(400).json({
          error: "Today's attendance has already been marked."
        });
      }

      if (latitude === undefined || longitude === undefined) {
        return res.status(400).json({
          error: 'GPS Location coordinates are required to verify attendance within college premises.'
        });
      }

      // 3. Geofence Distance Validation (Section 11)
      const geofence = isWithinCollegeGeofence(
        latitude,
        longitude,
        settings.latitude,
        settings.longitude,
        settings.allowedRadiusMeters
      );

      if (!geofence.isWithin) {
        return res.status(400).json({
          error: 'Attendance cannot be marked because you are outside the college premises.'
        });
      }

      const faceResult = verifyFaceIdentity({
        userId,
        capturedImageData
      });

      if (!faceResult.success) {
        return res.status(400).json({
          error: faceResult.message
        });
      }

      const newAttendance = await db.recordAttendance({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        academicYear: user.academicYear,
        date: dateStr,
        time: timeStr,
        status: 'PRESENT',
        latitude,
        longitude,
        distanceFromCollegeMeters: geofence.distanceMeters,
        faceMatchScore: faceResult.matchScore,
        isSunday: false,
        createdAt: new Date().toISOString()
      });

      await db.logAudit(
        user.id,
        user.name,
        user.role,
        'ATTENDANCE_MARKED',
        `Attendance marked successfully. Distance: ${geofence.distanceMeters}m, Face Match: ${faceResult.matchScore}%`
      );

      res.status(201).json({
        success: true,
        message: 'Attendance recorded successfully!',
        record: newAttendance
      });
    } catch (err: any) {
      res.status(400).json({ error: err.message || 'Failed to process attendance.' });
    }
  });

  app.post('/api/attendance/recheck', requireRole('TEACHER', 'PRINCIPAL', 'SUPER_ADMIN'), async (req: AuthenticatedRequest, res) => {
    try {
      const { attendanceId, newStatus, comments } = req.body;
      if (!attendanceId || !newStatus || !comments) {
        return res.status(400).json({ error: 'Attendance ID, New Status, and comments are required.' });
      }

      const result = await db.recheckAttendance(
        attendanceId,
        req.authUser!.id,
        req.authUser!.name,
        newStatus,
        comments
      );

      await db.logAudit(
        req.authUser!.id,
        req.authUser!.name,
        req.authUser!.role,
        'ATTENDANCE_RECHECK',
        `Teacher ${req.authUser!.id} updated attendance ${attendanceId} status to ${newStatus}. Note: ${comments}`
      );

      res.json({
        success: true,
        message: 'Student attendance rechecked and updated.',
        data: result
      });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/attendance/recheck-logs', requireRole('TEACHER', 'PRINCIPAL', 'SUPER_ADMIN'), async (_req, res) => {
    try {
      const logs = await db.getRecheckLogs();
      res.json(logs);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // --- SYLLABUS MODULE ROUTES ---
  app.get('/api/subjects', requireAuth, async (req, res) => {
    try {
      const { academicYear, semester } = req.query;
      const subjects = await db.getSubjects({
        academicYear: academicYear as AcademicYear,
        semester: semester ? Number(semester) : undefined
      });
      res.json(subjects);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/subjects', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (req, res) => {
    try {
      const subject = await db.addSubject(req.body);
      res.status(201).json(subject);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/subjects/:id', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (req, res) => {
    try {
      const subject = await db.updateSubject(req.params.id, req.body);
      res.json(subject);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/subjects/:id', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (req, res) => {
    try {
      await db.deleteSubject(req.params.id);
      res.json({ success: true });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/chapters', requireAuth, async (req, res) => {
    try {
      const { subjectId } = req.query;
      const chapters = await db.getChapters(subjectId as string);
      res.json(chapters);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/chapters', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (req, res) => {
    try {
      const chapter = await db.addChapter(req.body);
      res.status(201).json(chapter);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/chapters/:id', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (req, res) => {
    try {
      const chapter = await db.updateChapter(req.params.id, req.body);
      res.json(chapter);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/chapters/:id', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (req, res) => {
    try {
      await db.deleteChapter(req.params.id);
      res.json({ success: true });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/syllabus-versions', requireAuth, async (req, res) => {
    try {
      const { academicYear } = req.query;
      const versions = await db.getSyllabusVersions(academicYear as AcademicYear);
      res.json(versions);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/syllabus-versions', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (req, res) => {
    try {
      const version = await db.addSyllabusVersion(req.body);
      res.status(201).json(version);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/syllabus-versions/:id/activate', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (req, res) => {
    try {
      const version = await db.activateSyllabusVersion(req.params.id);
      res.json(version);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // Configure multer for handling official syllabus PDF uploads
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 50 * 1024 * 1024 } // 50MB max for large official PDFs
  });

  // Helper to stream PDF files with HTTP Range support for seamless in-browser viewing
  const streamPdfResponse = (filePath: string, fileName: string, req: express.Request, res: express.Response) => {
    if (!fs.existsSync(filePath)) {
      return res.status(404).send('PDF file not found on server storage.');
    }
    const stat = fs.statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(fileName)}"`);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'private, max-age=3600');

    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      if (isNaN(start) || isNaN(end) || start < 0 || start >= fileSize || end >= fileSize || end < start) {
        res.setHeader('Content-Range', `bytes */${fileSize}`);
        return res.status(416).end();
      }
      const chunksize = (end - start) + 1;
      const file = fs.createReadStream(filePath, { start, end });
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Content-Length': chunksize,
      });
      file.pipe(res);
    } else {
      res.setHeader('Content-Length', fileSize);
      fs.createReadStream(filePath).pipe(res);
    }
  };

  app.get('/api/syllabus-docs', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const { academicYear, academicLevel, semester } = req.query;
      const userRole = req.authUser!.role;
      const userAcademicYear = req.authUser!.academicYear || '';

      // Strict Academic Level Separation for Students based on verified session:
      if (userRole === 'STUDENT' && userAcademicYear) {
        const studentLevel = userAcademicYear.startsWith('FY') ? 'FY' : userAcademicYear.startsWith('SY') ? 'SY' : 'TY';
        if (academicLevel && academicLevel !== studentLevel) {
          return res.status(403).json({
            error: `Access Denied: You are registered in ${userAcademicYear} and cannot access ${academicLevel} syllabus documents.`
          });
        }
        if (academicYear && !String(academicYear).startsWith(studentLevel)) {
          return res.status(403).json({
            error: `Access Denied: You are registered in ${userAcademicYear} and cannot access ${academicYear} syllabus documents.`
          });
        }
        const docs = await db.getSyllabusDocs(userAcademicYear as AcademicYear, studentLevel, semester ? Number(semester) : undefined);
        return res.json(docs);
      }

      const docs = await db.getSyllabusDocs(
        academicYear as AcademicYear,
        academicLevel ? String(academicLevel) : undefined,
        semester ? Number(semester) : undefined
      );
      res.json(docs);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Upload or replace official syllabus PDF
  app.post('/api/syllabus-docs/upload', requireRole('SUPER_ADMIN', 'PRINCIPAL'), upload.single('pdfFile'), async (req: AuthenticatedRequest, res) => {
    try {
      const {
        academicLevel,
        academicYear,
        academicYearSession,
        semester,
        title,
        version,
        replaceDocId
      } = req.body;

      if (!req.file) {
        return res.status(400).json({ error: 'Please select an official syllabus PDF file to upload.' });
      }

      if (req.file.mimetype !== 'application/pdf' && !req.file.originalname.toLowerCase().endsWith('.pdf')) {
        return res.status(400).json({ error: 'Invalid file type. Only original official PDF documents (.pdf) are permitted.' });
      }

      const level = (academicLevel || (academicYear?.startsWith('FY') ? 'FY' : academicYear?.startsWith('SY') ? 'SY' : 'TY')) as 'FY' | 'SY' | 'TY';
      const year = (academicYear || (level === 'FY' ? 'FY B.Sc. IT' : level === 'SY' ? 'SY B.Sc. IT' : 'TY B.Sc. IT')) as AcademicYear;
      const session = academicYearSession || '2025-2026';

      // Validate PDF with pdf-lib to ensure integrity and extract page count
      let pageCount = 1;
      try {
        const loadedPdf = await PDFDocument.load(req.file.buffer);
        pageCount = loadedPdf.getPageCount();
      } catch (pdfErr) {
        return res.status(400).json({ error: 'The uploaded file is not a valid or uncorrupted PDF document.' });
      }

      const originalFileName = path.basename(req.file.originalname);
      const uploadRes = await storeSyllabusPdf(level, session, originalFileName, req.file.buffer);

      let doc;
      if (replaceDocId) {
        doc = await db.updateSyllabusDoc(replaceDocId, {
          title: title || `Official ${year} SPPU Syllabus`,
          fileName: originalFileName,
          fileSize: uploadRes.fileSizeStr,
          pdfUrl: `/api/syllabus/pdf/${replaceDocId}`,
          storagePath: uploadRes.storagePath,
          version: version || `Revised ${session}`,
          status: 'ACTIVE',
          pageCount,
          uploadDate: new Date().toISOString(),
          uploadedBy: req.authUser!.name
        });

        await db.logAudit(
          req.authUser!.id,
          req.authUser!.name,
          req.authUser!.role,
          'SYLLABUS_REPLACE',
          `Replaced official syllabus PDF for ${year} (${level}) with ${originalFileName} (${pageCount} pages, ${uploadRes.fileSizeStr})`
        );
      } else {
        const semesters = level === 'TY' ? [5, 6] : level === 'SY' ? [3, 4] : [1, 2];
        const newDoc = await db.addSyllabusDoc({
          academicYear: year,
          academicLevel: level,
          academicYearSession: session,
          semesters,
          semester: semester && semester !== 'ALL' ? Number(semester) : undefined,
          title: title || `Official ${year} SPPU Syllabus`,
          fileName: originalFileName,
          fileSize: uploadRes.fileSizeStr,
          subjectsCount: level === 'TY' ? 12 : level === 'SY' ? 10 : 8,
          pdfUrl: '',
          storagePath: uploadRes.storagePath,
          university: 'Savitribai Phule Pune University (SPPU)',
          version: version || `Official NEP ${session}`,
          status: 'ACTIVE',
          pageCount,
          uploadedBy: req.authUser!.name
        });

        doc = await db.updateSyllabusDoc(newDoc.id, {
          pdfUrl: `/api/syllabus/pdf/${newDoc.id}`
        });

        await db.logAudit(
          req.authUser!.id,
          req.authUser!.name,
          req.authUser!.role,
          'SYLLABUS_UPLOAD',
          `Uploaded official syllabus PDF for ${year} (${level}): ${originalFileName} (${pageCount} pages, ${uploadRes.fileSizeStr})`
        );
      }

      res.status(201).json(doc);
    } catch (err: any) {
      console.error('Error uploading syllabus PDF:', err);
      res.status(500).json({ error: err.message || 'Failed to upload syllabus PDF.' });
    }
  });

  // Delete syllabus PDF with audit log
  app.delete('/api/syllabus-docs/:id', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;

      const doc = await db.getSyllabusDocById(id);
      if (!doc) {
        return res.status(404).json({ error: 'Syllabus document not found.' });
      }

      if (doc.storagePath) {
        const localPath = resolveLocalPdfPath(doc.storagePath);
        if (localPath && fs.existsSync(localPath)) {
          try {
            fs.unlinkSync(localPath);
          } catch (e) {
            console.warn('Could not remove local PDF file:', e);
          }
        }
      }

      await db.deleteSyllabusDoc(id);

      await db.logAudit(
        req.authUser!.id,
        req.authUser!.name,
        req.authUser!.role,
        'SYLLABUS_DELETE',
        `Deleted official syllabus PDF: ${doc.title} (${doc.fileName}) for ${doc.academicYear}`
      );

      res.json({ success: true, message: `Syllabus PDF '${doc.fileName}' deleted successfully.` });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Stream official PDF by document ID
  app.get('/api/syllabus/pdf/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;
      const userRole = req.authUser!.role;
      const userAcademicYear = req.authUser!.academicYear || '';

      const doc = await db.getSyllabusDocById(id);
      if (!doc) {
        return res.status(404).send('Syllabus document not found in registry.');
      }

      if (userRole === 'STUDENT' && userAcademicYear) {
        const studentLevel = userAcademicYear.startsWith('FY') ? 'FY' : userAcademicYear.startsWith('SY') ? 'SY' : 'TY';
        if (doc.academicLevel && doc.academicLevel !== studentLevel) {
          return res.status(403).send(`Access Denied: You are registered in ${userAcademicYear} and cannot access ${doc.academicLevel} syllabus documents.`);
        }
      }

      const docLevel = doc.academicLevel || (doc.academicYear?.startsWith('FY') ? 'FY' : doc.academicYear?.startsWith('SY') ? 'SY' : 'TY');
      let targetPath = doc.storagePath ? resolveLocalPdfPath(doc.storagePath, docLevel) : null;
      if (!targetPath && doc.fileName) {
        targetPath = resolveLocalPdfPath(doc.fileName, docLevel);
      }
      if (!targetPath) {
        targetPath = resolveLocalPdfPath('', docLevel);
      }

      if (targetPath && fs.existsSync(targetPath)) {
        return streamPdfResponse(targetPath, doc.fileName || path.basename(targetPath), req, res);
      }

      if (doc.pdfUrl && isAllowedRemoteSyllabusUrl(doc.pdfUrl)) {
        try {
          const remoteRes = await fetch(doc.pdfUrl);
          if (remoteRes.ok) {
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(doc.fileName || 'syllabus.pdf')}"`);
            res.setHeader('Accept-Ranges', 'bytes');
            const arrayBuf = await remoteRes.arrayBuffer();
            return res.send(Buffer.from(arrayBuf));
          }
        } catch (fetchErr) {
          console.warn('Remote syllabus fetch failed');
        }
      }

      return res.status(404).send(`Official PDF file for '${doc.title}' not found on storage.`);
    } catch (err: any) {
      res.status(500).send(`Error streaming PDF: ${err.message}`);
    }
  });

  // Restricted proxy endpoint strictly for allowlisted Firebase Storage syllabus PDFs
  app.get('/api/syllabus/proxy', requireAuth, async (req, res) => {
    try {
      const url = req.query.url as string;
      if (!url || !isAllowedRemoteSyllabusUrl(url)) {
        return res.status(400).send('Invalid or disallowed syllabus URL.');
      }
      const remoteRes = await fetch(url);
      if (!remoteRes.ok) {
        return res.status(remoteRes.status).send(`Failed to fetch remote PDF: ${remoteRes.statusText}`);
      }
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Cache-Control', 'private, max-age=3600');
      const arrayBuf = await remoteRes.arrayBuffer();
      res.send(Buffer.from(arrayBuf));
    } catch (err: any) {
      res.status(500).send(`Proxy error: ${err.message}`);
    }
  });

  // Stream official PDF by structured folder path with strict path confinement
  app.get('/api/syllabus/file/:level/:session/:filename', requireAuth, (req: AuthenticatedRequest, res) => {
    try {
      const { level, session, filename } = req.params;
      const userRole = req.authUser!.role;
      const userAcademicYear = req.authUser!.academicYear || '';

      if (userRole === 'STUDENT' && userAcademicYear) {
        const studentLevel = userAcademicYear.startsWith('FY') ? 'FY' : userAcademicYear.startsWith('SY') ? 'SY' : 'TY';
        if (level && level.toUpperCase() !== studentLevel) {
          return res.status(403).send(`Access Denied: You cannot access ${level} syllabus.`);
        }
      }

      const safeFilePath = path.resolve(SYLLABUS_STORAGE_ROOT, level, session, filename);
      if (!safeFilePath.startsWith(SYLLABUS_STORAGE_ROOT + path.sep)) {
        return res.status(400).send('Invalid syllabus file path.');
      }
      if (!fs.existsSync(safeFilePath) || !fs.statSync(safeFilePath).isFile()) {
        return res.status(404).send('Requested syllabus PDF file was not found.');
      }
      streamPdfResponse(safeFilePath, path.basename(safeFilePath), req, res);
    } catch (err: any) {
      res.status(500).send(`Error accessing file: ${err.message}`);
    }
  });

  // Force download of official syllabus PDF
  app.get('/api/syllabus/download/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;
      const userRole = req.authUser!.role;
      const userAcademicYear = req.authUser!.academicYear || '';

      const doc = await db.getSyllabusDocById(id);
      if (!doc) return res.status(404).send('Document not found');

      if (userRole === 'STUDENT' && userAcademicYear) {
        const studentLevel = userAcademicYear.startsWith('FY') ? 'FY' : userAcademicYear.startsWith('SY') ? 'SY' : 'TY';
        if (doc.academicLevel && doc.academicLevel !== studentLevel) {
          return res.status(403).send(`Access Denied: You are registered in ${userAcademicYear} and cannot download ${doc.academicLevel} syllabus documents.`);
        }
      }

      let targetPath = doc.storagePath ? resolveLocalPdfPath(doc.storagePath, doc.academicLevel) : null;
      if (!targetPath && doc.fileName) targetPath = resolveLocalPdfPath(doc.fileName, doc.academicLevel);

      if (targetPath && fs.existsSync(targetPath)) {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(doc.fileName)}"`);
        return fs.createReadStream(targetPath).pipe(res);
      }

      if (doc.pdfUrl && isAllowedRemoteSyllabusUrl(doc.pdfUrl)) {
        return res.redirect(doc.pdfUrl);
      }

      res.status(404).send('PDF file not available for download');
    } catch (err: any) {
      res.status(500).send(err.message);
    }
  });

  // --- EDUCATIONAL VIDEOS ROUTES ---
  app.get('/api/videos', requireAuth, async (req, res) => {
    try {
      const { academicYear } = req.query;
      const videos = await db.getVideos(academicYear as AcademicYear);
      res.json(videos);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/videos', requireRole('TEACHER', 'PRINCIPAL', 'SUPER_ADMIN'), async (req: AuthenticatedRequest, res) => {
    try {
      const { title, description, url, academicYear, subjectName, chapterTitle } = req.body;
      if (!title || !url || !academicYear) {
        return res.status(400).json({ error: 'Title, Video URL, and Academic Year are required.' });
      }
      if (!isSafeHttpUrl(String(url))) {
        return res.status(400).json({ error: 'Invalid video URL. Only http/https links are permitted.' });
      }

      const video = await db.addVideo({
        title,
        description: description || '',
        url: String(url).trim(),
        academicYear,
        subjectName: subjectName || 'General B.Sc. IT',
        chapterTitle: chapterTitle || 'Core Concepts',
        addedBy: req.authUser!.name
      });

      res.status(201).json(video);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/videos/:id', requireRole('TEACHER', 'PRINCIPAL', 'SUPER_ADMIN'), async (req, res) => {
    try {
      await db.deleteVideo(req.params.id);
      res.json({ message: 'Video removed.' });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // --- NOTICES & NOTIFICATIONS ROUTES ---
  app.get('/api/notices', requireAuth, async (req, res) => {
    try {
      const { audience } = req.query;
      const notices = await db.getNotices(audience as string);
      res.json(notices);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/notices', requireRole('PRINCIPAL', 'SUPER_ADMIN'), async (req: AuthenticatedRequest, res) => {
    try {
      const { title, content, imageUrl, targetAudience } = req.body;
      if (!title || !content || !targetAudience) {
        return res.status(400).json({ error: 'Title, content, and target audience are required.' });
      }
      if (imageUrl && !isSafeHttpUrl(String(imageUrl))) {
        return res.status(400).json({ error: 'Invalid image URL. Only http/https links are permitted.' });
      }

      const notice = await db.addNotice({
        title,
        content,
        imageUrl,
        targetAudience,
        publishedBy: req.authUser!.name,
        publisherRole: req.authUser!.role
      });

      await db.logAudit(
        req.authUser!.id,
        req.authUser!.name,
        req.authUser!.role,
        'NOTICE_PUBLISH',
        `Published notice "${title}" to target audience ${targetAudience} (${notice.emailSentCount} emails triggered)`
      );

      res.status(201).json(notice);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/notices/:id', requireRole('PRINCIPAL', 'SUPER_ADMIN'), async (req: AuthenticatedRequest, res) => {
    try {
      await db.deleteNotice(req.params.id);

      await db.logAudit(
        req.authUser!.id,
        req.authUser!.name,
        req.authUser!.role,
        'NOTICE_DELETE',
        `Deleted college notice circular (ID: ${req.params.id})`
      );

      res.json({ message: 'Notice deleted successfully' });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/notifications', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const items = await db.getNotifications(req.authUser!.id, req.authUser!.role);
      res.json(items);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/notifications/:id/read', requireAuth, async (req, res) => {
    try {
      await db.markNotificationRead(req.params.id);
      res.json({ success: true });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // --- AI STUDY ASSISTANT CHAT ROUTES ---
  app.get('/api/ai/sessions', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const requestedId = String(req.query.studentId || req.authUser!.id);
      const isPrivileged = ['PRINCIPAL', 'SUPER_ADMIN'].includes(req.authUser!.role);
      const targetStudentId = isPrivileged ? requestedId : req.authUser!.id;
      const sessions = await db.getChatSessions(targetStudentId);
      res.json(sessions);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/ai/sessions/:sessionId/messages', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const isPrivileged = ['PRINCIPAL', 'SUPER_ADMIN'].includes(req.authUser!.role);
      if (!isPrivileged) {
        const mySessions = await db.getChatSessions(req.authUser!.id);
        const ownsSession = mySessions.some(s => s.id === req.params.sessionId);
        if (!ownsSession) {
          return res.status(403).json({ error: 'Access denied to this chat session.' });
        }
      }
      const messages = await db.getChatMessages(req.params.sessionId);
      res.json(messages);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/ai/chat', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const {
        sessionId,
        question,
        implementationYear,
        academicYear,
        semester,
        subjectId,
        subjectName,
        subjectCode,
        chapterId,
        chapterTitle,
        topicName,
        subtopicName
      } = req.body;
      if (!question || typeof question !== 'string') {
        return res.status(400).json({ error: 'question is required.' });
      }

      const student = await db.getUserById(req.authUser!.id);
      if (!student) {
        return res.status(404).json({ error: 'User record not found.' });
      }

      const resolvedAcademicYear = academicYear || student.academicYear || 'TY B.Sc. IT';

      let activeSessionId = sessionId;
      if (activeSessionId) {
        const mySessions = await db.getChatSessions(student.id);
        if (!mySessions.some(s => s.id === activeSessionId)) {
          return res.status(403).json({ error: 'Access denied to this chat session.' });
        }
      } else {
        const titleSnippet = question.length > 30 ? question.substring(0, 30) + '...' : question;
        const newSession = await db.createChatSession(
          student.id,
          student.name,
          resolvedAcademicYear,
          titleSnippet
        );
        activeSessionId = newSession.id;
      }

      let syllabusScopeTopics: string[] | undefined;
      if (subjectId) {
        const chaps = await db.getChapters(subjectId);
        const matchedChap = chapterId
          ? chaps.find(c => c.id === chapterId)
          : undefined;
        if (matchedChap && Array.isArray(matchedChap.subtopics) && matchedChap.subtopics.length > 0) {
          syllabusScopeTopics = matchedChap.subtopics;
        } else if (chaps.length > 0 && !chapterId) {
          syllabusScopeTopics = chaps.map(c => `${c.unitLabel || `Unit ${c.chapterNumber}`}: ${c.title}`);
        }
      }

      const ctxParts = [
        subjectCode ? `${subjectCode} — ${subjectName || ''}` : subjectName,
        chapterTitle,
        topicName,
        subtopicName
      ].filter(Boolean);
      const subjectCtx = ctxParts.length > 0 ? ctxParts.join(' → ') : undefined;

      await db.addChatMessage({
        sessionId: activeSessionId,
        sender: 'STUDENT',
        text: question,
        subjectContext: subjectCtx
      });

      const aiAnswer = await askBscItAI({
        studentId: student.id,
        studentName: student.name,
        implementationYear,
        academicYear: resolvedAcademicYear,
        semester: semester ? Number(semester) : undefined,
        subjectCode,
        subjectName,
        chapterTitle,
        topicName,
        subtopicName,
        syllabusScopeTopics,
        question
      });

      const savedAiMsg = await db.addChatMessage({
        sessionId: activeSessionId,
        sender: 'AI',
        text: aiAnswer,
        subjectContext: subjectCtx
      });

      res.json({
        sessionId: activeSessionId,
        reply: savedAiMsg
      });
    } catch (err: any) {
      console.error('AI Route Error:', err);
      const msg = err?.message || (typeof err === 'string' ? err : '');
      const is503 = /503|UNAVAILABLE|high demand|temporarily unavailable|overloaded/i.test(msg);

      let userFriendlyMessage = 'AI service is temporarily unavailable. Please try again shortly.';
      if (!is503 && msg && !msg.trim().startsWith('{') && !msg.includes('status') && !msg.includes('code')) {
        userFriendlyMessage = msg;
      }

      res.status(is503 ? 503 : 500).json({ error: userFriendlyMessage });
    }
  });

  // --- COLLEGE SETTINGS & AUDIT LOGS ---
  app.get('/api/settings', async (_req, res) => {
    try {
      const settings = await db.getCollegeSettings();
      res.json(settings);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/settings', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (req: AuthenticatedRequest, res) => {
    try {
      const { actorId, actorName, actorRole, ...updates } = req.body;
      const updatedSettings = await db.updateCollegeSettings(updates);

      await db.logAudit(
        req.authUser!.id,
        req.authUser!.name,
        req.authUser!.role,
        'SETTINGS_UPDATE',
        `Updated college system settings & parameters.`
      );

      res.json(updatedSettings);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/audit-logs', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (_req, res) => {
    try {
      const logs = await db.getAuditLogs();
      res.json(logs);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/email-logs', requireRole('SUPER_ADMIN', 'PRINCIPAL'), async (_req, res) => {
    try {
      const logs = await db.getEmailLogs();
      res.json(logs);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // --- VITE MIDDLEWARE / STATIC SERVING ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CMS Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
