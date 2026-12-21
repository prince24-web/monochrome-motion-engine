// Section 2: The Invisible Giant (0:31–1:02)
// Split-screen PayPal vs Stripe checkout -> 80% Nasdaq-100 matrix -> 2026-to-2009 timeline scrub
import { wordStart } from "/shared/ease.js";
import { drawPaperCanvas } from "/shared/ui.js";
import { renderComparisonScene } from "./scenes/comparison.js";
import { renderNasdaqScene } from "./scenes/nasdaq.js";
import { renderTimelineScene } from "./scenes/timeline.js";

function computeCues(env) {
  const seg = "b02";
  const wScale = wordStart(env, seg, "scale", 1.10);
  const wInvisible = wordStart(env, seg, "invisible", 2.24);
  const wShoppers = wordStart(env, seg, "shoppers", 4.12);
  const wPayPal = wordStart(env, seg, "PayPal", 4.86);
  const wBright = wordStart(env, seg, "bright", 7.20);
  const wButton = wordStart(env, seg, "button", 7.58);
  const wStripe = wordStart(env, seg, "Stripe", 9.68);
  const wHidden = wordStart(env, seg, "hidden", 10.45);
  const wMerchants = wordStart(env, seg, "merchants", 11.97);
  const wControl = wordStart(env, seg, "control", 13.07);
  const wDesign = wordStart(env, seg, "design", 14.71);
  const wChoice = wordStart(env, seg, "choice", 15.61);
  const wEighty = wordStart(env, seg, "eighty", 17.16);
  const wNasdaq = wordStart(env, seg, "Nasdaq", 18.35);
  const wInfra = wordStart(env, seg, "infrastructure", 20.92);
  const wBrothers = wordStart(env, seg, "brothers", 22.80);
  const wIreland = wordStart(env, seg, "Ireland", 23.58);
  const wDefault = wordStart(env, seg, "default", 24.56);
  const wModern = wordStart(env, seg, "modern", 26.20);
  const wBroken = wordStart(env, seg, "broken", 28.43);
  const w2009 = wordStart(env, seg, "2009", 30.13);

  return {
    wScale,
    wInvisible,
    wShoppers,
    splitStart: wPayPal - 0.50,
    wPayPal,
    wBright,
    wButton,
    wStripe,
    wHidden,
    wMerchants,
    wControl,
    wDesign,
    scene2Start: wChoice - 0.35,
    wChoice,
    wEighty,
    wNasdaq,
    wInfra,
    scene3Start: wBrothers - 0.85,
    wBrothers,
    wIreland,
    wDefault,
    wModern,
    scrubStart: wModern + 0.85,
    wBroken,
    w2009,
  };
}

export default {
  async setup(env) {
    this._cues = computeCues(env);
  },

  render(ctx, t, env) {
    const cues = this._cues || computeCues(env);
    const W = env.width;
    const H = env.height;

    // Continuous alabaster paper canvas matching sec01's ending drift (t_sec01_end ≈ 30.91s)
    const globalT = 30.91 + t;
    const driftX = -globalT * 4.5;
    const driftY = Math.sin(globalT * 0.25) * 4;
    drawPaperCanvas(ctx, W, H, { ox: driftX, oy: driftY, spacing: 48, showCrosshairs: true });

    // Scene 1: Handoff from sec01 -> invisible checkout -> PayPal vs Stripe split-screen
    if (t < cues.scene2Start + 0.9) {
      renderComparisonScene(ctx, t, env, cues);
    }

    // Scene 2: 80% Nasdaq-100 enterprise tile matrix
    if (t >= cues.scene2Start && t < cues.scene3Start + 0.95) {
      renderNasdaqScene(ctx, t, env, cues);
    }

    // Scene 3: Horizontal precision timeline dial rewinding 2026 -> 2009
    if (t >= cues.scene3Start) {
      renderTimelineScene(ctx, t, env, cues);
    }
  },

  sounds(env) {
    const c = computeCues(env);
    return [
      // Scene 1: Opening handoff & split-screen comparison
      { at: 0.45, sound: "whoosh-air", volume: 0.34, duration: 0.5 },
      { at: c.wInvisible + 0.45, sound: "tick", volume: 0.32 },
      { at: c.splitStart, sound: "swipe-ui", volume: 0.42, duration: 0.35 },
      { at: c.wBright - 0.05, sound: "pop", volume: 0.44 },
      { at: c.wStripe + 0.15, sound: "whoosh-soft", volume: 0.38, duration: 0.55 },
      { at: c.wControl - 0.05, sound: "click", volume: 0.30 },

      // Scene 2: 80% Nasdaq-100 tile matrix
      { at: c.scene2Start, sound: "whoosh-air", volume: 0.40, duration: 0.55 },
      { at: c.wEighty - 0.25, sound: "counter-roll", volume: 0.30, duration: 1.45 },
      { at: c.wNasdaq + 0.75, sound: "ding", volume: 0.36 },

      // Scene 3: Timeline dial rewind 2026 -> 2009
      { at: c.scene3Start, sound: "whoosh-soft", volume: 0.38, duration: 0.55 },
      { at: c.w2009 - 1.52, sound: "rewind", volume: 0.42, duration: 1.48 },
      { at: c.w2009 - 0.04, sound: "impact-soft", volume: 0.52 },
    ];
  },
};
