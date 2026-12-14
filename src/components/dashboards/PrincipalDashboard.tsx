import React, { useState, useEffect } from 'react';
import { User, AttendanceRecord, AttendanceRecheckLog, Notice, EmailLog, AcademicYear, EducationalVideo, SyllabusDocument } from '../../types';
import { api } from '../../services/api';
import { YouTubePlayerModal } from '../common/YouTubePlayerModal';
import { getYouTubeThumbnail, isValidYouTubeUrl, extractYouTubeId, getSafeExternalUrl } from '../../utils/youtube';
import { OfficialPdfViewer } from '../syllabus/OfficialPdfViewer';
import collegeLogo from '../../assets/images/college_logo_emblem_1786263185389.jpg';
import {
  Building2,
  Users,
  GraduationCap,
  Briefcase,
  FileSpreadsheet,
  ClipboardCheck,
  FileText,
  Video,
  BookOpen,
  Plus,
  Download,
  Mail,
  CheckCircle2,
  AlertCircle,
  Search,
  Filter,
  Play,
  Trash2,
  ExternalLink,
  Sparkles,
  Layers,
  Send,
  Loader2,
  RefreshCw
} from 'lucide-react';

interface PrincipalDashboardProps {
  principal: User;
  activeTab: string;
}

export const PrincipalDashboard: React.FC<PrincipalDashboardProps> = ({ principal, activeTab }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [recheckLogs, setRecheckLogs] = useState<AttendanceRecheckLog[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [emailLogs, setEmailLogs] = useState<EmailLog[]>([]);
  const [videos, setVideos] = useState<EducationalVideo[]>([]);
  const [syllabusDocs, setSyllabusDocs] = useState<SyllabusDocument[]>([]);
  const [principalSyllabusLevel, setPrincipalSyllabusLevel] = useState<'FY' | 'SY' | 'TY'>('TY');
  const [principalSyllabusSem, setPrincipalSyllabusSem] = useState<number>(5);

  // Video Form State
  const [showAddVideoModal, setShowAddVideoModal] = useState(false);
  const [newVidTitle, setNewVidTitle] = useState('');
  const [newVidDescription, setNewVidDescription] = useState('');
  const [newVidSubject, setNewVidSubject] = useState('');
  const [newVidChapter, setNewVidChapter] = useState('');
  const [newVidUrl, setNewVidUrl] = useState('');
  const [newVidYear, setNewVidYear] = useState<AcademicYear>('TY B.Sc. IT');

  // Video Filter & Player State
  const [videoFilterYear, setVideoFilterYear] = useState<string>('ALL');
  const [videoSearchQuery, setVideoSearchQuery] = useState('');
  const [videoPlayerModal, setVideoPlayerModal] = useState<EducationalVideo | null>(null);
  const [deleteVideoConfirm, setDeleteVideoConfirm] = useState<EducationalVideo | null>(null);
  const [isDeletingVideo, setIsDeletingVideo] = useState(false);

  // Notice Creation Form
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeTarget, setNoticeTarget] = useState<'ALL' | 'FY' | 'SY' | 'TY' | 'TEACHERS'>('ALL');
  const [noticeImage, setNoticeImage] = useState('');

  // Notice Management & Deletion State
  const [deleteNoticeConfirm, setDeleteNoticeConfirm] = useState<Notice | null>(null);
  const [isDeletingNotice, setIsDeletingNotice] = useState(false);
  const [noticeFilterAudience, setNoticeFilterAudience] = useState<string>('ALL');
  const [noticeSearchQuery, setNoticeSearchQuery] = useState('');

  // Attendance Report Filters
  const [filterYear, setFilterYear] = useState<string>('ALL');
  const [filterRole, setFilterRole] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const [msg, setMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    loadPrincipalData();
  }, [principal]);

  const loadPrincipalData = async () => {
    try {
      const [uList, attList, rechList, notList, eLogs, vidList, sylList] = await Promise.all([
        api.getUsers(),
        api.getAttendance(),
        api.getRecheckLogs(),
        api.getNotices(),
        api.getEmailLogs(),
        api.getVideos(),
        api.getSyllabusDocs()
      ]);

      setUsers(uList);
      setAttendance(attList);
      setRecheckLogs(rechList);
      setNotices(notList);
      setEmailLogs(eLogs);
      setVideos(vidList);
      setSyllabusDocs(sylList || []);
    } catch (err) {
      console.error('Error loading principal data:', err);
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
        description: newVidDescription.trim() || `Official educational video lecture approved by Principal ${principal.name}`,
        url: newVidUrl.trim(),
        academicYear: newVidYear,
        subjectName: newVidSubject.trim() || 'General B.Sc. IT',
        chapterTitle: newVidChapter.trim() || 'Core Lecture',
        addedBy: `${principal.name} (Principal)`
      });

      setMsg(`Educational video "${newVidTitle}" added successfully for ${newVidYear}.`);
      setNewVidTitle('');
      setNewVidDescription('');
      setNewVidUrl('');
      setNewVidSubject('');
      setNewVidChapter('');
      setShowAddVideoModal(false);
      await loadPrincipalData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to add educational video.');
    }
  };

  const handleConfirmDeleteVideo = async () => {
    if (!deleteVideoConfirm) return;
    setIsDeletingVideo(true);
    try {
      await api.deleteVideo(deleteVideoConfirm.id);
      setMsg(`Video "${deleteVideoConfirm.title}" removed successfully.`);
      setDeleteVideoConfirm(null);
      await loadPrincipalData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete video.');
    } finally {
      setIsDeletingVideo(false);
    }
  };

  const handlePublishNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeContent.trim()) {
      setErrorMsg('Notice Title and Detailed Content are required.');
      return;
    }

    try {
      await api.createNotice(
        {
          title: noticeTitle.trim(),
          content: noticeContent.trim(),
          imageUrl: noticeImage.trim() || undefined,
          targetAudience: noticeTarget,
          publishedBy: principal.name,
          publisherRole: 'PRINCIPAL'
        },
        { id: principal.id, name: principal.name, role: principal.role }
      );

      setMsg(`Notice "${noticeTitle.trim()}" published successfully! Simulated notifications triggered.`);
      setNoticeTitle('');
      setNoticeContent('');
      setNoticeImage('');
      await loadPrincipalData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to publish notice.');
    }
  };

  const handleConfirmDeleteNotice = async () => {
    if (!deleteNoticeConfirm) return;
    setIsDeletingNotice(true);
    try {
      await api.deleteNotice(deleteNoticeConfirm.id, {
        id: principal.id,
        name: principal.name,
        role: principal.role
      });
      setMsg(`Notice "${deleteNoticeConfirm.title}" was deleted successfully.`);
      setDeleteNoticeConfirm(null);
      await loadPrincipalData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete notice.');
    } finally {
      setIsDeletingNotice(false);
    }
  };

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,ID,Name,Role,Academic Year,Date,Time,Status,Distance (m),Face Match (%)\n';
    attendance.forEach(a => {
      csvContent += `${a.userId},"${a.userName}",${a.userRole},${a.academicYear || 'N/A'},${a.date},${a.time},${a.status},${a.distanceFromCollegeMeters},${a.faceMatchScore}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Attendance_Report_JES_BSCIT_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const students = users.filter(u => u.role === 'STUDENT' && u.status === 'ACTIVE');
  const teachers = users.filter(u => u.role === 'TEACHER' && u.status === 'ACTIVE');

  // Filtered Attendance for Reports
  const filteredAttendance = attendance.filter(a => {
    if (filterYear !== 'ALL' && a.academicYear !== filterYear) return false;
    if (filterRole !== 'ALL' && a.userRole !== filterRole) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return a.userName.toLowerCase().includes(q) || a.userId.toLowerCase().includes(q);
    }
    return true;
  });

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
      {(activeTab === 'dashboard') && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <img
                src={collegeLogo}
                alt="JES College Emblem Logo"
                className="w-16 h-16 rounded-2xl object-cover border border-slate-700 shadow-lg shadow-amber-500/20 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <h2 className="text-xl font-bold text-white">{principal.name}</h2>
                <p className="text-xs text-amber-400 font-mono">Principal • Junnar Education Society Shankarrao Butte Patil B.Sc. IT College, Junnar</p>
                <p className="text-[11px] text-slate-400">Affiliated to Savitribai Phule Pune University (PU/PN/S/510/2021)</p>
              </div>
            </div>
            <div className="px-3.5 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs font-mono text-amber-300">
              Code: <strong className="text-white">principal.jes.bscit</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Active Students</div>
              <div className="text-3xl font-black text-white mt-1">{students.length}</div>
              <div className="text-[11px] text-blue-400 mt-1">FY, SY, TY B.Sc. IT</div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Teaching Faculty</div>
              <div className="text-3xl font-black text-emerald-400 mt-1">{teachers.length}</div>
              <div className="text-[11px] text-emerald-500/80 mt-1">Active Professors</div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Attendance Logs</div>
              <div className="text-3xl font-black text-amber-400 mt-1">{attendance.length}</div>
              <div className="text-[11px] text-amber-500/80 mt-1">Verified with GPS Geofence</div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Published Notices</div>
              <div className="text-3xl font-black text-purple-400 mt-1">{notices.length}</div>
              <div className="text-[11px] text-purple-400/80 mt-1">Notifications & Emails Triggered</div>
            </div>
          </div>
        </div>
      )}

      {/* STUDENTS DIRECTORY */}
      {(activeTab === 'students') && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-400" />
            Students Directory (B.Sc. IT)
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Student ID</th>
                  <th className="px-4 py-3">Full Name</th>
                  <th className="px-4 py-3">Academic Year</th>
                  <th className="px-4 py-3">Roll No</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Mobile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {students.map((st, idx) => (
                  <tr key={`st-${st.id || idx}-${idx}`} className="hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-bold text-slate-100">{st.id}</td>
                    <td className="px-4 py-3 font-sans font-semibold text-slate-200">{st.name}</td>
                    <td className="px-4 py-3 font-sans">
                      <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] rounded font-bold">
                        {st.academicYear}
                      </span>
                    </td>
                    <td className="px-4 py-3">{st.rollNumber || '-'}</td>
                    <td className="px-4 py-3">{st.email}</td>
                    <td className="px-4 py-3">{st.mobile}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TEACHERS DIRECTORY */}
      {(activeTab === 'teachers') && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-emerald-400" />
            Teaching Faculty Directory
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Teacher Code</th>
                  <th className="px-4 py-3">Full Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Mobile</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {teachers.map((t, idx) => (
                  <tr key={`tch-${t.id || idx}-${idx}`} className="hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-bold text-slate-100">{t.id}</td>
                    <td className="px-4 py-3 font-sans font-semibold text-slate-200">{t.name}</td>
                    <td className="px-4 py-3">{t.email}</td>
                    <td className="px-4 py-3">{t.mobile}</td>
                    <td className="px-4 py-3 font-sans">
                      <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] rounded font-bold">
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ATTENDANCE REPORTS MODULE (SECTION 23) */}
      {(activeTab === 'attendance-reports') && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-amber-400" />
                  College Attendance Reports & Analytics
                </h3>
                <p className="text-xs text-slate-400">Daily and monthly breakdown for Students and Faculty</p>
              </div>

              <button
                onClick={handleExportCSV}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Export CSV Attendance Report
              </button>
            </div>

            {/* Filters Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Filter Academic Year</label>
                <select
                  value={filterYear}
                  onChange={e => setFilterYear(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                >
                  <option value="ALL">All Academic Years</option>
                  <option value="FY B.Sc. IT">FY B.Sc. IT</option>
                  <option value="SY B.Sc. IT">SY B.Sc. IT</option>
                  <option value="TY B.Sc. IT">TY B.Sc. IT</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Filter User Role</label>
                <select
                  value={filterRole}
                  onChange={e => setFilterRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                >
                  <option value="ALL">All Roles (Students & Teachers)</option>
                  <option value="STUDENT">Students Only</option>
                  <option value="TEACHER">Teachers Only</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Search User Name or ID</label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search name or ID..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white placeholder-slate-500"
                />
              </div>
            </div>

            {/* Report Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">User ID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Year</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Distance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {filteredAttendance.map((rec, idx) => (
                    <tr key={`att-rec-${rec.id || idx}-${idx}`} className="hover:bg-slate-800/40">
                      <td className="px-4 py-3 font-bold text-slate-100">{rec.userId}</td>
                      <td className="px-4 py-3 font-sans font-semibold text-slate-200">{rec.userName}</td>
                      <td className="px-4 py-3 font-sans">{rec.userRole}</td>
                      <td className="px-4 py-3 font-sans">{rec.academicYear || '-'}</td>
                      <td className="px-4 py-3">{rec.date}</td>
                      <td className="px-4 py-3">{rec.time}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {rec.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">{rec.distanceFromCollegeMeters} m</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      )}

      {/* RECHECK OVERSIGHT */}
      {(activeTab === 'recheck-overview') && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-emerald-400" />
            Teacher Physical Attendance Recheck Log Audit
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Student ID & Name</th>
                  <th className="px-4 py-3">Academic Year</th>
                  <th className="px-4 py-3">Original → Updated Status</th>
                  <th className="px-4 py-3">Verifying Teacher</th>
                  <th className="px-4 py-3">Teacher Comments</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {recheckLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-center text-slate-500 font-mono">No physical recheck adjustments logged yet.</td>
                  </tr>
                ) : (
                  recheckLogs.map((log, idx) => (
                    <tr key={`recheck-log-${log.id || idx}-${idx}`} className="hover:bg-slate-800/40">
                      <td className="px-4 py-3 font-mono">{log.date}</td>
                      <td className="px-4 py-3 font-semibold text-slate-100">{log.studentName} ({log.studentId})</td>
                      <td className="px-4 py-3 font-mono">{log.academicYear}</td>
                      <td className="px-4 py-3 font-mono">
                        <span className="text-slate-400">{log.originalStatus}</span> → <span className="text-emerald-400 font-bold">{log.newStatus}</span>
                      </td>
                      <td className="px-4 py-3">{log.teacherName} ({log.teacherId})</td>
                      <td className="px-4 py-3 text-slate-300 italic">{log.comments}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PUBLISH & MANAGE NOTICES / INSTRUCTIONS */}
      {(activeTab === 'notices') && (
        <div className="space-y-6">
          {/* Header & Metrics */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-400" />
                College Circulars, Notices & Faculty Instructions
              </h3>
              <p className="text-xs text-slate-400">
                Principal Office portal: publish new circulars, review live audience delivery, and manage or delete previous notices.
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-300 text-xs font-mono">
              <span>Authority:</span>
              <strong className="text-white">Principal Mr Mahendra Rajput</strong>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Circulars</div>
              <div className="text-2xl font-black text-white mt-1">{notices.length}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Published to date</div>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[11px] font-bold text-purple-400 uppercase tracking-wider">Faculty Notices</div>
              <div className="text-2xl font-black text-purple-400 mt-1">
                {notices.filter(n => n.targetAudience === 'TEACHERS').length}
              </div>
              <div className="text-[10px] text-purple-500/80 mt-0.5">Teaching Faculty Only</div>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">All-College Circulars</div>
              <div className="text-2xl font-black text-emerald-400 mt-1">
                {notices.filter(n => n.targetAudience === 'ALL').length}
              </div>
              <div className="text-[10px] text-emerald-500/80 mt-0.5">All Students & Faculty</div>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">Student Circulars</div>
              <div className="text-2xl font-black text-blue-400 mt-1">
                {notices.filter(n => ['FY', 'SY', 'TY'].includes(n.targetAudience)).length}
              </div>
              <div className="text-[10px] text-blue-500/80 mt-0.5">FY, SY, TY B.Sc. IT</div>
            </div>
          </div>

          {/* Form to Publish New Notice */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-purple-400" />
              Publish New College Notice / Instruction
            </h3>

            <form onSubmit={handlePublishNotice} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Target Audience *</label>
                  <select
                    value={noticeTarget}
                    onChange={e => setNoticeTarget(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-purple-500 focus:outline-none"
                  >
                    <option value="ALL">🏛️ ALL (All Students & Teaching Faculty)</option>
                    <option value="TEACHERS">👨‍🏫 Teaching Faculty Only (Teachers)</option>
                    <option value="FY">🎓 FY B.Sc. IT Students Only</option>
                    <option value="SY">🎓 SY B.Sc. IT Students Only</option>
                    <option value="TY">🎓 TY B.Sc. IT Students Only</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Optional Image / Document URL</label>
                  <input
                    type="url"
                    value={noticeImage}
                    onChange={e => setNoticeImage(e.target.value)}
                    placeholder="https://images.unsplash.com/... or circular banner URL"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Notice Title *</label>
                <input
                  type="text"
                  required
                  value={noticeTitle}
                  onChange={e => setNoticeTitle(e.target.value)}
                  placeholder="e.g. Mandatory Faculty Meeting & Mid-Semester Evaluation..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Notice Detailed Content *</label>
                <textarea
                  required
                  value={noticeContent}
                  onChange={e => setNoticeContent(e.target.value)}
                  placeholder="Type full instructions or circular text for faculty and students..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:border-purple-500 focus:outline-none"
                  rows={4}
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-purple-600/20 cursor-pointer transition-all"
                >
                  <Mail className="w-4 h-4" /> Publish Notice & Trigger Notifications
                </button>
              </div>
            </form>
          </div>

          {/* Manage & Delete Previous Notices Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-400" />
                  Previously Published Notices & Management
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  View and delete previous circulars. Deleting will immediately remove the notice from teachers' and students' dashboards.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400 font-mono">Total:</span>
                <span className="px-2.5 py-0.5 bg-slate-800 text-white font-bold rounded-lg font-mono">
                  {notices.length} notices
                </span>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                <span className="text-xs font-semibold text-slate-400 mr-1 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" /> Audience:
                </span>
                {[
                  { key: 'ALL', label: 'All Notices' },
                  { key: 'TEACHERS', label: 'Faculty Only' },
                  { key: 'CAMPUS_ALL', label: 'All College (ALL)' },
                  { key: 'FY', label: 'FY' },
                  { key: 'SY', label: 'SY' },
                  { key: 'TY', label: 'TY' }
                ].map(flt => {
                  const isSelected =
                    (flt.key === 'CAMPUS_ALL' && noticeFilterAudience === 'CAMPUS_ALL') ||
                    (flt.key !== 'CAMPUS_ALL' && noticeFilterAudience === flt.key);

                  return (
                    <button
                      key={`principal-notice-flt-${flt.key}`}
                      onClick={() => setNoticeFilterAudience(flt.key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {flt.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-64">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={noticeSearchQuery}
                  onChange={e => setNoticeSearchQuery(e.target.value)}
                  placeholder="Search notice title, text..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
                {noticeSearchQuery && (
                  <button
                    onClick={() => setNoticeSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* Notices List */}
            {(() => {
              const filtered = notices.filter(n => {
                if (noticeFilterAudience === 'TEACHERS' && n.targetAudience !== 'TEACHERS') return false;
                if (noticeFilterAudience === 'CAMPUS_ALL' && n.targetAudience !== 'ALL') return false;
                if (noticeFilterAudience === 'FY' && n.targetAudience !== 'FY') return false;
                if (noticeFilterAudience === 'SY' && n.targetAudience !== 'SY') return false;
                if (noticeFilterAudience === 'TY' && n.targetAudience !== 'TY') return false;

                if (noticeSearchQuery.trim()) {
                  const q = noticeSearchQuery.toLowerCase();
                  return (
                    n.title.toLowerCase().includes(q) ||
                    n.content.toLowerCase().includes(q) ||
                    n.targetAudience.toLowerCase().includes(q)
                  );
                }
                return true;
              });

              if (filtered.length === 0) {
                return (
                  <div className="p-8 bg-slate-950 border border-slate-800 rounded-xl text-center space-y-2">
                    <FileText className="w-8 h-8 text-slate-600 mx-auto" />
                    <div className="text-slate-300 font-bold text-sm">No notices found</div>
                    <div className="text-xs text-slate-500">
                      {noticeSearchQuery ? 'No notices matched your search query.' : 'No notices have been published for this audience filter yet.'}
                    </div>
                  </div>
                );
              }

              return (
                <div className="space-y-4">
                  {filtered.map((n, idx) => {
                    const isForTeachers = n.targetAudience === 'TEACHERS';
                    const isForEveryone = n.targetAudience === 'ALL';

                    return (
                      <div
                        key={`prev-notice-${n.id || idx}-${idx}`}
                        className="p-5 bg-slate-950 border border-slate-800/90 hover:border-slate-700/80 rounded-2xl space-y-3 transition-all shadow-md"
                      >
                        {/* Header with badges and delete action */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2 border-b border-slate-800/60">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                                isForTeachers
                                  ? 'bg-purple-500/15 text-purple-300 border-purple-500/30'
                                  : isForEveryone
                                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                  : 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                              }`}
                            >
                              Target: {isForTeachers ? 'Teaching Faculty' : isForEveryone ? 'All Students & Teachers' : `${n.targetAudience} Students`}
                            </span>

                            <span className="text-[11px] text-slate-400 font-mono">
                              {new Date(n.createdAt).toLocaleString(undefined, {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>

                            {n.emailSentCount !== undefined && (
                              <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                                <Mail className="w-3 h-3 text-blue-400" />
                                Sent to {n.emailSentCount} accounts
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            {/* Delete Notice Button */}
                            <button
                              onClick={() => setDeleteNoticeConfirm(n)}
                              className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-600 text-rose-300 hover:text-white rounded-xl border border-rose-500/20 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                              title="Delete this notice permanently"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete Notice</span>
                            </button>
                          </div>
                        </div>

                        {/* Notice Content */}
                        <div className="space-y-1.5">
                          <h4 className="font-bold text-white text-base leading-snug">{n.title}</h4>
                          <p className="text-slate-300 text-xs leading-relaxed whitespace-pre-wrap">{n.content}</p>
                        </div>

                        {/* Optional Attached Image */}
                        {n.imageUrl && (
                          <div className="pt-2">
                            <img
                              src={n.imageUrl}
                              alt={n.title}
                              className="max-h-48 rounded-xl object-cover border border-slate-800"
                              onError={e => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                          </div>
                        )}

                        {/* Footer publisher badge */}
                        <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-800/40 font-mono">
                          <span>Publisher: {n.publishedBy || principal.name} ({n.publisherRole || 'PRINCIPAL'})</span>
                          <span>Notice ID: {n.id}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>

          {/* Email Delivery Audit Log */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-400" />
              Simulated Transactional Email Log
            </h3>
            <div className="max-h-60 overflow-y-auto divide-y divide-slate-800/60 text-xs font-mono">
              {emailLogs.map((el, idx) => (
                <div key={`email-log-${el.id || idx}-${idx}`} className="py-2.5 flex items-center justify-between">
                  <div>
                    <div className="text-slate-200 font-bold">{el.recipientName} ({el.recipientEmail})</div>
                    <div className="text-slate-400 text-[11px] font-sans">{el.subject}</div>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] rounded font-bold">
                    {el.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* OFFICIAL SYLLABUS OVERVIEW (PRINCIPAL ACCESS) */}
      {(activeTab === 'syllabus') && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">Academic Level:</span>
              {(['FY', 'SY', 'TY'] as ('FY' | 'SY' | 'TY')[]).map(lvl => (
                <button
                  key={`prn-lvl-${lvl}`}
                  onClick={() => {
                    setPrincipalSyllabusLevel(lvl);
                    setPrincipalSyllabusSem(lvl === 'TY' ? 5 : lvl === 'SY' ? 3 : 1);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    principalSyllabusLevel === lvl
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {lvl}.B.Sc.IT
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">Semester:</span>
              {principalSyllabusLevel === 'TY' ? (
                <>
                  <button
                    onClick={() => setPrincipalSyllabusSem(5)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      principalSyllabusSem === 5 ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester V
                  </button>
                  <button
                    onClick={() => setPrincipalSyllabusSem(6)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      principalSyllabusSem === 6 ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester VI
                  </button>
                </>
              ) : principalSyllabusLevel === 'SY' ? (
                <>
                  <button
                    onClick={() => setPrincipalSyllabusSem(3)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      principalSyllabusSem === 3 ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester III
                  </button>
                  <button
                    onClick={() => setPrincipalSyllabusSem(4)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      principalSyllabusSem === 4 ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester IV
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setPrincipalSyllabusSem(1)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      principalSyllabusSem === 1 ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester I
                  </button>
                  <button
                    onClick={() => setPrincipalSyllabusSem(2)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      principalSyllabusSem === 2 ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester II
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Render Original Official PDF in In-Browser Viewer */}
          {(() => {
            const yrName: AcademicYear = principalSyllabusLevel === 'FY' ? 'FY B.Sc. IT' : principalSyllabusLevel === 'SY' ? 'SY B.Sc. IT' : 'TY B.Sc. IT';
            const matchedDoc = syllabusDocs.find(d => {
              if (d.academicLevel === principalSyllabusLevel) return true;
              if (d.academicYear === yrName) return true;
              return false;
            }) || null;

            return (
              <OfficialPdfViewer
                document={matchedDoc}
                academicYear={yrName}
                academicLevel={principalSyllabusLevel}
                selectedSemester={principalSyllabusSem}
                userRole={principal.role}
              />
            );
          })()}
        </div>
      )}

      {/* EDUCATIONAL VIDEOS TAB (PRINCIPAL ACCESS) */}
      {(activeTab === 'videos') && (
        <div className="space-y-6">
          
          {/* Header & Add Button */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Video className="w-5 h-5 text-rose-400" />
                Educational Videos & YouTube Lectures
              </h3>
              <p className="text-xs text-slate-400">
                Principal oversight: add, inspect, and organize YouTube educational lecture resources for students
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
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Videos</div>
              <div className="text-2xl font-black text-white mt-1">{videos.length}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">All Academic Years</div>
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
                  key={`princ-filter-${year}`}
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

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={videoSearchQuery}
                onChange={e => setVideoSearchQuery(e.target.value)}
                placeholder="Search by title, subject..."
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
                  <p className="text-[11px] text-slate-600">Click &quot;Add YouTube Video&quot; above to attach a new resource.</p>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((vid, vIdx) => {
                  const thumb = getYouTubeThumbnail(vid.url);
                  return (
                    <div
                      key={`princ-vid-${vid.id || vIdx}-${vIdx}`}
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
                              onClick={() => setDeleteVideoConfirm(vid)}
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

      {/* ADD VIDEO MODAL (PRINCIPAL) */}
      {showAddVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl p-6 space-y-4 text-white shadow-2xl my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-600/20 border border-rose-500/30 text-rose-400 flex items-center justify-center">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Add New YouTube Educational Video</h3>
                  <p className="text-[11px] text-slate-400">Approved by Principal {principal.name}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAddVideoModal(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddVideoSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Target Academic Year</label>
                  <select
                    value={newVidYear}
                    onChange={e => setNewVidYear(e.target.value as AcademicYear)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-rose-500"
                  >
                    <option value="FY B.Sc. IT">FY B.Sc. IT</option>
                    <option value="SY B.Sc. IT">SY B.Sc. IT</option>
                    <option value="TY B.Sc. IT">TY B.Sc. IT</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Subject Name</label>
                  <input
                    type="text"
                    value={newVidSubject}
                    onChange={e => setNewVidSubject(e.target.value)}
                    placeholder="e.g. Database Management Systems"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Chapter / Unit Title</label>
                <input
                  type="text"
                  value={newVidChapter}
                  onChange={e => setNewVidChapter(e.target.value)}
                  placeholder="e.g. Unit 3: Normalization & Indexing Techniques"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Video Title</label>
                <input
                  type="text"
                  value={newVidTitle}
                  onChange={e => setNewVidTitle(e.target.value)}
                  placeholder="e.g. Complete Database Design and Query Optimization Tutorial"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">YouTube Video URL</label>
                <input
                  type="url"
                  value={newVidUrl}
                  onChange={e => setNewVidUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono focus:outline-none focus:border-rose-500"
                  required
                />
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Paste standard YouTube watch link, youtu.be shortlink, or YouTube Shorts
                </span>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Lecture Description / Learning Notes (Optional)</label>
                <textarea
                  value={newVidDescription}
                  onChange={e => setNewVidDescription(e.target.value)}
                  placeholder="Summary of lecture concepts, recommended timestamps, or key takeaways..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-rose-500"
                  rows={2}
                />
              </div>

              {/* Live YouTube Preview in modal */}
              {newVidUrl && isValidYouTubeUrl(newVidUrl) && (
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center gap-4">
                  <div className="w-24 h-14 rounded-lg overflow-hidden bg-black shrink-0 relative border border-slate-700">
                    <img
                      src={getYouTubeThumbnail(newVidUrl)}
                      alt="YouTube Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <Play className="w-4 h-4 text-white fill-white" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Valid YouTube Video Recognized
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Video ID: <span className="font-mono text-slate-200">{extractYouTubeId(newVidUrl)}</span>
                    </div>
                  </div>
                </div>
              )}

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
                  className="px-5 py-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-lg shadow-rose-600/20 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* YouTube Player In-App Modal */}
      {videoPlayerModal && (
        <YouTubePlayerModal
          video={videoPlayerModal}
          onClose={() => setVideoPlayerModal(null)}
        />
      )}

      {/* Video Deletion Confirmation Modal */}
      {deleteVideoConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-150">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 text-white shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-white">Delete Educational Video?</h3>
                <p className="text-xs text-slate-400">This will remove the lecture from student and faculty listings.</p>
              </div>
            </div>

            <div className="p-3.5 bg-slate-950 border border-slate-800/80 rounded-xl text-xs space-y-1.5">
              <div className="font-bold text-slate-200">{deleteVideoConfirm.title}</div>
              <div className="text-[11px] text-slate-400">
                {deleteVideoConfirm.academicYear} • {deleteVideoConfirm.subjectName}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={isDeletingVideo}
                onClick={() => setDeleteVideoConfirm(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeletingVideo}
                onClick={handleConfirmDeleteVideo}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-rose-600/20 cursor-pointer transition-all disabled:opacity-50"
              >
                {isDeletingVideo ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notice Deletion Confirmation Modal */}
      {deleteNoticeConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-150">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 text-white shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-white">Delete College Notice?</h3>
                <p className="text-xs text-slate-400">
                  This action will permanently delete the circular. It will immediately disappear from teacher and student dashboards.
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-slate-950 border border-slate-800/80 rounded-xl text-xs space-y-2">
              <div className="font-bold text-white text-sm">{deleteNoticeConfirm.title}</div>
              <div className="flex items-center gap-2 flex-wrap font-mono text-[11px] text-slate-400">
                <span className="px-2 py-0.5 bg-slate-800 rounded text-purple-300">
                  Target: {deleteNoticeConfirm.targetAudience}
                </span>
                <span>
                  Date: {new Date(deleteNoticeConfirm.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-slate-400 text-xs line-clamp-3 italic">
                "{deleteNoticeConfirm.content}"
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={isDeletingNotice}
                onClick={() => setDeleteNoticeConfirm(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeletingNotice}
                onClick={handleConfirmDeleteNotice}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-rose-600/20 cursor-pointer transition-all disabled:opacity-50"
              >
                {isDeletingNotice ? 'Deleting...' : 'Confirm Permanent Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
