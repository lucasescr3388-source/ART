import { useState, useEffect, useRef, useCallback } from 'react';

export function useTimer() {
  const [state, setState] = useState('idle'); // idle | running | paused
  const [elapsedMs, setElapsedMs] = useState(0);
  const [startedAt, setStartedAt] = useState(null);
  const intervalRef = useRef(null);
  const accumulatedRef = useRef(0);
  const lapStartRef = useRef(null);

  useEffect(() => {
    if (state === 'running') {
      intervalRef.current = setInterval(() => {
        setElapsedMs(accumulatedRef.current + (Date.now() - lapStartRef.current));
      }, 500);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [state]);

  const start = useCallback(() => {
    if (state === 'idle') {
      const now = new Date();
      setStartedAt(now);
      lapStartRef.current = Date.now();
      accumulatedRef.current = 0;
      setElapsedMs(0);
    } else if (state === 'paused') {
      lapStartRef.current = Date.now();
    }
    setState('running');
  }, [state]);

  const pause = useCallback(() => {
    if (state !== 'running') return;
    accumulatedRef.current += Date.now() - lapStartRef.current;
    setState('paused');
  }, [state]);

  const stop = useCallback(() => {
    if (state === 'running') {
      accumulatedRef.current += Date.now() - lapStartRef.current;
    }
    const finalMs = accumulatedRef.current;
    const finalStart = startedAt;
    const endedAt = new Date();

    setState('idle');
    setElapsedMs(0);
    setStartedAt(null);
    accumulatedRef.current = 0;
    lapStartRef.current = null;

    return { startedAt: finalStart, endedAt, durationMs: finalMs };
  }, [state, startedAt]);

  const reset = useCallback(() => {
    setState('idle');
    setElapsedMs(0);
    setStartedAt(null);
    accumulatedRef.current = 0;
    lapStartRef.current = null;
  }, []);

  return { state, elapsedMs, startedAt, start, pause, stop, reset };
}
