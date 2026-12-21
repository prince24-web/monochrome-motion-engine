// Section 04 — Patrick & John Collison, Auctomatic ($5M), Berkeley 2009, /dev/payments
// Duration: 41.20s | Theme A Light-Mode (Alabaster Paper + Electric Indigo + Dark-Ink Terminal)
import { drawPaperCanvas, drawSourceTag } from "/shared/ui.js";
import { prog, easeInOutCubic, wordStart } from "/shared/ease.js";
import {
  drawFoundersAndAuctomatic,
  drawBerkeleyWalk,
  drawCorporateOrgChart,
  drawIgnoredCompetitors,
  drawHeroTerminal,
} from "./scenes.js";

let imgs = { patrick: null, john: null };

export default {
  async setup(env) {
    const loadSafe = async (url) => {
      try {
        return await env.loadImage(url);
      } catch (_) {
        return null;
      }
    };
    const [patrick, john] = await Promise.all([
      loadSafe("/assets/patrick-collison-28cropped-29-jpg-c5fc05.jpg"),
      loadSafe("/assets/tnw-usa-2014-2816083597180-29-jpg-cc6819.jpg"),
    ]);
    imgs = { patrick, john };
  },

  render(ctx, t, env) {
    const w = env.width;
    const h = env.height;

    // Gentle living camera parallax across the architectural alabaster paper grid
    const berkeleyPan = prog(t, 16.0, 1.5, easeInOutCubic) * -140;
    const editorPan = prog(t, 33.3, 2.0, easeInOutCubic) * -80;
    drawPaperCanvas(ctx, w, h, {
      ox: t * -6 + berkeleyPan + editorPan,
      oy: t * -2.5,
      spacing: 48,
      showCrosshairs: true,
    });

    // Scene 1 & 2 (0.00s – 16.70s): East Coast Pins -> Collison Portrait Cards -> Auctomatic $5M & Cloud Ship
    drawFoundersAndAuctomatic(ctx, t, env, imgs);

    // Scene 3 (16.05s – 27.60s): Berkeley street-walk path (late 2009)
    drawBerkeleyWalk(ctx, t, env);

    // Scene 4 (27.10s – 34.10s): Legacy corporate finance-officer sales org chart
    drawCorporateOrgChart(ctx, t, env);

    // Scene 5 flanks (37.90s – 40.50s): PayPal & Legacy Banks ("ignored")
    drawIgnoredCompetitors(ctx, t, env);

    // Hero dark-ink /dev/payments terminal -> zooms forward into clean code editor frame (19.95s – 41.20s)
    drawHeroTerminal(ctx, t, env);

    // Subtle Wikipedia source attribution during historical beats (5s – 38s)
    const srcA = prog(t, 4.8, 0.6) * (1 - prog(t, 38.2, 0.8));
    drawSourceTag(ctx, w, h, "Source: Stripe History (Wikipedia)", env, srcA);
  },

  sounds(env) {
    const tMIT = wordStart(env, "b04", "MIT", 6.33);
    const tHarvard = wordStart(env, "b04", "Harvard", 7.21);
    const tFive = wordStart(env, "b04", "five", 12.03);
    const tWalking = wordStart(env, "b04", "Walking", 16.29);
    const tSlash = wordStart(env, "b04", "slash", 25.50);
    const tExisting = wordStart(env, "b04", "Existing", 27.16);
    const tAfter = wordStart(env, "b04", "afterthought", 32.39);
    const tBy = wordStart(env, "b04", "By", 33.39);

    return [
      { at: 0.25, sound: "swipe-ui", duration: 0.28, volume: 0.34 },
      { at: Math.max(0, tMIT - 0.15), sound: "pop-soft", volume: 0.28 },
      { at: Math.max(0, tHarvard - 0.15), sound: "pop-soft", volume: 0.28 },
      { at: 9.65, sound: "swipe-ui", duration: 0.28, volume: 0.30 },
      { at: Math.max(0, tFive - 0.05), sound: "ding", volume: 0.34 },
      { at: Math.max(0, tWalking - 0.10), sound: "whoosh-soft", duration: 0.54, volume: 0.30 },
      { at: 20.00, sound: "digital-transition", volume: 0.32 },
      { at: Math.max(0, tSlash - 0.05), sound: "typing", duration: 1.30, volume: 0.38 },
      { at: Math.max(0, tExisting), sound: "paper", volume: 0.28 },
      { at: Math.max(0, tAfter - 0.10), sound: "blip-down", volume: 0.28 },
      { at: Math.max(0, tBy + 0.05), sound: "whoosh-synth", volume: 0.32 },
      { at: 39.15, sound: "rise-short", duration: 0.82, volume: 0.28 },
    ];
  },
};
