// Section 9: Stripe's High-Margin Software Layer (5:36-6:24, 48.78s)
// Theme A: Alabaster Paper & Electric Indigo (Light-Mode BetterWay Visual System)
import { drawPaperCanvas } from "/shared/ui.js";
import { wordStart } from "/shared/ease.js";
import {
  renderStackIntro,
  renderProductDeepDives,
  renderRunRateScene,
  renderLockInAndHandoff,
} from "./scenes.js";

function computeCues(env) {
  return {
    // Scene 1: Isometric software blocks drop onto base payment rail
    tConnectDrop: wordStart(env, "b13", "layered", 2.04) + 0.12,
    tBillingDrop: wordStart(env, "b13", "software", 3.12) - 0.12,
    tRadarDrop: wordStart(env, "b13", "directly", 4.08) - 0.28,
    tStackDock: wordStart(env, "b13", "Stripe", 5.78, 14) - 0.35,

    // Scene 2: Stripe Connect
    tConnectStart: wordStart(env, "b13", "Stripe", 5.78, 14),
    tShopify: wordStart(env, "b13", "Shopify", 7.80),
    tLyft: wordStart(env, "b13", "Lyft", 8.43),
    tOnboard: wordStart(env, "b13", "onboard", 8.69),
    tSplit: wordStart(env, "b13", "split", 9.74),
    tConnectFees: wordStart(env, "b13", "fees", 12.16),

    // Scene 3: Stripe Billing
    tBillingStart: wordStart(env, "b13", "Stripe", 14.40, 35),
    tSubscriptions: wordStart(env, "b13", "subscriptions", 15.62),
    tUsageAI: wordStart(env, "b13", "usage-based", 16.58),
    tFraction: wordStart(env, "b13", "extra", 19.58),

    // Scene 4: Stripe Radar + Tax & Invoicing
    tRadarStart: wordStart(env, "b13", "Stripe", 21.28, 54),
    tBillions: wordStart(env, "b13", "billions", 23.93),
    tBlockFraud: wordStart(env, "b13", "block", 25.41),
    tTax: wordStart(env, "b13", "tax", 27.22),
    tInvoicing: wordStart(env, "b13", "invoicing", 28.28),

    // Scene 5: $1B Annual Run-Rate Counter
    tRunRateStart: wordStart(env, "b14", "That", 29.48),
    tSuite: wordStart(env, "b14", "revenue", 32.40),
    tOneBillion: wordStart(env, "b14", "billion", 35.50, 15),

    // Scene 6: Entry Point & Lock-In -> 2021 Valuation Chart Handoff
    tEntryPoint: wordStart(env, "b14", "What", 37.16),
    tAdopts: wordStart(env, "b14", "adopts", 41.35),
    tExtraTool: wordStart(env, "b14", "every", 42.63),
    tHarderReplace: wordStart(env, "b14", "harder", 47.25),
    tChartHandoff: 45.85,
  };
}

let cachedCues = null;

export default {
  async setup(env) {
    cachedCues = computeCues(env);
  },

  render(ctx, t, env) {
    const w = env.width || 1920;
    const h = env.height || 1080;
    const cues = cachedCues || computeCues(env);

    // Subtle slow paper-grid parallax for tactile depth
    const ox = -t * 7;
    const oy = -t * 3.5;
    drawPaperCanvas(ctx, w, h, { ox, oy, spacing: 48, showCrosshairs: true });

    // Scene 1: Base rail + 3 isometric software blocks dropping into place
    if (t < cues.tConnectStart + 0.65) {
      renderStackIntro(ctx, env, t, w, h, cues);
    }

    // Scenes 2, 3, 4: Left-docked isometric stack + Right interactive product stage (Connect, Billing, Radar)
    if (t >= cues.tConnectStart + 0.1 && t < cues.tRunRateStart + 0.35) {
      renderProductDeepDives(ctx, env, t, w, h, cues);
    }

    // Scene 5: $1B annual run-rate counter + rising software suite curve
    if (t >= cues.tRunRateStart - 0.05 && t < cues.tEntryPoint + 0.55) {
      renderRunRateScene(ctx, env, t, w, h, cues);
    }

    // Scene 6: Payments entry point + software lock-in -> 2021 Valuation Chart handoff
    if (t >= cues.tEntryPoint - 0.15) {
      renderLockInAndHandoff(ctx, env, t, w, h, cues);
    }
  },

  sounds(env) {
    const c = computeCues(env);
    return [
      // Three isometric software blocks dropping onto the base payment rail
      { at: c.tConnectDrop + 0.25, sound: "brick-drop", volume: 0.42 },
      { at: c.tBillingDrop + 0.25, sound: "brick-drop", volume: 0.42 },
      { at: c.tRadarDrop + 0.25, sound: "brick-drop", volume: 0.45 },

      // Stack docks & Connect stage opens
      { at: c.tConnectStart, sound: "swipe-ui", duration: 0.28, volume: 0.35 },
      { at: c.tShopify, sound: "pop-soft", volume: 0.35 },
      { at: c.tLyft, sound: "pop-soft", volume: 0.35 },
      { at: c.tSplit, sound: "beep-confirm", volume: 0.32 },

      // Billing stage opens
      { at: c.tBillingStart, sound: "whoosh-soft", duration: 0.54, volume: 0.32 },
      { at: c.tUsageAI, sound: "blip-up", volume: 0.32 },

      // Radar stage opens + fraud blocked + Tax & Invoicing snap in
      { at: c.tRadarStart, sound: "whoosh-soft", duration: 0.54, volume: 0.32 },
      { at: c.tBlockFraud, sound: "stamp", volume: 0.45 },
      { at: c.tTax, sound: "pop-soft", volume: 0.32 },
      { at: c.tInvoicing, sound: "pop-soft", volume: 0.32 },

      // $1B annual run-rate counter climax
      { at: c.tRunRateStart, sound: "whoosh-synth", duration: 0.65, volume: 0.34 },
      { at: c.tOneBillion - 0.05, sound: "chime-bright", volume: 0.48 },

      // Entry point lock-in & valuation chart handoff
      { at: c.tEntryPoint, sound: "swipe-ui", duration: 0.28, volume: 0.32 },
      { at: c.tExtraTool, sound: "lock-click", volume: 0.4 },
      { at: c.tChartHandoff, sound: "rise-short", duration: 0.82, volume: 0.36 },
    ];
  },
};
