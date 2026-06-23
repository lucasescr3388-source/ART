import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const DataContext = createContext(null);

const STORAGE_KEY = 'artlog_data';

const initialData = { projects: [], sessions: [] };

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : initialData;
  } catch {
    return initialData;
  }
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function DataProvider({ children }) {
  const [data, setData] = useState(loadData);

  useEffect(() => { saveData(data); }, [data]);

  const updateData = useCallback((updater) => {
    setData(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      return next;
    });
  }, []);

  // Projects
  const createProject = useCallback((name, description = '', color = '#6C63FF') => {
    const project = {
      id: Date.now().toString(),
      name,
      description,
      color,
      createdAt: new Date().toISOString(),
      completed: false,
      completedAt: null,
    };
    updateData(prev => ({ ...prev, projects: [project, ...prev.projects] }));
    return project;
  }, [updateData]);

  const updateProject = useCallback((id, changes) => {
    updateData(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, ...changes } : p)
    }));
  }, [updateData]);

  const deleteProject = useCallback((id) => {
    updateData(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id),
      sessions: prev.sessions.filter(s => s.projectId !== id),
    }));
  }, [updateData]);

  const toggleComplete = useCallback((id) => {
    updateData(prev => ({
      ...prev,
      projects: prev.projects.map(p =>
        p.id === id
          ? { ...p, completed: !p.completed, completedAt: !p.completed ? new Date().toISOString() : null }
          : p
      )
    }));
  }, [updateData]);

  // Sessions
  const addSession = useCallback((session) => {
    const s = { ...session, id: Date.now().toString() };
    updateData(prev => ({ ...prev, sessions: [s, ...prev.sessions] }));
    return s;
  }, [updateData]);

  const deleteSession = useCallback((id) => {
    updateData(prev => ({ ...prev, sessions: prev.sessions.filter(s => s.id !== id) }));
  }, [updateData]);

  // Stats per project
  const getProjectStats = useCallback((projectId) => {
    const sessions = data.sessions.filter(s => s.projectId === projectId);
    const totalMs = sessions.reduce((acc, s) => acc + s.durationMs, 0);
    const days = new Set(sessions.map(s => s.date)).size;
    const avgMs = sessions.length ? totalMs / sessions.length : 0;
    return { sessions, totalMs, days, avgMs, count: sessions.length };
  }, [data.sessions]);

  // Global stats
  const getGlobalStats = useCallback(() => {
    const totalMs = data.sessions.reduce((acc, s) => acc + s.durationMs, 0);
    const active = data.projects.filter(p => !p.completed).length;
    const completed = data.projects.filter(p => p.completed).length;
    const recentSessions = [...data.sessions]
      .sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt))
      .slice(0, 5);
    return { totalMs, active, completed, recentSessions };
  }, [data]);

  // Backup
  const exportData = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `artlog-backup-${new Date().toLocaleDateString('pt-BR').replace(/\//g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [data]);

  const importData = useCallback((file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target.result);
          if (!imported.projects || !imported.sessions) throw new Error('Formato inválido');
          updateData(imported);
          resolve();
        } catch (err) {
          reject(err);
        }
      };
      reader.readAsText(file);
    });
  }, [updateData]);

  return (
    <DataContext.Provider value={{
      data,
      createProject, updateProject, deleteProject, toggleComplete,
      addSession, deleteSession,
      getProjectStats, getGlobalStats,
      exportData, importData,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
