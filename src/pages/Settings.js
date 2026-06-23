import React, { useRef } from 'react';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../components/Toast';
import { formatDurationLong, formatDate } from '../utils/format';
import { Sun, Moon, Download, Upload, Trash2, BarChart2 } from 'lucide-react';

export default function Settings() {
  const { data, exportData, importData, getGlobalStats } = useData();
  const { theme, toggle } = useTheme();
  const toast = useToast();
  const fileRef = useRef();
  const stats = getGlobalStats();

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!window.confirm('Importar dados irá substituir tudo. Continuar?')) return;
    try {
      await importData(file);
      toast('Dados importados com sucesso! ✓', 'success');
    } catch {
      toast('Arquivo inválido. Use um backup do ArtLog.', 'error');
    }
    e.target.value = '';
  };

  const topProjects = [...data.projects]
    .map(p => ({
      ...p,
      totalMs: data.sessions.filter(s => s.projectId === p.id).reduce((a, s) => a + s.durationMs, 0),
    }))
    .sort((a, b) => b.totalMs - a.totalMs)
    .slice(0, 5);

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Configurações</h1>
      </div>

      {/* Global overview */}
      <div className="section-label">Resumo geral</div>
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="stat-grid">
          <div>
            <div className="stat-label">Total de horas</div>
            <div className="stat-value" style={{ color: 'var(--accent)', fontSize: 20 }}>
              {formatDurationLong(stats.totalMs)}
            </div>
          </div>
          <div>
            <div className="stat-label">Sessões</div>
            <div className="stat-value" style={{ fontSize: 20 }}>{data.sessions.length}</div>
          </div>
          <div>
            <div className="stat-label">Projetos ativos</div>
            <div className="stat-value" style={{ fontSize: 20 }}>{stats.active}</div>
          </div>
          <div>
            <div className="stat-label">Concluídos</div>
            <div className="stat-value" style={{ fontSize: 20, color: 'var(--success)' }}>{stats.completed}</div>
          </div>
        </div>
      </div>

      {/* Top projects */}
      {topProjects.length > 0 && (
        <>
          <div className="section-label">Projetos por horas</div>
          <div className="card" style={{ marginBottom: 16 }}>
            {topProjects.map((p, i) => {
              const maxMs = topProjects[0].totalMs || 1;
              return (
                <div key={p.id} style={{ marginBottom: i < topProjects.length - 1 ? 14 : 0 }}>
                  <div className="row-between" style={{ marginBottom: 5 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
                      <span style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>{p.name}</span>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 600 }}>{formatDurationLong(p.totalMs)}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(p.totalMs / maxMs) * 100}%`, background: p.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Theme */}
      <div className="section-label">Aparência</div>
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="switch-wrap">
          <div>
            <div className="switch-label">{theme === 'dark' ? '🌙 Tema escuro' : '☀️ Tema claro'}</div>
            <div className="switch-sub">Alterna entre modo claro e escuro</div>
          </div>
          <button className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: 13 }} onClick={toggle}>
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            &nbsp;{theme === 'dark' ? 'Claro' : 'Escuro'}
          </button>
        </div>
      </div>

      {/* Backup */}
      <div className="section-label">Backup e restauração</div>
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 16, lineHeight: 1.6 }}>
          Exporte seus dados como arquivo JSON para backup ou para mover entre dispositivos.
        </div>
        <div className="stack">
          <button className="btn btn-primary btn-full" onClick={exportData}>
            <Download size={16} />
            Exportar dados (JSON)
          </button>
          <button className="btn btn-secondary btn-full" onClick={() => fileRef.current?.click()}>
            <Upload size={16} />
            Importar backup
          </button>
          <input ref={fileRef} type="file" accept=".json" style={{ display: 'none' }} onChange={handleImport} />
        </div>
      </div>

      {/* About */}
      <div className="section-label">Sobre</div>
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: 'var(--text)' }}>ArtLog v1.0</div>
        <div style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.6 }}>
          Diário de produção artística. Monitore suas horas de desenho e pintura, acompanhe seu progresso e mantenha o foco nos seus projetos criativos.
        </div>
        <div style={{ marginTop: 12, padding: '10px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)' }}>
          <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 4 }}>
            PWA — Funciona offline
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-2)' }}>
            Todos os dados ficam armazenados localmente no seu dispositivo.
          </div>
        </div>
      </div>
    </div>
  );
}
