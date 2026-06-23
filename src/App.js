import React, { useState, useEffect } from 'react';
import { DataProvider } from './context/DataContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/Toast';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Timer from './pages/Timer';
import Settings from './pages/Settings';
import ProjectDetail from './pages/ProjectDetail';
import { LayoutDashboard, FolderOpen, Timer as TimerIcon, Settings as SettingsIcon } from 'lucide-react';

const TABS = [
  { id: 'dashboard', label: 'Início', Icon: LayoutDashboard },
  { id: 'projects',  label: 'Projetos', Icon: FolderOpen },
  { id: 'timer',     label: 'Timer', Icon: TimerIcon },
  { id: 'settings',  label: 'Config', Icon: SettingsIcon },
];

function AppInner() {
  const [tab, setTab] = useState('dashboard');
  const [openProjectId, setOpenProjectId] = useState(null);

  // Register SW
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  const navigateTo = (dest) => {
    setOpenProjectId(null);
    setTab(dest);
  };

  const renderPage = () => {
    if (openProjectId) {
      return (
        <ProjectDetail
          projectId={openProjectId}
          onBack={() => setOpenProjectId(null)}
        />
      );
    }
    switch (tab) {
      case 'dashboard': return <Dashboard onNavigate={navigateTo} />;
      case 'projects':  return <Projects onOpenProject={id => setOpenProjectId(id)} />;
      case 'timer':     return <Timer />;
      case 'settings':  return <Settings />;
      default: return null;
    }
  };

  return (
    <div className="app-shell">
      {renderPage()}

      <nav className="bottom-nav">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`nav-item${tab === id && !openProjectId ? ' active' : ''}`}
            onClick={() => navigateTo(id)}
          >
            <Icon size={22} strokeWidth={tab === id && !openProjectId ? 2.5 : 1.8} />
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <ToastProvider>
          <AppInner />
        </ToastProvider>
      </DataProvider>
    </ThemeProvider>
  );
}
