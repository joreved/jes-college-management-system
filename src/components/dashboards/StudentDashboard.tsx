import React, { useState, useEffect } from 'react';
import { User, AttendanceRecord, Subject, Chapter, SyllabusDocument, EducationalVideo, Notice } from '../../types';
import { api } from '../../services/api';
import { CameraFaceModal } from '../common/CameraFaceModal';
import { AIStudyAssistant } from '../ai/AIStudyAssistant';
import { OfficialPdfViewer } from '../syllabus/OfficialPdfViewer';
import { getSafeExternalUrl } from '../../utils/youtube';
import collegeLogo from '../../assets/images/college_logo_emblem_1786263185389.jpg';
import {
  CheckSquare,
  BookOpen,
  Video,
  FileText,
  User as UserIcon,
  Calendar,
  Clock,
  ShieldCheck,
  Download,
  ExternalLink,
  MapPin,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  XCircle,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Layers,
  HelpCircle
} from 'lucide-react';

interface StudentDashboardProps {
  student: User;
  activeTab: string;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ student, activeTab }) => {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [syllabusDocs, setSyllabusDocs] = useState<SyllabusDocument[]>([]);
  const [videos, setVideos] = useState<EducationalVideo[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [actionSuccessMsg, setActionSuccessMsg] = useState('');
  const [actionErrorMsg, setActionErrorMsg] = useState('');

  // Syllabus View State
  const defaultSem = student.academicYear === 'TY B.Sc. IT' ? 5 : student.academicYear === 'SY B.Sc. IT' ? 3 : 1;
  const [selectedSemester, setSelectedSemester] = useState<number>(defaultSem);
  const [expandedSubjectId, setExpandedSubjectId] = useState<string | null>(null);
  const [subjectChapters, setSubjectChapters] = useState<Record<string, Chapter[]>>({});

  useEffect(() => {
    loadStudentData();
  }, [student, selectedSemester]);

  const loadStudentData = async () => {
    try {
      const studentLevel = student.academicYear.startsWith('FY') ? 'FY' : student.academicYear.startsWith('SY') ? 'SY' : 'TY';
      const [attData, subData, sylData, vidData, notData] = await Promise.all([
        api.getAttendance({ userId: student.id }),
        api.getSubjects(student.academicYear, selectedSemester),
        api.getSyllabusDocs(student.academicYear, studentLevel, selectedSemester, {
          role: student.role,
          academicYear: student.academicYear
        }),
        api.getVideos(student.academicYear),
        api.getNotices(student.academicYear ? student.academicYear.split(' ')[0] : 'ALL')
      ]);

      setAttendance(attData);
      setSubjects(subData);
      setSyllabusDocs(sylData);
      setVideos(vidData);
      setNotices(notData);
    } catch (err) {
      console.error('Error loading student dashboard data:', err);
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

  const handleMarkAttendanceSuccess = async (geoData: { capturedImageData: string; latitude: number; longitude: number }) => {
    setActionSuccessMsg('');
    setActionErrorMsg('');
    try {
      const res = await api.markAttendance({
        userId: student.id,
        capturedImageData: geoData.capturedImageData,
        latitude: geoData.latitude,
        longitude: geoData.longitude
      });
      setActionSuccessMsg(res.message || 'Attendance recorded successfully!');
      await loadStudentData();
    } catch (err: any) {
      setActionErrorMsg(err.message || 'Failed to mark attendance.');
      throw err;
    }
  };

  // Calculate Attendance Summary
  const istDateString = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const istDate = new Date(istDateString);
  const isSunday = istDate.getDay() === 0;
  const year = istDate.getFullYear();
  const month = String(istDate.getMonth() + 1).padStart(2, '0');
  const day = String(istDate.getDate()).padStart(2, '0');
  const todayStr = `${year}-${month}-${day}`;

  const todayRecord = attendance.find(a => a.date === todayStr);
  const totalDays = 25; // standard academic month base
  const presentDays = attendance.filter(a => a.status === 'PRESENT' || a.status === 'CHECKED_VALID').length;
  const absentDays = attendance.filter(a => a.status === 'ABSENT' || a.status === 'CHECKED_INVALID').length;
  const attendancePercentage = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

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

      {/* Action Banners */}
      {actionSuccessMsg && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-2xl flex items-center gap-3 text-xs font-semibold shadow-lg">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{actionSuccessMsg}</span>
        </div>
      )}

      {actionErrorMsg && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-2xl flex items-center gap-3 text-xs font-semibold shadow-lg">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          <span>{actionErrorMsg}</span>
        </div>
      )}

      {/* DASHBOARD TAB OVERVIEW */}
      {(activeTab === 'dashboard' || activeTab === 'attendance') && (
        <div className="space-y-6">
          
          {/* Top Profile Summary Card with Official College Logo */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src={collegeLogo}
                alt="JES College Emblem Logo"
                className="w-16 h-16 rounded-2xl object-cover border border-slate-700 shadow-lg shadow-blue-500/20 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-white">{student.name}</h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {student.academicYear || 'FY B.Sc. IT'}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    Div: {student.division || 'A'}
                  </span>
                </div>
                <div className="text-xs text-slate-400 flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 font-mono">
                  <span>PRN / Student ID: <strong className="text-slate-200">{student.studentId || student.id}</strong></span>
                  <span>Roll No: <strong className="text-slate-200">{student.rollNumber || 'N/A'}</strong></span>
                  <span>Email: <strong className="text-slate-200">{student.email}</strong></span>
                </div>
              </div>
            </div>

            {/* Quick Action & Today's Attendance Badge */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Today's Status</div>
                {todayRecord ? (
                  <div className="text-emerald-400 font-bold flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" /> Present ({todayRecord.time})
                  </div>
                ) : isSunday ? (
                  <div className="text-amber-400 font-bold flex items-center gap-1 mt-0.5">
                    <AlertCircle className="w-4 h-4" /> Sunday Holiday
                  </div>
                ) : (
                  <div className="text-amber-400 font-bold flex items-center gap-1 mt-0.5">
                    <Clock className="w-4 h-4" /> Not Marked Yet
                  </div>
                )}
              </div>

              <button
                id="student-mark-attendance-btn"
                onClick={() => {
                  if (isSunday) {
                    setActionErrorMsg('Attendance is unavailable on Sunday because the college is closed.');
                    return;
                  }
                  setIsCameraModalOpen(true);
                }}
                disabled={isSunday}
                className={`px-5 py-3 font-bold text-xs rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isSunday
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/20'
                }`}
              >
                <ShieldCheck className="w-4 h-4" /> {isSunday ? 'Sunday Holiday' : "Mark Today's Attendance"}
              </button>
            </div>
          </div>

          {/* Attendance Analytics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Working Days</div>
              <div className="text-2xl font-black text-white mt-1">{totalDays} Days</div>
              <div className="text-[11px] text-slate-500 mt-1">Current Academic Term</div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Present Days</div>
              <div className="text-2xl font-black text-emerald-400 mt-1">{presentDays} Days</div>
              <div className="text-[11px] text-emerald-500/80 mt-1">Verified with GPS & Face</div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Absent Days</div>
              <div className="text-2xl font-black text-rose-400 mt-1">{absentDays} Days</div>
              <div className="text-[11px] text-rose-500/80 mt-1">Unexcused / Missed</div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Attendance Percentage</div>
              <div className="text-2xl font-black text-blue-400 mt-1">{attendancePercentage}%</div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
                <div className="bg-blue-500 h-full rounded-full transition-all" style={{ width: `${attendancePercentage}%` }} />
              </div>
            </div>
          </div>

          {/* Attendance History Log Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-blue-400" />
                  My Attendance History
                </h3>
                <p className="text-xs text-slate-400">Recorded GPS location, face score & timestamp logs</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">GPS Distance</th>
                    <th className="px-4 py-3">Face Verification</th>
                    <th className="px-4 py-3">Teacher Recheck</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {attendance.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-6 text-center text-slate-500">
                        No attendance records found. Click "Mark Today's Attendance" to log your entry.
                      </td>
                    </tr>
                  ) : (
                    attendance.map((rec, idx) => (
                      <tr key={`stud-att-${rec.id || idx}-${idx}`} className="hover:bg-slate-800/40 transition-colors">
                        <td className="px-4 py-3 text-slate-200 font-semibold">{rec.date}</td>
                        <td className="px-4 py-3">{rec.time}</td>
                        <td className="px-4 py-3">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {rec.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">{rec.distanceFromCollegeMeters} meters</td>
                        <td className="px-4 py-3 text-blue-400 font-bold">{rec.faceMatchScore}% Match</td>
                        <td className="px-4 py-3 text-slate-400 font-sans text-[11px]">
                          {rec.verifiedByTeacher ? (
                            <span className="text-emerald-400 font-medium">
                              Verified by {rec.verifiedByTeacher} ({rec.teacherComments || 'Valid'})
                            </span>
                          ) : (
                            <span className="text-slate-500">Pending verification</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* SYLLABUS TAB */}
      {activeTab === 'syllabus' && (
        <div className="space-y-6">
          {/* Semester Switcher Navigation Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Academic Semester:
              </span>
              <div className="flex items-center gap-1.5">
                {student.academicYear === 'TY B.Sc. IT' ? (
                  <>
                    <button
                      onClick={() => setSelectedSemester(5)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedSemester === 5
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      Semester V (3rd Year)
                    </button>
                    <button
                      onClick={() => setSelectedSemester(6)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedSemester === 6
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      Semester VI (3rd Year)
                    </button>
                  </>
                ) : student.academicYear === 'SY B.Sc. IT' ? (
                  <>
                    <button
                      onClick={() => setSelectedSemester(3)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedSemester === 3
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      Semester III (2nd Year)
                    </button>
                    <button
                      onClick={() => setSelectedSemester(4)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedSemester === 4
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      Semester IV (2nd Year)
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setSelectedSemester(1)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedSemester === 1
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      Semester I (1st Year)
                    </button>
                    <button
                      onClick={() => setSelectedSemester(2)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedSemester === 2
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      Semester II (1st Year)
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Official SPPU Document Viewer Active</span>
            </div>
          </div>

          {/* Render Original Official PDF in In-Browser Viewer */}
          {(() => {
            const activeLevel = student.academicYear.startsWith('FY') ? 'FY' : student.academicYear.startsWith('SY') ? 'SY' : 'TY';
            const matchedDoc = syllabusDocs.find(d => {
              if (d.academicLevel === activeLevel) return true;
              if (d.academicYear === student.academicYear) return true;
              return false;
            }) || null;

            return (
              <OfficialPdfViewer
                document={matchedDoc}
                academicYear={student.academicYear}
                academicLevel={activeLevel}
                selectedSemester={selectedSemester}
                availableSubjects={subjects}
                userRole={student.role}
              />
            );
          })()}
        </div>
      )}

      {/* AI ASSISTANT TAB */}
      {activeTab === 'ai-assistant' && (
        <AIStudyAssistant student={student} />
      )}

      {/* EDUCATIONAL VIDEOS TAB */}
      {activeTab === 'videos' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Video className="w-5 h-5 text-rose-400" />
                Educational Videos for {student.academicYear}
              </h3>
              <p className="text-xs text-slate-400">Video tutorials attached by your course faculty</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {videos.length === 0 ? (
                <div className="col-span-2 text-center text-xs text-slate-500 py-10">No educational videos uploaded yet for your academic year.</div>
              ) : (
                videos.map((vid, vIdx) => (
                  <div key={`stud-vid-${vid.id || vIdx}-${vIdx}`} className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] font-bold rounded">
                        {vid.subjectName}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">{vid.chapterTitle}</span>
                    </div>
                    <h4 className="font-bold text-slate-100 text-sm">{vid.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{vid.description}</p>
                    <a
                      href={getSafeExternalUrl(vid.url)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 pt-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Watch Video Resource
                    </a>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* INSTRUCTIONS / NOTICES TAB */}
      {activeTab === 'notices' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <img
                src={collegeLogo}
                alt="Official College Logo"
                className="w-10 h-10 rounded-xl object-cover border border-slate-700 shadow-sm shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-amber-400" />
                  Official Circulars & College Notices
                </h3>
                <p className="text-xs text-slate-400">J.E.S. Shankarrao Butte Patil B.Sc. IT College, Junnar</p>
              </div>
            </div>

            <div className="space-y-4">
              {notices.length === 0 ? (
                <div className="text-center text-xs text-slate-500 py-10">No official notices posted at this time.</div>
              ) : (
                notices.map((n, nIdx) => (
                  <div key={`stud-notice-${n.id || nIdx}-${nIdx}`} className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold rounded">
                        {n.targetAudience} Audience
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        Published by {n.publishedBy} • {new Date(n.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-100 text-sm">{n.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">{n.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* PROFILE TAB */}
      {activeTab === 'profile' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl max-w-2xl mx-auto space-y-6">
          <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center font-bold text-2xl text-white">
              {student.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{student.name}</h3>
              <p className="text-xs text-blue-400 font-mono">{student.id}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Academic Year</span>
              <span className="font-semibold text-slate-200">{student.academicYear}</span>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Roll Number</span>
              <span className="font-semibold text-slate-200">{student.rollNumber || 'N/A'}</span>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Registered Email</span>
              <span className="font-semibold text-slate-200">{student.email}</span>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Mobile Number</span>
              <span className="font-semibold text-slate-200">{student.mobile}</span>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Facial Biometric Status</span>
              <span className="font-semibold text-emerald-400 flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Enrolled & Verified
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Camera Face Modal */}
      <CameraFaceModal
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
        onSuccess={handleMarkAttendanceSuccess}
        userRoleName="Student"
      />

    </div>
  );
};
