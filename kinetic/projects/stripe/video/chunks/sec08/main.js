// Section 8 (4:49–5:36): How the Money Actually Works
// Light-Mode Theme A ("Paper & Electric Indigo")
import { drawPaperCanvas } from "/shared/ui.js";
import { wordStart } from "/shared/ease.js";
import { renderScene1And2, renderScene3, renderScene4AndOutro } from "./scenes.js";

function getTimings(env) {
  return {
    // [b11] 0.45–20.70s
    trillion: wordStart(env, "b11", "1.9", 0.77),
    expandBar: wordStart(env, "b11", "easy", 4.18) - 0.3,
    hugeSlice: wordStart(env, "b11", "huge", 5.55),
    thin: wordStart(env, "b11", "but", 7.34),
    standardRate: wordStart(env, "b11", "Stripe's", 9.15),
    pct29: wordStart(env, "b11", "2.9", 11.23),
    cents30: wordStart(env, "b11", "thirty", 12.29),
    mostOfFee: wordStart(env, "b11", "Most", 14.39),
    goesStraight: wordStart(env, "b11", "straight", 15.51),
    customersBank: wordStart(env, "b11", "customer's", 16.33),
    visa: wordStart(env, "b11", "Visa", 18.36),
    interchange: wordStart(env, "b11", "interchange", 19.55),

    // [b12] 21.05–46.46s
    s3Start: wordStart(env, "b12", "Basic", 21.11),
    provides: wordStart(env, "b12", "provides", 26.34),
    eighty: wordStart(env, "b12", "eighty", 27.39),
    simpleProcessing: wordStart(env, "b12", "Simple", 30.77),
    val159: wordStart(env, "b12", "159", 33.70),

    s4Start: wordStart(env, "b12", "Large", 36.35),
    negotiate: wordStart(env, "b12", "negotiate", 38.02),
    megaScale: wordStart(env, "b12", "mega-scale", 39.75),
    openai: wordStart(env, "b12", "OpenAI", 41.35),
    addSecond: wordStart(env, "b12", "add", 42.47),
    adyen: wordStart(env, "b12", "Adyen", 44.12),
    leverage: wordStart(env, "b12", "leverage", 44.96),
    outroStart: 44.85,
  };
}

export default {
  async setup(env) {
    this._tm = getTimings(env);
  },

  render(ctx, t, env) {
    const W = env.width || 1920;
    const H = env.height || 1080;
    const tm = this._tm || getTimings(env);

    // Subtle continuous architectural paper drift so the canvas always feels alive
    const driftX = -t * 7.5;
    const driftY = -t * 3.0;
    drawPaperCanvas(ctx, W, H, { ox: driftX, oy: driftY, spacing: 48, showCrosshairs: true });

    // Layered scene renders with smooth handoffs
    renderScene1And2(ctx, t, env, W, H, tm);
    renderScene3(ctx, t, env, W, H, tm);
    renderScene4AndOutro(ctx, t, env, W, H, tm);
  },

  sounds(env) {
    const tm = getTimings(env);
    return [
      { at: tm.trillion, sound: "whoosh-air", volume: 0.45, duration: 0.55 },
      { at: tm.expandBar, sound: "swipe-ui", volume: 0.5, duration: 0.38 },
      { at: tm.thin, sound: "whoosh-fast", volume: 0.5, duration: 0.38 },
      { at: tm.pct29, sound: "tick", volume: 0.5 },
      { at: tm.cents30, sound: "tick", volume: 0.45 },
      { at: tm.cents30 + 1.05, sound: "swipe-ui", volume: 0.45, duration: 0.38 },
      { at: tm.goesStraight, sound: "swoosh-cloth", volume: 0.55, duration: 0.6 },
      { at: tm.visa, sound: "pop-soft", volume: 0.45 },
      { at: tm.s3Start + 0.6, sound: "chime-soft", volume: 0.5 },
      { at: tm.eighty, sound: "counter-roll", volume: 0.35, duration: 1.15 },
      { at: tm.val159, sound: "impact-soft", volume: 0.55 },
      { at: tm.negotiate, sound: "tick", volume: 0.5 },
      { at: tm.openai, sound: "pop-soft", volume: 0.45 },
      { at: tm.addSecond, sound: "toggle-switch", volume: 0.5 },
      { at: tm.outroStart, sound: "whoosh-soft", volume: 0.5, duration: 0.75 },
    ];
  },
};
