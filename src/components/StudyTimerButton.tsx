import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';

const PRESET_MINUTES = [15, 25, 45] as const;

const formatTime = (totalSeconds: number): string => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const playCompletionChime = () => {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.16);
      gain.gain.setValueAtTime(0.001, now + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.16 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.16 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.16);
      osc.stop(now + i * 0.16 + 0.38);
    });
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
};

export const StudyTimerButton: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [durationMinutes, setDurationMinutes] = useState<number>(25);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setRunning(false);
          setCompleted(true);
          playCompletionChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelectPreset = (mins: number) => {
    setRunning(false);
    setCompleted(false);
    setDurationMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const handleToggleRun = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(durationMinutes * 60);
      setCompleted(false);
      setRunning(true);
      return;
    }
    setCompleted(false);
    setRunning((r) => !r);
  };

  const handleReset = () => {
    setRunning(false);
    setCompleted(false);
    setSecondsLeft(durationMinutes * 60);
  };

  const titleLabel = running
    ? `Study timer (${formatTime(secondsLeft)} left)`
    : completed
      ? 'Study timer complete'
      : `Study timer (${formatTime(secondsLeft)})`;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={titleLabel}
        aria-expanded={open}
        title={titleLabel}
        className={`relative p-2 bg-[#121212] border rounded-lg transition-colors cursor-pointer ${
          running
            ? 'text-neutral-100 border-neutral-500 hover:bg-neutral-800 hover:text-white'
            : completed
              ? 'text-emerald-400 border-emerald-500/50 hover:bg-neutral-800'
              : 'text-neutral-200 border-neutral-800 hover:bg-neutral-800 hover:text-white'
        }`}
      >
        <Timer className="w-4 h-4" />
        {(running || completed) && (
          <span
            aria-hidden="true"
            className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${
              completed ? 'bg-emerald-400' : 'bg-neutral-100 animate-pulse'
            }`}
          />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Study timer"
          className="absolute right-0 mt-2 w-56 bg-[#121212] border border-neutral-800 rounded-xl shadow-2xl p-3.5 z-50 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Study Timer
            </span>
            {completed && (
              <span className="text-[11px] font-mono text-emerald-400">Done</span>
            )}
          </div>

          <div className="text-3xl font-mono font-semibold text-neutral-100 tabular-nums tracking-tight text-center py-1">
            {formatTime(secondsLeft)}
          </div>

          <div className="grid grid-cols-3 gap-1 p-1 bg-[#0A0A0A] border border-neutral-800 rounded-lg">
            {PRESET_MINUTES.map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => handleSelectPreset(mins)}
                className={`py-1 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                  durationMinutes === mins && !running && secondsLeft === mins * 60
                    ? 'bg-neutral-100 text-neutral-950 font-medium'
                    : 'text-neutral-400 hover:text-neutral-100'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleRun}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-950 bg-neutral-100 rounded-lg hover:bg-white transition-colors cursor-pointer"
            >
              {running ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>{secondsLeft === 0 ? 'Restart' : secondsLeft < durationMinutes * 60 ? 'Resume' : 'Start'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset timer"
              title="Reset timer"
              className="p-1.5 text-neutral-400 bg-[#0A0A0A] border border-neutral-800 rounded-lg hover:text-neutral-100 hover:border-neutral-600 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
