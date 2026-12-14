import React, { useState, useEffect } from 'react';
import { User } from './types';
import { api } from './services/api';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { MainLoginPage } from './components/login/MainLoginPage';
import { StudentDashboard } from './components/dashboards/StudentDashboard';
import { TeacherDashboard } from './components/dashboards/TeacherDashboard';
import { PrincipalDashboard } from './components/dashboards/PrincipalDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';

export function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collegeName, setCollegeName] = useState('J.E.S. Shankarrao Butte Patil (B.Sc. IT College)');

  useEffect(() => {
    // Restore active authenticated session from server-verified HttpOnly cookie
    api.getSession()
      .then(user => {
        if (user) {
          setCurrentUser(user);
        }
      })
      .catch(() => {});

    // Load college settings
    api.getSettings().then(s => {
      if (s?.collegeName) {
        setCollegeName(s.collegeName);
      }
    }).catch(err => console.error('Failed to load settings:', err));
  }, []);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setActiveTab('dashboard');
  };

  const handleLogout = async () => {
    const userIdToLog = currentUser?.id;
    setCurrentUser(null);
    if (userIdToLog) {
      void api.logout(userIdToLog).catch(() => {});
    }
  };

  if (!currentUser) {
    return (
      <MainLoginPage
        onLoginSuccess={handleLoginSuccess}
        collegeName={collegeName}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      
      {/* Shared Header Navigation */}
      <Header
        user={currentUser}
        onLogout={handleLogout}
        collegeName={collegeName}
      />

      {/* Main Content Layout with Sidebar */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Role-Based Sidebar Navigation */}
        <Sidebar
          role={currentUser.role}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Dashboard Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full overflow-y-auto">
          {currentUser.role === 'STUDENT' && (
            <StudentDashboard student={currentUser} activeTab={activeTab} />
          )}

          {currentUser.role === 'TEACHER' && (
            <TeacherDashboard teacher={currentUser} activeTab={activeTab} onTabChange={setActiveTab} />
          )}

          {currentUser.role === 'PRINCIPAL' && (
            <PrincipalDashboard principal={currentUser} activeTab={activeTab} />
          )}

          {currentUser.role === 'SUPER_ADMIN' && (
            <AdminDashboard admin={currentUser} activeTab={activeTab} />
          )}
        </main>

      </div>

    </div>
  );
}

export default App;
