import {
  User,
  AttendanceRecord,
  AttendanceRecheckLog,
  Subject,
  Chapter,
  SyllabusDocument,
  SyllabusVersion,
  EducationalVideo,
  Notice,
  NotificationItem,
  AIChatSession,
  AIChatMessage,
  CollegeSettings,
  AuditLog,
  EmailLog,
  UserRole,
  AcademicYear
} from '../types';

const API_BASE = '/api';

// In-memory session token only (never persisted in localStorage or sessionStorage)
let inMemoryAuthToken: string | null = null;

function apiFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers || {});
  headers.set('X-Requested-With', 'XMLHttpRequest');
  if (inMemoryAuthToken && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${inMemoryAuthToken}`);
  }
  return fetch(input, {
    ...init,
    headers,
    credentials: 'include'
  });
}

async function handleResponse<T>(res: Response): Promise<T> {
  const text = await res.text();
  const isHtmlResponse = /<!doctype\s+html|<html[\s>]/i.test(text || '');
  let data: any = {};
  if (text && text.trim().length > 0 && !isHtmlResponse) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }
  if (!res.ok) {
    let errText =
      (isHtmlResponse ? '' : data.error || data.message) ||
      `Request failed with status ${res.status}`;
    if (res.status === 503 || /503|UNAVAILABLE|high demand/i.test(errText)) {
      errText = 'AI service is temporarily unavailable. Please try again shortly.';
    } else if (res.status === 502 || res.status === 504 || isHtmlResponse) {
      errText = `Server is temporarily unavailable (${res.status}). Please try again shortly.`;
    }
    throw new Error(errText);
  }
  return data as T;
}

export const api = {
  getAuthToken(): string | null {
    return inMemoryAuthToken;
  },

  setAuthToken(token: string | null) {
    inMemoryAuthToken = token;
  },

  // Auth
  async getSession() {
    const res = await apiFetch(`${API_BASE}/auth/me`);
    if (!res.ok) return null;
    const data = await handleResponse<{ user: User; token?: string }>(res);
    if (data?.token) {
      inMemoryAuthToken = data.token;
    }
    return data.user;
  },

  async login(userId: string, password: string, expectedRole?: UserRole) {
    const res = await apiFetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, password, expectedRole })
    });
    const data = await handleResponse<{ success: boolean; user: User; token?: string }>(res);
    if (data?.token) {
      inMemoryAuthToken = data.token;
    }
    return data;
  },

  async registerStudent(data: {
    name: string;
    email: string;
    mobile: string;
    studentId: string;
    password: string;
    confirmPassword: string;
    academicYear: AcademicYear;
    division: string;
    rollNumber: number;
  }) {
    const res = await apiFetch(`${API_BASE}/auth/register-student`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<{ success: boolean; message: string; user: User }>(res);
  },

  async registerTeacher(data: {
    name: string;
    email: string;
    mobile: string;
    teacherId: string;
    password: string;
    confirmPassword: string;
  }) {
    const res = await apiFetch(`${API_BASE}/auth/register-teacher`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<{ success: boolean; message: string; user: User }>(res);
  },

  async logout(userId: string) {
    try {
      const res = await apiFetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
        keepalive: true
      });
      inMemoryAuthToken = null;
      if (!res.ok) {
        return { success: true };
      }
      return await handleResponse<{ success: boolean }>(res);
    } catch {
      inMemoryAuthToken = null;
      return { success: true };
    }
  },

  async openProtectedPdf(url: string, fileName?: string, download = false) {
    const res = await apiFetch(url);
    if (!res.ok) {
      throw new Error(`Unable to fetch PDF (${res.status}).`);
    }
    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    if (download) {
      link.download = fileName || 'official-syllabus.pdf';
    } else {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
  },

  // Users
  async getUsers() {
    const res = await apiFetch(`${API_BASE}/users`);
    return handleResponse<User[]>(res);
  },

  async createUser(userData: any, actor: { id: string; name: string; role: string }) {
    const res = await apiFetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...userData, actorId: actor.id, actorName: actor.name, actorRole: actor.role })
    });
    return handleResponse<User>(res);
  },

  async updateUser(id: string, updates: any, actor: { id: string; name: string; role: string }) {
    const res = await apiFetch(`${API_BASE}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...updates, actorId: actor.id, actorName: actor.name, actorRole: actor.role })
    });
    return handleResponse<User>(res);
  },

  async deleteUser(id: string, actor: { id: string; name: string; role: string }) {
    const res = await apiFetch(`${API_BASE}/users/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ actorId: actor.id, actorName: actor.name, actorRole: actor.role })
    });
    return handleResponse<{ message: string; user: User }>(res);
  },

  async deactivateUser(id: string, actor: { id: string; name: string; role: string }) {
    const res = await apiFetch(`${API_BASE}/users/${id}/deactivate`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ actorId: actor.id, actorName: actor.name, actorRole: actor.role })
    });
    return handleResponse<{ message: string; user: User }>(res);
  },

  async reactivateUser(id: string, actor: { id: string; name: string; role: string }) {
    const res = await apiFetch(`${API_BASE}/users/${id}/reactivate`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ actorId: actor.id, actorName: actor.name, actorRole: actor.role })
    });
    return handleResponse<{ message: string; user: User }>(res);
  },

  // Attendance
  async getAttendance(filters?: { userId?: string; date?: string; academicYear?: AcademicYear; role?: string }) {
    const query = new URLSearchParams(filters as any).toString();
    const res = await apiFetch(`${API_BASE}/attendance?${query}`);
    return handleResponse<AttendanceRecord[]>(res);
  },

  async markAttendance(data: { userId: string; capturedImageData: string; latitude: number; longitude: number }) {
    const res = await apiFetch(`${API_BASE}/attendance/mark`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<{ success: boolean; message: string; record: AttendanceRecord }>(res);
  },

  async recheckAttendance(data: { attendanceId: string; teacherId: string; teacherName: string; newStatus: string; comments: string }) {
    const res = await apiFetch(`${API_BASE}/attendance/recheck`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<{ success: boolean; message: string; data: any }>(res);
  },

  async getRecheckLogs() {
    const res = await apiFetch(`${API_BASE}/attendance/recheck-logs`);
    return handleResponse<AttendanceRecheckLog[]>(res);
  },

  // Syllabus & Subjects
  async getSubjects(academicYear?: AcademicYear, semester?: number) {
    const params = new URLSearchParams();
    if (academicYear) params.append('academicYear', academicYear);
    if (semester) params.append('semester', semester.toString());
    const res = await apiFetch(`${API_BASE}/subjects?${params.toString()}`);
    return handleResponse<Subject[]>(res);
  },

  async createSubject(subjectData: Partial<Subject>) {
    const res = await apiFetch(`${API_BASE}/subjects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(subjectData)
    });
    return handleResponse<Subject>(res);
  },

  async updateSubject(id: string, updates: Partial<Subject>) {
    const res = await apiFetch(`${API_BASE}/subjects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return handleResponse<Subject>(res);
  },

  async deleteSubject(id: string) {
    const res = await apiFetch(`${API_BASE}/subjects/${id}`, { method: 'DELETE' });
    return handleResponse<{ success: boolean }>(res);
  },

  async getChapters(subjectId?: string) {
    const query = subjectId ? `?subjectId=${encodeURIComponent(subjectId)}` : '';
    const res = await apiFetch(`${API_BASE}/chapters${query}`);
    return handleResponse<Chapter[]>(res);
  },

  async createChapter(chapterData: Partial<Chapter>) {
    const res = await apiFetch(`${API_BASE}/chapters`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(chapterData)
    });
    return handleResponse<Chapter>(res);
  },

  async updateChapter(id: string, updates: Partial<Chapter>) {
    const res = await apiFetch(`${API_BASE}/chapters/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return handleResponse<Chapter>(res);
  },

  async deleteChapter(id: string) {
    const res = await apiFetch(`${API_BASE}/chapters/${id}`, { method: 'DELETE' });
    return handleResponse<{ success: boolean }>(res);
  },

  async getSyllabusVersions(academicYear?: AcademicYear) {
    const query = academicYear ? `?academicYear=${encodeURIComponent(academicYear)}` : '';
    const res = await apiFetch(`${API_BASE}/syllabus-versions${query}`);
    return handleResponse<SyllabusVersion[]>(res);
  },

  async createSyllabusVersion(versionData: Partial<SyllabusVersion>) {
    const res = await apiFetch(`${API_BASE}/syllabus-versions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(versionData)
    });
    return handleResponse<SyllabusVersion>(res);
  },

  async activateSyllabusVersion(id: string) {
    const res = await apiFetch(`${API_BASE}/syllabus-versions/${id}/activate`, { method: 'POST' });
    return handleResponse<SyllabusVersion>(res);
  },

  async getSyllabusDocs(
    academicYear?: AcademicYear,
    academicLevel?: string,
    semester?: number,
    userContext?: { role?: string; academicYear?: string }
  ) {
    const params = new URLSearchParams();
    if (academicYear) params.append('academicYear', academicYear);
    if (academicLevel) params.append('academicLevel', academicLevel);
    if (semester !== undefined && semester !== null) params.append('semester', String(semester));

    const headers: Record<string, string> = {};
    if (userContext?.role) headers['x-user-role'] = userContext.role;
    if (userContext?.academicYear) headers['x-user-academic-year'] = userContext.academicYear;

    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await apiFetch(`${API_BASE}/syllabus-docs${query}`, { headers });
    return handleResponse<SyllabusDocument[]>(res);
  },

  async uploadSyllabusPdf(formData: FormData) {
    const res = await apiFetch(`${API_BASE}/syllabus-docs/upload`, {
      method: 'POST',
      body: formData // multipart/form-data
    });
    return handleResponse<SyllabusDocument>(res);
  },

  async deleteSyllabusDoc(id: string, actor: { id: string; name: string; role: string }) {
    const res = await apiFetch(`${API_BASE}/syllabus-docs/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ actorId: actor.id, actorName: actor.name, actorRole: actor.role })
    });
    return handleResponse<{ success: boolean; message: string }>(res);
  },

  async uploadSyllabusDoc(data: any, actor: { id: string; name: string; role: string }) {
    const res = await apiFetch(`${API_BASE}/syllabus-docs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, actorId: actor.id, actorName: actor.name, actorRole: actor.role })
    });
    return handleResponse<SyllabusDocument>(res);
  },

  // Videos
  async getVideos(academicYear?: AcademicYear) {
    const query = academicYear ? `?academicYear=${encodeURIComponent(academicYear)}` : '';
    const res = await apiFetch(`${API_BASE}/videos${query}`);
    return handleResponse<EducationalVideo[]>(res);
  },

  async addVideo(data: any) {
    const res = await apiFetch(`${API_BASE}/videos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<EducationalVideo>(res);
  },

  async deleteVideo(id: string) {
    const res = await apiFetch(`${API_BASE}/videos/${id}`, { method: 'DELETE' });
    return handleResponse<{ message: string }>(res);
  },

  // Notices & Notifications
  async getNotices(audience?: string) {
    const query = audience ? `?audience=${encodeURIComponent(audience)}` : '';
    const res = await apiFetch(`${API_BASE}/notices${query}`);
    return handleResponse<Notice[]>(res);
  },

  async createNotice(data: any, actor: { id: string; name: string; role: string }) {
    const res = await apiFetch(`${API_BASE}/notices`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, actorId: actor.id })
    });
    return handleResponse<Notice>(res);
  },

  async deleteNotice(id: string, actor?: { id: string; name: string; role: string }) {
    const res = await apiFetch(`${API_BASE}/notices/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(actor ? { actorId: actor.id, actorName: actor.name, actorRole: actor.role } : {})
    });
    return handleResponse<{ message: string }>(res);
  },

  async getNotifications(userId?: string, role?: string) {
    try {
      const params = new URLSearchParams();
      if (userId) params.append('userId', userId);
      if (role) params.append('role', role);
      const res = await apiFetch(`${API_BASE}/notifications?${params.toString()}`);
      if (!res.ok) return [];
      return await handleResponse<NotificationItem[]>(res);
    } catch {
      return [];
    }
  },

  async markNotificationRead(id: string) {
    const res = await apiFetch(`${API_BASE}/notifications/${id}/read`, { method: 'PUT' });
    return handleResponse<{ success: boolean }>(res);
  },

  // AI Chat
  async getChatSessions(studentId: string) {
    const res = await apiFetch(`${API_BASE}/ai/sessions?studentId=${encodeURIComponent(studentId)}`);
    return handleResponse<AIChatSession[]>(res);
  },

  async getChatMessages(sessionId: string) {
    const res = await apiFetch(`${API_BASE}/ai/sessions/${sessionId}/messages`);
    return handleResponse<AIChatMessage[]>(res);
  },

  async sendChatMessage(data: {
    studentId: string;
    sessionId?: string;
    question: string;
    implementationYear?: string;
    academicYear?: AcademicYear;
    semester?: number;
    subjectId?: string;
    subjectCode?: string;
    subjectName?: string;
    chapterId?: string;
    chapterTitle?: string;
    topicName?: string;
    subtopicName?: string;
  }) {
    const res = await apiFetch(`${API_BASE}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<{ sessionId: string; reply: AIChatMessage }>(res);
  },

  // Settings & Audit Logs
  async getSettings() {
    const res = await apiFetch(`${API_BASE}/settings`);
    return handleResponse<CollegeSettings>(res);
  },

  async updateSettings(updates: Partial<CollegeSettings>, actor: { id: string; name: string; role: string }) {
    const res = await apiFetch(`${API_BASE}/settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...updates, actorId: actor.id, actorName: actor.name, actorRole: actor.role })
    });
    return handleResponse<CollegeSettings>(res);
  },

  async getAuditLogs() {
    const res = await apiFetch(`${API_BASE}/audit-logs`);
    return handleResponse<AuditLog[]>(res);
  },

  async getEmailLogs() {
    const res = await apiFetch(`${API_BASE}/email-logs`);
    return handleResponse<EmailLog[]>(res);
  }
};
