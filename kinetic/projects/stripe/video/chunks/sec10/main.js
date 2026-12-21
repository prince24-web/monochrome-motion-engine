// Section 10: The Crash and the Comeback — Valuation Rollercoaster (6:24–7:01, 36.80s)
// Theme A: Alabaster Paper & Electric Indigo (Light-Mode BetterWay Visual System)
import { drawPaperCanvas } from "/shared/ui.js";
import { wordStart } from "/shared/ease.js";
import { renderUnifiedTimeline } from "./scenes.js";

function computeCues(env) {
  return {
    // [b15] 0.45–12.55s: $95B peak & rapid hiring
    tUninterrupted: wordStart(env, "b15", "uninterrupted", 1.31),
    tSurge: wordStart(env, "b15", "pandemic", 2.40),
    tMarch2021: wordStart(env, "b15", "March", 3.48),
    t600M: wordStart(env, "b15", "600", 4.48),
    t95B: wordStart(env, "b15", "95", 5.83),
    tMostValuable: wordStart(env, "b15", "America", 7.68),
    tHired: wordStart(env, "b15", "Leadership", 9.33),

    // [b16] 12.90–36.62s: 2022 contraction, Nov 2022 layoffs, March 2023 $50B reset
    tRates: wordStart(env, "b16", "interest", 13.23),
    tShoppers: wordStart(env, "b16", "shoppers", 15.13),
    tBroke: wordStart(env, "b16", "broke", 18.28),
    tNov2022: wordStart(env, "b16", "November", 19.00),
    tCollison: wordStart(env, "b16", "Patrick", 19.89),
    tOverhired: wordStart(env, "b16", "over-hired", 22.29),
    tLaidOff: wordStart(env, "b16", "laid", 23.11),
    tFourteen: wordStart(env, "b16", "fourteen", 23.59),
    tFourMonths: wordStart(env, "b16", "Four", 25.58, 33),
    tMarch2023: wordStart(env, "b16", "March", 26.84),
    t65B: wordStart(env, "b16", "6.5", 28.32),
    tTaxBills: wordStart(env, "b16", "employee", 30.52),
    tCutting: wordStart(env, "b16", "cutting", 33.04),
    t50B: wordStart(env, "b16", "50", 35.33),
  };
}

let cachedCues = null;
const images = {
  patrick: null,
  john: null,
};

export default {
  async setup(env) {
    cachedCues = computeCues(env);
    try {
      images.patrick = await env.loadImage("/assets/patrick-collison-28cropped-29-jpg-c5fc05.jpg");
    } catch (_) {}
    try {
      images.john = await env.loadImage("/assets/tnw-usa-2014-2816083597180-29-jpg-cc6819.jpg");
    } catch (_) {}
  },

  render(ctx, t, env) {
    const w = env.width || 1920;
    const h = env.height || 1080;
    const cues = cachedCues || computeCues(env);

    // Subtle slow paper-grid parallax matching sec09
    const ox = -t * 7;
    const oy = -t * 3.5;
    drawPaperCanvas(ctx, w, h, { ox, oy, spacing: 48, showCrosshairs: true });

    renderUnifiedTimeline(ctx, env, t, w, h, cues, images);
  },

  sounds(env) {
    const c = computeCues(env);
    return [
      // $600M & $95B peak reveal
      { at: c.t600M - 0.1, sound: "swipe-ui", duration: 0.28, volume: 0.34 },
      { at: c.t95B - 0.05, sound: "chime-bright", volume: 0.44 },
      { at: c.tMostValuable, sound: "pop-soft", volume: 0.32 },
      { at: c.tHired, sound: "whoosh-soft", duration: 0.54, volume: 0.30 },

      // 2022 rates climb & assumptions break
      { at: c.tRates, sound: "whoosh-down", duration: 0.59, volume: 0.38 },
      { at: c.tShoppers, sound: "swipe-ui", duration: 0.28, volume: 0.30 },
      { at: c.tBroke - 0.05, sound: "impact-soft", volume: 0.45 },

      // Nov 2022 Collison letter & 14% layoff grid
      { at: c.tNov2022, sound: "paper", volume: 0.38 },
      { at: c.tLaidOff, sound: "blip-down", volume: 0.36 },
      { at: c.tFourteen + 0.3, sound: "tick", volume: 0.30 },

      // March 2023 $6.5B round & valuation cut to $50B
      { at: c.tFourMonths, sound: "whoosh-soft", duration: 0.54, volume: 0.34 },
      { at: c.t65B, sound: "pop-soft", volume: 0.32 },
      { at: c.t50B - 0.05, sound: "sub-hit", volume: 0.42 },

      // Subtle indigo upward bend at the very end for sec11 handoff
      { at: 36.15, sound: "blip-up", volume: 0.28 },
    ];
  },
};
