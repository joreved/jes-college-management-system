export type UserRole = 'STUDENT' | 'TEACHER' | 'PRINCIPAL' | 'SUPER_ADMIN';

export type AcademicYear = 'FY B.Sc. IT' | 'SY B.Sc. IT' | 'TY B.Sc. IT';

export type ImplementationAcademicYear = '2024-2025' | '2025-2026' | '2026-2027';

export interface SyllabusTopic {
  code?: string;
  title: string;
  subtopics: string[];
}

export interface User {
  id: string; // Unique User ID (e.g. PRN or TY.BSC.IT.8)
  name: string;
  role: UserRole;
  email: string;
  mobile: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  academicYear?: AcademicYear; // For students
  studentId?: string; // Student ID / PRN
  division?: string; // Division e.g. 'A', 'B'
  rollNumber?: number; // For students
  teacherCode?: string; // For teachers
  faceEnrolled: boolean;
  faceEmbedding?: string; // Facial features/embedding string for liveness matching
  createdAt: string;
  updatedAt: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  academicYear?: AcademicYear;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM:SS
  status: 'PRESENT' | 'ABSENT' | 'CHECKED_VALID' | 'CHECKED_INVALID';
  latitude: number;
  longitude: number;
  distanceFromCollegeMeters: number;
  faceMatchScore: number;
  verifiedByTeacher?: string; // Teacher code if rechecked
  teacherComments?: string;
  recheckTimestamp?: string;
  isSunday: boolean;
  createdAt: string;
}

export interface AttendanceRecheckLog {
  id: string;
  attendanceId: string;
  studentId: string;
  studentName: string;
  academicYear: AcademicYear;
  date: string;
  originalStatus: string;
  newStatus: string;
  teacherId: string;
  teacherName: string;
  comments: string;
  timestamp: string;
}

export interface TeachingScheme {
  lecturesPerWeek?: number;
  practicalsPerWeek?: number;
  credits?: number;
}

export interface ExaminationScheme {
  internalMarks?: number;
  externalMarks?: number;
  totalMarks?: number;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  academicYear: AcademicYear;
  semester: number;
  description: string;
  credits?: number;
  category?: 'MAJOR' | 'MINOR' | 'PRACTICAL' | 'PROJECT' | 'ELECTIVE' | string;
  prerequisites?: string[];
  courseObjectives?: string[];
  courseOutcomes?: string[];
  teachingScheme?: TeachingScheme;
  examinationScheme?: ExaminationScheme;
  referenceBooks?: string[];
  onlineMaterial?: string[];
  isElective?: boolean;
  electiveGroup?: string;
  electiveChoiceLabel?: string;
  courseType?: string;
  implementationYear?: ImplementationAcademicYear;
  syllabusPageRef?: string;
  version?: string;
  academicYearPattern?: string; // e.g. "2026-2027"
  isActive?: boolean;
}

export interface Chapter {
  id: string;
  subjectId: string;
  chapterNumber: number;
  unitLabel?: string;
  title: string;
  hours?: string;
  topics?: SyllabusTopic[];
  subtopics: string[];
  unitObjective?: string;
  estimatedHours?: number;
}

export interface SyllabusDocument {
  id: string;
  academicYear: AcademicYear;
  academicLevel?: 'FY' | 'SY' | 'TY';
  academicYearSession?: string;
  semesters?: number[];
  semester?: number;
  title: string;
  fileName: string;
  fileSize: string;
  uploadDate: string;
  uploadedBy?: string;
  subjectsCount: number;
  pdfUrl?: string;
  storagePath?: string;
  university?: string;
  version?: string;
  status?: 'ACTIVE' | 'ARCHIVED';
  pageCount?: number;
}

export interface SyllabusVersion {
  id: string;
  academicYear: AcademicYear;
  program: string;
  university: string;
  academicYearPattern: string; // e.g. "2026-2027"
  version: string; // e.g. "1.0"
  status: 'ACTIVE' | 'ARCHIVED' | 'DRAFT';
  pdfUrl?: string;
  fileName?: string;
  fileSize?: string;
  uploadedAt: string;
  updatedAt: string;
}

export interface EducationalVideo {
  id: string;
  title: string;
  description: string;
  url: string;
  academicYear: AcademicYear;
  subjectName: string;
  chapterTitle: string;
  addedBy: string;
  createdAt: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  targetAudience: 'ALL' | 'FY' | 'SY' | 'TY' | 'TEACHERS';
  publishedBy: string;
  publisherRole: string;
  createdAt: string;
  emailSentCount?: number;
}

export interface NotificationItem {
  id: string;
  targetUserId?: string; // if null, for target role or public
  targetRole?: UserRole | 'ALL';
  title: string;
  message: string;
  type: 'NOTICE' | 'ATTENDANCE' | 'SYSTEM' | 'RECHECK';
  read: boolean;
  createdAt: string;
}

export interface AIChatMessage {
  id: string;
  sessionId: string;
  sender: 'STUDENT' | 'AI';
  text: string;
  subjectContext?: string;
  timestamp: string;
}

export interface AIChatSession {
  id: string;
  studentId: string;
  studentName: string;
  academicYear: AcademicYear;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface CollegeSettings {
  collegeName: string;
  courseName: string;
  code: string;
  latitude: number;
  longitude: number;
  allowedRadiusMeters: number;
  disableSundayAttendance: boolean;
  geminiEnabled: boolean;
  geminiModel: string;
  systemInstruction: string;
  aiRateLimitPerDay: number;
  address: string;
  contactEmail: string;
  contactPhone: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  details: string;
  ipAddress?: string;
  timestamp: string;
}

export interface EmailLog {
  id: string;
  recipientEmail: string;
  recipientName: string;
  subject: string;
  noticeTitle: string;
  sentAt: string;
  status: 'DELIVERED' | 'QUEUED' | 'FAILED';
}
