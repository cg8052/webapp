const KEY = "myra-sound";
const VOL_KEY = "myra-volume";
const listeners = new Set<(value: number) => void>();
const soundListeners = new Set<(on: boolean) => void>();
let ctx: AudioContext | null = null;
let tickToken = 0;

function ensure(): AudioContext | null {
  try {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

export function wantsSound(): boolean {
  try {
    return localStorage.getItem(KEY) !== "0";
  } catch {
    return true;
  }
}

export function setSoundPref(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "1" : "0");
  } catch {
    /* ignore */
  }
  if (!on) {
    stopTicks();
    stopMusic();
  } else {
    void ensure()?.resume();
    startMusic();
  }
  listeners.forEach((fn) => fn(on ? readStored() : 0));
  soundListeners.forEach((fn) => fn(on));
}

export function armCasino() {
  if (!wantsSound()) return;
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    /* ignore */
  }
  void ensure()?.resume();
  startMusic();
}

function blip(freq: number, dur = 0.06, gain = 0.03, type: OscillatorType = "triangle") {
  const scaled = gain * (getVolume() / 0.42);
  if (scaled <= 0.0001) return;
  try {
    const audio = ensure();
    if (!audio) return;
    const t = audio.currentTime;
    const osc = audio.createOscillator();
    const amp = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    amp.gain.setValueAtTime(scaled, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp);
    amp.connect(audio.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  } catch {
    /* optional */
  }
}

export function stopTicks() {
  tickToken += 1;
}

export function wheelTicks(ms: number) {
  const token = ++tickToken;
  const start = performance.now();
  const tick = () => {
    if (token !== tickToken) return;
    const elapsed = performance.now() - start;
    if (elapsed >= ms) return;
    const p = elapsed / ms;
    blip(520 + p * 640, 0.02, 0.02, "square");
    window.setTimeout(tick, 36 + p * p * 210);
  };
  blip(98, 0.08, 0.05, "sine");
  tick();
}

export function winChime() {
  [76, 79, 84, 88].forEach((note, index) => {
    const freq = 440 * 2 ** ((note - 69) / 12);
    window.setTimeout(() => blip(freq, 0.22, 0.05, "square"), index * 80);
  });
}

let bed: HTMLAudioElement | null = null;
let bedOn = false;

export function getVolume(): number {
  return wantsSound() ? readStored() : 0;
}

function readStored(): number {
  try {
    const raw = localStorage.getItem(VOL_KEY);
    if (raw == null) return 0.42;
    const n = Number(raw);
    if (!Number.isFinite(n)) return 0.42;
    return Math.min(1, Math.max(0, n));
  } catch {
    return 0.42;
  }
}

export function setVolume(value: number) {
  const v = Math.min(1, Math.max(0, value));
  if (!wantsSound()) {
    if (v <= 0) return;
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    soundListeners.forEach((fn) => fn(true));
    void ensure()?.resume();
  }
  try {
    localStorage.setItem(VOL_KEY, String(v));
  } catch {
    /* ignore */
  }
  if (bed) bed.volume = v;
  if (wantsSound() && !bedOn) startMusic();
  listeners.forEach((fn) => fn(wantsSound() ? v : 0));
}

export function onSound(fn: (on: boolean) => void) {
  soundListeners.add(fn);
  return () => {
    soundListeners.delete(fn);
  };
}

export function onVolume(fn: (value: number) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function bedEl(): HTMLAudioElement | null {
  if (typeof Audio === "undefined") return null;
  if (!bed) {
    bed = new Audio("/music.mp3?v=20");
    bed.loop = true;
    bed.preload = "auto";
    bed.volume = getVolume();
  }
  return bed;
}

export function startMusic() {
  if (!wantsSound() || bedOn) return;
  const audio = bedEl();
  if (!audio) return;
  bedOn = true;
  audio.volume = getVolume();
  void audio.play().catch(() => {
    bedOn = false;
  });
}

export function stopMusic() {
  bedOn = false;
  if (!bed) return;
  bed.pause();
}
