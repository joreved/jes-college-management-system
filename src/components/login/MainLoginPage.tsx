import React, { useState } from 'react';
import { UserRole, User } from '../../types';
import { api } from '../../services/api';
import { StudentRegistrationModal } from './StudentRegistrationModal';
import { TeacherRegistrationModal } from './TeacherRegistrationModal';
import { GraduationCap, UserCheck, Building2, ShieldCheck, ArrowRight, Lock, Key, AlertCircle, Sparkles, Building, CheckCircle2, UserPlus, Mail } from 'lucide-react';
import collegeLogo from '../../assets/images/college_logo_emblem_1786263185389.jpg';
import campusBanner from '../../assets/images/college_campus_banner_1786263165658.jpg';

interface MainLoginPageProps {
  onLoginSuccess: (user: User) => void;
  collegeName: string;
}

export const MainLoginPage: React.FC<MainLoginPageProps> = ({ onLoginSuccess, collegeName }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('STUDENT');
  const [userIdInput, setUserIdInput] = useState('TY.BSC.IT.8');
  const [passwordInput, setPasswordInput] = useState('StudentPass@123');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showTeacherRegisterModal, setShowTeacherRegisterModal] = useState(false);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setErrorMsg('');

    // Pre-fill default IDs for fast testing
    switch (role) {
      case 'STUDENT':
        setUserIdInput('TY.BSC.IT.8');
        setPasswordInput('StudentPass@123');
        break;
      case 'TEACHER':
        setUserIdInput('PROF.PATIL.BSCIT');
        setPasswordInput('TeacherPass@123');
        break;
      case 'PRINCIPAL':
        setUserIdInput('PRINCIPAL.JES.BSCIT');
        setPasswordInput('PrincipalPass@123');
        break;
      case 'SUPER_ADMIN':
        setUserIdInput('ADMIN.JES.BSCIT');
        setPasswordInput('AdminPassword@123');
        break;
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userIdInput || !passwordInput) {
      setErrorMsg('Please enter both User ID and Password.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await api.login(userIdInput, passwordInput, selectedRole);
      setLoading(false);
      onLoginSuccess(res.user);
    } catch (err: any) {
      setLoading(false);
      setErrorMsg(err.message || 'Login failed. Please verify credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-blue-500 selection:text-white">
      
      {/* Top Banner Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur-md sticky top-0 z-20 px-4 py-3 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={collegeLogo}
              alt="JES College Emblem Logo"
              className="w-10 h-10 rounded-xl object-cover border border-slate-700 shadow-lg shadow-blue-500/20"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="text-sm sm:text-base font-bold text-slate-100 leading-tight">
                {collegeName}
              </h1>
              <p className="text-xs text-blue-400 font-medium">
                B.Sc. Information Technology • Official CMS Portal
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 font-mono bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>FY | SY | TY Academic Portal Live</span>
          </div>
        </div>
      </header>

      {/* Main Login Area */}
      <main className="max-w-6xl mx-auto px-4 py-10 sm:px-6 w-full flex-1 flex flex-col lg:flex-row items-center justify-center gap-10">
        
        {/* Left Side Info / Hero */}
        <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl mb-4 group">
            <img
              src={campusBanner}
              alt="JES College Campus"
              className="w-full h-48 sm:h-56 object-cover transform group-hover:scale-105 transition-transform duration-700 brightness-90"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-4">
              <span className="text-xs font-semibold text-slate-200 bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full border border-slate-700">
                JES Shankarrao Butte Patil College Campus
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Enterprise College Management System</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Secure Role-Based Academic Management
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
            Integrated portal for Students, Faculty, Principal, and System Administration featuring real-time GPS & Face Verification attendance, AI Study Assistant, Syllabus management, and audit logs.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2 text-left">
            <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">Face & GPS Attendance</div>
                <div className="text-[11px] text-slate-400">Strict college geofence</div>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl flex items-center gap-3">
              <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">Gemini AI Assistant</div>
                <div className="text-[11px] text-slate-400">B.Sc. IT academic context</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Login Portal Card */}
        <div className="lg:w-1/2 w-full max-w-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            
            {/* Header prompt */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white mb-1">Select Login Role</h3>
              <p className="text-xs text-slate-400">Choose your authorization role to enter the portal</p>
            </div>

            {/* Role Selection Buttons (4 Options) */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <button
                type="button"
                id="role-btn-student"
                onClick={() => handleRoleSelect('STUDENT')}
                className={`p-3 rounded-xl border text-left flex flex-col items-start gap-1.5 transition-all cursor-pointer ${
                  selectedRole === 'STUDENT'
                    ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-md shadow-blue-500/10'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <GraduationCap className="w-5 h-5 text-blue-400" />
                <span className="text-xs font-bold">LOGIN AS STUDENT</span>
              </button>

              <button
                type="button"
                id="role-btn-teacher"
                onClick={() => handleRoleSelect('TEACHER')}
                className={`p-3 rounded-xl border text-left flex flex-col items-start gap-1.5 transition-all cursor-pointer ${
                  selectedRole === 'TEACHER'
                    ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-500/10'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <UserCheck className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-bold">LOGIN AS TEACHER</span>
              </button>

              <button
                type="button"
                id="role-btn-principal"
                onClick={() => handleRoleSelect('PRINCIPAL')}
                className={`p-3 rounded-xl border text-left flex flex-col items-start gap-1.5 transition-all cursor-pointer ${
                  selectedRole === 'PRINCIPAL'
                    ? 'bg-amber-600/20 border-amber-500 text-amber-300 shadow-md shadow-amber-500/10'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <Building2 className="w-5 h-5 text-amber-400" />
                <span className="text-xs font-bold">LOGIN AS PRINCIPAL</span>
              </button>

              <button
                type="button"
                id="role-btn-admin"
                onClick={() => handleRoleSelect('SUPER_ADMIN')}
                className={`p-3 rounded-xl border text-left flex flex-col items-start gap-1.5 transition-all cursor-pointer ${
                  selectedRole === 'SUPER_ADMIN'
                    ? 'bg-purple-600/20 border-purple-500 text-purple-300 shadow-md shadow-purple-500/10'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <ShieldCheck className="w-5 h-5 text-purple-400" />
                <span className="text-xs font-bold">MAIN ADMIN LOGIN</span>
              </button>
            </div>

            {/* Student Registration Banner Button */}
            {selectedRole === 'STUDENT' && (
              <div className="mb-5 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-between gap-3">
                <div className="text-xs">
                  <div className="font-bold text-blue-300">New Student?</div>
                  <div className="text-[11px] text-slate-400">Register yourself to create a student account</div>
                </div>
                <button
                  type="button"
                  id="student-register-modal-btn"
                  onClick={() => setShowRegisterModal(true)}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-colors shrink-0 cursor-pointer flex items-center gap-1.5 shadow-md"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Register Now</span>
                </button>
              </div>
            )}

            {/* Teacher Registration Banner Button */}
            {selectedRole === 'TEACHER' && (
              <div className="mb-5 p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between gap-3">
                <div className="text-xs">
                  <div className="font-bold text-emerald-300">New Teacher / Faculty?</div>
                  <div className="text-[11px] text-slate-400">Register yourself to create a teacher account</div>
                </div>
                <button
                  type="button"
                  id="teacher-register-modal-btn"
                  onClick={() => setShowTeacherRegisterModal(true)}
                  className="px-3 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 shadow-md shadow-emerald-500/20"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>REGISTER TEACHER ACCOUNT</span>
                </button>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {selectedRole === 'STUDENT' && 'Email ID or Student ID / PRN'}
                  {selectedRole === 'TEACHER' && 'Teacher ID or Email ID (e.g. PROF.PATIL.BSCIT)'}
                  {selectedRole === 'PRINCIPAL' && 'Principal Code (e.g. PRINCIPAL.JES.BSCIT)'}
                  {selectedRole === 'SUPER_ADMIN' && 'Super Admin ID (e.g. ADMIN.JES.BSCIT)'}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                    {selectedRole === 'STUDENT' || selectedRole === 'TEACHER' ? <Mail className="w-4 h-4" /> : <Key className="w-4 h-4" />}
                  </span>
                  <input
                    type="text"
                    id="login-user-id-input"
                    value={userIdInput}
                    onChange={e => setUserIdInput(e.target.value)}
                    placeholder={
                      selectedRole === 'STUDENT' ? 'Enter Email ID or Student ID / PRN' :
                      selectedRole === 'TEACHER' ? 'Enter Teacher ID or Email ID' :
                      'Enter Unique User ID'
                    }
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    id="login-password-input"
                    value={passwordInput}
                    onChange={e => setPasswordInput(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {successMsg && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                id="login-submit-btn"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Authenticating...' : (
                  <>
                    <span>AUTHENTICATE & ENTER DASHBOARD</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Credentials Assistant */}
            <div className="mt-6 pt-5 border-t border-slate-800 text-[11px] text-slate-400">
              <div className="font-semibold text-slate-300 mb-2 flex items-center justify-between">
                <span>Quick Test Demo Accounts:</span>
                <span className="text-[10px] text-blue-400">Click to fill</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => { setSelectedRole('STUDENT'); setUserIdInput('TY.BSC.IT.8'); setPasswordInput('StudentPass@123'); }}
                  className="px-2 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded text-left truncate cursor-pointer"
                >
                  🎓 TY Student (8)
                </button>
                <button
                  type="button"
                  onClick={() => { setSelectedRole('TEACHER'); setUserIdInput('PROF.PATIL.BSCIT'); setPasswordInput('TeacherPass@123'); }}
                  className="px-2 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded text-left truncate cursor-pointer"
                >
                  👨‍🏫 Teacher (Patil)
                </button>
                <button
                  type="button"
                  onClick={() => { setSelectedRole('PRINCIPAL'); setUserIdInput('PRINCIPAL.JES.BSCIT'); setPasswordInput('PrincipalPass@123'); }}
                  className="px-2 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded text-left truncate cursor-pointer"
                >
                  🏛️ Principal (Mr. Rajput)
                </button>
                <button
                  type="button"
                  onClick={() => { setSelectedRole('SUPER_ADMIN'); setUserIdInput('ADMIN.JES.BSCIT'); setPasswordInput('AdminPassword@123'); }}
                  className="px-2 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded text-left truncate cursor-pointer"
                >
                  ⚙️ Super Admin
                </button>
              </div>
            </div>

          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 px-4 py-4 text-center text-xs text-slate-500">
        <p>© 2026 {collegeName} • B.Sc. Information Technology Program</p>
      </footer>

      {/* Student Registration Modal */}
      <StudentRegistrationModal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onSuccess={(registeredUser) => {
          setSelectedRole('STUDENT');
          setUserIdInput(registeredUser.email || registeredUser.studentId || registeredUser.id);
          setPasswordInput('');
          setSuccessMsg(`Student account created for ${registeredUser.name}! Please enter your password to log in.`);
        }}
      />

      {/* Teacher Registration Modal */}
      <TeacherRegistrationModal
        isOpen={showTeacherRegisterModal}
        onClose={() => setShowTeacherRegisterModal(false)}
        onSuccess={(registeredTeacher) => {
          setSelectedRole('TEACHER');
          setUserIdInput(registeredTeacher.teacherCode || registeredTeacher.id || registeredTeacher.email);
          setPasswordInput('');
          setSuccessMsg(`Teacher account for ${registeredTeacher.name} registered successfully! Please enter your password to log in.`);
        }}
      />

    </div>
  );
};
