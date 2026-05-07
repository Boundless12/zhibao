import { useState, useEffect, useRef, useCallback } from 'react';
import { TimerStatus } from '../types';
import { getSettings } from '../services/storage';
import { timerExpired } from '../utils/haptics';

interface UseTimerReturn {
  status: TimerStatus;
  remainingMs: number;
  elapsedMs: number;
  targetMs: number;
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  extend: () => void;
  standUp: () => void;
}

export function useTimer(
  onExpired?: () => void,
  onSessionComplete?: (elapsedMs: number) => void,
): UseTimerReturn {
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [remainingMs, setRemainingMs] = useState(45 * 60 * 1000);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [targetMs, setTargetMs] = useState(45 * 60 * 1000);
  const [extendMs, setExtendMs] = useState(5 * 60 * 1000);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimestampRef = useRef<number>(0);
  const elapsedBeforePauseRef = useRef<number>(0);
  const selectedTargetRef = useRef<number>(45 * 60 * 1000);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Load settings on mount
  useEffect(() => {
    (async () => {
      const settings = await getSettings();
      if (settings) {
        const ms = settings.sittingIntervalMinutes * 60 * 1000;
        selectedTargetRef.current = ms;
        setTargetMs(ms);
        setRemainingMs(ms);
        setExtendMs(settings.extendMinutes * 60 * 1000);
      }
    })();
  }, []);

  const tick = useCallback(() => {
    const now = Date.now();
    const elapsed = elapsedBeforePauseRef.current + (now - startTimestampRef.current);
    const remaining = Math.max(0, selectedTargetRef.current - elapsed);

    setRemainingMs(remaining);
    setElapsedMs(elapsed);

    if (remaining <= 0) {
      stopTimer();
      setStatus('expired');
      setRemainingMs(0);
      timerExpired();
      onExpired?.();
    }
  }, [stopTimer, onExpired]);

  const start = useCallback(() => {
    stopTimer();
    // Load fresh settings
    (async () => {
      const settings = await getSettings();
      if (settings) {
        const ms = settings.sittingIntervalMinutes * 60 * 1000;
        selectedTargetRef.current = ms;
        setTargetMs(ms);
        setRemainingMs(ms);
        setExtendMs(settings.extendMinutes * 60 * 1000);
      }
      setStatus('running');
      setElapsedMs(0);
      elapsedBeforePauseRef.current = 0;
      startTimestampRef.current = Date.now();
      intervalRef.current = setInterval(tick, 1000);
    })();
  }, [stopTimer, tick]);

  const pause = useCallback(() => {
    if (status !== 'running') return;
    stopTimer();
    elapsedBeforePauseRef.current = elapsedMs;
    setStatus('resting');
  }, [status, elapsedMs, stopTimer]);

  const resume_ = useCallback(() => {
    if (status !== 'resting') return;
    setStatus('running');
    startTimestampRef.current = Date.now();
    intervalRef.current = setInterval(tick, 1000);
  }, [status, tick]);

  const reset = useCallback(() => {
    stopTimer();
    elapsedBeforePauseRef.current = 0;
    setStatus('idle');
    setElapsedMs(0);
    setRemainingMs(selectedTargetRef.current);

    onSessionComplete?.(elapsedMs);
  }, [stopTimer, elapsedMs, onSessionComplete]);

  const extend = useCallback(() => {
    // Extend sitting time
    const newRemaining = remainingMs + extendMs;
    setRemainingMs(newRemaining);
    // Adjust the timer calculation by moving start time
    elapsedBeforePauseRef.current = selectedTargetRef.current - newRemaining + elapsedBeforePauseRef.current;
    setStatus('running');
    startTimestampRef.current = Date.now();
    intervalRef.current = setInterval(tick, 1000);
  }, [remainingMs, extendMs, tick]);

  const standUp = useCallback(() => {
    stopTimer();
    onSessionComplete?.(elapsedMs);
    elapsedBeforePauseRef.current = 0;
    setStatus('resting');
    setElapsedMs(0);
    setRemainingMs(selectedTargetRef.current);

    // Auto return to idle after 5 min break
    setTimeout(() => {
      setStatus('idle');
    }, 5 * 60 * 1000);
  }, [stopTimer, elapsedMs, onSessionComplete]);

  // Cleanup on unmount
  useEffect(() => {
    return () => stopTimer();
  }, [stopTimer]);

  return {
    status,
    remainingMs,
    elapsedMs,
    targetMs,
    start,
    pause,
    resume: resume_,
    reset,
    extend,
    standUp,
  };
}
