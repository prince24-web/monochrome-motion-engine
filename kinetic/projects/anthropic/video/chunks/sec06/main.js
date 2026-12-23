// Section 6 (4:13 - 4:35, 22.81s): "06 THE COST" — FINALE
// Complete V2 Dekosophy cinematic rebuild — 'creamMarker' editorial paper + rust-red marker world!
import { loadV2Fonts, clamp, wt } from '/shared/v2_theme.js';
import { drawWorld, drawChapterBar } from '/shared/v2_ui.js';
import {
  renderBeat1Split,
  renderBeat2Rivals,
  renderBeat3RecruitingBanner,
  renderBeat4ArxivPaper,
  renderBeat5Gatekeeper,
  renderBeat6TrustStrike,
  renderBeat7WorkflowRewrite,
  renderBeat8FinaleSheet,
} from './scenes.js';

let imgs = {};

async function safeLoad(env, path) {
  try {
    return await env.loadImage(path);
  } catch (e) {
    return null;
  }
}

export default {
  async setup(env) {
    const fontJob = loadV2Fonts(env);

    const [
      anthropic,
      claude,
      huggingface,
      pytorch,
      google,
      openai,
      github,
      arxivPaper,
      dario,
      opusMri,
    ] = await Promise.all([
      safeLoad(env, '/assets/logos/anthropic.svg'),
      safeLoad(env, '/assets/logos/claude.svg'),
      safeLoad(env, '/assets/logos/huggingface.svg'),
      safeLoad(env, '/assets/logos/pytorch.svg'),
      safeLoad(env, '/assets/logos/google.svg'),
      safeLoad(env, '/assets/logos/openai.svg'),
      safeLoad(env, '/assets/logos/github.svg'),
      safeLoad(env, '/assets/article-arxiv-org-08b864.png'),
      safeLoad(env, '/assets/people/dario-amodei.jpg'),
      safeLoad(env, '/assets/clips/opus-launch/f00390.jpg'),
    ]);

    await fontJob;

    imgs = {
      anthropic,
      claude,
      huggingface,
      pytorch,
      google,
      openai,
      github,
      arxivPaper,
      dario,
      opusMri,
    };
  },

  render(ctx, t, env) {
    const W = env.width;
    const H = env.height;
    const dur = env.duration || 22.814;

    // 1. Full-bleed 'creamMarker' editorial world (warm cream paper + subtle paper fiber + rust glow + grain)
    drawWorld(ctx, W, H, 'creamMarker', t, {
      vig: 0.36,
      grain: 0.085,
    });

    // 2. Eight crisp V2 editorial beats synced tightly to word timing
    renderBeat1Split(ctx, t, env, imgs);
    renderBeat2Rivals(ctx, t, env, imgs);
    renderBeat3RecruitingBanner(ctx, t, env, imgs);
    renderBeat4ArxivPaper(ctx, t, env, imgs);
    renderBeat5Gatekeeper(ctx, t, env, imgs);
    renderBeat6TrustStrike(ctx, t, env);
    renderBeat7WorkflowRewrite(ctx, t, env, imgs);
    renderBeat8FinaleSheet(ctx, t, env, imgs);

    // 3. Persistent Chapter Progress Bar: index 5 ("06 THE COST")
    // In v2_ui.js: { dark: true } draws crisp dark ink (#111318) text & tracks on light cream paper!
    drawChapterBar(ctx, W, H, 5, clamp(t / dur), { dark: true });
  },

  sounds(env) {
    const tCap = wt(env, 'b10', 1, 0.66);
    const tPublic = wt(env, 'b10', 2, 1.07);
    const tInternal = wt(env, 'b10', 6, 2.51);
    const tUncapped = wt(env, 'b10', 8, 3.45);
    const tHanded = wt(env, 'b10', 10, 4.56);
    const tOpen = wt(env, 'b10', 11, 4.92);
    const tLabs = wt(env, 'b10', 12, 5.55);
    const tRival = wt(env, 'b10', 14, 6.00);
    const tRecruit = wt(env, 'b10', 19, 7.54);
    const tPitch = wt(env, 'b10', 20, 8.12);
    const tPaperOpen = wt(env, 'b10', 32, 11.06);
    const tAllowed = wt(env, 'b10', 39, 13.42);
    const tResearch = wt(env, 'b10', 42, 14.13);
    const tEvap = wt(env, 'b10', 44, 15.02);
    const tRewrite = wt(env, 'b10', 50, 17.85);
    const tComp = wt(env, 'b10', 55, 19.55);
    const tRarely = wt(env, 'b10', 57, 20.50);
    const tBack = wt(env, 'b10', 59, 21.11);

    return [
      // Beat 1: Cream paper settle + CAPPED stamp + red X + Dario Polaroid + UNCAPPED
      { at: 0.02, sound: 'paper', volume: 0.48 },
      { at: tCap, sound: 'stamp-heavy', volume: 0.72 },
      { at: tPublic, sound: 'signature', duration: 0.48, volume: 0.56 },
      { at: tInternal - 0.12, sound: 'camera-shutter', volume: 0.52 },
      { at: tUncapped - 0.04, sound: 'impact-soft', volume: 0.66 },

      // Beat 2: Whip into Rival logos + red marker arrow + logo card slaps
      { at: 3.92, sound: 'whoosh-fast', duration: 0.34, volume: 0.60 },
      { at: tHanded - 0.04, sound: 'signature', duration: 0.54, volume: 0.54 },
      { at: tOpen - 0.02, sound: 'pop', volume: 0.50 },
      { at: tLabs - 0.02, sound: 'pop-soft', volume: 0.48 },
      { at: tRival - 0.02, sound: 'pop', volume: 0.54 },

      // Beat 3: Recruiting banner whip + slam + sticky note
      { at: 6.90, sound: 'whoosh-deep', duration: 0.38, volume: 0.64 },
      { at: tRecruit - 0.04, sound: 'impact-deep', volume: 0.74 },
      { at: tPitch, sound: 'swipe-ui', duration: 0.26, volume: 0.50 },

      // Beat 4: Real 2017 arXiv paper page flip + red marker circle
      { at: 9.20, sound: 'page-flip', volume: 0.62 },
      { at: tPaperOpen - 0.14, sound: 'signature', duration: 0.56, volume: 0.60 },

      // Beat 5: Gatekeeper slam + ALLOWED? + GATEKEPT stamp
      { at: 12.22, sound: 'whoosh-fast', duration: 0.30, volume: 0.58 },
      { at: tAllowed - 0.04, sound: 'slam', volume: 0.74 },
      { at: tResearch - 0.02, sound: 'stamp-heavy', volume: 0.70 },

      // Beat 6: TRUST book-page + violent red marker strike-through
      { at: 14.62, sound: 'whoosh-fast', duration: 0.30, volume: 0.56 },
      { at: tEvap - 0.02, sound: 'signature', duration: 0.56, volume: 0.68 },

      // Beat 7: Workflow rewrite cards + Claude X cross-out + rival circle
      { at: 17.18, sound: 'whoosh-fast', duration: 0.34, volume: 0.56 },
      { at: tRewrite - 0.04, sound: 'signature', duration: 0.54, volume: 0.64 },
      { at: tComp - 0.30, sound: 'signature', duration: 0.56, volume: 0.60 },

      // Beat 8: Iconic closing sheet + strike-through + finale sub-hit resolve
      { at: 20.15, sound: 'paper', volume: 0.54 },
      { at: tRarely + 0.12, sound: 'signature', duration: 0.48, volume: 0.64 },
      { at: tBack - 0.04, sound: 'sub-hit', volume: 0.72 },
    ];
  },
};
