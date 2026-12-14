import React, { useState, useEffect } from 'react';
import { User, AttendanceRecord, AcademicYear, EducationalVideo, Notice, Subject, Chapter, SyllabusDocument } from '../../types';
import { api } from '../../services/api';
import { CameraFaceModal } from '../common/CameraFaceModal';
import { YouTubePlayerModal } from '../common/YouTubePlayerModal';
import { getYouTubeThumbnail, isValidYouTubeUrl, extractYouTubeId, getSafeExternalUrl } from '../../utils/youtube';
import { OfficialPdfViewer } from '../syllabus/OfficialPdfViewer';
import collegeLogo from '../../assets/images/college_logo_emblem_1786263185389.jpg';
import {
  CheckSquare,
  Users,
  ClipboardCheck,
  Video,
  FileText,
  User as UserIcon,
  ShieldCheck,
  Plus,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock,
  Filter,
  Search,
  MessageSquare,
  Play,
  Trash2,
  ExternalLink,
  Layers,
  Sparkles,
  BookOpen,
  Download
} from 'lucide-react';

interface TeacherDashboardProps {
  teacher: User;
  activeTab: string;
  onTabChange?: (tab: string) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ teacher, activeTab, onTabChange }) => {
  const [selectedYear, setSelectedYear] = useState<AcademicYear>('TY B.Sc. IT');
  const [students, setStudents] = useState<User[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [myAttendance, setMyAttendance] = useState<AttendanceRecord[]>([]);
  const [videos, setVideos] = useState<EducationalVideo[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);

  // Notice Filter & Search State
  const [noticeAudienceFilter, setNoticeAudienceFilter] = useState<string>('ALL');
  const [noticeSearchQuery, setNoticeSearchQuery] = useState('');

  // Recheck Form State
  const [recheckTargetId, setRecheckTargetId] = useState<string | null>(null);
  const [recheckStatus, setRecheckStatus] = useState<'CHECKED_VALID' | 'CHECKED_INVALID'>('CHECKED_VALID');
  const [recheckComments, setRecheckComments] = useState('');

  // New Video Form State
  const [newVidTitle, setNewVidTitle] = useState('');
  const [newVidDescription, setNewVidDescription] = useState('');
  const [newVidSubject, setNewVidSubject] = useState('');
  const [newVidChapter, setNewVidChapter] = useState('');
  const [newVidUrl, setNewVidUrl] = useState('');
  const [newVidYear, setNewVidYear] = useState<AcademicYear>('TY B.Sc. IT');

  // Video Management & Player State
  const [videoFilterYear, setVideoFilterYear] = useState<string>('ALL');
  const [videoSearchQuery, setVideoSearchQuery] = useState('');
  const [videoPlayerModal, setVideoPlayerModal] = useState<EducationalVideo | null>(null);
  const [deleteVideoConfirm, setDeleteVideoConfirm] = useState<EducationalVideo | null>(null);
  const [isDeletingVideo, setIsDeletingVideo] = useState(false);

  // Syllabus State for Teacher
  const [syllabusYear, setSyllabusYear] = useState<AcademicYear>('TY B.Sc. IT');
  const [syllabusSem, setSyllabusSem] = useState<number>(5);
  const [syllabusSubjects, setSyllabusSubjects] = useState<Subject[]>([]);
  const [syllabusDocs, setSyllabusDocs] = useState<SyllabusDocument[]>([]);
  const [expandedSubjectId, setExpandedSubjectId] = useState<string | null>(null);
  const [subjectChapters, setSubjectChapters] = useState<Record<string, Chapter[]>>({});

  const [msg, setMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Sunday Check (Asia/Kolkata)
  const istDateString = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const isSunday = new Date(istDateString).getDay() === 0;

  useEffect(() => {
    loadTeacherData();
  }, [teacher, selectedYear]);

  useEffect(() => {
    loadSyllabusData();
  }, [syllabusYear, syllabusSem]);

  const loadSyllabusData = async () => {
    try {
      const [subs, docs] = await Promise.all([
        api.getSubjects(syllabusYear, syllabusSem),
        api.getSyllabusDocs(syllabusYear)
      ]);
      setSyllabusSubjects(subs);
      setSyllabusDocs(docs);
    } catch (err) {
      console.error('Error loading syllabus in teacher dashboard:', err);
    }
  };

  const toggleSubjectExpand = async (subjectId: string) => {
    if (expandedSubjectId === subjectId) {
      setExpandedSubjectId(null);
      return;
    }
    setExpandedSubjectId(subjectId);
    if (!subjectChapters[subjectId]) {
      try {
        const chaps = await api.getChapters(subjectId);
        setSubjectChapters(prev => ({ ...prev, [subjectId]: chaps }));
      } catch (err) {
        console.error('Failed to load chapters for subject:', err);
      }
    }
  };

  const loadTeacherData = async () => {
    try {
      const [allUsers, yearAtt, teacherAtt, vids, nots] = await Promise.all([
        api.getUsers(),
        api.getAttendance({ academicYear: selectedYear, date: new Date().toISOString().split('T')[0] }),
        api.getAttendance({ userId: teacher.id }),
        api.getVideos(),
        api.getNotices()
      ]);

      const filteredStudents = allUsers.filter(u => u.role === 'STUDENT' && u.academicYear === selectedYear && u.status === 'ACTIVE');
      setStudents(filteredStudents);
      setAttendanceRecords(yearAtt);
      setMyAttendance(teacherAtt);
      setVideos(vids);
      setNotices(nots);
    } catch (err) {
      console.error('Error loading teacher data:', err);
    }
  };

  const handleMarkTeacherAttendanceSuccess = async (geoData: { capturedImageData: string; latitude: number; longitude: number }) => {
    try {
      const res = await api.markAttendance({
        userId: teacher.id,
        capturedImageData: geoData.capturedImageData,
        latitude: geoData.latitude,
        longitude: geoData.longitude
      });
      setMsg(res.message);
      await loadTeacherData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Teacher attendance failed.');
      throw err;
    }
  };

  const handleRecheckSubmit = async (attendanceId: string) => {
    if (!recheckComments.trim()) {
      setErrorMsg('Please enter a verification comment for the student attendance recheck.');
      return;
    }

    try {
      await api.recheckAttendance({
        attendanceId,
        teacherId: teacher.id,
        teacherName: teacher.name,
        newStatus: recheckStatus,
        comments: recheckComments
      });

      setMsg('Student attendance physically rechecked and updated.');
      setRecheckTargetId(null);
      setRecheckComments('');
      await loadTeacherData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Recheck failed.');
    }
  };

  const handleAddVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVidTitle || !newVidUrl) {
      setErrorMsg('Title and video URL are required.');
      return;
    }

    if (!isValidYouTubeUrl(newVidUrl)) {
      setErrorMsg('Please enter a valid YouTube video URL (e.g., https://www.youtube.com/watch?v=... or https://youtu.be/...)');
      return;
    }

    try {
      await api.addVideo({
        title: newVidTitle.trim(),
        description: newVidDescription.trim() || `Educational video lecture uploaded by ${teacher.name}`,
        url: newVidUrl.trim(),
        academicYear: newVidYear,
        subjectName: newVidSubject.trim() || 'General B.Sc. IT',
        chapterTitle: newVidChapter.trim() || 'Core Curriculum',
        addedBy: `${teacher.name} (Faculty)`
      });

      setMsg(`Educational video "${newVidTitle}" attached successfully for ${newVidYear}.`);
      setNewVidTitle('');
      setNewVidDescription('');
      setNewVidUrl('');
      setNewVidSubject('');
      setNewVidChapter('');
      await loadTeacherData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to attach video.');
    }
  };

  const handleConfirmDeleteVideo = async () => {
    if (!deleteVideoConfirm) return;
    setIsDeletingVideo(true);
    try {
      await api.deleteVideo(deleteVideoConfirm.id);
      setMsg(`Video "${deleteVideoConfirm.title}" removed successfully.`);
      setDeleteVideoConfirm(null);
      await loadTeacherData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete video.');
    } finally {
      setIsDeletingVideo(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Sunday Holiday Alert Banner (Section 12) */}
      {isSunday && (
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-2xl flex items-center gap-3 text-xs font-semibold shadow-lg">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <div className="font-bold text-amber-200">Sunday College Holiday</div>
            <div className="text-amber-400/90 text-[11px]">Attendance is unavailable on Sunday because the college is closed.</div>
          </div>
        </div>
      )}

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

      {/* DASHBOARD & TEACHER MY ATTENDANCE */}
      {(activeTab === 'dashboard' || activeTab === 'my-attendance') && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src={collegeLogo}
                alt="JES College Emblem Logo"
                className="w-16 h-16 rounded-2xl object-cover border border-slate-700 shadow-lg shadow-emerald-500/20 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <h2 className="text-xl font-bold text-white">{teacher.name}</h2>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400 mt-1.5 font-mono">
                  <span className="bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-md text-emerald-400 font-bold">
                    Teacher ID: {teacher.teacherCode || teacher.id}
                  </span>
                  <span>Email: <strong className="text-slate-200 font-sans">{teacher.email}</strong></span>
                  <span>Mobile: <strong className="text-slate-200">{teacher.mobile || 'N/A'}</strong></span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                if (isSunday) {
                  setErrorMsg('Attendance is unavailable on Sunday because the college is closed.');
                  return;
                }
                setIsCameraModalOpen(true);
              }}
              disabled={isSunday}
              className={`px-5 py-3 font-bold text-xs rounded-xl shadow-xl transition-all flex items-center gap-2 cursor-pointer ${
                isSunday
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/20'
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> {isSunday ? 'Sunday Holiday' : 'Mark Teacher Attendance'}
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-emerald-400" />
              Teacher Attendance History
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">GPS Geofence Distance</th>
                    <th className="px-4 py-3">Face Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {myAttendance.map((rec, idx) => (
                    <tr key={`tch-att-${rec.id || idx}-${idx}`} className="hover:bg-slate-800/40">
                      <td className="px-4 py-3 text-slate-100 font-semibold">{rec.date}</td>
                      <td className="px-4 py-3">{rec.time}</td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {rec.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">{rec.distanceFromCollegeMeters} m</td>
                      <td className="px-4 py-3 text-emerald-400 font-bold">{rec.faceMatchScore}% Match</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* RECENT NOTICES & INSTRUCTIONS FROM PRINCIPAL */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div className="space-y-0.5">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-amber-400" />
                  Official Circulars & Instructions from Principal
                </h3>
                <p className="text-xs text-slate-400">
                  Direct official announcements published by Principal Office (Mr Mahendra Rajput)
                </p>
              </div>

              {onTabChange && (
                <button
                  onClick={() => onTabChange('notices')}
                  className="px-3.5 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>View All Circulars ({notices.length})</span>
                </button>
              )}
            </div>

            {notices.length === 0 ? (
              <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl text-center text-xs text-slate-500">
                No active circulars from the Principal currently.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {notices.slice(0, 2).map((n, idx) => {
                  const isForFaculty = n.targetAudience === 'TEACHERS';
                  const isForEveryone = n.targetAudience === 'ALL';

                  return (
                    <div
                      key={`dashboard-notice-${n.id || idx}-${idx}`}
                      className="p-4 bg-slate-950 border border-slate-800/90 hover:border-slate-700/80 rounded-xl space-y-2.5 transition-all text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            isForFaculty
                              ? 'bg-purple-500/15 text-purple-300 border-purple-500/30'
                              : isForEveryone
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                              : 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                          }`}
                        >
                          {isForFaculty ? '👨‍🏫 Faculty Directives' : isForEveryone ? '🏛️ All College' : `${n.targetAudience} Students`}
                        </span>

                        <span className="text-[10px] font-mono text-slate-400">
                          {new Date(n.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>

                      <h4 className="font-bold text-white text-sm line-clamp-1">{n.title}</h4>
                      <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed">{n.content}</p>

                      <div className="pt-2 border-t border-slate-800/50 flex items-center justify-between text-[10px] text-slate-500">
                        <span>Issued by: {n.publishedBy || 'Principal Mr Mahendra Rajput'}</span>
                        {onTabChange && (
                          <button
                            onClick={() => onTabChange('notices')}
                            className="text-amber-400 hover:text-amber-300 font-semibold underline cursor-pointer"
                          >
                            Read Full Circular
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* STUDENT ATTENDANCE & ATTENDANCE RECHECK */}
      {(activeTab === 'student-attendance' || activeTab === 'recheck' || activeTab === 'student-list') && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            
            {/* Header + Academic Year Filter */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5 text-emerald-400" />
                  Student Attendance & Physical Recheck
                </h3>
                <p className="text-xs text-slate-400">Verify online student logins and recheck physical classroom presence</p>
              </div>

              <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
                {(['FY B.Sc. IT', 'SY B.Sc. IT', 'TY B.Sc. IT'] as AcademicYear[]).map(yr => (
                  <button
                    key={yr}
                    onClick={() => setSelectedYear(yr)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedYear === yr
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            {/* Attendance Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Roll / ID</th>
                    <th className="px-4 py-3">Student Name</th>
                    <th className="px-4 py-3">Today Online Status</th>
                    <th className="px-4 py-3">GPS Distance</th>
                    <th className="px-4 py-3">Face Score</th>
                    <th className="px-4 py-3 text-right">Physical Recheck Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {students.map((st, sIdx) => {
                    const rec = attendanceRecords.find(a => a.userId === st.id);
                    const isTargeting = recheckTargetId === (rec ? rec.id : null);

                    return (
                      <tr key={`tch-st-${st.id || sIdx}-${sIdx}`} className="hover:bg-slate-800/40">
                        <td className="px-4 py-3 font-mono">
                          <span className="font-bold text-slate-200">#{st.rollNumber || 'N/A'}</span> ({st.id})
                        </td>
                        <td className="px-4 py-3 font-semibold text-slate-100">{st.name}</td>
                        <td className="px-4 py-3">
                          {rec ? (
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              rec.status === 'CHECKED_INVALID' || rec.status === 'ABSENT'
                                ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            }`}>
                              {rec.status} ({rec.time})
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400">
                              ABSENT / UNMARKED
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 font-mono">{rec ? `${rec.distanceFromCollegeMeters} m` : '-'}</td>
                        <td className="px-4 py-3 font-mono">{rec ? `${rec.faceMatchScore}%` : '-'}</td>
                        <td className="px-4 py-3 text-right">
                          {rec ? (
                            <button
                              onClick={() => setRecheckTargetId(rec.id)}
                              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold rounded-lg text-xs transition-colors cursor-pointer"
                            >
                              Recheck Status
                            </button>
                          ) : (
                            <span className="text-slate-500 text-[11px]">No online record</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Recheck Modal Drawer */}
            {recheckTargetId && (
              <div className="p-4 bg-slate-950 border border-emerald-500/30 rounded-xl space-y-3">
                <h4 className="font-bold text-emerald-400 text-xs">Verify Student Presence in Classroom</h4>
                
                <div className="flex items-center gap-3">
                  <label className="text-xs text-slate-300">Set Verified Status:</label>
                  <select
                    value={recheckStatus}
                    onChange={e => setRecheckStatus(e.target.value as any)}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                  >
                    <option value="CHECKED_VALID">VALID - Physically Present in Class</option>
                    <option value="CHECKED_INVALID">INVALID - Left Campus / Absent in Class</option>
                  </select>
                </div>

                <textarea
                  value={recheckComments}
                  onChange={e => setRecheckComments(e.target.value)}
                  placeholder="Mandatory teacher verification comments (e.g. Verified physically during Lab session)..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-xs text-white placeholder-slate-500 focus:outline-none"
                  rows={2}
                />

                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => setRecheckTargetId(null)}
                    className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleRecheckSubmit(recheckTargetId)}
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-bold"
                  >
                    Confirm Recheck
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* RELEVANT SYLLABUS TAB (FACULTY ACCESS - SECTION 6) */}
      {activeTab === 'syllabus' && (
        <div className="space-y-6">
          {/* Academic Level & Semester Selectors */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">Academic Level:</span>
              {(['FY B.Sc. IT', 'SY B.Sc. IT', 'TY B.Sc. IT'] as AcademicYear[]).map(yr => (
                <button
                  key={`tch-yr-${yr}`}
                  onClick={() => {
                    setSyllabusYear(yr);
                    setSyllabusSem(yr === 'TY B.Sc. IT' ? 5 : yr === 'SY B.Sc. IT' ? 3 : 1);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    syllabusYear === yr
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">Semester:</span>
              {syllabusYear === 'TY B.Sc. IT' ? (
                <>
                  <button
                    onClick={() => setSyllabusSem(5)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      syllabusSem === 5 ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester V
                  </button>
                  <button
                    onClick={() => setSyllabusSem(6)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      syllabusSem === 6 ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester VI
                  </button>
                </>
              ) : syllabusYear === 'SY B.Sc. IT' ? (
                <>
                  <button
                    onClick={() => setSyllabusSem(3)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      syllabusSem === 3 ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester III
                  </button>
                  <button
                    onClick={() => setSyllabusSem(4)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      syllabusSem === 4 ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester IV
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setSyllabusSem(1)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      syllabusSem === 1 ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}
                  >
                    Semester I
                  </button>
                  <button
                    onClick={() => setSyllabusSem(2)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      syllabusSem === 2 ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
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
            const activeLevel = syllabusYear.startsWith('FY') ? 'FY' : syllabusYear.startsWith('SY') ? 'SY' : 'TY';
            const matchedDoc = syllabusDocs.find(d => {
              if (d.academicLevel === activeLevel) return true;
              if (d.academicYear === syllabusYear) return true;
              return false;
            }) || null;

            return (
              <OfficialPdfViewer
                document={matchedDoc}
                academicYear={syllabusYear}
                academicLevel={activeLevel}
                selectedSemester={syllabusSem}
                availableSubjects={syllabusSubjects}
                userRole={teacher.role}
              />
            );
          })()}
        </div>
      )}
      {false && activeTab === 'syllabus' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={collegeLogo}
                  alt="Official College Logo"
                  className="w-12 h-12 rounded-xl object-cover border border-slate-700 shadow-md shadow-emerald-500/20 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-emerald-400" />
                    Faculty Academic Syllabus Portal
                  </h3>
                  <p className="text-xs text-slate-400">
                    Savitribai Phule Pune University (SPPU) Curriculum • PU/PN/S/510/2021
                  </p>
                </div>
              </div>

              {syllabusDocs.map((doc, dIdx) => (
                <button
                  type="button"
                  key={`tch-syl-doc-${doc.id || dIdx}-${dIdx}`}
                  onClick={() => void api.openProtectedPdf(`/api/syllabus/download/${doc.id}`, doc.fileName, true)}
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-2 shadow-md cursor-pointer shrink-0"
                >
                  <Download className="w-4 h-4" /> Download Official PDF ({doc.fileSize})
                </button>
              ))}
            </div>

            {/* Academic Level & Semester Selectors */}
            <div className="flex flex-wrap items-center gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Academic Level:</span>
                {(['FY B.Sc. IT', 'SY B.Sc. IT', 'TY B.Sc. IT'] as AcademicYear[]).map(yr => (
                  <button
                    key={`tch-yr-${yr}`}
                    onClick={() => {
                      setSyllabusYear(yr);
                      setSyllabusSem(yr === 'TY B.Sc. IT' ? 5 : yr === 'SY B.Sc. IT' ? 3 : 1);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      syllabusYear === yr
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <span className="text-xs font-semibold text-slate-400">Semester:</span>
                {syllabusYear === 'TY B.Sc. IT' ? (
                  <>
                    <button
                      onClick={() => setSyllabusSem(5)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        syllabusSem === 5 ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Semester V
                    </button>
                    <button
                      onClick={() => setSyllabusSem(6)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        syllabusSem === 6 ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Semester VI
                    </button>
                  </>
                ) : syllabusYear === 'SY B.Sc. IT' ? (
                  <>
                    <button
                      onClick={() => setSyllabusSem(3)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        syllabusSem === 3 ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Semester III
                    </button>
                    <button
                      onClick={() => setSyllabusSem(4)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        syllabusSem === 4 ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Semester IV
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setSyllabusSem(1)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        syllabusSem === 1 ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Semester I
                    </button>
                    <button
                      onClick={() => setSyllabusSem(2)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        syllabusSem === 2 ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Semester II
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Subjects List */}
            <div className="space-y-4">
              {syllabusSubjects.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500 bg-slate-950 border border-slate-800 rounded-xl">
                  No subject records found for {syllabusYear} - Semester {syllabusSem}.
                </div>
              ) : (
                syllabusSubjects.map((sub, sIdx) => {
                  const isExpanded = expandedSubjectId === sub.id;
                  const chaps = subjectChapters[sub.id] || [];

                  return (
                    <div
                      key={`tch-sub-${sub.id || sIdx}-${sIdx}`}
                      className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden transition-all"
                    >
                      <div
                        onClick={() => toggleSubjectExpand(sub.id)}
                        className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-900/60 transition-colors"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                              {sub.code}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">
                              Credits: {sub.credits || 2}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                              {sub.category || 'MAJOR'}
                            </span>
                          </div>
                          <h4 className="font-bold text-slate-100 text-base">{sub.name}</h4>
                          <p className="text-xs text-slate-400 line-clamp-2 max-w-3xl">{sub.description}</p>
                        </div>

                        <div className="text-emerald-400 text-xs font-semibold flex items-center gap-1 shrink-0 ml-4">
                          <span>{isExpanded ? 'Hide Details' : 'View Units & Chapters'}</span>
                          <span className="text-base">{isExpanded ? '▲' : '▼'}</span>
                        </div>
                      </div>

                      {/* Expanded Subject Units */}
                      {isExpanded && (
                        <div className="p-5 border-t border-slate-800 bg-slate-900/40 space-y-5 text-xs">
                          {sub.courseObjectives && sub.courseObjectives.length > 0 && (
                            <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
                              <h5 className="font-bold text-slate-200 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-emerald-400" /> Course Objectives:
                              </h5>
                              <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
                                {sub.courseObjectives.map((obj, i) => (
                                  <li key={`tch-cobj-${i}`}>{obj}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {sub.courseOutcomes && sub.courseOutcomes.length > 0 && (
                            <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
                              <h5 className="font-bold text-slate-200 flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Course Outcomes:
                              </h5>
                              <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
                                {sub.courseOutcomes.map((co, i) => (
                                  <li key={`tch-co-${i}`}>{co}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="space-y-3">
                            <h5 className="font-bold text-slate-200 flex items-center gap-2">
                              <Layers className="w-4 h-4 text-emerald-400" /> Units & Topics Breakdown:
                            </h5>

                            {chaps.length === 0 ? (
                              <div className="p-4 text-center text-slate-500 bg-slate-950 rounded-xl">
                                Loading chapter details...
                              </div>
                            ) : (
                              chaps.map((chap, cIdx) => (
                                <div
                                  key={`tch-chap-${chap.id || cIdx}-${cIdx}`}
                                  className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2"
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="font-bold text-emerald-400 text-xs">
                                      Unit {chap.chapterNumber}: {chap.title}
                                    </span>
                                    {chap.estimatedHours && (
                                      <span className="text-[10px] text-slate-500 font-mono">
                                        {chap.estimatedHours} Lecture Hours
                                      </span>
                                    )}
                                  </div>

                                  {chap.subtopics && chap.subtopics.length > 0 && (
                                    <div className="pl-3 border-l-2 border-emerald-500/30 space-y-1 mt-2">
                                      <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                                        {chap.subtopics.map((tp, idx) => (
                                          <li key={`tch-subtp-${chap.id || cIdx}-${idx}`}>{tp}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

          </div>
        </div>
      )}

      {/* EDUCATIONAL VIDEOS MANAGER */}
      {activeTab === 'videos' && (
        <div className="space-y-6">
          
          {/* Header & Add Video Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Video className="w-5 h-5 text-rose-400" />
                  Educational YouTube Videos & Lectures Manager
                </h3>
                <p className="text-xs text-slate-400">Add YouTube tutorials, reference lectures, and chapter materials for students</p>
              </div>
              <div className="px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-xl text-xs font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>YouTube Direct Integration</span>
              </div>
            </div>

            <form onSubmit={handleAddVideoSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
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
                  placeholder="e.g. Core Java / Python / Cloud Computing"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Chapter / Topic Title</label>
                <input
                  type="text"
                  value={newVidChapter}
                  onChange={e => setNewVidChapter(e.target.value)}
                  placeholder="e.g. Unit 2: Object-Oriented Inheritance & Polymorphism"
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
                  placeholder="e.g. Complete Step-by-Step Practical Demonstration"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div className="sm:col-span-2">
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
                  Paste standard YouTube link, short link (youtu.be), or YouTube Shorts URL
                </span>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-slate-300 font-semibold mb-1">Lecture Description / Learning Notes (Optional)</label>
                <textarea
                  value={newVidDescription}
                  onChange={e => setNewVidDescription(e.target.value)}
                  placeholder="Brief summary of topics covered, code walkthrough details, or reference timestamps..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-rose-500"
                  rows={2}
                />
              </div>

              {/* Live YouTube Thumbnail Preview */}
              {newVidUrl && isValidYouTubeUrl(newVidUrl) && (
                <div className="sm:col-span-2 p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center gap-4">
                  <div className="w-28 h-16 rounded-lg overflow-hidden bg-black shrink-0 relative border border-slate-700">
                    <img
                      src={getYouTubeThumbnail(newVidUrl)}
                      alt="YouTube Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <Play className="w-5 h-5 text-white fill-white" />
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

              <div className="sm:col-span-2 flex justify-end pt-1">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-lg shadow-rose-500/20 transition-all"
                >
                  <Plus className="w-4 h-4" /> Add Educational Video
                </button>
              </div>
            </form>
          </div>

          {/* Videos List, Search & Filter Bar */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-slate-400 mr-1 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5 text-slate-400" /> Filter:
                </span>
                {['ALL', 'FY B.Sc. IT', 'SY B.Sc. IT', 'TY B.Sc. IT'].map(year => (
                  <button
                    key={`tch-filter-${year}`}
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
                  placeholder="Search video, subject..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            {/* Videos Grid */}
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
                    <p className="text-[11px] text-slate-600">Try adjusting your filter or attach a new YouTube video above.</p>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filtered.map((vid, vIdx) => {
                    const thumb = getYouTubeThumbnail(vid.url);
                    return (
                      <div
                        key={`tch-vid-${vid.id || vIdx}-${vIdx}`}
                        className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all flex flex-col shadow-lg group"
                      >
                        {/* Thumbnail with overlay */}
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

                        {/* Content */}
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
                                title="Watch in App"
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

        </div>
      )}

      {/* OFFICIAL NOTICES & FACULTY CIRCULARS */}
      {activeTab === 'notices' && (
        <div className="space-y-6">
          {/* Header & Meta */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                Official College Notices & Faculty Circulars
              </h3>
              <p className="text-xs text-slate-400">
                Official notices, academic schedules, and directives issued by Principal Mr Mahendra Rajput and administration.
              </p>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-300 text-xs font-mono shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Office of Principal: <strong className="text-white">Mr Mahendra Rajput</strong></span>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Notices</div>
              <div className="text-2xl font-black text-white mt-0.5">{notices.length}</div>
              <div className="text-[10px] text-slate-500">Published to date</div>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Faculty Directives</div>
              <div className="text-2xl font-black text-purple-400 mt-0.5">
                {notices.filter(n => n.targetAudience === 'TEACHERS').length}
              </div>
              <div className="text-[10px] text-purple-500/80">Teachers Only</div>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">College Wide</div>
              <div className="text-2xl font-black text-emerald-400 mt-0.5">
                {notices.filter(n => n.targetAudience === 'ALL').length}
              </div>
              <div className="text-[10px] text-emerald-500/80">All Faculty & Students</div>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Student Circulars</div>
              <div className="text-2xl font-black text-blue-400 mt-0.5">
                {notices.filter(n => ['FY', 'SY', 'TY'].includes(n.targetAudience)).length}
              </div>
              <div className="text-[10px] text-blue-500/80">FY / SY / TY Classes</div>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
              <span className="text-xs font-semibold text-slate-400 mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Filter:
              </span>
              {[
                { key: 'ALL', label: 'All Notices' },
                { key: 'TEACHERS', label: '👨‍🏫 Faculty Only' },
                { key: 'CAMPUS_ALL', label: '🏛️ College Wide (ALL)' },
                { key: 'STUDENTS', label: '🎓 Student Circulars' }
              ].map(tab => {
                const isSelected =
                  (tab.key === 'CAMPUS_ALL' && noticeAudienceFilter === 'CAMPUS_ALL') ||
                  (tab.key !== 'CAMPUS_ALL' && noticeAudienceFilter === tab.key);

                return (
                  <button
                    key={`tch-notice-tab-${tab.key}`}
                    onClick={() => setNoticeAudienceFilter(tab.key)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                        : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    {tab.label}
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
                placeholder="Search circulars..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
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
              if (noticeAudienceFilter === 'TEACHERS' && n.targetAudience !== 'TEACHERS') return false;
              if (noticeAudienceFilter === 'CAMPUS_ALL' && n.targetAudience !== 'ALL') return false;
              if (noticeAudienceFilter === 'STUDENTS' && !['FY', 'SY', 'TY'].includes(n.targetAudience)) return false;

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
                <div className="p-12 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-2">
                  <FileText className="w-10 h-10 text-slate-600 mx-auto" />
                  <div className="text-white font-bold text-base">No notices found</div>
                  <div className="text-xs text-slate-400 max-w-sm mx-auto">
                    {noticeSearchQuery
                      ? 'No circulars matched your keyword search. Try another phrase.'
                      : 'There are currently no circulars published under this category.'}
                  </div>
                </div>
              );
            }

            return (
              <div className="space-y-4">
                {filtered.map((n, idx) => {
                  const isForFaculty = n.targetAudience === 'TEACHERS';
                  const isForEveryone = n.targetAudience === 'ALL';

                  return (
                    <div
                      key={`tch-notice-card-${n.id || idx}-${idx}`}
                      className="p-6 bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-2xl shadow-xl space-y-4 transition-all"
                    >
                      {/* Card Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-800/80">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                              isForFaculty
                                ? 'bg-purple-500/15 text-purple-300 border-purple-500/30'
                                : isForEveryone
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                : 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                            }`}
                          >
                            {isForFaculty ? '👨‍🏫 Teaching Faculty Only' : isForEveryone ? '🏛️ All Students & Faculty' : `🎓 ${n.targetAudience} Students Circular`}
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
                        </div>

                        <div className="text-[11px] text-amber-400/90 font-mono font-semibold flex items-center gap-1.5">
                          <span>Issued by:</span>
                          <strong className="text-white">{n.publishedBy || 'Principal Mr Mahendra Rajput'}</strong>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-2">
                        <h4 className="font-bold text-white text-base leading-snug">{n.title}</h4>
                        <p className="text-slate-300 text-xs leading-relaxed whitespace-pre-wrap">{n.content}</p>
                      </div>

                      {/* Optional Attached Document / Image */}
                      {n.imageUrl && (
                        <div className="pt-2">
                          <img
                            src={n.imageUrl}
                            alt={n.title}
                            className="max-h-60 rounded-xl object-cover border border-slate-800"
                            onError={e => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        </div>
                      )}

                      {/* Card Footer */}
                      <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                        <span>Notice ID: {n.id}</span>
                        <span className="text-emerald-400/80 font-bold">✓ Official Circular Verified</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}

      <CameraFaceModal
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
        onSuccess={handleMarkTeacherAttendanceSuccess}
        userRoleName="Teacher"
      />

      {/* YouTube Player In-App Modal */}
      {videoPlayerModal && (
        <YouTubePlayerModal
          video={videoPlayerModal}
          onClose={() => setVideoPlayerModal(null)}
        />
      )}

      {/* In-App Video Delete Confirmation Modal */}
      {deleteVideoConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-150">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 text-white shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-white">Delete Educational Video?</h3>
                <p className="text-xs text-slate-400">This action will remove the video from student access.</p>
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

    </div>
  );
};
