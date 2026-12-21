// Section 05: Seven Lines of Code & YC / $2M Seed Round
// Light-mode Theme A (Alabaster Paper & Electric Indigo)
import { drawPaperCanvas } from "/shared/ui.js";
import { wordStart } from "/shared/ease.js";
import { renderCodeAndCollapse } from "./sceneCodeApi.js";
import { renderSeedAndHandoff } from "./sceneSeedYc.js";

function computeTimings(env) {
  return {
    ycPitch: wordStart(env, "b06", "Y", 25.95),
    seed2011: wordStart(env, "b06", "2011", 27.65),
    twoMillion: wordStart(env, "b06", "two", 28.8),
    sequoia: wordStart(env, "b06", "Sequoia", 30.9),
    a16z: wordStart(env, "b06", "Andreessen", 32.0),
    peterThiel: wordStart(env, "b06", "Peter", 35.1),
    elonMusk: wordStart(env, "b06", "Elon", 36.05),
    paypalSignal: wordStart(env, "b06", "Having", 36.9),
    siliconValley: wordStart(env, "b06", "Silicon", 41.45),
    firstWave: wordStart(env, "b06", "even", 42.5),
    devFirst: wordStart(env, "b06", "developer-first", 47.05),
    nextGen: wordStart(env, "b06", "next", 49.2),
    laptopMorph: 48.25,
  };
}

let cachedTimings = null;

export default {
  async setup(env) {
    cachedTimings = computeTimings(env);
  },

  render(ctx, t, env) {
    const W = env.width || 1920;
    const H = env.height || 1080;
    const T = cachedTimings || computeTimings(env);

    // Subtle slow architectural drift on the alabaster paper grid
    drawPaperCanvas(ctx, W, H, {
      ox: -t * 7,
      oy: -t * 3.5,
      spacing: 48,
      showCrosshairs: true,
    });

    // Scene 1 & 2: Clean API, Instant Onboarding, 7 Lines of Code & Collapsing Complexity
    renderCodeAndCollapse(ctx, t, env, W, H, T);

    // Scene 3 & 4: Y Combinator, $2M Seed Constellation, Gen 1 -> Dev-First & Top-Down Laptop Handoff
    renderSeedAndHandoff(ctx, t, env, W, H, T);
  },

  sounds(env) {
    const T = computeTimings(env);
    return [
      { at: 0.7, sound: "typing", duration: 1.4, volume: 0.22 },
      { at: 4.75, sound: "swipe-ui", duration: 0.28, volume: 0.28 },
      { at: 8.15, sound: "beep-confirm", volume: 0.26 },
      { at: 11.5, sound: "typing", duration: 1.45, volume: 0.24 },
      { at: 14.85, sound: "success", volume: 0.32 },
      { at: 21.6, sound: "whoosh-soft", duration: 0.54, volume: 0.34 },
      { at: T.ycPitch, sound: "pop", volume: 0.34 },
      { at: T.twoMillion, sound: "chime-soft", volume: 0.34 },
      { at: T.sequoia, sound: "marimba-pop", volume: 0.24 },
      { at: T.a16z, sound: "marimba-pop", volume: 0.24 },
      { at: T.peterThiel, sound: "marimba-pop", volume: 0.26 },
      { at: T.elonMusk, sound: "marimba-pop", volume: 0.26 },
      { at: 40.5, sound: "sonar-ping", volume: 0.28 },
      { at: T.laptopMorph + 0.1, sound: "whoosh-air", duration: 0.46, volume: 0.3 },
    ];
  },
};
