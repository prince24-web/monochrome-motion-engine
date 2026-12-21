// Section 07 (3:54–4:49, 55.12s): Compounding Startup Growth -> Forbes AI 50 (78%) -> $100.00 Handoff
import { prog, easeInOutCubic } from "/shared/ease.js";
import { drawPaperCanvas } from "/shared/ui.js";
import { renderGrowthAndLockIn } from "./scene_growth.js";
import { renderAIGridAndHandoff } from "./scene_ai.js";

export default {
  async setup(_env) {
    // Pure vector + Light-Mode Theme A UI choreography; no blocking external loads needed.
  },

  render(ctx, t, env) {
    const { width: w, height: h } = env;

    // Gentle continuous parallax on the alabaster architectural dot grid
    const gridOx = -t * 10;
    const gridOy = -t * 4;
    drawPaperCanvas(ctx, w, h, {
      ox: gridOx,
      oy: gridOy,
      spacing: 48,
      showCrosshairs: true,
    });

    // Seamless cross-morph between Growth/Lock-in (0–25.7s) and AI 50 Grid/Handoff (25.6–55.12s)
    const morphP = prog(t, 25.45, 1.05, easeInOutCubic);
    const growthAlpha = 1 - morphP;
    const aiAlpha = morphP;

    if (growthAlpha > 0.005) {
      ctx.save();
      if (morphP > 0.005) {
        const sc = 1 - morphP * 0.04;
        ctx.translate(w / 2, h / 2);
        ctx.scale(sc, sc);
        ctx.translate(-w / 2, -h / 2);
      }
      renderGrowthAndLockIn(ctx, t, env, growthAlpha);
      ctx.restore();
    }

    if (aiAlpha > 0.005) {
      renderAIGridAndHandoff(ctx, t, env, aiAlpha);
    }
  },

  sounds(_env) {
    return [
      // Scene 1: Growth launch & 4 startup badges popping
      { at: 3.65, sound: "rise-short", volume: 0.24, duration: 0.82 },
      { at: 7.55, sound: "pop-soft", volume: 0.28 },
      { at: 8.00, sound: "pop-soft", volume: 0.28 },
      { at: 8.72, sound: "pop-soft", volume: 0.28 },
      { at: 9.62, sound: "pop-soft", volume: 0.30 },
      { at: 10.85, sound: "counter-roll", volume: 0.16, duration: 2.0 },
      { at: 13.15, sound: "whoosh-soft", volume: 0.24, duration: 0.54 },

      // Scene 2: Checkout switch risk -> broken checkout -> Stripe lock-in
      { at: 15.55, sound: "swipe-ui", volume: 0.26, duration: 0.28 },
      { at: 18.55, sound: "beep-error", volume: 0.22 },
      { at: 22.85, sound: "lock-click", volume: 0.34 },
      { at: 23.10, sound: "beep-confirm", volume: 0.20 },

      // Scene 3: Morph into Forbes AI 50 grid -> 78% illumination -> OpenAI & Anthropic
      { at: 25.55, sound: "digital-transition", volume: 0.26 },
      { at: 30.40, sound: "sparkle-up", volume: 0.24 },
      { at: 33.80, sound: "marimba-pop", volume: 0.26 },
      { at: 34.40, sound: "marimba-pop", volume: 0.26 },

      // Velocity chart & global multi-currency billing
      { at: 35.40, sound: "swipe-ui", volume: 0.24, duration: 0.28 },
      { at: 40.65, sound: "whoosh-air", volume: 0.24, duration: 0.46 },
      { at: 41.40, sound: "tick", volume: 0.18 },
      { at: 41.65, sound: "tick", volume: 0.18 },
      { at: 41.90, sound: "tick", volume: 0.18 },
      { at: 42.15, sound: "tick", volume: 0.18 },

      // Scene 4: Recenter & $100.00 card sliding forward for sec08
      { at: 45.30, sound: "whoosh-soft", volume: 0.22, duration: 0.54 },
      { at: 52.35, sound: "swipe-ui", volume: 0.28, duration: 0.28 },
      { at: 52.75, sound: "cash", volume: 0.22 },
    ];
  },
};
