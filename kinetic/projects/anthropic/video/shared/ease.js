// Shared easing, interpolation, and timing helpers

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

export const lerp = (a, b, t) => a + (b - a) * t;

export const invLerp = (a, b, v) => (b === a ? 0 : clamp((v - a) / (b - a), 0, 1));

export const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);

export const easeInCubic = (t) => Math.pow(clamp(t), 3);

export const easeInOutCubic = (t) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const easeOutQuart = (t) => 1 - Math.pow(1 - clamp(t), 4);

export const easeInOutQuart = (t) => {
  const x = clamp(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
};

export const easeOutExpo = (t) => {
  const x = clamp(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
};

export const easeInOutExpo = (t) => {
  const x = clamp(t);
  if (x === 0 || x === 1) return x;
  return x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;
};

export const easeOutBack = (t, s = 1.35) => {
  const x = clamp(t) - 1;
  return 1 + (s + 1) * x * x * x + s * x * x;
};

export const easeSpring = (t, decay = 6.2, freq = 11.5) => {
  const x = clamp(t);
  if (x === 0) return 0;
  if (x === 1) return 1;
  return 1 - Math.exp(-decay * x) * Math.cos(freq * x);
};

export function prog(t, start, dur, easeFn = easeOutCubic) {
  if (dur <= 0) return t >= start ? 1 : 0;
  return easeFn(clamp((t - start) / dur, 0, 1));
}

export function remap(v, a, b, c, d, easeFn = easeOutCubic) {
  return lerp(c, d, easeFn(invLerp(a, b, v)));
}

export function wordStart(env, segId, query, fallback, fromIndex = 0) {
  try {
    const w = env.findWord(segId, query, fromIndex);
    if (w && typeof w.start === "number") return w.start;
  } catch (_) {}
  return fallback;
}
