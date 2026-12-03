const SOUND_STORAGE_KEY = 'quizzy_sound_enabled';

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled() {
  try {
    const val = localStorage.getItem(SOUND_STORAGE_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled) {
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, String(Boolean(enabled)));
  } catch {
    // ignore storage errors
  }
}

/**
 * Plays a gentle, crisp UI click pop (~45ms) using Web Audio API.
 */
export function playClickSound() {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.07, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.055);
  } catch {
    // Ignore audio errors on restricted environments
  }
}

/**
 * Plays a cheerful 3-note ascending chime (C5 -> E5 -> G5) when completing a quiz.
 */
export function playCelebrationSound() {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.08, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.26);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.28);
    });
  } catch {
    // Ignore audio errors on restricted environments
  }
}

/**
 * Registers a single global delegated click listener for interactive UI elements.
 * Returns a cleanup function.
 */
export function initGlobalClickSound() {
  if (typeof document === 'undefined') return () => {};

  const handleClick = (event) => {
    const interactive = event.target?.closest?.(
      'button:not(:disabled), a[href], [role="button"], select:not(:disabled)'
    );
    if (!interactive) return;
    if (interactive.dataset?.silent === 'true') return;
    playClickSound();
  };

  document.addEventListener('click', handleClick, { passive: true });
  return () => document.removeEventListener('click', handleClick);
}
