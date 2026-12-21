// Section 12: Owning the Next Rails — Stablecoins & Bridge ($1.1B)
// Theme A: Light-mode Alabaster Paper (#F8F9FB) & Electric Indigo (#5B4BFF)
import { drawPaperCanvas } from "/shared/ui.js";
import { getTimings } from "./timings.js";
import { renderRailsIntro } from "./scenes/railsIntro.js";
import { renderBridgeAcquisition } from "./scenes/bridgeAcquisition.js";
import { renderBridgeApi } from "./scenes/bridgeApi.js";
import { renderWireVsBridge } from "./scenes/wireVsBridge.js";

export default {
  async setup(env) {
    // Pure vector + typographic motion graphics; no external image downloads needed
    return {};
  },

  render(ctx, t, env) {
    const tm = getTimings(env);

    // Subtle slow architectural paper drift across the section
    drawPaperCanvas(ctx, env.width, env.height, {
      ox: -t * 10,
      oy: 0,
      spacing: 48,
      showCrosshairs: true,
    });

    // Scene 1: $159B split rails -> Bet 01 Stablecoins -> 1:1 USD-to-Stablecoin graphic
    if (t <= tm.s2Start + 0.35) {
      renderRailsIntro(ctx, t, env, tm);
    }

    // Scene 2: Feb 2025 $1.1B Bridge Acquisition Hero Card ("Largest Acquisition Ever")
    if (t >= tm.s2Start - 0.1 && t <= tm.s3Start + 0.35) {
      renderBridgeAcquisition(ctx, t, env, tm);
    }

    // Scene 3: Bridge API abstracting raw blockchain + 4x volume multiplier
    if (t >= tm.s3Start - 0.1 && t <= tm.s4Start + 0.35) {
      renderBridgeApi(ctx, t, env, tm);
    }

    // Scene 4: Multi-hop Bank Wire vs Single-Hop Bridge + Visa/Mastercard shield + Chat-Prompt handoff
    if (t >= tm.s4Start - 0.1) {
      renderWireVsBridge(ctx, t, env, tm);
    }
  },

  sounds(env) {
    const tm = getTimings(env);
    // Subtle sound design: 14 tasteful cues locked to visual events across 35.07s (~4 cues / 10s)
    return [
      { at: Math.max(0, tm.wTwo - 0.08), sound: "whoosh-soft", volume: 0.45, duration: 0.54 },
      { at: tm.wStablecoins - 0.05, sound: "swipe-ui", volume: 0.44, duration: 0.28 },
      { at: tm.wOneToOne, sound: "pop-soft", volume: 0.50 },
      { at: tm.s2Start, sound: "whoosh-air", volume: 0.44, duration: 0.46 },
      { at: tm.wLargest, sound: "tick", volume: 0.46 },
      { at: tm.wOnePointOne, sound: "impact-soft", volume: 0.58 },
      { at: tm.s3Start, sound: "swipe-ui", volume: 0.42, duration: 0.28 },
      { at: tm.wAccept, sound: "tick", volume: 0.36 },
      { at: tm.wHold, sound: "tick", volume: 0.34 },
      { at: tm.wSend, sound: "pop-soft", volume: 0.40 },
      { at: tm.wQuadrupled - 0.05, sound: "rise-short", volume: 0.48, duration: 0.65 },
      { at: tm.s4Start, sound: "whoosh-soft", volume: 0.45, duration: 0.54 },
      { at: tm.wLose, sound: "blip-down", volume: 0.40 },
      { at: tm.wBridge2 + 0.02, sound: "whoosh-fast", volume: 0.46, duration: 0.28 },
      { at: tm.wMinutes, sound: "beep-confirm", volume: 0.48 },
      { at: tm.tHandoff, sound: "whoosh-air", volume: 0.42, duration: 0.46 },
    ];
  },
};
