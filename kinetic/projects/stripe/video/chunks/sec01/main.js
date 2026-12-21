// Section 1: The Invisible Giant (0:00–0:31)
// Establishes the channel's Light-Mode BetterWay visual system (Theme A: Paper & Electric Indigo)
import { wordStart } from "/shared/ease.js";
import { drawPaperCanvas } from "/shared/ui.js";
import { renderCheckoutsScene } from "./scenes/checkouts.js";
import { renderVolumeScene } from "./scenes/volume.js";
import { renderValuationScene } from "./scenes/valuation.js";

function computeCues(env) {
  const seg = "b01";
  const wChatGPT = wordStart(env, seg, "ChatGPT", 1.67);
  const wRide = wordStart(env, seg, "ride", 3.57);
  const wOnline = wordStart(env, seg, "online", 5.17);
  const wMoney = wordStart(env, seg, "money", 6.58);
  const wNever = wordStart(env, seg, "never", 9.37);
  const wCheckout = wordStart(env, seg, "checkout", 10.65);
  const wStripe = wordStart(env, seg, "Stripe", 12.78);
  const w2025 = wordStart(env, seg, "2025", 13.71);
  const w19 = wordStart(env, seg, "1.9", 14.89);
  const w16 = wordStart(env, seg, "1.6", 18.49);
  const wFeb = wordStart(env, seg, "February", 21.08);
  const w159 = wordStart(env, seg, "159", 24.24);
  const wPrivate = wordStart(env, seg, "private", 26.06);
  const wPayPal = wordStart(env, seg, "PayPal", 28.46);
  const wBanks = wordStart(env, seg, "banks", 30.11);

  return {
    wChatGPT,
    wRide,
    wOnline,
    wMoney,
    wNever,
    wCheckout,
    wStripe,
    scene2Start: w2025 - 0.25,
    w19,
    w16,
    scene3Start: wFeb - 0.25,
    wFeb,
    w159,
    wPrivate,
    wPayPal,
    wBanks,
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

    // Gentle parallax drift of the alabaster paper canvas across the 3 scenes
    const driftX = -t * 4.5;
    const driftY = Math.sin(t * 0.25) * 4;
    drawPaperCanvas(ctx, W, H, { ox: driftX, oy: driftY, spacing: 48, showCrosshairs: true });

    // Scene 1: Everyday checkouts -> hidden Stripe layer
    if (t < cues.scene2Start + 0.9) {
      renderCheckoutsScene(ctx, t, env, cues);
    }

    // Scene 2: $1.9T volume & 1.6% Global GDP ring
    if (t >= cues.scene2Start && t < cues.scene3Start + 0.8) {
      renderVolumeScene(ctx, t, env, cues);
    }

    // Scene 3: $159B valuation pillar vs PayPal & banks + sec02 checkout outline handoff
    if (t >= cues.scene3Start) {
      renderValuationScene(ctx, t, env, cues);
    }
  },

  sounds(env) {
    const c = computeCues(env);
    return [
      // Scene 1: Checkout cards & peel-back
      { at: 0.1, sound: "swipe-ui", volume: 0.4, duration: 0.35 },
      { at: c.wChatGPT + 0.5, sound: "tick", volume: 0.38 },
      { at: c.wRide - 0.35, sound: "swipe-ui", volume: 0.38, duration: 0.35 },
      { at: c.wOnline - 0.45, sound: "swipe-ui", volume: 0.38, duration: 0.35 },
      { at: c.wCheckout - 0.35, sound: "whoosh-soft", volume: 0.45, duration: 0.7 },
      { at: c.wStripe - 0.05, sound: "impact-soft", volume: 0.58 },

      // Scene 2: $1.9T ring & 1.6% GDP wedge
      { at: c.scene2Start, sound: "whoosh-air", volume: 0.4, duration: 0.65 },
      { at: c.w19 + 0.12, sound: "ding", volume: 0.42 },
      { at: c.w16 - 0.05, sound: "pop-soft", volume: 0.42 },

      // Scene 3: $159B valuation pillar & comparison bars
      { at: c.scene3Start, sound: "whoosh-soft", volume: 0.44, duration: 0.6 },
      { at: c.w159 - 0.1, sound: "sub-hit", volume: 0.52, duration: 0.95 },
      { at: c.wPayPal - 0.1, sound: "pop-soft", volume: 0.4 },
      { at: c.wBanks - 0.2, sound: "tick", volume: 0.35 },
    ];
  },
};
