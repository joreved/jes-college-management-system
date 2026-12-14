import React, { useState, useEffect } from 'react';
import { User, NotificationItem } from '../../types';
import { api } from '../../services/api';
import { Bell, LogOut, ShieldCheck, UserCheck, GraduationCap, Building2, CheckCircle, Clock } from 'lucide-react';
import collegeLogo from '../../assets/images/college_logo_emblem_1786263185389.jpg';

interface HeaderProps {
  user: User;
  onLogout: () => void;
  collegeName: string;
}

export const Header: React.FC<HeaderProps> = ({ user, onLogout, collegeName }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    loadNotifications();
    const interval = setInterval(loadNotifications, 30000); // refresh every 30s
    return () => clearInterval(interval);
  }, [user]);

  const loadNotifications = async () => {
    try {
      const data = await api.getNotifications(user.id, user.role);
      setNotifications(Array.isArray(data) ? data : []);
    } catch {
      setNotifications([]);
    }
  };

  const handleMarkRead = async (id: string) => {
    try {
      await api.markNotificationRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'SUPER_ADMIN':
        return <span className="inline-flex items-center gap-1 text-xs font-semibold bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300 px-2.5 py-1 rounded-full"><ShieldCheck className="w-3.5 h-3.5" /> Super Admin</span>;
      case 'PRINCIPAL':
        return <span className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 px-2.5 py-1 rounded-full"><Building2 className="w-3.5 h-3.5" /> Principal</span>;
      case 'TEACHER':
        return <span className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 px-2.5 py-1 rounded-full"><UserCheck className="w-3.5 h-3.5" /> Teacher</span>;
      default:
        return <span className="inline-flex items-center gap-1 text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 px-2.5 py-1 rounded-full"><GraduationCap className="w-3.5 h-3.5" /> Student ({user.academicYear || 'B.Sc. IT'})</span>;
    }
  };

  return (
    <header id="header-main" className="sticky top-0 z-30 bg-slate-900 border-b border-slate-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          <img
            src={collegeLogo}
            alt="JES College Emblem Logo"
            className="w-10 h-10 rounded-xl object-cover border border-slate-700 shadow-md shadow-blue-500/20"
            referrerPolicy="no-referrer"
          />
          <div>
            <h1 className="text-sm font-bold text-white leading-snug tracking-tight sm:text-base">
              {collegeName}
            </h1>
            <p className="text-xs text-blue-400 font-medium">
              B.Sc. Information Technology • College Management System
            </p>
          </div>
        </div>

        {/* User Info & Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              id="header-notif-btn"
              onClick={() => setShowNotifMenu(!showNotifMenu)}
              className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden">
                <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">In-App Notifications</span>
                  <span className="text-xs text-blue-400 font-medium">{unreadCount} unread</span>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400">No notifications at this time.</div>
                  ) : (
                    notifications.map(n => (
                      <div
                        key={n.id}
                        onClick={() => handleMarkRead(n.id)}
                        className={`p-3 text-xs transition-colors cursor-pointer hover:bg-slate-800/80 ${n.read ? 'bg-slate-900 text-slate-400' : 'bg-slate-800/40 text-slate-200 font-medium'}`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-blue-400 flex items-center gap-1">
                            {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                            {n.title}
                          </span>
                          <span className="text-[10px] text-slate-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-slate-300 line-clamp-2">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Pill */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-800/80 border border-slate-700/60 rounded-lg">
            <div className="text-right">
              <div className="text-xs font-bold text-slate-100">{user.name}</div>
              <div className="text-[10px] text-slate-400 font-mono">{user.id}</div>
            </div>
            {getRoleBadge(user.role)}
          </div>

          {/* Logout Button */}
          <button
            id="header-logout-btn"
            onClick={onLogout}
            className="flex items-center gap-1.5 text-xs font-medium bg-rose-600/20 text-rose-300 hover:bg-rose-600 hover:text-white px-3 py-2 rounded-lg border border-rose-500/30 transition-all cursor-pointer"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>

      </div>
    </header>
  );
};
