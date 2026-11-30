import { useCallback, useEffect, useRef } from 'react';

// Plays a gentle three-note chime using the Web Audio API.
// No external assets or keys required.
export function useChime() {
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return useCallback(() => {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!ctxRef.current) ctxRef.current = new Ctx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') void ctx.resume();

    const now = ctx.currentTime;
    // A pleasant rising arpeggio: E5, A5, C#6 (A major-ish), repeated softly.
    const notes = [
      { f: 659.25, t: 0.0 },
      { f: 880.0, t: 0.22 },
      { f: 1108.73, t: 0.44 },
      { f: 880.0, t: 0.78 },
      { f: 1108.73, t: 1.0 },
    ];

    notes.forEach(({ f, t }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      const start = now + t;
      const dur = 0.9;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.22, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.05);
    });
  }, []);
}
