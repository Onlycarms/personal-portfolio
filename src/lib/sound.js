// High-fidelity Web Audio sound effects engine for Portfolio interactions

let audioCtx = null;
let lastHoverTime = 0;

export function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// Unlock audio context on user gesture
export function unlockAudio() {
  if (typeof window === "undefined") return;
  const ctx = getAudioContext();
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
}

export function isSoundEnabled() {
  if (typeof window === "undefined") return true;
  const saved = localStorage.getItem("portfolio_sound");
  return saved === null ? true : saved === "true";
}

/**
 * Modern Cyber Chime — Crisp, high-frequency subtle digital shimmer
 */
export function playHoverSound() {
  try {
    if (!isSoundEnabled()) return;
    
    // Rate limit hover audio so rapid scrubbing stays crisp and pleasant
    const now = Date.now();
    if (now - lastHoverTime < 45) return;
    lastHoverTime = now;

    const ctx = getAudioContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    const duration = 0.055;

    // 1. Primary crystalline sine oscillator (high chime fundamental)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(2093, t); // High C7
    osc1.frequency.exponentialRampToValueAtTime(1760, t + duration); // Graceful shimmer glide to A6

    gain1.gain.setValueAtTime(0.065, t);
    gain1.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc1.connect(gain1);
    gain1.connect(ctx.destination);

    // 2. Harmonic overtone oscillator (upper sparkle shimmer)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(3136, t); // G7
    osc2.frequency.exponentialRampToValueAtTime(2794, t + duration * 0.75);

    gain2.gain.setValueAtTime(0.025, t);
    gain2.gain.exponentialRampToValueAtTime(0.0001, t + duration * 0.75);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + duration);
    osc2.stop(t + duration * 0.75);
  } catch (e) {
    // Ignore autoplay browser restrictions
  }
}

/**
 * Crisp tactile mechanical click sound for buttons and nav selections
 */
export function playClickSound() {
  try {
    if (!isSoundEnabled()) return;

    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Pitch pop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1500, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.04);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);

    // Micro mechanical transient snap
    const bufferSize = Math.floor(ctx.sampleRate * 0.008);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.08, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.008);
    noise.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
  } catch (e) {
    // Ignore browser audio restrictions
  }
}
