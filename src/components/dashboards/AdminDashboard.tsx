import React, { useState, useEffect } from 'react';
import { User, CollegeSettings, AuditLog, UserRole, AcademicYear, Subject, Chapter, EducationalVideo } from '../../types';
import { api } from '../../services/api';
import { YouTubePlayerModal } from '../common/YouTubePlayerModal';
import { getYouTubeThumbnail, isValidYouTubeUrl, extractYouTubeId, getSafeExternalUrl } from '../../utils/youtube';
import { SuperAdminSyllabusManager } from '../syllabus/SuperAdminSyllabusManager';
import collegeLogo from '../../assets/images/college_logo_emblem_1786263185389.jpg';
import {
  ShieldCheck,
  Users,
  UserPlus,
  UserX,
  UserCheck,
  Building2,
  Bot,
  BookOpen,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Shield,
  Activity,
  Key,
  Calendar,
  Settings,
  RefreshCw,
  Search,
  Plus,
  Trash2,
  Layers,
  FileText,
  GraduationCap,
  Briefcase,
  Edit,
  X,
  Mail,
  Phone,
  Hash,
  Lock,
  Filter,
  Video,
  Play,
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface AdminDashboardProps {
  admin: User;
  activeTab: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ admin, activeTab }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [settings, setSettings] = useState<CollegeSettings | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  // Add User Modal State
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserId, setNewUserId] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('STUDENT');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserMobile, setNewUserMobile] = useState('');
  const [newUserYear, setNewUserYear] = useState<AcademicYear>('TY B.Sc. IT');
  const [newUserRoll, setNewUserRoll] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');

  // Student Management Filter & Modal State
  const [studentSearchQuery, setStudentSearchQuery] = useState('');
  const [studentYearFilter, setStudentYearFilter] = useState<string>('ALL');
  const [studentDivFilter, setStudentDivFilter] = useState<string>('ALL');

  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [addStudentName, setAddStudentName] = useState('');
  const [addStudentEmail, setAddStudentEmail] = useState('');
  const [addStudentMobile, setAddStudentMobile] = useState('');
  const [addStudentPRN, setAddStudentPRN] = useState('');
  const [addStudentYear, setAddStudentYear] = useState<AcademicYear>('FY B.Sc. IT');
  const [addStudentDivision, setAddStudentDivision] = useState('A');
  const [addStudentRoll, setAddStudentRoll] = useState('');
  const [addStudentPassword, setAddStudentPassword] = useState('');

  const [editingStudent, setEditingStudent] = useState<User | null>(null);
  const [editStudentName, setEditStudentName] = useState('');
  const [editStudentEmail, setEditStudentEmail] = useState('');
  const [editStudentMobile, setEditStudentMobile] = useState('');
  const [editStudentPRN, setEditStudentPRN] = useState('');
  const [editStudentYear, setEditStudentYear] = useState<AcademicYear>('FY B.Sc. IT');
  const [editStudentDivision, setEditStudentDivision] = useState('A');
  const [editStudentRoll, setEditStudentRoll] = useState('');
  const [editStudentPassword, setEditStudentPassword] = useState('');

  // Edit User State
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editUserName, setEditUserName] = useState('');
  const [editUserEmail, setEditUserEmail] = useState('');
  const [editUserMobile, setEditUserMobile] = useState('');
  const [editUserTeacherCode, setEditUserTeacherCode] = useState('');
  const [editUserPassword, setEditUserPassword] = useState('');
  const [editUserStatus, setEditUserStatus] = useState<'ACTIVE' | 'INACTIVE'>('ACTIVE');

  // User Management Filter State
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<'ALL' | 'TEACHER' | 'STUDENT' | 'STAFF'>('ALL');
  const [userStatusFilter, setUserStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');

  // AI Config Editor State
  const [geminiEnabled, setGeminiEnabled] = useState(true);
  const [geminiModel, setGeminiModel] = useState('gemini-3.6-flash');
  const [systemInstruction, setSystemInstruction] = useState('');

  // College Location Settings State
  const [collegeName, setCollegeName] = useState('');
  const [latitude, setLatitude] = useState(19.2080725);
  const [longitude, setLongitude] = useState(73.8679826);
  const [radiusMeters, setRadiusMeters] = useState(100);
  const [disableSunday, setDisableSunday] = useState(true);

  // Syllabus Manager State
  const [sylYear, setSylYear] = useState<AcademicYear>('TY B.Sc. IT');
  const [sylSem, setSylSem] = useState<number>(5);
  const [sylSubjects, setSylSubjects] = useState<Subject[]>([]);
  const [selectedSubId, setSelectedSubId] = useState<string>('');
  const [sylChapters, setSylChapters] = useState<Chapter[]>([]);

  const [showAddSubModal, setShowAddSubModal] = useState(false);
  const [newSubCode, setNewSubCode] = useState('');
  const [newSubName, setNewSubName] = useState('');
  const [newSubCategory, setNewSubCategory] = useState<'MAJOR' | 'MINOR' | 'PRACTICAL' | 'PROJECT' | 'ELECTIVE'>('MAJOR');
  const [newSubCredits, setNewSubCredits] = useState(2);

  const [showAddChapModal, setShowAddChapModal] = useState(false);
  const [newChapNum, setNewChapNum] = useState(1);
  const [newChapTitle, setNewChapTitle] = useState('');
  const [newChapSubtopics, setNewChapSubtopics] = useState('');

  // Video Management & Player State
  const [videos, setVideos] = useState<EducationalVideo[]>([]);
  const [showAddVideoModal, setShowAddVideoModal] = useState(false);
  const [newVidTitle, setNewVidTitle] = useState('');
  const [newVidDescription, setNewVidDescription] = useState('');
  const [newVidSubject, setNewVidSubject] = useState('');
  const [newVidChapter, setNewVidChapter] = useState('');
  const [newVidUrl, setNewVidUrl] = useState('');
  const [newVidYear, setNewVidYear] = useState<AcademicYear>('TY B.Sc. IT');
  const [videoFilterYear, setVideoFilterYear] = useState<string>('ALL');
  const [videoSearchQuery, setVideoSearchQuery] = useState('');
  const [videoPlayerModal, setVideoPlayerModal] = useState<EducationalVideo | null>(null);

  // In-App Deletion Confirmation Modal State
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    type: 'TEACHER' | 'STUDENT' | 'USER' | 'SUBJECT' | 'CHAPTER' | 'VIDEO';
    id: string;
    name: string;
    code?: string;
    extra?: any;
  } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [msg, setMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    loadAdminData();
  }, [admin]);

  useEffect(() => {
    loadSylSubjects();
  }, [sylYear, sylSem]);

  useEffect(() => {
    if (selectedSubId) {
      loadSylChapters(selectedSubId);
    } else {
      setSylChapters([]);
    }
  }, [selectedSubId]);

  const loadSylSubjects = async () => {
    try {
      const subs = await api.getSubjects(sylYear, sylSem);
      setSylSubjects(subs);
      if (subs.length > 0) {
        setSelectedSubId(subs[0].id);
      } else {
        setSelectedSubId('');
      }
    } catch (err) {
      console.error('Failed to load syllabus subjects:', err);
    }
  };

  const loadSylChapters = async (subId: string) => {
    try {
      const chaps = await api.getChapters(subId);
      setSylChapters(chaps);
    } catch (err) {
      console.error('Failed to load syllabus chapters:', err);
    }
  };

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubCode || !newSubName) {
      setErrorMsg('Subject code and title are required.');
      return;
    }
    try {
      const created = await api.createSubject({
        code: newSubCode,
        name: newSubName,
        academicYear: sylYear,
        semester: sylSem,
        credits: newSubCredits,
        category: newSubCategory
      });
      setMsg(`Subject ${created.code} - ${created.name} added successfully.`);
      setShowAddSubModal(false);
      setNewSubCode('');
      setNewSubName('');
      await loadSylSubjects();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to create subject');
    }
  };

  const handleDeleteSubject = (subId: string, subCode?: string, subName?: string) => {
    setDeleteModal({
      isOpen: true,
      type: 'SUBJECT',
      id: subId,
      name: subName ? `${subCode || ''} - ${subName}` : subCode || 'Subject',
      code: subCode || subId
    });
  };

  const handleAddChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubId || !newChapTitle) {
      setErrorMsg('Select a subject and enter chapter title.');
      return;
    }
    try {
      const parsedTopics = newChapSubtopics
        .split('\n')
        .map(t => t.trim())
        .filter(t => t.length > 0);

      await api.createChapter({
        subjectId: selectedSubId,
        chapterNumber: newChapNum,
        title: newChapTitle,
        subtopics: parsedTopics
      });
      setMsg(`Chapter / Unit ${newChapNum} added successfully.`);
      setShowAddChapModal(false);
      setNewChapTitle('');
      setNewChapSubtopics('');
      await loadSylChapters(selectedSubId);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to add chapter');
    }
  };

  const handleDeleteChapter = (chapId: string, chapNum?: number, chapTitle?: string) => {
    setDeleteModal({
      isOpen: true,
      type: 'CHAPTER',
      id: chapId,
      name: chapTitle ? `Unit ${chapNum || ''}: ${chapTitle}` : 'Chapter / Unit',
      code: chapId
    });
  };

  useEffect(() => {
    loadAdminData();
  }, [admin]);

  const loadAdminData = async () => {
    try {
      const [uList, sData, logs, vList] = await Promise.all([
        api.getUsers(),
        api.getSettings(),
        api.getAuditLogs(),
        api.getVideos()
      ]);

      setUsers(uList);
      setSettings(sData);
      setAuditLogs(logs);
      setVideos(vList);

      if (sData) {
        setGeminiEnabled(sData.geminiEnabled);
        setGeminiModel(sData.geminiModel);
        setSystemInstruction(sData.systemInstruction);
        setCollegeName(sData.collegeName);
        setLatitude(sData.latitude);
        setLongitude(sData.longitude);
        setRadiusMeters(sData.allowedRadiusMeters);
        setDisableSunday(sData.disableSundayAttendance);
      }
    } catch (err) {
      console.error('Error loading admin data:', err);
    }
  };

  const handleAddVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVidTitle || !newVidUrl) {
      setErrorMsg('Title and YouTube Video URL are required.');
      return;
    }

    if (!isValidYouTubeUrl(newVidUrl)) {
      setErrorMsg('Please enter a valid YouTube video URL (e.g., https://www.youtube.com/watch?v=... or https://youtu.be/...)');
      return;
    }

    try {
      await api.addVideo({
        title: newVidTitle.trim(),
        description: newVidDescription.trim() || `Official educational video resource managed by Super Admin ${admin.name}`,
        url: newVidUrl.trim(),
        academicYear: newVidYear,
        subjectName: newVidSubject.trim() || 'General B.Sc. IT',
        chapterTitle: newVidChapter.trim() || 'Core Lecture',
        addedBy: `${admin.name} (Super Admin)`
      });

      setMsg(`Educational video "${newVidTitle}" added successfully for ${newVidYear}.`);
      setNewVidTitle('');
      setNewVidDescription('');
      setNewVidUrl('');
      setNewVidSubject('');
      setNewVidChapter('');
      setShowAddVideoModal(false);
      await loadAdminData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to add educational video.');
    }
  };

  const handleDeleteVideo = (vid: EducationalVideo) => {
    setDeleteModal({
      isOpen: true,
      type: 'VIDEO',
      id: vid.id,
      name: vid.title,
      code: `${vid.academicYear} • ${vid.subjectName}`
    });
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserId || !newUserName || !newUserEmail || newUserPassword.trim().length < 6) {
      setErrorMsg('User ID, Name, Email, and a Password (at least 6 characters) are required.');
      return;
    }

    try {
      await api.createUser(
        {
          id: newUserId,
          name: newUserName,
          role: newUserRole,
          email: newUserEmail,
          mobile: newUserMobile,
          academicYear: newUserRole === 'STUDENT' ? newUserYear : undefined,
          rollNumber: newUserRoll ? parseInt(newUserRoll) : undefined,
          password: newUserPassword.trim()
        },
        { id: admin.id, name: admin.name, role: admin.role }
      );

      setMsg(`User account ${newUserId} created successfully.`);
      setShowAddUserModal(false);
      setNewUserId('');
      setNewUserName('');
      setNewUserEmail('');
      setNewUserMobile('');
      setNewUserPassword('');
      await loadAdminData();
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  // Student CRUD Handlers
  const handleAddStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    setErrorMsg('');

    if (!addStudentName || !addStudentEmail || !addStudentPRN || !addStudentRoll || addStudentPassword.trim().length < 6) {
      setErrorMsg('Full Name, Email, Student ID / PRN, Roll Number, and a Password (at least 6 characters) are required.');
      return;
    }

    try {
      await api.registerStudent({
        name: addStudentName.trim(),
        email: addStudentEmail.trim(),
        mobile: addStudentMobile.trim(),
        studentId: addStudentPRN.trim().toUpperCase(),
        password: addStudentPassword.trim(),
        confirmPassword: addStudentPassword.trim(),
        academicYear: addStudentYear,
        division: addStudentDivision.trim().toUpperCase(),
        rollNumber: parseInt(addStudentRoll)
      });

      setMsg(`Student ${addStudentName} (${addStudentPRN}) registered successfully.`);
      setShowAddStudentModal(false);
      setAddStudentName('');
      setAddStudentEmail('');
      setAddStudentMobile('');
      setAddStudentPRN('');
      setAddStudentRoll('');
      setAddStudentPassword('');
      await loadAdminData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to add student.');
    }
  };

  const handleStartEditStudent = (student: User) => {
    setEditingStudent(student);
    setEditStudentName(student.name);
    setEditStudentEmail(student.email);
    setEditStudentMobile(student.mobile || '');
    setEditStudentPRN(student.studentId || student.id);
    setEditStudentYear(student.academicYear || 'FY B.Sc. IT');
    setEditStudentDivision(student.division || 'A');
    setEditStudentRoll(student.rollNumber ? student.rollNumber.toString() : '');
    setEditStudentPassword('');
  };

  const handleSaveEditedStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;
    setMsg('');
    setErrorMsg('');

    try {
      const updates: any = {
        name: editStudentName,
        email: editStudentEmail,
        mobile: editStudentMobile,
        studentId: editStudentPRN.toUpperCase(),
        academicYear: editStudentYear,
        division: editStudentDivision.toUpperCase(),
        rollNumber: editStudentRoll ? parseInt(editStudentRoll) : undefined
      };

      if (editStudentPassword.trim()) {
        updates.password = editStudentPassword.trim();
      }

      await api.updateUser(editingStudent.id, updates, { id: admin.id, name: admin.name, role: admin.role });
      setMsg(`Student ${editStudentName} details updated successfully.`);
      setEditingStudent(null);
      await loadAdminData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update student details.');
    }
  };

  const handleDeleteStudentAccount = (studentId: string, studentName: string) => {
    setDeleteModal({
      isOpen: true,
      type: 'STUDENT',
      id: studentId,
      name: studentName,
      code: studentId
    });
  };

  const handleDeleteTeacherAccount = (teacherId: string, teacherName: string, teacherCode?: string) => {
    const codeDisplay = teacherCode || teacherId;
    setDeleteModal({
      isOpen: true,
      type: 'TEACHER',
      id: teacherId,
      name: teacherName,
      code: codeDisplay
    });
  };

  const handleDeleteUserAccount = (user: User) => {
    if (user.id === admin.id) {
      setErrorMsg('Cannot delete your own active Super Admin session account.');
      return;
    }

    const codeDisplay = (user as any).teacherCode || user.studentId || user.id;
    setDeleteModal({
      isOpen: true,
      type: user.role === 'TEACHER' ? 'TEACHER' : user.role === 'STUDENT' ? 'STUDENT' : 'USER',
      id: user.id,
      name: user.name,
      code: codeDisplay,
      extra: user
    });
  };

  const executeConfirmedDelete = async () => {
    if (!deleteModal) return;
    setIsDeleting(true);
    setMsg('');
    setErrorMsg('');

    try {
      if (deleteModal.type === 'TEACHER') {
        await api.deleteUser(deleteModal.id, { id: admin.id, name: admin.name, role: admin.role });
        setMsg(`Teacher "${deleteModal.name}" (${deleteModal.code || deleteModal.id}) was permanently deleted from the database.`);
        await loadAdminData();
      } else if (deleteModal.type === 'STUDENT') {
        await api.deleteUser(deleteModal.id, { id: admin.id, name: admin.name, role: admin.role });
        setMsg(`Student "${deleteModal.name}" was permanently deleted from the database.`);
        await loadAdminData();
      } else if (deleteModal.type === 'USER') {
        await api.deleteUser(deleteModal.id, { id: admin.id, name: admin.name, role: admin.role });
        setMsg(`Account "${deleteModal.name}" was successfully removed.`);
        await loadAdminData();
      } else if (deleteModal.type === 'SUBJECT') {
        await api.deleteSubject(deleteModal.id);
        setMsg(`Subject "${deleteModal.name}" deleted successfully.`);
        await loadSylSubjects();
      } else if (deleteModal.type === 'CHAPTER') {
        await api.deleteChapter(deleteModal.id);
        setMsg(`Chapter "${deleteModal.name}" deleted successfully.`);
        if (selectedSubId) {
          await loadSylChapters(selectedSubId);
        }
      } else if (deleteModal.type === 'VIDEO') {
        await api.deleteVideo(deleteModal.id);
        setMsg(`Educational video "${deleteModal.name}" was permanently removed.`);
        await loadAdminData();
      }
      setDeleteModal(null);
    } catch (err: any) {
      setErrorMsg(err.message || `Failed to delete ${deleteModal.name}`);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleStartEditUser = (user: User) => {
    setEditingUser(user);
    setEditUserName(user.name);
    setEditUserEmail(user.email);
    setEditUserMobile(user.mobile || '');
    setEditUserTeacherCode((user as any).teacherCode || user.id);
    setEditUserStatus(user.status || 'ACTIVE');
    setEditUserPassword('');
  };

  const handleSaveEditedUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    setMsg('');
    setErrorMsg('');

    try {
      const updates: any = {
        name: editUserName.trim(),
        email: editUserEmail.trim(),
        mobile: editUserMobile.trim(),
        status: editUserStatus
      };

      if (editingUser.role === 'TEACHER') {
        updates.teacherCode = editUserTeacherCode.trim().toUpperCase();
      }

      if (editUserPassword.trim()) {
        updates.password = editUserPassword.trim();
      }

      await api.updateUser(editingUser.id, updates, { id: admin.id, name: admin.name, role: admin.role });
      setMsg(`User ${editUserName} updated successfully.`);
      setEditingUser(null);
      await loadAdminData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update user details.');
    }
  };

  const handleDeactivateUser = async (userId: string) => {
    try {
      await api.deactivateUser(userId, { id: admin.id, name: admin.name, role: admin.role });
      setMsg(`Account ${userId} deactivated. Historical attendance & audit records remain preserved.`);
      await loadAdminData();
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  const handleReactivateUser = async (userId: string) => {
    try {
      await api.reactivateUser(userId, { id: admin.id, name: admin.name, role: admin.role });
      setMsg(`Account ${userId} reactivated successfully.`);
      await loadAdminData();
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  const handleSaveAiSettings = async () => {
    try {
      await api.updateSettings(
        {
          geminiEnabled,
          geminiModel,
          systemInstruction
        },
        { id: admin.id, name: admin.name, role: admin.role }
      );
      setMsg('Gemini AI Assistant settings updated successfully.');
      await loadAdminData();
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  const handleSaveCollegeSettings = async () => {
    try {
      await api.updateSettings(
        {
          collegeName,
          latitude: Number(latitude),
          longitude: Number(longitude),
          allowedRadiusMeters: Number(radiusMeters),
          disableSundayAttendance: disableSunday
        },
        { id: admin.id, name: admin.name, role: admin.role }
      );
      setMsg('College location geofence & security settings saved.');
      await loadAdminData();
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="space-y-6">

      {msg && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-2xl flex items-center gap-3 text-xs font-semibold">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{msg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-2xl flex items-center gap-3 text-xs font-semibold">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* DASHBOARD OVERVIEW */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <img
                src={collegeLogo}
                alt="JES College Emblem Logo"
                className="w-16 h-16 rounded-2xl object-cover border border-slate-700 shadow-lg shadow-purple-500/20 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <h2 className="text-xl font-bold text-white">{admin.name}</h2>
                <p className="text-xs text-purple-400 font-mono">Super Administrator • Junnar Education Society Shankarrao Butte Patil B.Sc. IT College, Junnar</p>
                <p className="text-[11px] text-slate-400">Master Governance, User Management, Geofence & SPPU Syllabus Controller</p>
              </div>
            </div>
            <div className="px-3.5 py-1.5 bg-purple-500/10 border border-purple-500/30 rounded-xl text-xs font-mono text-purple-300">
              Admin Code: <strong className="text-white">ADMIN.JES.BSCIT</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total User Accounts</div>
              <div className="text-3xl font-black text-white mt-1">{users.length}</div>
              <div className="text-[11px] text-purple-400 mt-1">Students, Faculty & Admins</div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">College Geofence Radius</div>
              <div className="text-3xl font-black text-emerald-400 mt-1">{settings?.allowedRadiusMeters || 500}m</div>
              <div className="text-[11px] text-emerald-500/80 mt-1">Latitude {settings?.latitude}</div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sunday Attendance</div>
              <div className="text-3xl font-black text-amber-400 mt-1">
                {settings?.disableSundayAttendance ? 'RESTRICTED' : 'OPEN'}
              </div>
              <div className="text-[11px] text-amber-500/80 mt-1">College closed on Sunday</div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Audit Security Logs</div>
              <div className="text-3xl font-black text-blue-400 mt-1">{auditLogs.length}</div>
              <div className="text-[11px] text-blue-400/80 mt-1">Recorded System Actions</div>
            </div>
          </div>
        </div>
      )}

      {/* STUDENT MANAGEMENT SECTION */}
      {(activeTab === 'student-management' || activeTab === 'dashboard') && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-400" />
                Student Management Directory
              </h3>
              <p className="text-xs text-slate-400">Add, edit, search, or delete student academic records and credentials</p>
            </div>

            <button
              id="admin-add-student-btn"
              onClick={() => setShowAddStudentModal(true)}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer shrink-0"
            >
              <UserPlus className="w-4 h-4" /> Add / Register Student
            </button>
          </div>

          {/* Filters & Search Toolbar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={studentSearchQuery}
                onChange={e => setStudentSearchQuery(e.target.value)}
                placeholder="Search Name, PRN, Email, Roll No..."
                className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            {/* Academic Year Filter */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                <Filter className="w-3.5 h-3.5" />
              </span>
              <select
                value={studentYearFilter}
                onChange={e => setStudentYearFilter(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="ALL">All Academic Years</option>
                <option value="FY B.Sc. IT">FY B.Sc. IT</option>
                <option value="SY B.Sc. IT">SY B.Sc. IT</option>
                <option value="TY B.Sc. IT">TY B.Sc. IT</option>
              </select>
            </div>

            {/* Division Filter */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                <Layers className="w-3.5 h-3.5" />
              </span>
              <select
                value={studentDivFilter}
                onChange={e => setStudentDivFilter(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="ALL">All Divisions</option>
                <option value="A">Division A</option>
                <option value="B">Division B</option>
                <option value="C">Division C</option>
              </select>
            </div>
          </div>

          {/* Table of Students */}
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Student PRN / ID</th>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">Email & Mobile</th>
                  <th className="px-4 py-3">Year & Division</th>
                  <th className="px-4 py-3">Roll No</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {users.filter(u => {
                  if (u.role !== 'STUDENT') return false;
                  if (studentYearFilter !== 'ALL' && u.academicYear !== studentYearFilter) return false;
                  if (studentDivFilter !== 'ALL' && u.division !== studentDivFilter) return false;
                  if (studentSearchQuery.trim()) {
                    const q = studentSearchQuery.trim().toLowerCase();
                    const matchName = u.name.toLowerCase().includes(q);
                    const matchEmail = u.email.toLowerCase().includes(q);
                    const matchID = u.id.toLowerCase().includes(q);
                    const matchPRN = u.studentId ? u.studentId.toLowerCase().includes(q) : false;
                    const matchRoll = u.rollNumber ? u.rollNumber.toString().includes(q) : false;
                    return matchName || matchEmail || matchID || matchPRN || matchRoll;
                  }
                  return true;
                }).length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500 font-sans">
                      No students found matching current filters or search query.
                    </td>
                  </tr>
                ) : (
                  users.filter(u => {
                    if (u.role !== 'STUDENT') return false;
                    if (studentYearFilter !== 'ALL' && u.academicYear !== studentYearFilter) return false;
                    if (studentDivFilter !== 'ALL' && u.division !== studentDivFilter) return false;
                    if (studentSearchQuery.trim()) {
                      const q = studentSearchQuery.trim().toLowerCase();
                      const matchName = u.name.toLowerCase().includes(q);
                      const matchEmail = u.email.toLowerCase().includes(q);
                      const matchID = u.id.toLowerCase().includes(q);
                      const matchPRN = u.studentId ? u.studentId.toLowerCase().includes(q) : false;
                      const matchRoll = u.rollNumber ? u.rollNumber.toString().includes(q) : false;
                      return matchName || matchEmail || matchID || matchPRN || matchRoll;
                    }
                    return true;
                  }).map((s, idx) => (
                    <tr key={`student-row-${s.id || s.studentId || idx}-${idx}`} className="hover:bg-slate-800/40">
                      <td className="px-4 py-3 font-bold text-blue-400">{s.studentId || s.id}</td>
                      <td className="px-4 py-3 font-sans font-semibold text-slate-100">{s.name}</td>
                      <td className="px-4 py-3 font-sans">
                        <div className="text-slate-200">{s.email}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{s.mobile || 'No Mobile'}</div>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 mr-1.5">
                          {s.academicYear || 'FY B.Sc. IT'}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          Div {s.division || 'A'}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-bold text-slate-200">{s.rollNumber || 'N/A'}</td>
                      <td className="px-4 py-3 font-sans">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          s.status === 'ACTIVE'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}>
                          {s.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-sans">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleStartEditStudent(s)}
                            className="p-1.5 bg-blue-500/10 hover:bg-blue-500 text-blue-400 hover:text-white rounded border border-blue-500/20 text-xs font-semibold transition-colors cursor-pointer"
                            title="Edit Student Information"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteStudentAccount(s.id, s.name)}
                            className="p-1.5 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white rounded border border-rose-500/20 text-xs font-semibold transition-colors cursor-pointer"
                            title="Delete Student Account"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* USER MANAGEMENT (SECTION 5 & 6) */}
      {(activeTab === 'user-management' || activeTab === 'dashboard') && (() => {
        const teachersList = users.filter(u => u.role === 'TEACHER');
        const studentsList = users.filter(u => u.role === 'STUDENT');
        const staffList = users.filter(u => u.role === 'SUPER_ADMIN' || u.role === 'PRINCIPAL');

        const filteredUsers = users.filter(u => {
          if (userRoleFilter === 'TEACHER' && u.role !== 'TEACHER') return false;
          if (userRoleFilter === 'STUDENT' && u.role !== 'STUDENT') return false;
          if (userRoleFilter === 'STAFF' && (u.role !== 'SUPER_ADMIN' && u.role !== 'PRINCIPAL')) return false;

          if (userStatusFilter === 'ACTIVE' && u.status !== 'ACTIVE') return false;
          if (userStatusFilter === 'INACTIVE' && u.status === 'ACTIVE') return false;

          if (userSearchQuery.trim()) {
            const q = userSearchQuery.toLowerCase().trim();
            const teacherCode = ((u as any).teacherCode || '').toLowerCase();
            const studentPRN = ((u as any).studentId || '').toLowerCase();
            return (
              u.id.toLowerCase().includes(q) ||
              u.name.toLowerCase().includes(q) ||
              u.email.toLowerCase().includes(q) ||
              (u.mobile && u.mobile.includes(q)) ||
              teacherCode.includes(q) ||
              studentPRN.includes(q)
            );
          }
          return true;
        });

        return (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-400" />
                  User Management & Account Controls
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Manage faculty teachers, students, and administration accounts. Delete or edit teachers anytime.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  id="admin-add-user-btn"
                  onClick={() => {
                    setNewUserRole('TEACHER');
                    setShowAddUserModal(true);
                  }}
                  className="px-3.5 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-400 font-bold text-xs rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" /> Add Teacher
                </button>
                <button
                  onClick={() => {
                    setNewUserRole('STUDENT');
                    setShowAddUserModal(true);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" /> Add New Account
                </button>
              </div>
            </div>

            {/* Quick Stats & Faculty Overview Card */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-slate-950/70 border border-slate-800/80 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Teaching Faculty</div>
                  <div className="text-2xl font-black text-white mt-0.5">{teachersList.length}</div>
                  <div className="text-[10px] text-slate-400">Built-in & Registered Professors</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3.5 bg-slate-950/70 border border-slate-800/80 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-blue-400">Enrolled Students</div>
                  <div className="text-2xl font-black text-white mt-0.5">{studentsList.length}</div>
                  <div className="text-[10px] text-slate-400">FY, SY, TY B.Sc. IT</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3.5 bg-slate-950/70 border border-slate-800/80 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-purple-400">Administration</div>
                  <div className="text-2xl font-black text-white mt-0.5">{staffList.length}</div>
                  <div className="text-[10px] text-slate-400">Principal & Super Admin</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                  <Shield className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
              {/* Role filter buttons */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                <button
                  onClick={() => setUserRoleFilter('ALL')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    userRoleFilter === 'ALL'
                      ? 'bg-purple-600 text-white shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  All Users ({users.length})
                </button>
                <button
                  onClick={() => setUserRoleFilter('TEACHER')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    userRoleFilter === 'TEACHER'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  👨‍🏫 Teachers Only ({teachersList.length})
                </button>
                <button
                  onClick={() => setUserRoleFilter('STUDENT')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    userRoleFilter === 'STUDENT'
                      ? 'bg-blue-600 text-white shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  🎓 Students ({studentsList.length})
                </button>
                <button
                  onClick={() => setUserRoleFilter('STAFF')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    userRoleFilter === 'STAFF'
                      ? 'bg-amber-600 text-white shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  🏛️ Staff & Admin ({staffList.length})
                </button>
              </div>

              {/* Search input & status filter */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={userSearchQuery}
                    onChange={e => setUserSearchQuery(e.target.value)}
                    placeholder="Search by name, ID, code..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-purple-500 focus:outline-none"
                  />
                  {userSearchQuery && (
                    <button
                      onClick={() => setUserSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
                    >
                      ×
                    </button>
                  )}
                </div>

                <select
                  value={userStatusFilter}
                  onChange={e => setUserStatusFilter(e.target.value as any)}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:border-purple-500 focus:outline-none"
                >
                  <option value="ALL">All Status</option>
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">User ID / Code</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Academic Year / Code</th>
                    <th className="px-4 py-3">Email & Mobile</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions & Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-slate-500 font-sans">
                        No user accounts matched the filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((u, idx) => {
                      const isTeacher = u.role === 'TEACHER';
                      const isCurrentUser = u.id === admin.id;

                      return (
                        <tr key={`user-row-${u.id || idx}-${idx}`} className="hover:bg-slate-800/40 transition-colors">
                          <td className="px-4 py-3">
                            <div className="font-bold text-slate-100">{u.id}</div>
                            {isTeacher && (
                              <div className="text-[10px] text-emerald-400 font-mono font-semibold">Teacher Code: {(u as any).teacherCode || u.id}</div>
                            )}
                          </td>
                          <td className="px-4 py-3 font-sans">
                            <div className="font-semibold text-slate-200">{u.name}</div>
                            {isCurrentUser && (
                              <span className="text-[10px] text-purple-400 font-bold">(You - Logged In)</span>
                            )}
                          </td>
                          <td className="px-4 py-3 font-sans">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              u.role === 'TEACHER'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : u.role === 'STUDENT'
                                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                : u.role === 'PRINCIPAL'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                            }`}>
                              {u.role === 'TEACHER' ? '👨‍🏫 Teacher' : u.role === 'STUDENT' ? '🎓 Student' : u.role === 'PRINCIPAL' ? '🏛️ Principal' : '⚙️ Super Admin'}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-sans text-slate-300">
                            {u.academicYear || (u as any).teacherCode || '-'}
                          </td>
                          <td className="px-4 py-3 font-sans">
                            <div className="text-slate-200 text-xs">{u.email}</div>
                            <div className="text-slate-500 text-[10px]">{u.mobile || 'No mobile'}</div>
                          </td>
                          <td className="px-4 py-3 font-sans">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              u.status === 'ACTIVE'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            }`}>
                              {u.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right font-sans">
                            <div className="flex items-center justify-end gap-1.5 flex-wrap">
                              
                              {/* Edit User Button */}
                              <button
                                onClick={() => handleStartEditUser(u)}
                                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 text-[11px] font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                                title="Edit user profile details"
                              >
                                <Edit className="w-3 h-3 text-blue-400" />
                                <span>Edit</span>
                              </button>

                              {/* Deactivate / Reactivate Button */}
                              {u.status === 'ACTIVE' ? (
                                <button
                                  onClick={() => handleDeactivateUser(u.id)}
                                  className="px-2.5 py-1 bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white rounded border border-amber-500/20 text-[11px] font-semibold transition-colors cursor-pointer"
                                  title="Deactivate account while keeping historical logs intact"
                                >
                                  Deactivate
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleReactivateUser(u.id)}
                                  className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded border border-emerald-500/20 text-[11px] font-semibold transition-colors cursor-pointer"
                                >
                                  Reactivate
                                </button>
                              )}

                              {/* DELETE BUTTON (Dedicated for Teachers, and available for all users) */}
                              {isTeacher ? (
                                <button
                                  onClick={() => handleDeleteTeacherAccount(u.id, u.name, (u as any).teacherCode)}
                                  className="px-2.5 py-1 bg-rose-500/15 text-rose-300 hover:bg-rose-600 hover:text-white rounded border border-rose-500/30 text-[11px] font-bold transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
                                  title={`Permanently delete teacher ${u.name}`}
                                >
                                  <Trash2 className="w-3 h-3 text-rose-400" />
                                  <span>Delete Teacher</span>
                                </button>
                              ) : (
                                <button
                                  disabled={isCurrentUser}
                                  onClick={() => handleDeleteUserAccount(u)}
                                  className={`px-2 py-1 rounded border text-[11px] font-semibold transition-colors flex items-center gap-1 ${
                                    isCurrentUser
                                      ? 'opacity-40 cursor-not-allowed bg-slate-800 text-slate-500 border-slate-700'
                                      : 'bg-rose-500/10 text-rose-400 hover:bg-rose-600 hover:text-white border-rose-500/20 cursor-pointer'
                                  }`}
                                  title={isCurrentUser ? 'Cannot delete current session' : `Delete ${u.name}`}
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>Delete</span>
                                </button>
                              )}

                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

          </div>
        );
      })()}

      {/* GEMINI AI MANAGEMENT (SECTION 36) */}
      {(activeTab === 'ai-management') && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Bot className="w-5 h-5 text-cyan-400" />
            Super Admin Gemini AI Configuration
          </h3>

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl">
              <div>
                <div className="font-bold text-slate-200">Enable B.Sc. IT AI Study Assistant</div>
                <div className="text-slate-400 text-[11px]">Allow students to interact with the Gemini AI model</div>
              </div>
              <input
                type="checkbox"
                checked={geminiEnabled}
                onChange={e => setGeminiEnabled(e.target.checked)}
                className="w-5 h-5 accent-cyan-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Gemini Model Alias</label>
              <input
                type="text"
                value={geminiModel}
                onChange={e => setGeminiModel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Gemini System Instruction</label>
              <textarea
                value={systemInstruction}
                onChange={e => setSystemInstruction(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none"
                rows={5}
              />
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSaveAiSettings}
                className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Settings className="w-4 h-4" /> Save Gemini AI Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COLLEGE SETTINGS & GEOFENCE (SECTION 17 & 48) */}
      {(activeTab === 'college-settings') && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-400" />
            College Location & Attendance Rules Settings
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="sm:col-span-2">
              <label className="block text-slate-300 font-semibold mb-1">College Name</label>
              <input
                type="text"
                value={collegeName}
                onChange={e => setCollegeName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">College Latitude Coordinate</label>
              <input
                type="number"
                step="any"
                value={latitude}
                onChange={e => setLatitude(parseFloat(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">College Longitude Coordinate</label>
              <input
                type="number"
                step="any"
                value={longitude}
                onChange={e => setLongitude(parseFloat(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Allowed GPS Radius (Meters)</label>
              <input
                type="number"
                value={radiusMeters}
                onChange={e => setRadiusMeters(parseInt(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-xl sm:col-span-2">
              <div>
                <div className="font-bold text-slate-200">Sunday Attendance Restriction (Section 18)</div>
                <div className="text-slate-400 text-[11px]">Automatically reject attendance on Sunday when college is closed</div>
              </div>
              <input
                type="checkbox"
                checked={disableSunday}
                onChange={e => setDisableSunday(e.target.checked)}
                className="w-5 h-5 accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <button
                onClick={handleSaveCollegeSettings}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Settings className="w-4 h-4" /> Save Geofence & Location Rules
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECURITY & AUDIT LOGS (SECTION 47) */}
      {(activeTab === 'audit-logs') && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-rose-400" />
            System Audit & Security Action Logs
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">User ID & Role</th>
                  <th className="px-4 py-3">Action Type</th>
                  <th className="px-4 py-3">Action Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {auditLogs.map((log, idx) => (
                  <tr key={`audit-log-${log.id || idx}-${idx}`} className="hover:bg-slate-800/40">
                    <td className="px-4 py-3 text-slate-400 text-[11px]">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-200">
                      {log.userName} ({log.userId})
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] rounded font-bold">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300 font-sans">{log.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* EDUCATIONAL VIDEOS MANAGEMENT SECTION (SUPER ADMIN) */}
      {(activeTab === 'video-manage' || activeTab === 'videos') && (
        <div className="space-y-6">
          {/* Header & Add Button */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Video className="w-5 h-5 text-rose-400" />
                Educational YouTube Videos & Lectures Management
              </h3>
              <p className="text-xs text-slate-400">
                Super Admin central portal: preview, verify, attach, and maintain college educational YouTube resources
              </p>
            </div>

            <button
              onClick={() => setShowAddVideoModal(true)}
              className="px-4 py-2.5 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-rose-600/20 transition-all cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" /> Add YouTube Video
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Video Resources</div>
              <div className="text-2xl font-black text-white mt-1">{videos.length}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Across All Years</div>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">FY B.Sc. IT</div>
              <div className="text-2xl font-black text-blue-400 mt-1">
                {videos.filter(v => v.academicYear === 'FY B.Sc. IT').length}
              </div>
              <div className="text-[10px] text-blue-500/80 mt-0.5">First Year Lectures</div>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">SY B.Sc. IT</div>
              <div className="text-2xl font-black text-indigo-400 mt-1">
                {videos.filter(v => v.academicYear === 'SY B.Sc. IT').length}
              </div>
              <div className="text-[10px] text-indigo-500/80 mt-0.5">Second Year Lectures</div>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">TY B.Sc. IT</div>
              <div className="text-2xl font-black text-purple-400 mt-1">
                {videos.filter(v => v.academicYear === 'TY B.Sc. IT').length}
              </div>
              <div className="text-[10px] text-purple-500/80 mt-0.5">Third Year Lectures</div>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-slate-400 mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-slate-400" /> Filter:
              </span>
              {['ALL', 'FY B.Sc. IT', 'SY B.Sc. IT', 'TY B.Sc. IT'].map(year => (
                <button
                  key={`admin-video-filter-${year}`}
                  onClick={() => setVideoFilterYear(year)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    videoFilterYear === year
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-500/20'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {year === 'ALL' ? 'All Classes' : year}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={videoSearchQuery}
                onChange={e => setVideoSearchQuery(e.target.value)}
                placeholder="Search video, subject, chapter..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
            </div>
          </div>

          {/* Video Cards Grid */}
          {(() => {
            const filtered = videos.filter(v => {
              const matchesYear = videoFilterYear === 'ALL' || v.academicYear === videoFilterYear;
              const matchesQuery = !videoSearchQuery.trim() ||
                v.title.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
                v.subjectName.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
                v.chapterTitle.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
                (v.description && v.description.toLowerCase().includes(videoSearchQuery.toLowerCase()));
              return matchesYear && matchesQuery;
            });

            if (filtered.length === 0) {
              return (
                <div className="p-12 text-center text-xs text-slate-500 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
                  <Video className="w-10 h-10 text-slate-700 mx-auto" />
                  <div className="font-semibold text-slate-400">No educational videos found</div>
                  <p className="text-[11px] text-slate-600">
                    Click &quot;Add YouTube Video&quot; above to attach a new resource.
                  </p>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((vid, vIdx) => {
                  const thumb = getYouTubeThumbnail(vid.url);
                  return (
                    <div
                      key={`admin-vid-${vid.id || vIdx}-${vIdx}`}
                      className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all flex flex-col shadow-lg group"
                    >
                      {/* Video Thumbnail with YouTube badge and Play overlay */}
                      <div
                        onClick={() => setVideoPlayerModal(vid)}
                        className="relative aspect-video bg-black cursor-pointer overflow-hidden"
                      >
                        <img
                          src={thumb}
                          alt={vid.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-rose-600/90 group-hover:bg-rose-600 group-hover:scale-110 text-white flex items-center justify-center shadow-xl shadow-rose-600/40 transition-all">
                            <Play className="w-5 h-5 ml-0.5 fill-white" />
                          </div>
                        </div>
                        <div className="absolute top-2 left-2">
                          <span className="px-2 py-0.5 bg-slate-950/80 backdrop-blur-sm text-rose-400 border border-rose-500/30 rounded text-[10px] font-bold">
                            {vid.academicYear}
                          </span>
                        </div>
                        <div className="absolute bottom-2 right-2">
                          <span className="px-2 py-0.5 bg-black/80 text-white rounded text-[10px] font-mono">
                            YouTube
                          </span>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded text-[10px] font-semibold">
                              {vid.subjectName}
                            </span>
                            {vid.chapterTitle && (
                              <span className="text-[10px] text-slate-400 font-mono truncate max-w-[180px]">
                                {vid.chapterTitle}
                              </span>
                            )}
                          </div>
                          <h4
                            onClick={() => setVideoPlayerModal(vid)}
                            className="font-bold text-white text-sm line-clamp-2 cursor-pointer hover:text-rose-400 transition-colors"
                            title={vid.title}
                          >
                            {vid.title}
                          </h4>
                          {vid.description && (
                            <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                              {vid.description}
                            </p>
                          )}
                        </div>

                        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                          <span className="text-slate-500 truncate max-w-[140px]" title={vid.addedBy}>
                            By: {vid.addedBy || 'Faculty'}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => setVideoPlayerModal(vid)}
                              className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                              title="Watch Video"
                            >
                              <Play className="w-3 h-3 text-rose-400 fill-rose-400" />
                              <span>Watch</span>
                            </button>
                            <a
                              href={getSafeExternalUrl(vid.url)}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors"
                              title="Open on YouTube website"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <button
                              onClick={() => handleDeleteVideo(vid)}
                              className="p-1.5 bg-rose-500/10 hover:bg-rose-600 text-rose-400 hover:text-white rounded-lg border border-rose-500/20 transition-colors cursor-pointer"
                              title="Delete Video"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}

      {/* SYLLABUS MANAGEMENT TAB */}
      {activeTab === 'syllabus-manage' && (
        <SuperAdminSyllabusManager currentUser={admin} />
      )}
      {false && activeTab === 'syllabus-manage' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-400" />
                  Official SPPU B.Sc. IT Syllabus Manager
                </h3>
                <p className="text-xs text-slate-400">
                  Manage official curriculum, subject codes, teaching scheme, and chapter sub-topics
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowAddSubModal(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-500/20"
                >
                  <Plus className="w-4 h-4" /> Add Subject
                </button>
                {selectedSubId && (
                  <button
                    onClick={() => setShowAddChapModal(true)}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Layers className="w-4 h-4" /> Add Chapter / Unit
                  </button>
                )}
              </div>
            </div>

            {/* Academic Year and Semester Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Academic Year
                </label>
                <select
                  value={sylYear}
                  onChange={e => {
                    const yr = e.target.value as AcademicYear;
                    setSylYear(yr);
                    setSylSem(yr === 'TY B.Sc. IT' ? 5 : yr === 'SY B.Sc. IT' ? 3 : 1);
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="TY B.Sc. IT">TY B.Sc. IT (Third Year)</option>
                  <option value="SY B.Sc. IT">SY B.Sc. IT (Second Year)</option>
                  <option value="FY B.Sc. IT">FY B.Sc. IT (First Year)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Semester
                </label>
                <select
                  value={sylSem}
                  onChange={e => setSylSem(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                >
                  {sylYear === 'TY B.Sc. IT' ? (
                    <>
                      <option value={5}>Semester V</option>
                      <option value={6}>Semester VI</option>
                    </>
                  ) : sylYear === 'SY B.Sc. IT' ? (
                    <>
                      <option value={3}>Semester III</option>
                      <option value={4}>Semester IV</option>
                    </>
                  ) : (
                    <>
                      <option value={1}>Semester I</option>
                      <option value={2}>Semester II</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            {/* Main Grid: Subjects List & Chapter Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
              {/* Left Column: Subjects */}
              <div className="lg:col-span-1 space-y-3">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Subjects ({sylSubjects.length})</span>
                  <span className="text-[10px] text-blue-400 font-mono">Sem {sylSem}</span>
                </div>

                <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                  {sylSubjects.length === 0 ? (
                    <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center text-xs text-slate-500">
                      No subjects configured for Sem {sylSem}.
                    </div>
                  ) : (
                    sylSubjects.map((sub, idx) => (
                      <div
                        key={`syl-sub-${sub.id || sub.code || idx}-${idx}`}
                        onClick={() => setSelectedSubId(sub.id)}
                        className={`p-3.5 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${
                          selectedSubId === sub.id
                            ? 'bg-blue-600/10 border-blue-500/50 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <div>
                          <div className="font-mono font-bold text-blue-400 text-[11px]">{sub.code}</div>
                          <div className="font-bold text-slate-100 mt-0.5">{sub.name}</div>
                          <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-2">
                            <span>{sub.category}</span>
                            <span>•</span>
                            <span>{sub.credits} Credits</span>
                          </div>
                        </div>

                        <button
                          onClick={e => {
                            e.stopPropagation();
                            handleDeleteSubject(sub.id, sub.code, sub.name);
                          }}
                          className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                          title="Delete Subject"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Right Column: Chapters & Subtopics */}
              <div className="lg:col-span-2 space-y-4">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Chapter & Sub-Topic Structure
                </div>

                {!selectedSubId ? (
                  <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs text-slate-500">
                    Select a subject on the left to view or edit its units and chapters.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {sylChapters.length === 0 ? (
                      <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs text-slate-500 space-y-2">
                        <p>No chapters or units added for this subject yet.</p>
                        <button
                          onClick={() => setShowAddChapModal(true)}
                          className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold"
                        >
                          Add Unit 1
                        </button>
                      </div>
                    ) : (
                      sylChapters.map((chap, cIdx) => (
                        <div key={`syl-chap-${chap.id || chap.chapterNumber || cIdx}-${cIdx}`} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-mono font-bold rounded">
                                Unit {chap.chapterNumber}
                              </span>
                              <h4 className="font-bold text-slate-100 text-xs">{chap.title}</h4>
                            </div>

                            <button
                              onClick={() => handleDeleteChapter(chap.id, chap.chapterNumber, chap.title)}
                              className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                              title="Delete Chapter"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {chap.subtopics && chap.subtopics.length > 0 && (
                            <div className="pl-3 border-l-2 border-indigo-500/30 space-y-1">
                              <div className="text-[10px] font-bold uppercase text-slate-500">Sub-Topics:</div>
                              <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                                {chap.subtopics.map((tp, idx) => (
                                  <li key={`syl-subtopic-${chap.id || cIdx}-${idx}`} className="leading-relaxed">{tp}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ADD SUBJECT MODAL */}
      {showAddSubModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 text-white shadow-2xl">
            <h3 className="font-bold text-base text-white">Add New Official Subject</h3>

            <form onSubmit={handleAddSubject} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Subject Code (e.g. IT301MJ)</label>
                <input
                  type="text"
                  value={newSubCode}
                  onChange={e => setNewSubCode(e.target.value)}
                  placeholder="e.g. IT301MJ"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Subject Title / Course Name</label>
                <input
                  type="text"
                  value={newSubName}
                  onChange={e => setNewSubName(e.target.value)}
                  placeholder="e.g. Full Stack Development using Python"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Category</label>
                  <select
                    value={newSubCategory}
                    onChange={e => setNewSubCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                  >
                    <option value="MAJOR">MAJOR</option>
                    <option value="MINOR">MINOR</option>
                    <option value="PRACTICAL">PRACTICAL</option>
                    <option value="PROJECT">PROJECT</option>
                    <option value="ELECTIVE">ELECTIVE</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Credits</label>
                  <input
                    type="number"
                    value={newSubCredits}
                    onChange={e => setNewSubCredits(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddSubModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl"
                >
                  Add Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD CHAPTER MODAL */}
      {showAddChapModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 text-white shadow-2xl">
            <h3 className="font-bold text-base text-white">Add Unit / Chapter</h3>

            <form onSubmit={handleAddChapter} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Unit / Chapter Number</label>
                <input
                  type="number"
                  value={newChapNum}
                  onChange={e => setNewChapNum(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Chapter Title</label>
                <input
                  type="text"
                  value={newChapTitle}
                  onChange={e => setNewChapTitle(e.target.value)}
                  placeholder="e.g. Introduction to Flask and Web Services"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Sub-Topics (One per line)</label>
                <textarea
                  value={newChapSubtopics}
                  onChange={e => setNewChapSubtopics(e.target.value)}
                  placeholder={'WSGI vs CGI\nFlask Application Structure\nRouting and View Functions\nHTTP Methods GET & POST'}
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddChapModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 text-white font-bold rounded-xl"
                >
                  Add Chapter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD USER MODAL */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 text-white shadow-2xl my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-purple-400" />
                Create {newUserRole === 'TEACHER' ? 'Faculty Teacher' : newUserRole === 'STUDENT' ? 'Student' : 'User'} Account
              </h3>
              <button
                type="button"
                onClick={() => setShowAddUserModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">User Role</label>
                <select
                  value={newUserRole}
                  onChange={e => setNewUserRole(e.target.value as UserRole)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-purple-500 focus:outline-none"
                >
                  <option value="TEACHER">👨‍🏫 Faculty Teacher</option>
                  <option value="STUDENT">🎓 Student</option>
                  <option value="PRINCIPAL">🏛️ Principal</option>
                  <option value="SUPER_ADMIN">⚙️ Super Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  {newUserRole === 'TEACHER' ? 'Teacher ID / Code * (e.g. PROF.KUMAR.BSCIT)' : 'Unique User ID * (e.g. FY.BSC.IT.30)'}
                </label>
                <input
                  type="text"
                  required
                  value={newUserId}
                  onChange={e => setNewUserId(e.target.value)}
                  placeholder={newUserRole === 'TEACHER' ? 'e.g. PROF.KUMAR.BSCIT' : 'e.g. FY.BSC.IT.30'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white uppercase focus:border-purple-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  {newUserRole === 'TEACHER' ? 'Teacher Full Name * (e.g. Prof. Ramesh Kumar)' : 'Full Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={e => setNewUserName(e.target.value)}
                  placeholder={newUserRole === 'TEACHER' ? 'e.g. Prof. Ramesh Kumar' : 'Full Name'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Email ID *</label>
                <input
                  type="email"
                  required
                  value={newUserEmail}
                  onChange={e => setNewUserEmail(e.target.value)}
                  placeholder="name@bscit.edu.in"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Mobile Number</label>
                <input
                  type="tel"
                  value={newUserMobile}
                  onChange={e => setNewUserMobile(e.target.value)}
                  placeholder="+91 9876543210"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-purple-500 focus:outline-none font-mono"
                />
              </div>

              {newUserRole === 'STUDENT' && (
                <>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Academic Year</label>
                    <select
                      value={newUserYear}
                      onChange={e => setNewUserYear(e.target.value as AcademicYear)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-purple-500 focus:outline-none"
                    >
                      <option value="FY B.Sc. IT">FY B.Sc. IT</option>
                      <option value="SY B.Sc. IT">SY B.Sc. IT</option>
                      <option value="TY B.Sc. IT">TY B.Sc. IT</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Roll Number</label>
                    <input
                      type="number"
                      value={newUserRoll}
                      onChange={e => setNewUserRoll(e.target.value)}
                      placeholder="Roll Number (e.g. 12)"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Password *</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newUserPassword}
                  onChange={e => setNewUserPassword(e.target.value)}
                  placeholder="Enter password (min 6 chars)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-purple-500 focus:outline-none font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg cursor-pointer"
                >
                  Create {newUserRole === 'TEACHER' ? 'Teacher' : 'Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT USER MODAL */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 text-white shadow-2xl my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Edit className="w-5 h-5 text-blue-400" />
                Edit {editingUser.role === 'TEACHER' ? 'Teacher' : 'User'}: {editingUser.id}
              </h3>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditedUserSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={editUserName}
                  onChange={e => setEditUserName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              {editingUser.role === 'TEACHER' && (
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Teacher Code</label>
                  <input
                    type="text"
                    value={editUserTeacherCode}
                    onChange={e => setEditUserTeacherCode(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white uppercase focus:border-blue-500 focus:outline-none font-mono"
                  />
                </div>
              )}

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Email ID *</label>
                <input
                  type="email"
                  required
                  value={editUserEmail}
                  onChange={e => setEditUserEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Mobile Number</label>
                <input
                  type="tel"
                  value={editUserMobile}
                  onChange={e => setEditUserMobile(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Account Status</label>
                <select
                  value={editUserStatus}
                  onChange={e => setEditUserStatus(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Reset Password (leave empty to keep current)</label>
                <input
                  type="password"
                  value={editUserPassword}
                  onChange={e => setEditUserPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {showAddStudentModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative my-8">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-400" />
                Add / Register New Student
              </h3>
              <button
                onClick={() => setShowAddStudentModal(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStudentSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Student Full Name *</label>
                <input
                  type="text"
                  required
                  value={addStudentName}
                  onChange={e => setAddStudentName(e.target.value)}
                  placeholder="e.g. Amit Patil"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Email ID *</label>
                  <input
                    type="email"
                    required
                    value={addStudentEmail}
                    onChange={e => setAddStudentEmail(e.target.value)}
                    placeholder="student@bscit.edu.in"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={addStudentMobile}
                    onChange={e => setAddStudentMobile(e.target.value)}
                    placeholder="10-digit Mobile"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Student ID / PRN *</label>
                  <input
                    type="text"
                    required
                    value={addStudentPRN}
                    onChange={e => setAddStudentPRN(e.target.value)}
                    placeholder="e.g. PRN202602"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white uppercase focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Academic Year *</label>
                  <select
                    value={addStudentYear}
                    onChange={e => setAddStudentYear(e.target.value as AcademicYear)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="FY B.Sc. IT">FY B.Sc. IT</option>
                    <option value="SY B.Sc. IT">SY B.Sc. IT</option>
                    <option value="TY B.Sc. IT">TY B.Sc. IT</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Division *</label>
                  <select
                    value={addStudentDivision}
                    onChange={e => setAddStudentDivision(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="A">Division A</option>
                    <option value="B">Division B</option>
                    <option value="C">Division C</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Roll Number *</label>
                  <input
                    type="number"
                    required
                    value={addStudentRoll}
                    onChange={e => setAddStudentRoll(e.target.value)}
                    placeholder="e.g. 15"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Password *</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={addStudentPassword}
                  onChange={e => setAddStudentPassword(e.target.value)}
                  placeholder="Enter password (min 6 chars)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddStudentModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 cursor-pointer"
                >
                  Save Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative my-8">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Edit className="w-5 h-5 text-blue-400" />
                Edit Student Details
              </h3>
              <button
                onClick={() => setEditingStudent(null)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditedStudentSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Student Full Name</label>
                <input
                  type="text"
                  required
                  value={editStudentName}
                  onChange={e => setEditStudentName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Email ID</label>
                  <input
                    type="email"
                    required
                    value={editStudentEmail}
                    onChange={e => setEditStudentEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={editStudentMobile}
                    onChange={e => setEditStudentMobile(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Student ID / PRN</label>
                  <input
                    type="text"
                    required
                    value={editStudentPRN}
                    onChange={e => setEditStudentPRN(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white uppercase focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Academic Year</label>
                  <select
                    value={editStudentYear}
                    onChange={e => setEditStudentYear(e.target.value as AcademicYear)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="FY B.Sc. IT">FY B.Sc. IT</option>
                    <option value="SY B.Sc. IT">SY B.Sc. IT</option>
                    <option value="TY B.Sc. IT">TY B.Sc. IT</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Division</label>
                  <select
                    value={editStudentDivision}
                    onChange={e => setEditStudentDivision(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="A">Division A</option>
                    <option value="B">Division B</option>
                    <option value="C">Division C</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Roll Number</label>
                  <input
                    type="number"
                    value={editStudentRoll}
                    onChange={e => setEditStudentRoll(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">New Password (leave blank to keep current)</label>
                <input
                  type="password"
                  value={editStudentPassword}
                  onChange={e => setEditStudentPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingStudent(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 cursor-pointer"
                >
                  Update Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOM IN-APP DELETION CONFIRMATION MODAL */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-rose-500/30 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center shrink-0">
                <Trash2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  {deleteModal.type === 'TEACHER'
                    ? 'Delete Teacher Account'
                    : deleteModal.type === 'STUDENT'
                    ? 'Delete Student Account'
                    : deleteModal.type === 'SUBJECT'
                    ? 'Delete Academic Subject'
                    : deleteModal.type === 'CHAPTER'
                    ? 'Delete Unit / Chapter'
                    : deleteModal.type === 'VIDEO'
                    ? 'Delete Educational Video'
                    : 'Delete User Account'}
                </h3>
                <p className="text-xs text-rose-300/80 font-medium">Permanent Database Action</p>
              </div>
            </div>

            <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Target to Remove</div>
              <div className="text-sm font-bold text-slate-100">{deleteModal.name}</div>
              {deleteModal.code && (
                <div className="text-xs font-mono text-emerald-400 font-semibold">ID / Code: {deleteModal.code}</div>
              )}
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to permanently remove this record from the system? This will delete the account from Firebase Firestore and revoke login access immediately. This action cannot be undone.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-800">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteModal(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={executeConfirmedDelete}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-rose-600/30 flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Confirm Permanent Delete</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD EDUCATIONAL VIDEO MODAL (SUPER ADMIN) */}
      {showAddVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 space-y-4 text-white shadow-2xl my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Video className="w-5 h-5 text-rose-400" />
                Add Educational YouTube Video
              </h3>
              <button
                type="button"
                onClick={() => setShowAddVideoModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddVideoSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Academic Year *</label>
                  <select
                    value={newVidYear}
                    onChange={e => setNewVidYear(e.target.value as AcademicYear)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-rose-500 focus:outline-none"
                  >
                    <option value="FY B.Sc. IT">FY B.Sc. IT (First Year)</option>
                    <option value="SY B.Sc. IT">SY B.Sc. IT (Second Year)</option>
                    <option value="TY B.Sc. IT">TY B.Sc. IT (Third Year)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Subject / Course Name *</label>
                  <input
                    type="text"
                    required
                    value={newVidSubject}
                    onChange={e => setNewVidSubject(e.target.value)}
                    placeholder="e.g. Python Fullstack Development"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Chapter / Unit Title</label>
                <input
                  type="text"
                  value={newVidChapter}
                  onChange={e => setNewVidChapter(e.target.value)}
                  placeholder="e.g. Unit 3: Flask MVC and Template Rendering"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Video Lecture Title *</label>
                <input
                  type="text"
                  required
                  value={newVidTitle}
                  onChange={e => setNewVidTitle(e.target.value)}
                  placeholder="e.g. Introduction to Flask Web Framework & Routing"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  YouTube Video Link / URL *
                </label>
                <input
                  type="url"
                  required
                  value={newVidUrl}
                  onChange={e => setNewVidUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-rose-500 focus:outline-none font-mono"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  Accepts standard YouTube links, share URLs (youtu.be), or embed URLs.
                </p>
              </div>

              {/* Live Preview if valid URL */}
              {newVidUrl && isValidYouTubeUrl(newVidUrl) && (
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Valid YouTube Video Detected (ID: {extractYouTubeId(newVidUrl)})</span>
                  </div>
                  <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-800 max-h-36 mx-auto">
                    <img
                      src={getYouTubeThumbnail(newVidUrl)}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <Play className="w-8 h-8 text-white fill-white opacity-80" />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Lecture Description / Notes</label>
                <textarea
                  value={newVidDescription}
                  onChange={e => setNewVidDescription(e.target.value)}
                  placeholder="Summary of topics, key points, or recommended study materials..."
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-rose-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddVideoModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold rounded-xl shadow-lg shadow-rose-600/30 cursor-pointer"
                >
                  Publish Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* YOUTUBE VIDEO PLAYER MODAL */}
      <YouTubePlayerModal
        video={videoPlayerModal}
        onClose={() => setVideoPlayerModal(null)}
      />

    </div>
  );
};
