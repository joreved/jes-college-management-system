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
import { UserRole, AcademicYear } from './src/types';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // --- AUTOMATIC FIRESTORE MIGRATION ON BOOT DISABLED ---
  // Connected directly to the populated remote Firestore database.
  // Boot migration is disabled to prevent overwriting or duplicating existing records.

  // --- SERVE PDF.JS WORKER FOR IN-BROWSER EMBEDDED PDF CANVAS VIEWER ---
  app.get('/pdf.worker.min.js', (req, res) => {
    const workerPath = path.join(process.cwd(), 'node_modules', 'pdfjs-dist', 'build', 'pdf.worker.min.js');
    if (fs.existsSync(workerPath)) {
      res.setHeader('Content-Type', 'application/javascript');
      res.setHeader('Access-Control-Allow-Origin', '*');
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
      if (!userId || !password) {
        return res.status(400).json({ error: 'User ID and password are required.' });
      }

      const user = await db.validateUserCredentials(userId, password);
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials. Please check your User ID / Email and password.' });
      }

      if (expectedRole && user.role !== expectedRole) {
        return res.status(403).json({ error: `Access denied. Role mismatch for ${expectedRole}.` });
      }

      await db.logAudit(user.id, user.name, user.role, 'USER_LOGIN', `User ${user.id} logged in successfully as ${user.role}`, req.ip);

      return res.json({
        success: true,
        user
      });
    } catch (err: any) {
      return res.status(400).json({ error: err.message || 'Authentication failed.' });
    }
  });

  // --- LOGOUT ROUTE ---
  app.post('/api/auth/logout', async (req, res) => {
    try {
      const { userId } = req.body;
      if (userId) {
        try {
          const user = await db.getUserById(userId);
          if (user) {
            await db.logAudit(user.id, user.name, user.role, 'USER_LOGOUT', `User ${user.id} logged out`, req.ip);
          }
        } catch (e) {}
      }
      return res.json({ success: true, message: 'Logged out successfully.' });
    } catch (err: any) {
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

  // --- USER MANAGEMENT ROUTES (Super Admin & Principal) ---
  app.get('/api/users', async (req, res) => {
    try {
      const users = await db.getUsers();
      res.json(users);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/users/:id', async (req, res) => {
    try {
      const user = await db.getUserById(req.params.id);
      if (!user) return res.status(404).json({ error: 'User not found.' });
      res.json(user);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/users', async (req, res) => {
    try {
      const { id, studentId, name, role, email, mobile, academicYear, division, rollNumber, teacherCode, password, actorId, actorName, actorRole } = req.body;
      
      const newUser = await db.addUser({
        id: id || studentId,
        studentId,
        name,
        role,
        email,
        mobile,
        academicYear,
        division,
        rollNumber: rollNumber ? parseInt(rollNumber) : undefined,
        teacherCode,
        password
      });

      if (actorId) {
        await db.logAudit(actorId, actorName || 'Admin', actorRole || 'SUPER_ADMIN', 'USER_CREATE', `Created account ${newUser?.id} (${role}) for ${name}`);
      }

      res.status(201).json(newUser);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/users/:id', async (req, res) => {
    try {
      const { actorId, actorName, actorRole, ...updates } = req.body;
      if (updates.rollNumber) updates.rollNumber = parseInt(updates.rollNumber);
      const updatedUser = await db.updateUser(req.params.id, updates);

      if (actorId) {
        await db.logAudit(actorId, actorName || 'Admin', actorRole || 'SUPER_ADMIN', 'USER_UPDATE', `Updated user details for ${req.params.id}`);
      }

      res.json(updatedUser);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/users/:id', async (req, res) => {
    try {
      const { actorId, actorName, actorRole } = req.body;
      const deletedUser = await db.deleteUser(req.params.id);

      if (actorId) {
        await db.logAudit(actorId, actorName || 'Admin', actorRole || 'SUPER_ADMIN', 'USER_DELETE', `Deleted user account ${req.params.id}`);
      }

      res.json({ message: `User ${req.params.id} deleted successfully.`, user: deletedUser });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/users/:id/deactivate', async (req, res) => {
    try {
      const { actorId, actorName, actorRole } = req.body;
      const deactivatedUser = await db.deactivateUser(req.params.id);

      if (actorId) {
        await db.logAudit(actorId, actorName || 'Admin', actorRole || 'SUPER_ADMIN', 'USER_DEACTIVATE', `Deactivated user account ${req.params.id} (Historical records preserved)`);
      }

      res.json({ message: `User ${req.params.id} deactivated successfully.`, user: deactivatedUser });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/users/:id/reactivate', async (req, res) => {
    try {
      const { actorId, actorName, actorRole } = req.body;
      const reactivatedUser = await db.reactivateUser(req.params.id);

      if (actorId) {
        await db.logAudit(actorId, actorName || 'Admin', actorRole || 'SUPER_ADMIN', 'USER_REACTIVATE', `Reactivated user account ${req.params.id}`);
      }

      res.json({ message: `User ${req.params.id} reactivated successfully.`, user: reactivatedUser });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // --- ATTENDANCE SYSTEM ROUTES ---
  app.get('/api/attendance', async (req, res) => {
    try {
      const { userId, date, academicYear, role } = req.query;
      const records = await db.getAttendance({
        userId: userId as string,
        date: date as string,
        academicYear: academicYear as AcademicYear,
        role: role as string
      });
      res.json(records);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/attendance/mark', async (req, res) => {
    try {
      const { userId, capturedImageData, latitude, longitude } = req.body;
      const settings = await db.getCollegeSettings();

      if (!userId) return res.status(400).json({ error: 'User ID is required.' });

      const user = await db.getUserById(userId);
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

  app.post('/api/attendance/recheck', async (req, res) => {
    try {
      const { attendanceId, teacherId, teacherName, newStatus, comments } = req.body;
      if (!attendanceId || !teacherId || !newStatus || !comments) {
        return res.status(400).json({ error: 'Attendance ID, Teacher ID, New Status, and comments are required.' });
      }

      const result = await db.recheckAttendance(attendanceId, teacherId, teacherName || 'Teacher', newStatus, comments);

      await db.logAudit(
        teacherId,
        teacherName || 'Teacher',
        'TEACHER',
        'ATTENDANCE_RECHECK',
        `Teacher ${teacherId} updated attendance ${attendanceId} status to ${newStatus}. Note: ${comments}`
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

  app.get('/api/attendance/recheck-logs', async (req, res) => {
    try {
      const logs = await db.getRecheckLogs();
      res.json(logs);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // --- SYLLABUS MODULE ROUTES ---
  app.get('/api/subjects', async (req, res) => {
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

  app.post('/api/subjects', async (req, res) => {
    try {
      const subject = await db.addSubject(req.body);
      res.status(201).json(subject);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/subjects/:id', async (req, res) => {
    try {
      const subject = await db.updateSubject(req.params.id, req.body);
      res.json(subject);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/subjects/:id', async (req, res) => {
    try {
      await db.deleteSubject(req.params.id);
      res.json({ success: true });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/chapters', async (req, res) => {
    try {
      const { subjectId } = req.query;
      const chapters = await db.getChapters(subjectId as string);
      res.json(chapters);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/chapters', async (req, res) => {
    try {
      const chapter = await db.addChapter(req.body);
      res.status(201).json(chapter);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/chapters/:id', async (req, res) => {
    try {
      const chapter = await db.updateChapter(req.params.id, req.body);
      res.json(chapter);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/chapters/:id', async (req, res) => {
    try {
      await db.deleteChapter(req.params.id);
      res.json({ success: true });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/syllabus-versions', async (req, res) => {
    try {
      const { academicYear } = req.query;
      const versions = await db.getSyllabusVersions(academicYear as AcademicYear);
      res.json(versions);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/syllabus-versions', async (req, res) => {
    try {
      const version = await db.addSyllabusVersion(req.body);
      res.status(201).json(version);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/syllabus-versions/:id/activate', async (req, res) => {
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
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', '*');

    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      if (start >= fileSize || end >= fileSize) {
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

  app.get('/api/syllabus-docs', async (req, res) => {
    try {
      const { academicYear, academicLevel, semester } = req.query;
      const userRole = req.headers['x-user-role'] as string;
      const userAcademicYear = req.headers['x-user-academic-year'] as string;

      // Strict Academic Level Separation for Students:
      // A student must only see the PDF assigned to their academic level.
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
        // Force filter to student's level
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
  app.post('/api/syllabus-docs/upload', upload.single('pdfFile'), async (req, res) => {
    try {
      const {
        academicLevel,
        academicYear,
        academicYearSession,
        semester,
        title,
        version,
        replaceDocId,
        actorId,
        actorName,
        actorRole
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

      // Store original PDF in Firebase Storage and local storage
      const originalFileName = req.file.originalname;
      const uploadRes = await storeSyllabusPdf(level, session, originalFileName, req.file.buffer);

      let doc;
      if (replaceDocId) {
        // Replace existing syllabus PDF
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
          uploadedBy: actorName || 'Super Administrator'
        });

        await db.logAudit(
          actorId || 'ADMIN-0',
          actorName || 'Super Admin',
          actorRole || 'SUPER_ADMIN',
          'SYLLABUS_REPLACE',
          `Replaced official syllabus PDF for ${year} (${level}) with ${originalFileName} (${pageCount} pages, ${uploadRes.fileSizeStr})`
        );
      } else {
        // Create new syllabus document record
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
          pdfUrl: '', // Will update with proper ID
          storagePath: uploadRes.storagePath,
          university: 'Savitribai Phule Pune University (SPPU)',
          version: version || `Official NEP ${session}`,
          status: 'ACTIVE',
          pageCount,
          uploadedBy: actorName || 'Super Administrator'
        });

        doc = await db.updateSyllabusDoc(newDoc.id, {
          pdfUrl: `/api/syllabus/pdf/${newDoc.id}`
        });

        await db.logAudit(
          actorId || 'ADMIN-0',
          actorName || 'Super Admin',
          actorRole || 'SUPER_ADMIN',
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
  app.delete('/api/syllabus-docs/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const { actorId, actorName, actorRole } = req.body;

      const doc = await db.getSyllabusDocById(id);
      if (!doc) {
        return res.status(404).json({ error: 'Syllabus document not found.' });
      }

      // Remove physical file if present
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
        actorId || 'ADMIN-0',
        actorName || 'Super Admin',
        actorRole || 'SUPER_ADMIN',
        'SYLLABUS_DELETE',
        `Deleted official syllabus PDF: ${doc.title} (${doc.fileName}) for ${doc.academicYear}`
      );

      res.json({ success: true, message: `Syllabus PDF '${doc.fileName}' deleted successfully.` });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Stream official PDF by document ID
  app.get('/api/syllabus/pdf/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const userRole = req.headers['x-user-role'] as string;
      const userAcademicYear = req.headers['x-user-academic-year'] as string;

      const doc = await db.getSyllabusDocById(id);
      if (!doc) {
        return res.status(404).send('Syllabus document not found in registry.');
      }

      // Security Check: If request is from a student, verify their academic level matches
      if (userRole === 'STUDENT' && userAcademicYear) {
        const studentLevel = userAcademicYear.startsWith('FY') ? 'FY' : userAcademicYear.startsWith('SY') ? 'SY' : 'TY';
        if (doc.academicLevel && doc.academicLevel !== studentLevel) {
          return res.status(403).send(`Access Denied: You are registered in ${userAcademicYear} and cannot access ${doc.academicLevel} syllabus documents.`);
        }
      }

      // Try finding the file locally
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

      // If stored remotely in Firebase Storage and not local, proxy it with CORS headers so that PDF.js doesn't fail
      if (doc.pdfUrl && doc.pdfUrl.startsWith('http')) {
        try {
          const remoteRes = await fetch(doc.pdfUrl);
          if (remoteRes.ok) {
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(doc.fileName || 'syllabus.pdf')}"`);
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
            res.setHeader('Access-Control-Allow-Headers', '*');
            res.setHeader('Accept-Ranges', 'bytes');
            const arrayBuf = await remoteRes.arrayBuffer();
            return res.send(Buffer.from(arrayBuf));
          }
        } catch (fetchErr) {
          console.warn('Proxy fetch failed:', fetchErr);
        }
        return res.redirect(doc.pdfUrl);
      }

      return res.status(404).send(`Official PDF file for '${doc.title}' not found on storage.`);
    } catch (err: any) {
      res.status(500).send(`Error streaming PDF: ${err.message}`);
    }
  });

  // General proxy endpoint for external PDFs to prevent browser CORS failures
  app.get('/api/syllabus/proxy', async (req, res) => {
    try {
      const url = req.query.url as string;
      if (!url || !url.startsWith('http')) {
        return res.status(400).send('Invalid or missing URL parameter.');
      }
      const remoteRes = await fetch(url);
      if (!remoteRes.ok) {
        return res.status(remoteRes.status).send(`Failed to fetch remote PDF: ${remoteRes.statusText}`);
      }
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      const arrayBuf = await remoteRes.arrayBuffer();
      res.send(Buffer.from(arrayBuf));
    } catch (err: any) {
      res.status(500).send(`Proxy error: ${err.message}`);
    }
  });

  // Stream official PDF by structured folder path
  app.get('/api/syllabus/file/:level/:session/:filename', (req, res) => {
    try {
      const { level, session, filename } = req.params;
      const userRole = req.headers['x-user-role'] as string;
      const userAcademicYear = req.headers['x-user-academic-year'] as string;

      if (userRole === 'STUDENT' && userAcademicYear) {
        const studentLevel = userAcademicYear.startsWith('FY') ? 'FY' : userAcademicYear.startsWith('SY') ? 'SY' : 'TY';
        if (level && level.toUpperCase() !== studentLevel) {
          return res.status(403).send(`Access Denied: You cannot access ${level} syllabus.`);
        }
      }

      const filePath = path.join(process.cwd(), 'storage', 'syllabus', level, session, filename);
      if (!fs.existsSync(filePath)) {
        return res.status(404).send('Requested syllabus PDF file was not found.');
      }
      streamPdfResponse(filePath, filename, req, res);
    } catch (err: any) {
      res.status(500).send(`Error accessing file: ${err.message}`);
    }
  });

  // Force download of official syllabus PDF
  app.get('/api/syllabus/download/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const userRole = req.headers['x-user-role'] as string;
      const userAcademicYear = req.headers['x-user-academic-year'] as string;

      const doc = await db.getSyllabusDocById(id);
      if (!doc) return res.status(404).send('Document not found');

      // Security Check: If request is from a student, verify their academic level matches
      if (userRole === 'STUDENT' && userAcademicYear) {
        const studentLevel = userAcademicYear.startsWith('FY') ? 'FY' : userAcademicYear.startsWith('SY') ? 'SY' : 'TY';
        if (doc.academicLevel && doc.academicLevel !== studentLevel) {
          return res.status(403).send(`Access Denied: You are registered in ${userAcademicYear} and cannot download ${doc.academicLevel} syllabus documents.`);
        }
      }

      let targetPath = doc.storagePath ? resolveLocalPdfPath(doc.storagePath) : null;
      if (!targetPath && doc.fileName) targetPath = resolveLocalPdfPath(doc.fileName);

      if (targetPath && fs.existsSync(targetPath)) {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(doc.fileName)}"`);
        return fs.createReadStream(targetPath).pipe(res);
      }

      if (doc.pdfUrl && doc.pdfUrl.startsWith('http')) {
        return res.redirect(doc.pdfUrl);
      }

      res.status(404).send('PDF file not available for download');
    } catch (err: any) {
      res.status(500).send(err.message);
    }
  });

  // --- EDUCATIONAL VIDEOS ROUTES ---
  app.get('/api/videos', async (req, res) => {
    try {
      const { academicYear } = req.query;
      const videos = await db.getVideos(academicYear as AcademicYear);
      res.json(videos);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/videos', async (req, res) => {
    try {
      const { title, description, url, academicYear, subjectName, chapterTitle, addedBy } = req.body;
      if (!title || !url || !academicYear) {
        return res.status(400).json({ error: 'Title, Video URL, and Academic Year are required.' });
      }

      const video = await db.addVideo({
        title,
        description: description || '',
        url,
        academicYear,
        subjectName: subjectName || 'General B.Sc. IT',
        chapterTitle: chapterTitle || 'Core Concepts',
        addedBy: addedBy || 'Faculty'
      });

      res.status(201).json(video);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/videos/:id', async (req, res) => {
    try {
      await db.deleteVideo(req.params.id);
      res.json({ message: 'Video removed.' });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // --- NOTICES & NOTIFICATIONS ROUTES ---
  app.get('/api/notices', async (req, res) => {
    try {
      const { audience } = req.query;
      const notices = await db.getNotices(audience as string);
      res.json(notices);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/notices', async (req, res) => {
    try {
      const { title, content, imageUrl, targetAudience, publishedBy, publisherRole, actorId } = req.body;
      if (!title || !content || !targetAudience) {
        return res.status(400).json({ error: 'Title, content, and target audience are required.' });
      }

      const notice = await db.addNotice({
        title,
        content,
        imageUrl,
        targetAudience,
        publishedBy: publishedBy || 'Principal Office',
        publisherRole: publisherRole || 'PRINCIPAL'
      });

      await db.logAudit(
        actorId || 'PRINCIPAL.JES.BSCIT',
        publishedBy || 'Principal',
        publisherRole || 'PRINCIPAL',
        'NOTICE_PUBLISH',
        `Published notice "${title}" to target audience ${targetAudience} (${notice.emailSentCount} emails triggered)`
      );

      res.status(201).json(notice);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/notices/:id', async (req, res) => {
    try {
      const { actorId, actorName, actorRole } = req.body || {};
      await db.deleteNotice(req.params.id);

      if (actorId) {
        await db.logAudit(
          actorId,
          actorName || 'Principal',
          actorRole || 'PRINCIPAL',
          'NOTICE_DELETE',
          `Deleted college notice circular (ID: ${req.params.id})`
        );
      }

      res.json({ message: 'Notice deleted successfully' });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/notifications', async (req, res) => {
    try {
      const { userId, role } = req.query;
      const items = await db.getNotifications(userId as string, role as string);
      res.json(items);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/notifications/:id/read', async (req, res) => {
    try {
      await db.markNotificationRead(req.params.id);
      res.json({ success: true });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // --- AI STUDY ASSISTANT CHAT ROUTES ---
  app.get('/api/ai/sessions', async (req, res) => {
    try {
      const { studentId } = req.query;
      if (!studentId) return res.status(400).json({ error: 'studentId query parameter is required.' });
      const sessions = await db.getChatSessions(studentId as string);
      res.json(sessions);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/ai/sessions/:sessionId/messages', async (req, res) => {
    try {
      const messages = await db.getChatMessages(req.params.sessionId);
      res.json(messages);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/ai/chat', async (req, res) => {
    try {
      const {
        studentId,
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
      if (!studentId || !question) {
        return res.status(400).json({ error: 'studentId and question are required.' });
      }

      const student = await db.getUserById(studentId);
      if (!student) {
        return res.status(404).json({ error: 'Student record not found.' });
      }

      const resolvedAcademicYear = academicYear || student.academicYear || 'TY B.Sc. IT';

      let activeSessionId = sessionId;
      if (!activeSessionId) {
        const titleSnippet = question.length > 30 ? question.substring(0, 30) + '...' : question;
        const newSession = await db.createChatSession(
          student.id,
          student.name,
          resolvedAcademicYear,
          titleSnippet
        );
        activeSessionId = newSession.id;
      }

      // Resolve official printed unit scope from Firestore/DB when subject/chapter ID is provided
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

      // Save user question
      await db.addChatMessage({
        sessionId: activeSessionId,
        sender: 'STUDENT',
        text: question,
        subjectContext: subjectCtx
      });

      // Query Gemini AI with detailed 7-level SPPU syllabus context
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

      // Save AI answer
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
  app.get('/api/settings', async (req, res) => {
    try {
      const settings = await db.getCollegeSettings();
      res.json(settings);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/settings', async (req, res) => {
    try {
      const { actorId, actorName, actorRole, ...updates } = req.body;
      const updatedSettings = await db.updateCollegeSettings(updates);

      if (actorId) {
        await db.logAudit(actorId, actorName || 'Admin', actorRole || 'SUPER_ADMIN', 'SETTINGS_UPDATE', `Updated college system settings & parameters.`);
      }

      res.json(updatedSettings);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/audit-logs', async (req, res) => {
    try {
      const logs = await db.getAuditLogs();
      res.json(logs);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/email-logs', async (req, res) => {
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
