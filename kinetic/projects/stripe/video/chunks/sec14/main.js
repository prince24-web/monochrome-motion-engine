// Section 14 (Finale, 9:00–9:23): "Why Stripe Keeps Winning"
// Theme A — Light-Mode Alabaster Paper & Electric Indigo
import { COLORS } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  prog,
  wordStart,
} from "/shared/ease.js";
import { drawPaperCanvas, drawSourceTag } from "/shared/ui.js";
import { drawSectionLabel } from "./helpers.js";
import {
  drawOpeningPulse,
  drawFourRailBlueprint,
  drawRivalGhosts,
  drawThreeWaves,
  drawHeroPayButton,
} from "./scenes.js";

function getTimings(env) {
  return {
    tToday: wordStart(env, "b23", "Today", 0.23),
    t19: wordStart(env, "b23", "1.9", 1.36),
    tAI: wordStart(env, "b23", "AI", 4.69),
    tStable: wordStart(env, "b23", "stablecoins", 7.53),
    tAgents: wordStart(env, "b23", "agents", 9.01),
    tMost: wordStart(env, "b23", "Most", 9.76),
    tNotice: wordStart(env, "b23", "notice", 11.02),
    tCheckout: wordStart(env, "b23", "checkout", 12.37),
    tYet: wordStart(env, "b23", "Yet", 13.46),
    tSoftware: wordStart(env, "b23", "software", 16.25),
    tMarketplace: wordStart(env, "b23", "marketplace", 17.16),
    tAIBuy: wordStart(env, "b23", "buy", 18.57),
    tStripeEnd: wordStart(env, "b23", "Stripe", 19.42, 50),
    tSmallFee: wordStart(env, "b23", "small", 20.83),
    tTrans: wordStart(env, "b23", "transaction", 21.7),
  };
}

export default {
  async setup(_env) {
    // Pure vector + crisp UI rendering; no external assets required.
  },

  render(ctx, t, env) {
    const w = env.width;
    const h = env.height;
    const timings = getTimings(env);

    // Subtle slow architectural drift on the alabaster paper canvas
    const driftX = Math.sin(t * 0.14) * 10;
    const driftY = -t * 2.2;
    drawPaperCanvas(ctx, w, h, {
      ox: driftX,
      oy: driftY,
      spacing: 48,
      showCrosshairs: true,
    });

    // 1. Opening radiating confirmation pulse (0.0s – 1.8s)
    drawOpeningPulse(ctx, w, h, t);

    // 2. Unified Four-Rail Architectural Blueprint + Central $1.9T Hub
    // Full prominence during 0.2s – 9.6s; then recedes gracefully behind the unbranded checkout & Pay button
    const toFocusP = prog(t, timings.tMost - 0.25, 0.95, easeInOutCubic);
    const finalRailsFade = 1 - prog(t, timings.tStripeEnd + 0.2, 1.85, easeInOutCubic);

    const bpCardsAlpha = 1 - toFocusP;
    const bpHubAlpha = 1 - toFocusP;
    // Keep the four electric-indigo rails softly alive in the background during Beats 3–4,
    // then fade them cleanly behind the minimalist white "Pay" button in the finale!
    const bpRailsAlpha = lerp(1, 0.26, toFocusP) * finalRailsFade;
    const bpScale = lerp(1, 1.07, toFocusP);

    if (bpCardsAlpha > 0.01 || bpRailsAlpha > 0.01) {
      drawFourRailBlueprint(ctx, w, h, t, env, timings, {
        overallAlpha: 1,
        railsOnlyFade: bpRailsAlpha,
        hubAlpha: bpHubAlpha,
        cardsAlpha: bpCardsAlpha,
        scale: bpScale,
      });
    }

    // Top editorial eyebrow during blueprint phase
    const eyebrowIn = prog(t, 0.35, 0.65, easeOutCubic);
    const eyebrowOut = 1 - prog(t, timings.tMost - 0.3, 0.65, easeOutCubic);
    drawSectionLabel(
      ctx,
      w * 0.5,
      86,
      "GLOBAL PAYMENT INFRASTRUCTURE · 2025",
      env,
      eyebrowIn * eyebrowOut * 0.85
    );

    // 3. 16-Year Strategy Reflection: PayPal & Bank compliance ghosts fading out on either flank
    drawRivalGhosts(ctx, w, h, t, env, timings);

    // Subtle eyebrow for 16-year invisible infrastructure reflection
    const refIn = prog(t, timings.tMost + 0.1, 0.55, easeOutCubic);
    const refOut = 1 - prog(t, timings.tYet + 0.25, 0.6, easeOutCubic);
    drawSectionLabel(
      ctx,
      w * 0.5,
      86,
      "16 YEARS · INVISIBLE INFRASTRUCTURE",
      env,
      refIn * refOut * 0.8
    );

    // 4. Three New Internet Commerce Waves dropping traces into the central rail
    const simplifyP = prog(t, timings.tStripeEnd - 0.25, 1.25, easeInOutCubic);
    drawThreeWaves(ctx, w, h, t, env, timings, simplifyP);

    // 5. Hero Minimalist Crisp White Unbranded "Pay" Button + Emerald Confirmation Glow
    drawHeroPayButton(ctx, w, h, t, env, timings);

    // Source attribution during the $1.9T & rails blueprint beat
    const srcAlpha = prog(t, 1.2, 0.6, easeOutCubic) * (1 - prog(t, timings.tMost - 0.2, 0.7, easeOutCubic));
    drawSourceTag(ctx, w, h, "Source: Stripe 2025 Annual Letter · Fortune", env, srcAlpha);
  },

  sounds(env) {
    const timings = getTimings(env);
    return [
      // Gentle transition settle from sec13 pulse
      { at: 0.08, sound: "whoosh-soft", duration: 0.54, volume: 0.32 },
      // $1.9T counter roll
      { at: Math.max(0.2, timings.t19 - 0.12), sound: "counter-roll", duration: 1.05, volume: 0.28 },
      { at: timings.t19 + 0.92, sound: "chime-soft", volume: 0.35 },
      // Four rails snapping into place
      { at: timings.tAI - 0.25, sound: "pop-soft", volume: 0.34 },
      { at: timings.tAI + 0.6, sound: "pop-soft", volume: 0.3 },
      { at: timings.tStable - 0.35, sound: "pop-soft", volume: 0.34 },
      { at: timings.tAgents - 0.25, sound: "pop-soft", volume: 0.36 },
      // Shift to unbranded checkout & 16-year reflection
      { at: timings.tMost - 0.15, sound: "whoosh-air", duration: 0.46, volume: 0.32 },
      // Three waves landing
      { at: timings.tSoftware - 0.15, sound: "marimba-pop", volume: 0.32 },
      { at: timings.tMarketplace - 0.15, sound: "marimba-pop", volume: 0.32 },
      { at: timings.tAIBuy - 0.15, sound: "marimba-pop", volume: 0.34 },
      // Subtle fee tick
      { at: timings.tSmallFee, sound: "tick", volume: 0.35 },
      // Final unbranded Pay button tap & serene emerald confirmation chime
      { at: timings.tTrans - 0.08, sound: "button-tap", volume: 0.42 },
      { at: timings.tTrans + 0.08, sound: "beep-confirm", volume: 0.42 },
      { at: timings.tTrans + 0.25, sound: "chime-soft", volume: 0.38 },
    ];
  },
};
