import React from 'react';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { formatDurationLong, formatDate, formatTime, formatDuration } from '../utils/format';
import { Sun, Moon, Palette, Clock, CheckCircle, Layers } from 'lucide-react';

function WeeklyChart({ sessions }) {
  const days = ['D','S','T','Q','Q','S','S'];
  const today = new Date();
  const bars = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const dateStr = d.toISOString().slice(0, 10);
    const dayMs = sessions
      .filter(s => s.date === dateStr)
      .reduce((acc, s) => acc + s.durationMs, 0);
    return { label: days[d.getDay()], ms: dayMs, isToday: i === 6 };
  });

  const maxMs = Math.max(...bars.map(b => b.ms), 1);

  return (
    <div>
      <div className="section-label">Últimos 7 dias</div>
      <div className="weekly-chart">
        {bars.map((bar, i) => (
          <div key={i} className="week-bar-wrap">
            <div className="week-bar-track">
              <div
                className="week-bar-fill"
                style={{
                  height: `${Math.max((bar.ms / maxMs) * 100, bar.ms > 0 ? 4 : 0)}%`,
                  background: bar.isToday ? 'var(--accent)' : 'var(--text-3)',
                  opacity: bar.isToday ? 1 : 0.5,
                }}
              />
            </div>
            <span className="week-bar-label" style={{ color: bar.isToday ? 'var(--accent)' : undefined }}>
              {bar.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard({ onNavigate }) {
  const { data, getGlobalStats } = useData();
  const { theme, toggle } = useTheme();
  const stats = getGlobalStats();

  const recentWithProjects = stats.recentSessions.map(s => ({
    ...s,
    project: data.projects.find(p => p.id === s.projectId),
  }));

  return (
    <div className="page">
      <div className="page-header">
        <Palette size={22} color="var(--accent)" />
        <h1 className="page-title">ArtLog</h1>
        <button className="btn-icon" onClick={toggle} title="Alternar tema">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {/* Hero */}
      <div className="hero-banner" style={{ marginBottom: 16 }}>
        <div className="hero-label">Total de horas praticadas</div>
        <div className="hero-hours">{formatDurationLong(stats.totalMs)}</div>
        <div style={{ marginTop: 12, fontSize: 12, opacity: 0.7 }}>
          {data.sessions.length} sessão{data.sessions.length !== 1 ? 'ões' : ''} registrada{data.sessions.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Stats grid */}
      <div className="stat-grid" style={{ marginBottom: 16 }}>
        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => onNavigate('projects')}>
          <div className="stat-label">Projetos ativos</div>
          <div className="stat-value" style={{ color: 'var(--accent)' }}>{stats.active}</div>
          <div className="stat-sub">em andamento</div>
        </div>
        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => onNavigate('projects')}>
          <div className="stat-label">Concluídos</div>
          <div className="stat-value" style={{ color: 'var(--success)' }}>{stats.completed}</div>
          <div className="stat-sub">finalizados</div>
        </div>
      </div>

      {/* Weekly chart */}
      {data.sessions.length > 0 && (
        <div className="card" style={{ marginBottom: 16 }}>
          <WeeklyChart sessions={data.sessions} />
        </div>
      )}

      {/* Recent sessions */}
      <div className="section-label">Últimas sessões</div>
      {recentWithProjects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎨</div>
          <div className="empty-state-title">Nenhuma sessão ainda</div>
          <div className="empty-state-desc">
            Crie um projeto e inicie seu primeiro cronômetro para começar a registrar suas horas.
          </div>
          <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate('projects')}>
            Criar projeto
          </button>
        </div>
      ) : (
        <div className="card">
          {recentWithProjects.map(s => (
            <div key={s.id} className="session-item">
              <div className="session-dot" style={{ background: s.project?.color || 'var(--accent)' }} />
              <div className="session-info">
                <div className="session-date">
                  {s.project?.name || 'Projeto removido'} · {formatDate(s.startedAt)}
                </div>
                <div className="session-time">
                  {formatTime(s.startedAt)} → {formatTime(s.endedAt)}
                </div>
              </div>
              <div className="session-duration">{formatDuration(s.durationMs)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
