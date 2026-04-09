import { useState, useEffect, useRef } from 'react';
import { elapsedSeconds, remainingSeconds } from '../utils/time';

interface TimerState {
  elapsed: number;   // seconds
  remaining: number; // seconds
  progress: number;  // 0–1
}

/**
 * Returns live elapsed/remaining/progress values, updated every second.
 * Pass null for startIso when no fast is active.
 */
export function useFastingTimer(startIso: string | null, targetHours: number): TimerState {
  const targetSec = targetHours * 3600;

  const getState = (): TimerState => {
    if (!startIso) return { elapsed: 0, remaining: targetSec, progress: 0 };
    const el = elapsedSeconds(startIso);
    const rem = remainingSeconds(startIso, targetHours);
    return { elapsed: el, remaining: rem, progress: Math.min(1, el / targetSec) };
  };

  const [state, setState] = useState<TimerState>(getState);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!startIso) {
      setState({ elapsed: 0, remaining: targetSec, progress: 0 });
      return;
    }
    setState(getState());
    intervalRef.current = setInterval(() => setState(getState()), 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startIso, targetHours]);

  return state;
}
