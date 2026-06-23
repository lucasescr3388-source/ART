import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useToast } from '../components/Toast';
import { useTimer } from '../hooks/useTimer';
import TimerDisplay from '../components/TimerDisplay';
import { formatDate, formatDuration, toDateString } from '../utils/format';
import { ChevronDown } from 'lucide-react';

export default function Timer() {
  const { data, addSession } = useData();
  const toast = useToast();
  const timer = useTimer();
  const [projectId, setProjectId] = useState('');
  const [note, setNote] = useState('');
  const [showSelector, setShowSelector] = useState(false);

  const activeProjects = data.projects.filter(p => !p.completed);
  const selectedProject = data.projects.find(p => p.id === projectId);

  const handleStop = () => {
    if (!projectId) {
      toast('Selecione um projeto antes de encerrar', 'error');
      return;
    }
    const result = timer.stop();
    if (!result || result.durationMs < 5000) {
      toast('Sessão muito curta (mínimo 5s)', 'error');
      timer.reset();
      return;
    }
    addSession({
      projectId,
      startedAt: result.startedAt.toISOString(),
      endedAt: result.endedAt.toISOString(),
      durationMs: result.durationMs,
      date: toDateString(result.startedAt),
      note: note.trim(),
    });
    toast(`Sessão registrada — ${formatDuration(result.durationMs)} 🎉`, 'success');
    setNote('');
  };

  const handleReset = () => {
    if (timer.elapsedMs > 5000 && !window.confirm('Descartar sessão atual?')) return;
    timer.reset();
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Cronômetro</h1>
      </div>

      {/* Project selector */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="section-label" style={{ margin: '0 0 8px' }}>Projeto</div>
        {activeProjects.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text-3)' }}>
            Nenhum projeto ativo. Crie um projeto primeiro.
          </p>
        ) : (
          <button
            onClick={() => setShowSelector(!showSelector)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '11px 14px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              color: selectedProject ? 'var(--text)' : 'var(--text-3)',
              fontSize: 15,
              cursor: 'pointer',
            }}
            disabled={timer.state !== 'idle'}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {selectedProject && (
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: selectedProject.color, flexShrink: 0 }} />
              )}
              {selectedProject?.name || 'Selecionar projeto...'}
            </div>
            <ChevronDown size={16} color="var(--text-3)" />
          </button>
        )}

        {showSelector && (
          <div style={{
            marginTop: 8,
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            overflow: 'hidden',
          }}>
            {activeProjects.map(p => (
              <button
                key={p.id}
                onClick={() => { setProjectId(p.id); setShowSelector(false); }}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                  padding: '11px 14px',
                  background: p.id === projectId ? 'var(--accent-dim)' : 'transparent',
                  color: p.id === projectId ? 'var(--accent)' : 'var(--text)',
                  border: 'none', borderBottom: '1px solid var(--border-subtle)',
                  fontSize: 14, cursor: 'pointer', textAlign: 'left',
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: p.color }} />
                {p.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Timer */}
      <div className="card" style={{ marginBottom: 16, padding: '32px 24px' }}>
        <TimerDisplay
          elapsedMs={timer.elapsedMs}
          state={timer.state}
          onStart={timer.start}
          onPause={timer.pause}
          onStop={handleStop}
          onReset={handleReset}
        />
      </div>

      {/* Note */}
      {timer.state !== 'idle' && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="field">
            <label>Nota da sessão (opcional)</label>
            <textarea
              className="input"
              placeholder="O que você praticou? Ex: sombreamento, perspectiva..."
              value={note}
              onChange={e => setNote(e.target.value)}
              rows={2}
            />
          </div>
        </div>
      )}

      {/* Tips */}
      {timer.state === 'idle' && (
        <div style={{ padding: '16px', background: 'var(--accent-dim)', borderRadius: 'var(--radius)', border: '1px solid rgba(108,99,255,0.2)' }}>
          <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600, marginBottom: 6 }}>💡 Dica</div>
          <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>
            Selecione um projeto e clique em iniciar. Você pode pausar a qualquer momento e encerrar quando terminar a sessão.
          </div>
        </div>
      )}
    </div>
  );
}
