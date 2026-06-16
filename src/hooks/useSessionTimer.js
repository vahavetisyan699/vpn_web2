import { useState, useEffect } from 'react';

// Returns a formatted HH:MM:SS string counting up from sessionStart timestamp
export function useSessionTimer(sessionStart) {
  const [elapsed, setElapsed] = useState('00:00:00');

  useEffect(() => {
    if (!sessionStart) {
      setElapsed('00:00:00');
      return;
    }
    const tick = () => {
      const secs = Math.floor((Date.now() - sessionStart) / 1000);
      const h = String(Math.floor(secs / 3600)).padStart(2, '0');
      const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
      const s = String(secs % 60).padStart(2, '0');
      setElapsed(`${h}:${m}:${s}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [sessionStart]);

  return elapsed;
}
