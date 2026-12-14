import fs from 'fs';
import path from 'path';
import { firestore } from './firebaseAdmin.js';
import { hashPassword, verifyPassword } from './auth.js';
import {
  User,
  AttendanceRecord,
  AttendanceRecheckLog,
  Subject,
  Chapter,
  SyllabusDocument,
  EducationalVideo,
  Notice,
  NotificationItem,
  AIChatSession,
  AIChatMessage,
  CollegeSettings,
  AuditLog,
  EmailLog,
  AcademicYear,
  SyllabusVersion,
  UserRole
} from '../src/types';
import { OFFICIAL_THEORY_SUBJECTS, OFFICIAL_CHAPTERS } from '../src/data/officialSyllabus';

const defaultSettings: CollegeSettings = {
  collegeName: 'J.E.S. Shankarrao Butte Patil (B.Sc. IT College)',
  courseName: 'B.Sc. Information Technology',
  code: 'JES-BSCIT-01',
  latitude: 19.2080725,
  longitude: 73.8679826,
  allowedRadiusMeters: 100,
  disableSundayAttendance: true,
  geminiEnabled: true,
  geminiModel: 'gemini-3.6-flash',
  systemInstruction: `You are the AI Study Assistant for J.E.S. Shankarrao Butte Patil B.Sc. IT College. You help FY, SY and TY B.Sc. IT students understand academic subjects and concepts. Explain concepts clearly and accurately in a student-friendly manner. Start with a simple explanation and provide examples when useful. For programming questions, provide correct code examples and explain the code. For exam-oriented questions, provide exam-friendly answers. Consider the student's academic year and subject context. Do not falsely claim that information is officially present in the syllabus when it is not.`,
  aiRateLimitPerDay: 50,
  address: 'J.E.S. Campus, Rajendra Nagar, Maharashtra, India',
  contactEmail: 'contact@jesbscit.edu.in',
  contactPhone: '+91 240 2334455'
};

function removeUndefined(obj: any) {
  const clean: any = {};
  for (const key of Object.keys(obj)) {
    if (obj[key] !== undefined) {
      clean[key] = obj[key];
    }
  }
  return clean;
}

