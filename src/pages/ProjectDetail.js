import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useToast } from '../components/Toast';
import { formatDuration, formatDate, formatTime, formatDurationLong } from '../utils/format';
import { ArrowLeft, Trash2, Clock, Calendar, BarChart2, Hash, CheckCircle, Circle } from 'lucide-react';

export default function ProjectDetail({ projectId, onBack }) {
  const { data, getProjectStats, deleteSession, toggleComplete } = useData();
  const toast = useToast();
  const project = data.projects.find(p => p.id === projectId);
  const stats = getProjectStats(projectId);

  if (!project) {
    return (
      <div className="page">
        <div className="page-header">
          <button className="btn-icon" onClick={onBack}><ArrowLeft size={18} /></button>
          <h1 className="page-title">Projeto não encontrado</h1>
        </div>
      </div>
    );
  }

  const sortedSessions = [...stats.sessions].sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt));

  return (
    <div className="page">
      <div className="page-header">
        <button className="btn-icon" onClick={onBack}><ArrowLeft size={18} /></button>
        <div style={{ flex: 1 }}>
          <h1 className="page-title" style={{ fontSize: 18 }}>{project.name}</h1>
          {project.description && (
            <p style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{project.description}</p>
          )}
        </div>
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: project.color }} />
      </div>

      {/* Status + date */}
      <div className="row" style={{ marginBottom: 16, gap: 10 }}>
        {project.completed ? (
          <div className="badge badge-success"><CheckCircle size={10} style={{ marginRight: 4 }} />Concluído</div>
        ) : (
          <div className="badge badge-accent"><Circle size={10} style={{ marginRight: 4 }} />Em andamento</div>
        )}
        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Criado em {formatDate(project.createdAt)}</span>
      </div>

      {/* Stats */}
      <div className="stat-grid" style={{ marginBottom: 16 }}>
        <div className="stat-card">
          <div className="stat-label">Tempo total</div>
          <div className="stat-value" style={{ color: project.color, fontSize: 18 }}>{formatDurationLong(stats.totalMs)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Sessões</div>
          <div className="stat-value">{stats.count}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Dias ativos</div>
          <div className="stat-value">{stats.days}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Média/sessão</div>
          <div className="stat-value" style={{ fontSize: 18 }}>{formatDurationLong(stats.avgMs)}</div>
        </div>
      </div>

      {/* Progress bar if has a goal? just visual */}
      {stats.totalMs > 0 && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="row-between" style={{ marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              Progresso (meta: 10h)
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-2)' }}>
              {Math.min(Math.round((stats.totalMs / (10 * 3600 * 1000)) * 100), 100)}%
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min((stats.totalMs / (10 * 3600 * 1000)) * 100, 100)}%`,
                background: project.color,
              }}
            />
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 6 }}>
            {formatDurationLong(stats.totalMs)} de 10h
          </div>
        </div>
      )}

      {/* Session history */}
      <div className="section-label">Histórico de sessões</div>
      {sortedSessions.length === 0 ? (
        <div className="empty-state" style={{ padding: '32px 0' }}>
          <div className="empty-state-icon">⏱️</div>
          <div className="empty-state-title">Sem sessões ainda</div>
          <div className="empty-state-desc">Use o cronômetro para registrar sua primeira sessão.</div>
        </div>
      ) : (
        <div className="card">
          {sortedSessions.map((s, i) => (
            <div key={s.id} className="session-item">
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: project.color, flexShrink: 0 }} />
              <div className="session-info">
                <div className="session-date">{formatDate(s.startedAt)}</div>
                <div className="session-time">{formatTime(s.startedAt)} → {formatTime(s.endedAt)}</div>
                {s.note && <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{s.note}</div>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div className="session-duration">{formatDuration(s.durationMs)}</div>
                <button
                  className="btn-icon"
                  style={{ width: 28, height: 28, color: 'var(--danger)' }}
                  onClick={() => {
                    if (window.confirm('Excluir esta sessão?')) {
                      deleteSession(s.id);
                      toast('Sessão removida', 'info');
                    }
                  }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
