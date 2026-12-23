// Section 3 (1:31 - 2:27, 56.05s): "03 THE BACKLASH"
// Complete V2 Dekosophy rebuild on tactile dark-green cutting-mat / corkboard evidence world.
import { loadV2Fonts, clamp, wt } from '/shared/v2_theme.js';
import { drawChapterBar } from '/shared/v2_ui.js';
import { drawCuttingMatWorld } from './ui.js';
import {
  renderBeat1HandoffPin,
  renderBeat2AllowedWork,
  renderBeat3Researchers,
  renderBeat4PriceCounter,
  renderBeat5InternalUncapped,
  renderBeat6RestrictingField,
  renderBeat7BacklashWeb,
  renderBeat8ClemFootage,
  renderBeat9LessSafe,
  renderBeat10PowerConcentration,
  renderBeat11OliverTweet,
  renderBeat12NeverExisted,
  renderBeat13GooglePatent,
  renderBeat14ArxivPaper,
  renderBeat15JulienIntro,
  renderBeat16SawingLadder,
  renderBeat17SlicedRungs,
  renderBeat18HandoffXDark,
} from './scenes.js';

let imgs = {};

export default {
  async setup(env) {
    const fontJob = loadV2Fonts(env);

    // Preload 100 curated frames of real Clem Delangue live interview footage (f00001..f00300, step 3 = 10fps smooth!)
    const start = 1;
    const end = 300;
    const step = 3;
    const clemUrls = [];
    for (let fIdx = start; fIdx <= end; fIdx += step) {
      clemUrls.push(`/assets/clips/open-source-ai/f${String(fIdx).padStart(5, '0')}.jpg`);
    }

    const [
      huggingface,
      google,
      openai,
      anthropic,
      pytorch,
      claude,
      xLogo,
      oliverTweet,
      elonTweet,
      nathanTweet,
      arxivPaper,
      oliverAvatar,
      samAvatar,
      nathanAvatar,
      ostrisAvatar,
      dario,
      timSweeney,
      elonMusk,
      ...clemList
    ] = await Promise.all([
      env.loadImage('/assets/logos/huggingface.svg'),
      env.loadImage('/assets/logos/google.svg'),
      env.loadImage('/assets/logos/openai.svg'),
      env.loadImage('/assets/logos/anthropic.svg'),
      env.loadImage('/assets/logos/pytorch.svg'),
      env.loadImage('/assets/logos/claude.svg'),
      env.loadImage('/assets/logos/x.svg'),
      env.loadImage('/assets/creator-oliver-molander-tweet-on-google-open-sou-ad24f9.jpg'),
      env.loadImage('/assets/creator-elon-musk-2-2m-view-tweet-on-safeguard-b-425796.jpg'),
      env.loadImage('/assets/creator-nathan-lambert-tweet-cancelling-claude-m-a5770c.jpg'),
      env.loadImage('/assets/article-arxiv-org-08b864.png'),
      env.loadImage('/assets/people/avatar-oliver-molander.jpg'),
      env.loadImage('/assets/people/avatar-sam-mccandlish.jpg'),
      env.loadImage('/assets/people/avatar-nathan-lambert.jpg'),
      env.loadImage('/assets/people/avatar-ostris.jpg'),
      env.loadImage('/assets/people/dario-amodei.jpg'),
      env.loadImage('/assets/people/tim-sweeney.jpg'),
      env.loadImage('/assets/people/elon-musk.jpg'),
      ...clemUrls.map((u) => env.loadImage(u)),
    ]);

    await fontJob;

    imgs = {
      huggingface,
      google,
      openai,
      anthropic,
      pytorch,
      claude,
      xLogo,
      oliverTweet,
      elonTweet,
      nathanTweet,
      arxivPaper,
      oliverAvatar,
      samAvatar,
      nathanAvatar,
      ostrisAvatar,
      dario,
      timSweeney,
      elonMusk,
      clemFrames: { start, step, list: clemList },
    };
  },

  render(ctx, t, env) {
    const W = env.width;
    const H = env.height;
    const dur = env.duration || 56.05;

    // 1. Tactile corkboard + dark-green self-healing cutting-mat investigative world
    const highTension = (t >= 17.1 && t < 21.3) || (t >= 31.2 && t < 34.45) || (t >= 51.4 && t < 55.25);
    drawCuttingMatWorld(ctx, W, H, t, {
      redGlow: highTension ? 0.26 : 0.14,
      lamp: 0.10,
      vig: 0.56,
      grain: 0.09,
    });

    // 2. Eighteen tightly-paced visual beats (2.4s - 3.8s each) synced to exact word timings
    renderBeat1HandoffPin(ctx, t, env, imgs);
    renderBeat2AllowedWork(ctx, t, env);
    renderBeat3Researchers(ctx, t, env, imgs);
    renderBeat4PriceCounter(ctx, t, env, imgs);
    renderBeat5InternalUncapped(ctx, t, env, imgs);
    renderBeat6RestrictingField(ctx, t, env, imgs);
    renderBeat7BacklashWeb(ctx, t, env, imgs);
    renderBeat8ClemFootage(ctx, t, env, imgs);
    renderBeat9LessSafe(ctx, t, env, imgs);
    renderBeat10PowerConcentration(ctx, t, env, imgs);
    renderBeat11OliverTweet(ctx, t, env, imgs);
    renderBeat12NeverExisted(ctx, t, env, imgs);
    renderBeat13GooglePatent(ctx, t, env, imgs);
    renderBeat14ArxivPaper(ctx, t, env, imgs);
    renderBeat15JulienIntro(ctx, t, env, imgs);
    renderBeat16SawingLadder(ctx, t, env, imgs);
    renderBeat17SlicedRungs(ctx, t, env, imgs);
    renderBeat18HandoffXDark(ctx, t, env, imgs);

    // 3. Persistent sleek chapter progress bar at bottom: "03  THE BACKLASH"
    // Uses { dark: true } on the warm cork/kraft desk edge; switches to light on final xDark handoff whip
    const inXDark = t >= 55.44;
    drawChapterBar(ctx, W, H, 2, clamp(t / dur), { dark: !inXDark });
  },

  sounds(env) {
    const w = (seg, idx, fb) => wt(env, seg, idx, fb);
    // 56 curated, punchy SFX cues across all 18 beats (<= 60 cue cap, every beat hits!)
    return [
      // Beat 1: Handoff pin + Everyday coding / Non-LLM ML
      { at: 0.02, sound: 'thud', volume: 0.72 },
      { at: w('b04', 3, 1.27), sound: 'paper', volume: 0.62 },
      { at: 1.92, sound: 'stamp', volume: 0.68 },

      // Beat 2: Recommendation engines & Fraud detection remain open
      { at: 3.18, sound: 'whoosh-fast', duration: 0.34, volume: 0.65 },
      { at: w('b04', 8, 3.46), sound: 'paper', volume: 0.60 },
      { at: w('b04', 11, 4.82), sound: 'paper', volume: 0.60 },
      { at: w('b04', 13, 5.77), sound: 'impact-soft', volume: 0.72 },

      // Beat 3: Still... Independent researchers & startups Polaroids
      { at: 6.58, sound: 'whoosh-deep', duration: 0.36, volume: 0.70 },
      { at: w('b04', 17, 7.24), sound: 'camera-shutter', volume: 0.65 },
      { at: w('b04', 20, 8.64) - 0.50, sound: 'camera-shutter', volume: 0.65 },

      // Beat 4: $200/month Claude Max rolling counter
      { at: 9.28, sound: 'whoosh-fast', duration: 0.34, volume: 0.65 },
      { at: 9.35, sound: 'counter-roll', duration: 0.88, volume: 0.48 },
      { at: 10.22, sound: 'cash', volume: 0.68 },
      { at: w('b04', 27, 10.69), sound: 'impact-deep', volume: 0.78 },
      { at: w('b04', 31, 11.77), sound: 'thud', volume: 0.65 },

      // Beat 5: Anthropic trusts themselves (Dario + UNCAPPED)
      { at: 13.03, sound: 'whoosh-fast', duration: 0.34, volume: 0.65 },
      { at: w('b04', 34, 13.08), sound: 'camera-shutter', volume: 0.64 },
      { at: w('b04', 41, 16.08), sound: 'stamp-heavy', volume: 0.85 },

      // Beat 6: Restricting the rest of the field
      { at: 17.08, sound: 'whoosh-deep', duration: 0.38, volume: 0.72 },
      { at: w('b04', 46, 17.43), sound: 'slam', volume: 0.82 },
      { at: w('b04', 48, 18.26) - 0.08, sound: 'stamp-heavy', volume: 0.85 },
      { at: w('b04', 51, 18.86), sound: 'lock-click', volume: 0.75 },

      // Beat 7: Within hours backlash evidence board
      { at: 21.28, sound: 'whoosh-deep', duration: 0.38, volume: 0.75 },
      { at: w('b05', 0, 21.43), sound: 'impact-deep', volume: 0.82 },
      { at: w('b05', 2, 22.21), sound: 'camera-shutter', volume: 0.62 },
      { at: 24.64, sound: 'stamp-heavy', volume: 0.82 },

      // Beat 8: Real Clem Delangue live interview footage + McCandlish arrow
      { at: 26.13, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: w('b05', 19, 28.23) - 0.30, sound: 'camera-shutter', volume: 0.66 },
      { at: 28.20, sound: 'signature', duration: 0.50, volume: 0.50 },

      // Beat 9: Clem Delangue push-in + GIANT LESS SAFE stamp
      { at: 29.33, sound: 'whoosh-metal', duration: 0.30, volume: 0.64 },
      { at: w('b05', 27, 31.43) - 0.04, sound: 'impact-deep', volume: 0.90 },
      { at: w('b05', 27, 31.43), sound: 'stamp-heavy', volume: 0.90 },

      // Beat 10: Concentrating extreme power in fewer hands
      { at: 31.98, sound: 'whoosh-deep', duration: 0.34, volume: 0.72 },
      { at: w('b05', 31, 32.81), sound: 'impact-deep', volume: 0.85 },
      { at: w('b05', 34, 33.67), sound: 'slam', volume: 0.76 },

      // Beat 11: Real Oliver Molander tweet + red marker underline
      { at: 34.43, sound: 'whoosh-fast', duration: 0.36, volume: 0.68 },
      { at: w('b05', 38, 35.18) - 0.35, sound: 'camera-shutter', volume: 0.64 },
      { at: w('b05', 40, 36.00) - 0.05, sound: 'signature', duration: 0.68, volume: 0.52 },
      { at: w('b05', 44, 37.17) - 0.08, sound: 'thud', volume: 0.68 },

      // Beat 12: Anthropic and OpenAI would never have existed
      { at: 38.13, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: w('b05', 48, 38.89), sound: 'pop', volume: 0.65 },
      { at: w('b05', 50, 39.56) - 0.04, sound: 'slam', volume: 0.86 },

      // Beat 13: If Google had patented or locked down
      { at: 40.53, sound: 'whoosh-fast', duration: 0.34, volume: 0.66 },
      { at: w('b05', 57, 41.86) - 0.35, sound: 'thud', volume: 0.66 },
      { at: w('b05', 59, 42.47) - 0.06, sound: 'stamp-heavy', volume: 0.86 },

      // Beat 14: Huge real 2017 arXiv paper + red string to Google/OpenAI/Anthropic
      { at: 43.13, sound: 'whoosh-deep', duration: 0.38, volume: 0.74 },
      { at: w('b05', 62, 43.28), sound: 'page-turn-book', duration: 0.48, volume: 0.68 },
      { at: w('b05', 63, 43.53), sound: 'signature', duration: 0.72, volume: 0.52 },
      { at: w('b05', 67, 45.02) - 0.06, sound: 'stamp', volume: 0.76 },

      // Beat 15: Julien Chaumond viral cartoon intro
      { at: 46.23, sound: 'whoosh-fast', duration: 0.36, volume: 0.68 },
      { at: 48.25, sound: 'thud', volume: 0.68 },

      // Beat 16: Anthropic sawing off the ladder
      { at: 50.43, sound: 'whoosh-deep', duration: 0.34, volume: 0.74 },
      { at: w('b05', 84, 51.52) - 0.04, sound: 'metal-hit', volume: 0.80 },

      // Beat 17: Three rungs sliced apart (Open Research / PyTorch / 2017 Transformer Paper)
      { at: 52.83, sound: 'whoosh-fast', duration: 0.32, volume: 0.68 },
      { at: 54.76, sound: 'slam', volume: 0.88 },

      // Beat 18: Aggressive whip handoff into xDark phone feed for sec04
      { at: 55.25, sound: 'whoosh-deep', duration: 0.42, volume: 0.82 },
    ];
  },
};