export const db = {
  // --- USERS & AUTHENTICATION ---
  async validateUserCredentials(userIdInput: string, passwordAttempt: string): Promise<User | null> {
    if (typeof userIdInput !== 'string' || typeof passwordAttempt !== 'string') return null;
    if (!userIdInput.trim() || !passwordAttempt) return null;
    const cleanInput = userIdInput.trim().toUpperCase();
    const cleanInputLower = userIdInput.trim().toLowerCase();

    const usersRef = firestore.collection('users');
    const snapshot = await usersRef.get();

    let matchedUserDoc: any = null;

    snapshot.forEach(doc => {
      const u = doc.data();
      const idMatch = u.id && u.id.toUpperCase() === cleanInput;
      const emailMatch = u.email && u.email.toLowerCase() === cleanInputLower;
      const studentIdMatch = u.studentId && u.studentId.toUpperCase() === cleanInput;
      const teacherCodeMatch = u.teacherCode && u.teacherCode.toUpperCase() === cleanInput;
      const principalCodeMatch = u.principalCode && u.principalCode.toUpperCase() === cleanInput;
      const adminCodeMatch = u.adminCode && u.adminCode.toUpperCase() === cleanInput;

      if (idMatch || emailMatch || studentIdMatch || teacherCodeMatch || principalCodeMatch || adminCodeMatch) {
        matchedUserDoc = u;
      }
    });

    // Match well-known official role codes from Section 4, 6, 8, 9
    if (!matchedUserDoc) {
      if (
        cleanInput === 'PRINCIPAL.JES.BSCIT' ||
        cleanInput === 'PRINCIPAL' ||
        cleanInput === 'PRN-01'
      ) {
        snapshot.forEach(doc => {
          const u = doc.data();
          if (u.role === 'PRINCIPAL') matchedUserDoc = u;
        });
      } else if (
        cleanInput === 'ADMIN.JES.BSCIT' ||
        cleanInput === 'ADMIN' ||
        cleanInput === 'ADMIN-01'
      ) {
        snapshot.forEach(doc => {
          const u = doc.data();
          if (u.role === 'SUPER_ADMIN') matchedUserDoc = u;
        });
      } else if (
        cleanInput === 'PROF.PATIL.BSCIT' ||
        cleanInput === 'PROF.SNEHAL.BSCIT' ||
        cleanInput === 'TCH-01'
      ) {
        snapshot.forEach(doc => {
          const u = doc.data();
          if (u.role === 'TEACHER' && (u.id === 'TCH-01' || u.teacherCode === 'TCH-01')) matchedUserDoc = u;
        });
      } else if (
        cleanInput === 'TY.BSC.IT.8' ||
        cleanInput === 'TY.B.SC.IT.8' ||
        cleanInput === 'TY.B.SC.IT.08' ||
        cleanInput === 'STU-TY-01'
      ) {
        snapshot.forEach(doc => {
          const u = doc.data();
          if (u.role === 'STUDENT' && (u.id === 'STU-TY-01' || u.academicYear === 'TY B.Sc. IT')) matchedUserDoc = u;
        });
      } else if (
        cleanInput === 'FY.BSC.IT.30' ||
        cleanInput === 'FY.B.SC.IT.30' ||
        cleanInput === 'STU-FY-01'
      ) {
        snapshot.forEach(doc => {
          const u = doc.data();
          if (u.role === 'STUDENT' && (u.id === 'STU-FY-01' || u.academicYear === 'FY B.Sc. IT')) matchedUserDoc = u;
        });
      } else if (
        cleanInput === 'SY.BSC.IT.15' ||
        cleanInput === 'SY.B.SC.IT.15' ||
        cleanInput === 'STU-SY-01'
      ) {
        snapshot.forEach(doc => {
          const u = doc.data();
          if (u.role === 'STUDENT' && (u.id === 'STU-SY-01' || u.academicYear === 'SY B.Sc. IT')) matchedUserDoc = u;
        });
      }
    }

    if (!matchedUserDoc || matchedUserDoc.status === 'INACTIVE') return null;

    const envAdminPasscode = (process.env.ADMIN_ACCESS_PASSCODE || '').trim();
    const matchesEnvAdminPasscode =
      matchedUserDoc.role === 'SUPER_ADMIN' &&
      Boolean(envAdminPasscode) &&
      passwordAttempt === envAdminPasscode;

    const primaryCheck = verifyPassword(passwordAttempt, matchedUserDoc.passwordHash);
    const legacyCheck =
      !primaryCheck.valid && typeof matchedUserDoc.password === 'string'
        ? verifyPassword(passwordAttempt, matchedUserDoc.password)
        : { valid: false, needsUpgrade: false };

    if (!matchesEnvAdminPasscode && !primaryCheck.valid && !legacyCheck.valid) {
      return null;
    }

    // Automatically upgrade legacy plaintext credentials to salted scrypt hashes
    if ((primaryCheck.needsUpgrade || legacyCheck.needsUpgrade) && matchedUserDoc.id) {
      try {
        const upgradedHash = hashPassword(passwordAttempt);
        await firestore.collection('users').doc(String(matchedUserDoc.id)).set(
          {
            ...matchedUserDoc,
            passwordHash: upgradedHash,
            password: null,
            updatedAt: new Date().toISOString()
          }
        );
      } catch (upgradeErr) {
        console.warn('Password hash upgrade deferred:', upgradeErr);
      }
    }

    const { passwordHash, password, ...userWithoutPass } = matchedUserDoc;
    return userWithoutPass as User;
  },

  async getUsers(): Promise<User[]> {
    const snapshot = await firestore.collection('users').get();
    const users: User[] = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      const { passwordHash, password, ...userWithoutPass } = data;
      users.push(userWithoutPass as User);
    });
    return users;
  },

  async getUserById(id: string): Promise<User | null> {
    if (!id) return null;
    const cleanId = id.trim().toUpperCase();
    const cleanIdLower = id.trim().toLowerCase();

    // 1. Direct document check
    const docRef = firestore.collection('users').doc(cleanId);
    const docSnap = await docRef.get();
    if (docSnap.exists) {
      const data = docSnap.data();
      if (data) {
        const { passwordHash, password, ...u } = data;
        return u as User;
      }
    }

    // 2. Query search across fields
    const snapshot = await firestore.collection('users').get();
    let found: any = null;
    snapshot.forEach(doc => {
      const u = doc.data();
      if (
        (u.id && u.id.toUpperCase() === cleanId) ||
        (u.studentId && u.studentId.toUpperCase() === cleanId) ||
        (u.teacherCode && u.teacherCode.toUpperCase() === cleanId) ||
        (u.principalCode && u.principalCode.toUpperCase() === cleanId) ||
        (u.adminCode && u.adminCode.toUpperCase() === cleanId) ||
        (u.email && u.email.toLowerCase() === cleanIdLower) ||
        (cleanId === 'PRINCIPAL.JES.BSCIT' && u.role === 'PRINCIPAL') ||
        (cleanId === 'ADMIN.JES.BSCIT' && u.role === 'SUPER_ADMIN') ||
        (cleanId === 'PROF.PATIL.BSCIT' && (u.id === 'TCH-01' || u.teacherCode === 'TCH-01')) ||
        (cleanId === 'TY.BSC.IT.8' && (u.id === 'STU-TY-01' || u.academicYear === 'TY B.Sc. IT')) ||
        (cleanId === 'FY.BSC.IT.30' && (u.id === 'STU-FY-01' || u.academicYear === 'FY B.Sc. IT')) ||
        (cleanId === 'SY.BSC.IT.15' && (u.id === 'STU-SY-01' || u.academicYear === 'SY B.Sc. IT'))
      ) {
        found = u;
      }
    });

    if (found) {
      const { passwordHash, password, ...u } = found;
      return u as User;
    }

    return null;
  },

  async registerStudent(data: {
    name: string;
    email: string;
    mobile: string;
    studentId: string;
    password: string;
    academicYear: string;
    division: string;
    rollNumber: number;
  }): Promise<User> {
    const cleanEmail = data.email.trim().toLowerCase();
    const cleanStudentId = data.studentId.trim().toUpperCase();

    // Check duplicate
    const snapshot = await firestore.collection('users').get();
    snapshot.forEach(doc => {
      const u = doc.data();
      if (u.email && u.email.toLowerCase() === cleanEmail) {
        throw new Error('A user with this Email ID already exists.');
      }
      if (u.studentId && u.studentId.toUpperCase() === cleanStudentId) {
        throw new Error('A student with this Student ID / PRN already exists.');
      }
    });

    const now = new Date().toISOString();
    const docId = cleanStudentId || `STU-${Date.now()}`;

    const userDoc = {
      id: docId,
      studentId: cleanStudentId,
      name: data.name.trim(),
      email: cleanEmail,
      mobile: data.mobile.trim(),
      academicYear: data.academicYear,
      division: data.division,
      rollNumber: data.rollNumber,
      role: 'STUDENT',
      passwordHash: hashPassword(data.password),
      status: 'ACTIVE',
      faceEnrolled: false,
      createdAt: now,
      updatedAt: now
    };

    await firestore.collection('users').doc(docId).set(removeUndefined(userDoc));

    const { passwordHash, ...returnedUser } = userDoc;
    return returnedUser as User;
  },

  async registerTeacher(data: {
    name: string;
    email: string;
    mobile: string;
    teacherId: string;
    password: string;
  }): Promise<User> {
    const cleanEmail = data.email.trim().toLowerCase();
    const cleanTeacherId = data.teacherId.trim().toUpperCase();

    // Check duplicate
    const snapshot = await firestore.collection('users').get();
    snapshot.forEach(doc => {
      const u = doc.data();
      if (u.email && u.email.toLowerCase() === cleanEmail) {
        throw new Error('A user with this Email ID already exists.');
      }
      if (u.teacherCode && u.teacherCode.toUpperCase() === cleanTeacherId) {
        throw new Error('A teacher with this Teacher ID / Code already exists.');
      }
    });

    const now = new Date().toISOString();
    const docId = cleanTeacherId || `TCH-${Date.now()}`;

    const userDoc = {
      id: docId,
      teacherCode: cleanTeacherId,
      name: data.name.trim(),
      email: cleanEmail,
      mobile: data.mobile.trim(),
      role: 'TEACHER',
      passwordHash: hashPassword(data.password),
      status: 'ACTIVE',
      faceEnrolled: false,
      createdAt: now,
      updatedAt: now
    };

    await firestore.collection('users').doc(docId).set(removeUndefined(userDoc));

    const { passwordHash, ...returnedUser } = userDoc;
    return returnedUser as User;
  },

  async addUser(userData: any): Promise<User> {
    const now = new Date().toISOString();
    const docId = userData.id || userData.studentId || userData.teacherCode || `USER-${Date.now()}`;
    const rawPassword = typeof userData.password === 'string' ? userData.password.trim() : '';
    if (!rawPassword || rawPassword.length < 6) {
      throw new Error('A password of at least 6 characters is required to create an account.');
    }

    const newDoc = {
      ...userData,
      id: docId,
      passwordHash: hashPassword(rawPassword),
      status: userData.status || 'ACTIVE',
      faceEnrolled: userData.faceEnrolled || false,
      createdAt: now,
      updatedAt: now
    };
    delete newDoc.password;

    await firestore.collection('users').doc(docId).set(removeUndefined(newDoc));

    const { passwordHash, ...returnedUser } = newDoc;
    return returnedUser as User;
  },

  async updateUser(id: string, updates: any): Promise<User> {
    const user = await this.getUserById(id);
    if (!user) throw new Error(`User with ID ${id} not found.`);

    const now = new Date().toISOString();
    const sanitizedUpdates = { ...updates };
    if (typeof sanitizedUpdates.password === 'string' && sanitizedUpdates.password.trim()) {
      if (sanitizedUpdates.password.trim().length < 6) {
        throw new Error('Password must be at least 6 characters long.');
      }
      sanitizedUpdates.passwordHash = hashPassword(sanitizedUpdates.password.trim());
    }
    delete sanitizedUpdates.password;

    const updatedData = {
      ...sanitizedUpdates,
      updatedAt: now
    };

    await firestore.collection('users').doc(user.id).update(removeUndefined(updatedData));

    const finalUser = await this.getUserById(user.id);
    return finalUser!;
  },

  async deleteUser(id: string): Promise<User> {
    const user = await this.getUserById(id);
    if (!user) throw new Error(`User with ID ${id} not found.`);

    const cleanId = id.trim().toUpperCase();
    const cleanIdLower = id.trim().toLowerCase();

    // 1. Direct document delete
    try {
      await firestore.collection('users').doc(id).delete();
    } catch (e) {}
    try {
      await firestore.collection('users').doc(user.id).delete();
    } catch (e) {}

    // 2. Comprehensive check to delete any matching documents in users collection
    const snapshot = await firestore.collection('users').get();
    for (const doc of snapshot.docs) {
      const u = doc.data();
      if (
        doc.id === id ||
        doc.id.toUpperCase() === cleanId ||
        doc.id === user.id ||
        (u.id && u.id.toUpperCase() === cleanId) ||
        (u.teacherCode && u.teacherCode.toUpperCase() === cleanId) ||
        (u.studentId && u.studentId.toUpperCase() === cleanId) ||
        (u.email && u.email.toLowerCase() === cleanIdLower)
      ) {
        await firestore.collection('users').doc(doc.id).delete();
      }
    }

    return user;
  },

  async deactivateUser(id: string): Promise<User> {
    return this.updateUser(id, { status: 'INACTIVE' });
  },

  async reactivateUser(id: string): Promise<User> {
    return this.updateUser(id, { status: 'ACTIVE' });
  },

  // --- ATTENDANCE SYSTEM ---
  async getAttendance(query?: {
    userId?: string;
    date?: string;
    academicYear?: AcademicYear;
    role?: string;
  }): Promise<AttendanceRecord[]> {
    let collectionRef: any = firestore.collection('attendance');
    const snapshot = await collectionRef.get();

    let records: AttendanceRecord[] = [];
    snapshot.forEach((doc: any) => {
      records.push(doc.data() as AttendanceRecord);
    });

    if (query?.userId) {
      records = records.filter(r => r.userId === query.userId);
    }
    if (query?.date) {
      records = records.filter(r => r.date === query.date);
    }
    if (query?.academicYear) {
      records = records.filter(r => r.academicYear === query.academicYear);
    }
    if (query?.role) {
      records = records.filter(r => r.userRole === query.role);
    }

    return records.sort((a, b) => new Date(b.date + 'T' + b.time).getTime() - new Date(a.date + 'T' + a.time).getTime());
  },

  async recordAttendance(data: Omit<AttendanceRecord, 'id'>): Promise<AttendanceRecord> {
    const id = `ATT-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newRecord: AttendanceRecord = {
      id,
      ...data,
      createdAt: data.createdAt || new Date().toISOString()
    };

    await firestore.collection('attendance').doc(id).set(removeUndefined(newRecord));
    return newRecord;
  },

  async recheckAttendance(
    attendanceId: string,
    teacherId: string,
    teacherName: string,
    newStatus: 'PRESENT' | 'ABSENT' | 'CHECKED_VALID' | 'CHECKED_INVALID',
    comments: string
  ): Promise<AttendanceRecord> {
    const docRef = firestore.collection('attendance').doc(attendanceId);
    const snap = await docRef.get();
    if (!snap.exists) throw new Error('Attendance record not found.');

    const oldRecord = snap.data() as AttendanceRecord;
    const oldStatus = oldRecord.status;

    await docRef.update({ status: newStatus });

    const logId = `LOG-${Date.now()}`;
    const log: AttendanceRecheckLog = {
      id: logId,
      attendanceId,
      studentId: oldRecord.userId,
      studentName: oldRecord.userName,
      academicYear: oldRecord.academicYear || 'TY B.Sc. IT',
      date: oldRecord.date,
      originalStatus: oldStatus,
      newStatus: newStatus,
      teacherId,
      teacherName,
      comments,
      timestamp: new Date().toISOString()
    };

    await firestore.collection('recheckLogs').doc(logId).set(removeUndefined(log));

    return {
      ...oldRecord,
      status: newStatus
    };
  },

  async getRecheckLogs(): Promise<AttendanceRecheckLog[]> {
    const snap = await firestore.collection('recheckLogs').get();
    const logs: AttendanceRecheckLog[] = [];
    snap.forEach(doc => logs.push(doc.data() as AttendanceRecheckLog));
    return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  },

  // --- SYLLABUS & SUBJECTS ---
  async getSubjects(query?: { academicYear?: AcademicYear; semester?: number }): Promise<Subject[]> {
    let subjects: Subject[] = [];
    try {
      const snap = await firestore.collection('subjects').get();
      snap.forEach(doc => subjects.push(doc.data() as Subject));
    } catch (e) {
      console.warn('Firestore getSubjects warning:', e);
    }

    if (subjects.length === 0) {
      try {
        const storePath = path.join(process.cwd(), 'data', 'cms_store.json');
        if (fs.existsSync(storePath)) {
          const store = JSON.parse(fs.readFileSync(storePath, 'utf8'));
          if (Array.isArray(store.subjects) && store.subjects.length > 0) {
            subjects = store.subjects;
          }
        }
      } catch (err) {
        console.error('Local store getSubjects error:', err);
      }
      if (subjects.length === 0) {
        subjects = [...OFFICIAL_THEORY_SUBJECTS];
      }
    }

    if (query?.academicYear) {
      const q = String(query.academicYear).trim().toUpperCase();
      subjects = subjects.filter(s => {
        const sYear = (s.academicYear || '').toUpperCase();
        return sYear === q ||
          (q.startsWith('TY') && sYear.startsWith('TY')) ||
          (q.startsWith('SY') && sYear.startsWith('SY')) ||
          (q.startsWith('FY') && sYear.startsWith('FY'));
      });
    }
    if (query?.semester !== undefined && query?.semester !== null) {
      subjects = subjects.filter(s => Number(s.semester) === Number(query.semester));
    }

    // Exclude practical-only, project, and OJT courses from theory curriculum
    subjects = subjects.filter(s => {
      const cat = (s.category || '').toUpperCase();
      const nameLower = (s.name || '').trim().toLowerCase();
      const codeLower = (s.code || '').trim().toLowerCase();
      return (
        cat !== 'PRACTICAL' &&
        cat !== 'PROJECT' &&
        cat !== 'OJT' &&
        !nameLower.startsWith('practical') &&
        !codeLower.endsWith('_pr') &&
        !codeLower.endsWith('vscp') &&
        !codeLower.endsWith('mjp') &&
        !codeLower.endsWith('itp') &&
        !codeLower.endsWith('fp') &&
        !codeLower.endsWith('ojt')
      );
    });

    const catOrder: Record<string, number> = {
      MAJOR: 1,
      VSC: 2,
      MINOR: 3,
      'GE/OE': 4,
      OPEN_ELECTIVE: 4,
      SEC: 5,
      IKS: 6
    };

    subjects.sort((a, b) => {
      const semDiff = Number(a.semester || 0) - Number(b.semester || 0);
      if (semDiff !== 0) return semDiff;
      const catDiff = (catOrder[a.category || ''] || 99) - (catOrder[b.category || ''] || 99);
      if (catDiff !== 0) return catDiff;
      const codeDiff = (a.code || '').localeCompare(b.code || '');
      if (codeDiff !== 0) return codeDiff;
      return (a.id || '').localeCompare(b.id || '');
    });

    return subjects;
  },

  async addSubject(data: Omit<Subject, 'id'>): Promise<Subject> {
    const id = `sub-${Date.now()}`;
    const newSubject: Subject = {
      id,
      ...data
    };
    await firestore.collection('subjects').doc(id).set(removeUndefined(newSubject));
    return newSubject;
  },

  async updateSubject(id: string, updates: Partial<Subject>): Promise<Subject> {
    const docRef = firestore.collection('subjects').doc(id);
    await docRef.update(removeUndefined(updates));
    const snap = await docRef.get();
    return snap.data() as Subject;
  },

  async deleteSubject(id: string): Promise<void> {
    await firestore.collection('subjects').doc(id).delete();
  },

  async getChapters(subjectId?: string): Promise<Chapter[]> {
    let chapters: Chapter[] = [];
    try {
      const snap = await firestore.collection('chapters').get();
      snap.forEach(doc => chapters.push(doc.data() as Chapter));
    } catch (e) {
      console.warn('Firestore getChapters warning:', e);
    }

    if (chapters.length === 0) {
      try {
        const storePath = path.join(process.cwd(), 'data', 'cms_store.json');
        if (fs.existsSync(storePath)) {
          const store = JSON.parse(fs.readFileSync(storePath, 'utf8'));
          if (Array.isArray(store.chapters) && store.chapters.length > 0) {
            chapters = store.chapters;
          }
        }
      } catch (err) {
        console.error('Local store getChapters error:', err);
      }
      if (chapters.length === 0) {
        chapters = [...OFFICIAL_CHAPTERS];
      }
    }

    if (subjectId) {
      chapters = chapters.filter(c => c.subjectId === subjectId);
    }

    chapters.sort((a, b) => {
      const subDiff = (a.subjectId || '').localeCompare(b.subjectId || '');
      if (subDiff !== 0 && !subjectId) return subDiff;
      return Number(a.chapterNumber || 0) - Number(b.chapterNumber || 0);
    });

    return chapters;
  },

  async addChapter(data: Omit<Chapter, 'id'>): Promise<Chapter> {
    const id = `chap-${Date.now()}`;
    const newChap: Chapter = {
      id,
      ...data
    };
    await firestore.collection('chapters').doc(id).set(removeUndefined(newChap));
    return newChap;
  },

  async updateChapter(id: string, updates: Partial<Chapter>): Promise<Chapter> {
    const docRef = firestore.collection('chapters').doc(id);
    await docRef.update(removeUndefined(updates));
    const snap = await docRef.get();
    return snap.data() as Chapter;
  },

  async deleteChapter(id: string): Promise<void> {
    await firestore.collection('chapters').doc(id).delete();
  },

  async getSyllabusVersions(academicYear?: AcademicYear): Promise<SyllabusVersion[]> {
    const snap = await firestore.collection('syllabusVersions').get();
    let versions: SyllabusVersion[] = [];
    snap.forEach(doc => versions.push(doc.data() as SyllabusVersion));

    if (academicYear) {
      const q = String(academicYear).trim().toUpperCase();
      versions = versions.filter(v => {
        const vYear = (v.academicYear || '').toUpperCase();
        return vYear === q ||
          (q.startsWith('TY') && vYear.startsWith('TY')) ||
          (q.startsWith('SY') && vYear.startsWith('SY')) ||
          (q.startsWith('FY') && vYear.startsWith('FY'));
      });
    }

    return versions;
  },

  async addSyllabusVersion(data: Omit<SyllabusVersion, 'id'>): Promise<SyllabusVersion> {
    const id = `syl-ver-${Date.now()}`;
    const newVer: SyllabusVersion = {
      id,
      ...data
    };
    await firestore.collection('syllabusVersions').doc(id).set(removeUndefined(newVer));
    return newVer;
  },

  async activateSyllabusVersion(id: string): Promise<SyllabusVersion> {
    const docRef = firestore.collection('syllabusVersions').doc(id);
    const snap = await docRef.get();
    if (!snap.exists) throw new Error('Syllabus version not found.');

    const target = snap.data() as SyllabusVersion;

    // Deactivate others for same academic year
    const all = await this.getSyllabusVersions(target.academicYear);
    for (const v of all) {
      await firestore.collection('syllabusVersions').doc(v.id).update({
        status: v.id === id ? 'ACTIVE' : 'ARCHIVED'
      });
    }

    const updated = await docRef.get();
    return updated.data() as SyllabusVersion;
  },

  async getSyllabusDocs(academicYear?: AcademicYear, academicLevel?: string, semester?: number): Promise<SyllabusDocument[]> {
    const snap = await firestore.collection('syllabusDocs').get();
    let docs: SyllabusDocument[] = [];
    snap.forEach(doc => docs.push(doc.data() as SyllabusDocument));

    if (academicLevel) {
      const lvl = academicLevel.trim().toUpperCase();
      docs = docs.filter(d => {
        const dLvl = (d.academicLevel || (d.academicYear?.startsWith('FY') ? 'FY' : d.academicYear?.startsWith('SY') ? 'SY' : 'TY')).toUpperCase();
        return dLvl === lvl;
      });
    }

    if (academicYear) {
      const q = String(academicYear).trim().toUpperCase();
      docs = docs.filter(d => {
        const dYear = (d.academicYear || '').toUpperCase();
        return dYear === q ||
          (q.startsWith('TY') && dYear.startsWith('TY')) ||
          (q.startsWith('SY') && dYear.startsWith('SY')) ||
          (q.startsWith('FY') && dYear.startsWith('FY'));
      });
    }

    if (semester !== undefined && semester !== null && !isNaN(semester)) {
      docs = docs.filter(d => {
        if (d.semester === semester) return true;
        if (Array.isArray(d.semesters) && d.semesters.includes(Number(semester))) return true;
        return false;
      });
    }

    return docs;
  },

  async getSyllabusDocById(id: string): Promise<SyllabusDocument | null> {
    if (!id) return null;
    const docRef = firestore.collection('syllabusDocs').doc(id);
    const snap = await docRef.get();
    if (snap.exists && snap.data()) {
      return snap.data() as SyllabusDocument;
    }
    const all = await this.getSyllabusDocs();
    return all.find(d => d.id === id) || null;
  },

  async addSyllabusDoc(data: Omit<SyllabusDocument, 'id' | 'uploadDate'>): Promise<SyllabusDocument> {
    const id = `SYL-${Date.now()}`;
    const newDoc: SyllabusDocument = {
      id,
      ...data,
      uploadDate: new Date().toISOString()
    };
    await firestore.collection('syllabusDocs').doc(id).set(removeUndefined(newDoc));
    return newDoc;
  },

  async updateSyllabusDoc(id: string, updates: Partial<SyllabusDocument>): Promise<SyllabusDocument> {
    const existing = await this.getSyllabusDocById(id);
    if (!existing) throw new Error('Syllabus document not found.');
    const updated: SyllabusDocument = {
      ...existing,
      ...updates
    };
    await firestore.collection('syllabusDocs').doc(id).set(removeUndefined(updated));
    return updated;
  },

  async deleteSyllabusDoc(id: string): Promise<boolean> {
    await firestore.collection('syllabusDocs').doc(id).delete();
    return true;
  },

  // --- EDUCATIONAL VIDEOS ---
  async getVideos(academicYear?: AcademicYear): Promise<EducationalVideo[]> {
    const snap = await firestore.collection('videos').get();
    let videos: EducationalVideo[] = [];
    snap.forEach(doc => videos.push(doc.data() as EducationalVideo));

    if (academicYear) {
      const q = String(academicYear).trim().toUpperCase();
      videos = videos.filter(v => {
        const vYear = (v.academicYear || '').toUpperCase();
        return vYear === q ||
          (q.startsWith('TY') && vYear.startsWith('TY')) ||
          (q.startsWith('SY') && vYear.startsWith('SY')) ||
          (q.startsWith('FY') && vYear.startsWith('FY'));
      });
    }

    return videos;
  },

  async addVideo(data: Omit<EducationalVideo, 'id' | 'createdAt'>): Promise<EducationalVideo> {
    const id = `VID-${Date.now()}`;
    const newVid: EducationalVideo = {
      id,
      ...data,
      createdAt: new Date().toISOString()
    };
    await firestore.collection('videos').doc(id).set(removeUndefined(newVid));
    return newVid;
  },

  async deleteVideo(id: string): Promise<void> {
    try {
      await firestore.collection('videos').doc(id).delete();
    } catch (e) {}
    const snap = await firestore.collection('videos').get();
    for (const doc of snap.docs) {
      const data = doc.data();
      if (doc.id === id || data.id === id) {
        await firestore.collection('videos').doc(doc.id).delete();
      }
    }
  },

  // --- NOTICES & NOTIFICATIONS ---
  async getNotices(audience?: string): Promise<Notice[]> {
    const snap = await firestore.collection('notices').get();
    let notices: Notice[] = [];
    snap.forEach(doc => notices.push(doc.data() as Notice));

    if (audience && audience !== 'ALL') {
      notices = notices.filter(n => {
        if (n.targetAudience === 'ALL') return true;
        if (n.targetAudience === audience) return true;
        if ((audience === 'TEACHER' || audience === 'TEACHERS') && n.targetAudience === 'TEACHERS') return true;
        if (n.targetAudience.startsWith(audience)) return true;
        return false;
      });
    }

    return notices.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async addNotice(data: Omit<Notice, 'id' | 'createdAt' | 'emailSentCount'>): Promise<Notice> {
    const id = `NOT-${Date.now()}`;

    // Get count of recipient users for email metric
    const users = await this.getUsers();
    let targetUsers = users.filter(u => u.status === 'ACTIVE');
    if (data.targetAudience !== 'ALL') {
      targetUsers = targetUsers.filter(u => {
        if (u.role === data.targetAudience) return true;
        if (data.targetAudience === 'TEACHERS' && u.role === 'TEACHER') return true;
        if (data.targetAudience === 'FY' && u.academicYear?.includes('FY')) return true;
        if (data.targetAudience === 'SY' && u.academicYear?.includes('SY')) return true;
        if (data.targetAudience === 'TY' && u.academicYear?.includes('TY')) return true;
        if (u.academicYear === data.targetAudience) return true;
        return false;
      });
    }

    const newNotice: Notice = {
      id,
      ...data,
      createdAt: new Date().toISOString(),
      emailSentCount: targetUsers.length
    };

    await firestore.collection('notices').doc(id).set(removeUndefined(newNotice));

    // Also trigger notifications for recipients
    for (const u of targetUsers) {
      const notifId = `NTF-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
      const notif: NotificationItem = {
        id: notifId,
        targetUserId: u.id,
        targetRole: u.role,
        title: `Official Notice: ${data.title}`,
        message: data.content.length > 100 ? data.content.substring(0, 100) + '...' : data.content,
        type: 'NOTICE',
        read: false,
        createdAt: new Date().toISOString()
      };
      await firestore.collection('notifications').doc(notifId).set(removeUndefined(notif));
    }

    return newNotice;
  },

  async deleteNotice(id: string): Promise<void> {
    try {
      await firestore.collection('notices').doc(id).delete();
    } catch (e) {}
    const snap = await firestore.collection('notices').get();
    for (const doc of snap.docs) {
      const data = doc.data();
      if (doc.id === id || data.id === id) {
        await firestore.collection('notices').doc(doc.id).delete();
      }
    }
  },

  async getNotifications(userId?: string, role?: string): Promise<NotificationItem[]> {
    const snap = await firestore.collection('notifications').get();
    let items: NotificationItem[] = [];
    snap.forEach(doc => items.push(doc.data() as NotificationItem));

    if (userId) {
      items = items.filter(n => n.targetUserId === userId || n.targetRole === role || n.targetRole === 'ALL');
    }

    return items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async markNotificationRead(id: string): Promise<void> {
    await firestore.collection('notifications').doc(id).update({ read: true });
  },

  // --- AI CHAT SESSIONS & MESSAGES ---
  async getChatSessions(studentId: string): Promise<AIChatSession[]> {
    const snap = await firestore.collection('chatSessions').get();
    let sessions: AIChatSession[] = [];
    snap.forEach(doc => {
      const s = doc.data() as AIChatSession;
      if (s.studentId === studentId) {
        sessions.push(s);
      }
    });

    return sessions.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  },

  async getChatMessages(sessionId: string): Promise<AIChatMessage[]> {
    const snap = await firestore.collection('chatMessages').get();
    let msgs: AIChatMessage[] = [];
    snap.forEach(doc => {
      const m = doc.data() as AIChatMessage;
      if (m.sessionId === sessionId) {
        msgs.push(m);
      }
    });

    return msgs.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  },

  async createChatSession(studentId: string, studentName: string, academicYear: AcademicYear, title: string): Promise<AIChatSession> {
    const id = `SESS-${Date.now()}`;
    const now = new Date().toISOString();
    const session: AIChatSession = {
      id,
      studentId,
      studentName,
      academicYear,
      title,
      createdAt: now,
      updatedAt: now
    };

    await firestore.collection('chatSessions').doc(id).set(removeUndefined(session));
    return session;
  },

  async addChatMessage(data: Omit<AIChatMessage, 'id' | 'timestamp'>): Promise<AIChatMessage> {
    const id = `MSG-${Date.now()}`;
    const now = new Date().toISOString();
    const msg: AIChatMessage = {
      id,
      ...data,
      timestamp: now
    };

    await firestore.collection('chatMessages').doc(id).set(removeUndefined(msg));

    // Update session timestamp
    await firestore.collection('chatSessions').doc(data.sessionId).update({
      updatedAt: now
    });

    return msg;
  },

  // --- COLLEGE SETTINGS ---
  async getCollegeSettings(): Promise<CollegeSettings> {
    const docRef = firestore.collection('settings').doc('college_settings');
    const snap = await docRef.get();
    if (!snap.exists) {
      await docRef.set(defaultSettings);
      return defaultSettings;
    }
    return {
      ...defaultSettings,
      ...(snap.data() as Partial<CollegeSettings>)
    };
  },

  async updateCollegeSettings(updates: Partial<CollegeSettings>): Promise<CollegeSettings> {
    const docRef = firestore.collection('settings').doc('college_settings');
    await docRef.set(removeUndefined(updates), { merge: true });
    const snap = await docRef.get();
    return snap.data() as CollegeSettings;
  },

  // --- AUDIT & EMAIL LOGS ---
  async logAudit(
    actorId: string,
    actorName: string,
    actorRole: string,
    action: string,
    details: string,
    ipAddress?: string
  ): Promise<AuditLog> {
    const id = `AUD-${Date.now()}`;
    const log: AuditLog = {
      id,
      userId: actorId,
      userName: actorName,
      userRole: actorRole as UserRole,
      action,
      details,
      ipAddress: ipAddress || '127.0.0.1',
      timestamp: new Date().toISOString()
    };

    await firestore.collection('auditLogs').doc(id).set(removeUndefined(log));
    return log;
  },

  async getAuditLogs(): Promise<AuditLog[]> {
    const snap = await firestore.collection('auditLogs').get();
    const logs: AuditLog[] = [];
    snap.forEach(doc => logs.push(doc.data() as AuditLog));
    return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  },

  async getEmailLogs(): Promise<EmailLog[]> {
    const snap = await firestore.collection('emailLogs').get();
    const logs: EmailLog[] = [];
    snap.forEach(doc => logs.push(doc.data() as EmailLog));
    return logs.sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime());
  },

  async recordEmailLog(log: Omit<EmailLog, 'id'>): Promise<EmailLog> {
    const id = `EML-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const fullLog: EmailLog = {
      id,
      ...log
    };
    await firestore.collection('emailLogs').doc(id).set(removeUndefined(fullLog));
    return fullLog;
  }
};
