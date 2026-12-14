import React from 'react';
import { UserRole } from '../../types';
import collegeLogo from '../../assets/images/college_logo_emblem_1786263185389.jpg';
import {
  LayoutDashboard,
  User,
  CheckSquare,
  BookOpen,
  Bot,
  Video,
  FileText,
  Bell,
  Users,
  GraduationCap,
  Briefcase,
  FileSpreadsheet,
  Settings,
  Shield,
  Activity,
  ClipboardCheck,
  Building2
} from 'lucide-react';

interface SidebarProps {
  role: UserRole;
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, onTabChange }) => {
  const getNavItems = (): NavItem[] => {
    switch (role) {
      case 'STUDENT':
        return [
          { id: 'dashboard', label: 'My Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'attendance', label: 'My Attendance', icon: <CheckSquare className="w-4 h-4" /> },
          { id: 'syllabus', label: 'Syllabus', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'ai-assistant', label: 'AI Study Assistant', icon: <Bot className="w-4 h-4 text-cyan-400" /> },
          { id: 'videos', label: 'Educational Videos', icon: <Video className="w-4 h-4" /> },
          { id: 'notices', label: 'Instructions & Notices', icon: <FileText className="w-4 h-4" /> },
          { id: 'profile', label: 'My Profile', icon: <User className="w-4 h-4" /> }
        ];

      case 'TEACHER':
        return [
          { id: 'dashboard', label: 'Teacher Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'my-attendance', label: 'My Attendance', icon: <CheckSquare className="w-4 h-4" /> },
          { id: 'student-attendance', label: 'Student Attendance', icon: <Users className="w-4 h-4" /> },
          { id: 'recheck', label: 'Attendance Recheck', icon: <ClipboardCheck className="w-4 h-4 text-emerald-400" /> },
          { id: 'syllabus', label: 'Relevant Syllabus', icon: <BookOpen className="w-4 h-4 text-emerald-400" /> },
          { id: 'student-list', label: 'Student Directory', icon: <GraduationCap className="w-4 h-4" /> },
          { id: 'videos', label: 'Educational Videos', icon: <Video className="w-4 h-4" /> },
          { id: 'notices', label: 'Instructions & Notices', icon: <FileText className="w-4 h-4" /> },
          { id: 'profile', label: 'My Profile', icon: <User className="w-4 h-4" /> }
        ];

      case 'PRINCIPAL':
        return [
          { id: 'dashboard', label: 'Principal Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'students', label: 'Students Directory', icon: <GraduationCap className="w-4 h-4" /> },
          { id: 'teachers', label: 'Teachers Directory', icon: <Briefcase className="w-4 h-4" /> },
          { id: 'attendance-reports', label: 'Attendance Reports', icon: <FileSpreadsheet className="w-4 h-4 text-amber-400" /> },
          { id: 'recheck-overview', label: 'Recheck Oversight', icon: <ClipboardCheck className="w-4 h-4" /> },
          { id: 'syllabus', label: 'Syllabus Overview', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'videos', label: 'Educational Videos', icon: <Video className="w-4 h-4" /> },
          { id: 'notices', label: 'Publish Instructions', icon: <FileText className="w-4 h-4" /> }
        ];

      case 'SUPER_ADMIN':
        return [
          { id: 'dashboard', label: 'System Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'student-management', label: 'Student Management', icon: <GraduationCap className="w-4 h-4 text-blue-400" /> },
          { id: 'user-management', label: 'User Management', icon: <Users className="w-4 h-4 text-purple-400" /> },
          { id: 'attendance-control', label: 'Attendance System', icon: <CheckSquare className="w-4 h-4" /> },
          { id: 'syllabus-manage', label: 'Syllabus Manager', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'ai-management', label: 'Gemini AI Config', icon: <Bot className="w-4 h-4 text-cyan-400" /> },
          { id: 'video-manage', label: 'Videos Manager', icon: <Video className="w-4 h-4" /> },
          { id: 'notice-manage', label: 'Notices & Emails', icon: <FileText className="w-4 h-4" /> },
          { id: 'college-settings', label: 'College Settings', icon: <Building2 className="w-4 h-4" /> },
          { id: 'audit-logs', label: 'Security & Audit Logs', icon: <Shield className="w-4 h-4 text-rose-400" /> }
        ];

      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <aside id="main-sidebar" className="w-64 bg-slate-900 border-r border-slate-800 text-slate-300 min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between shrink-0">
      
      {/* Navigation Group */}
      <div className="space-y-6">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3 mb-2">
            Navigation Menu
          </div>
          <nav className="space-y-1">
            {navItems.map(item => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`sidebar-tab-${item.id}`}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20'
                      : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* College Info Footer with Official Logo */}
      <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400 space-y-2">
        <div className="flex items-center gap-2.5">
          <img
            src={collegeLogo}
            alt="Official College Logo"
            className="w-8 h-8 rounded-lg object-cover border border-slate-700 shadow-sm shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="leading-tight">
            <div className="font-bold text-slate-200 text-xs">J.E.S. B.Sc. IT</div>
            <div className="text-[10px] text-blue-400">Junnar, Pune</div>
          </div>
        </div>
        <div className="text-[10px] text-slate-500 leading-snug">
          Affiliated to Savitribai Phule Pune University (PU/PN/S/510/2021)
        </div>
      </div>

    </aside>
  );
};
