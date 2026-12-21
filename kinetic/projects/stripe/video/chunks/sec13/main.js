// Section 13 (8:15 - 9:00): Agentic Commerce Protocol, Search vs AI Assistants, and 16-Year Strategy -> Unified Rails Overview
import { drawPaperCanvas } from "/shared/ui.js";
import { wordStart } from "/shared/ease.js";
import { renderScene1 } from "./scenes/scene1_acp.js";
import { renderScene2 } from "./scenes/scene2_search_vs_ai.js";
import { renderScene3 } from "./scenes/scene3_strategy_rails.js";

const TOTAL_CLIP_FRAMES = 300;
const FRAME_STEP = 2; // 150 frames (15fps) = fast setup & smooth playback inside 10s demo window

function computeMarks(env) {
  return {
    // Scene 1 (b21 first half)
    wSecondBet: wordStart(env, "b21", "second", 0.55),
    wOpenAI: wordStart(env, "b21", "OpenAI", 2.48),
    wStripe: wordStart(env, "b21", "Stripe", 3.05),
    wACP: wordStart(env, "b21", "Agentic", 4.31),
    wOpenStd: wordStart(env, "b21", "open", 5.94),
    wBuy: wordStart(env, "b21", "buy", 9.35),
    wConnected: wordStart(env, "b21", "connected", 12.18),
    wShopify: wordStart(env, "b21", "Shopify", 13.32),
    wEtsy: wordStart(env, "b21", "Etsy", 14.47),

    // Scene 2 (b21 second half)
    s2Start: wordStart(env, "b21", "For", 15.37) - 0.12,
    wAmazon: wordStart(env, "b21", "Amazon", 16.31),
    wGoogle: wordStart(env, "b21", "Google", 16.88),
    wSearchBars: wordStart(env, "b21", "search", 20.94),
    wAIAssistants: wordStart(env, "b21", "AI", 21.93, 55),
    wStripeAims: wordStart(env, "b21", "Stripe", 25.37, 65),
    wCheckoutLayer: wordStart(env, "b21", "checkout", 26.48),
    wEveryAgent: wordStart(env, "b21", "every", 27.85, 70),

    // Scene 3 (b22)
    s3Start: wordStart(env, "b22", "Over", 29.68) - 0.45,
    wSixteen: wordStart(env, "b22", "sixteen", 29.89),
    wPayPal: wordStart(env, "b22", "PayPal", 33.79),
    wBanks: wordStart(env, "b22", "traditional", 35.8),
    wCompliance: wordStart(env, "b22", "compliance", 37.6),
    wStripeStrat: wordStart(env, "b22", "Stripe", 39.44, 25),
    wDevelopers: wordStart(env, "b22", "developers", 40.12),
    wInvisible: wordStart(env, "b22", "invisible", 40.99),
    wStacked: wordStart(env, "b22", "stacked", 42.11),
    wSwitching: wordStart(env, "b22", "switching", 43.35),
  };
}

let state = {
  marks: null,
  clipFrames: [],
};

export default {
  async setup(env) {
    state.marks = computeMarks(env);

    // Preload real ChatGPT Instant Checkout demo JPEG sequence in clean batches
    const paths = [];
    for (let i = 1; i <= TOTAL_CLIP_FRAMES; i += FRAME_STEP) {
      paths.push(`/assets/clips/instant-checkout/f${String(i).padStart(5, "0")}.jpg`);
    }
    if (TOTAL_CLIP_FRAMES % FRAME_STEP === 0) {
      paths.push(`/assets/clips/instant-checkout/f${String(TOTAL_CLIP_FRAMES).padStart(5, "0")}.jpg`);
    }

    const frames = [];
    const batchSize = 30;
    for (let b = 0; b < paths.length; b += batchSize) {
      const batch = paths.slice(b, b + batchSize);
      const loaded = await Promise.all(batch.map((p) => env.loadImage(p)));
      frames.push(...loaded);
    }
    state.clipFrames = frames;
  },

  render(ctx, t, env) {
    if (!state.marks) state.marks = computeMarks(env);
    const { width: W, height: H } = env;

    // Persistent Theme A alabaster paper canvas with subtle architectural drift
    drawPaperCanvas(ctx, W, H, {
      ox: -t * 10,
      oy: -t * 4,
      spacing: 48,
      showCrosshairs: true,
    });

    const m = state.marks;
    if (t < m.s2Start + 0.35) {
      renderScene1(ctx, t, env, state);
    }
    if (t >= m.s2Start - 0.25 && t < m.s3Start + 0.35) {
      renderScene2(ctx, t, env, state);
    }
    if (t >= m.s3Start - 0.25) {
      renderScene3(ctx, t, env, state);
    }
  },

  sounds(env) {
    const m = computeMarks(env);
    return [
      // Scene 1: Rail -> Chat prompt -> Browser -> ACP -> Shopify/Etsy
      { at: 0.15, sound: "whoosh-soft", duration: 0.54, volume: 0.44 },
      { at: 1.45, sound: "swipe-ui", duration: 0.28, volume: 0.48 },
      { at: m.wOpenAI, sound: "pop-soft", volume: 0.45 },
      { at: m.wACP - 0.08, sound: "digital-transition", duration: 0.58, volume: 0.44 },
      { at: m.wBuy + 0.15, sound: "beep-confirm", volume: 0.5 },
      { at: m.wShopify - 0.05, sound: "pop", volume: 0.46 },
      { at: m.wEtsy - 0.05, sound: "pop-soft", volume: 0.46 },

      // Scene 2: Search Era vs AI Assistants + Stripe checkout slab
      { at: m.s2Start - 0.15, sound: "whoosh-soft", duration: 0.54, volume: 0.46 },
      { at: m.wAmazon + 0.1, sound: "typing", duration: 1.35, volume: 0.36 },
      { at: m.wAIAssistants - 0.2, sound: "whoosh-air", duration: 0.46, volume: 0.48 },
      { at: m.wStripeAims - 0.05, sound: "impact-soft", volume: 0.54 },

      // Scene 3: 16-Year Strategy Contrast -> Confirmation Pulse & 4-Rail Overview
      { at: m.s3Start - 0.1, sound: "whoosh-soft", duration: 0.54, volume: 0.46 },
      { at: m.wPayPal - 0.05, sound: "thud", volume: 0.42 },
      { at: m.wCompliance - 0.05, sound: "stamp", volume: 0.42 },
      { at: m.wDevelopers - 0.08, sound: "marimba-pop", volume: 0.46 },
      { at: m.wInvisible - 0.05, sound: "tick", volume: 0.44 },
      { at: m.wStacked - 0.05, sound: "lock-click", volume: 0.5 },
      { at: m.wSwitching + 0.15, sound: "chime-soft", volume: 0.54 },
    ];
  },
};
