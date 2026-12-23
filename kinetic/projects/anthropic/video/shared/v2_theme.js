// V2 THEME ("Dark Documentary / Paper-craft") - shared, READ-ONLY for later sections.
// Palette, font helpers, chapter list, seeded RNG, word-timing helper, easing re-exports.
//
// EXPORTS
//   easing: clamp lerp invLerp easeOutCubic easeInCubic easeInOutCubic easeOutQuart easeInQuart
//           easeInOutQuart easeOutExpo easeInOutExpo easeOutBack easeSpring prog remap
//   V2        colour palette (ink, cream, rust, green, ...)
//   f.heavy(size,weight=900)  Archivo heavy grotesk   | f.serif(size,italic=true) Instrument Serif
//   f.hand(size)              Caveat handwriting
//   loadV2Fonts(env)          await in setup(); safe if the fonts cannot load (fallbacks)
//   CHAPTERS                  the 6 chapter names     | rng(seed) -> () => 0..1
//   wt(env, segId, idx, fallback)  start time (s) of word idx, with fallback
import {
  clamp, lerp, invLerp, easeOutCubic, easeInCubic, easeInOutCubic, easeOutQuart,
  easeInOutQuart, easeOutExpo, easeInOutExpo, easeOutBack, easeSpring, prog, remap,
} from '/shared/ease.js';

export {
  clamp, lerp, invLerp, easeOutCubic, easeInCubic, easeInOutCubic, easeOutQuart,
  easeInOutQuart, easeOutExpo, easeInOutExpo, easeOutBack, easeSpring, prog, remap,
};
export const easeInQuart = (t) => Math.pow(clamp(t), 4);

export const V2 = {
  ink: '#0B0B0D',
  ink2: '#17171B',
  cream: '#F4EFE6',
  paper: '#EFE6D2',
  rust: '#E8562F',
  rustDeep: '#8A2410',
  rustDark: '#4A1308',
  green: '#7CFF6B',
  red: '#D7261E',
  yellow: '#FFD84A',
  grey: '#8C877E',
};

export const f = {
  heavy: (size, weight = 900) => `${weight} ${size}px "Archivo", "Arial Black", Impact, sans-serif`,
  serif: (size, italic = true) => `${italic ? 'italic ' : ''}400 ${size}px "Instrument Serif", "Playfair Display", Georgia, serif`,
  hand: (size) => `700 ${size}px "Caveat", "Segoe Print", "Comic Sans MS", cursive`,
};

export async function loadV2Fonts(env) {
  const jobs = [['Instrument Serif', [400]], ['Caveat', [600, 700]]];
  for (const [name, w] of jobs) {
    try { await env.loadFont(name, w); } catch (e) { /* fallback stack is used */ }
  }
}

export const CHAPTERS = ['THE BOMBSHELL', 'THE EXCUSE', 'THE BACKLASH', 'THE RECEIPTS', 'THE REVOLT', 'THE COST'];

export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function wt(env, segId, idx, fallback) {
  try {
    const w = env.word(segId, idx);
    if (w && typeof w.start === 'number') return w.start;
  } catch (e) { /* ignore */ }
  return fallback;
}
