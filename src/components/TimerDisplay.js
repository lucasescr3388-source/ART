import React from 'react';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';

function msToDisplay(ms) {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

export default function TimerDisplay({ elapsedMs, state, onStart, onPause, onStop, onReset }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div className="timer-display" style={{ marginBottom: 8 }}>
        {msToDisplay(elapsedMs)}
      </div>

      {state === 'running' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 28 }}>
          <div className="running-indicator" />
          <span style={{ fontSize: 12, color: 'var(--success)', fontWeight: 600 }}>Sessão em andamento</span>
        </div>
      )}
      {state === 'paused' && (
        <div style={{ marginBottom: 28 }}>
          <span style={{ fontSize: 12, color: 'var(--warning)', fontWeight: 600 }}>⏸ Pausado</span>
        </div>
      )}
      {state === 'idle' && (
        <div style={{ marginBottom: 28 }}>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Pronto para iniciar</span>
        </div>
      )}

      <div className="timer-controls">
        {state === 'idle' ? (
          <button className="btn-timer btn-timer-primary" onClick={onStart} title="Iniciar">
            <Play size={26} fill="white" />
          </button>
        ) : (
          <>
            <button className="btn-timer btn-timer-secondary" onClick={onReset} title="Reiniciar">
              <RotateCcw size={22} />
            </button>
            {state === 'running' ? (
              <button className="btn-timer btn-timer-primary" onClick={onPause} title="Pausar">
                <Pause size={26} fill="white" />
              </button>
            ) : (
              <button className="btn-timer btn-timer-primary" onClick={onStart} title="Continuar">
                <Play size={26} fill="white" />
              </button>
            )}
            <button className="btn-timer btn-timer-stop" onClick={onStop} title="Encerrar sessão" disabled={elapsedMs < 5000}>
              <Square size={22} fill="var(--danger)" />
            </button>
          </>
        )}
      </div>
      {state !== 'idle' && elapsedMs < 5000 && (
        <p style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 12 }}>
          Mínimo de 5 segundos para registrar
        </p>
      )}
    </div>
  );
}
