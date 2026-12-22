// Section 3 (1:31–2:27, 56.049s): Two-tier rule -> Industry backlash -> Historical irony -> Open-research ladder
import { prog, easeInOutCubic, clamp } from '/shared/ease.js';
import { drawPaperCanvas, drawSourceTag } from './ui.js';
import {
  renderAct1TwoTier,
  renderAct2Backlash,
  renderAct3HistoricalIrony,
  renderAct4LadderAndHandoff,
} from './scenes.js';

const assets = {};

export default {
  async setup(env) {
    const loads = {
      anthropic: '/assets/logos/anthropic.svg',
      claude: '/assets/logos/claude.svg',
      huggingface: '/assets/logos/huggingface.svg',
      google: '/assets/logos/google.svg',
      openai: '/assets/logos/openai.svg',
      pytorch: '/assets/logos/pytorch.svg',
      x: '/assets/logos/x.svg',
      arxivPaper: '/assets/article-arxiv-org-08b864.png',
      oliverTweet: '/assets/creator-oliver-molander-tweet-on-google-open-sou-ad24f9.jpg',
    };
    const entries = Object.entries(loads);
    const loaded = await Promise.all(entries.map(([, url]) => env.loadImage(url)));
    entries.forEach(([key], i) => {
      assets[key] = loaded[i];
    });
  },

  render(ctx, t, env) {
    const W = env.width || 1920;
    const H = env.height || 1080;

    // Gentle continuous architectural paper pan
    drawPaperCanvas(ctx, W, H, t * 6, t * 2.5);

    // Crossfade windows between the 4 acts
    const act1Out = prog(t, 20.85, 0.55, easeInOutCubic);
    const act2In = prog(t, 21.05, 0.50, easeInOutCubic);
    const act2Out = prog(t, 34.25, 0.50, easeInOutCubic);
    const act3In = prog(t, 34.45, 0.50, easeInOutCubic);
    const act3Out = prog(t, 45.95, 0.45, easeInOutCubic);
    const act4In = prog(t, 46.15, 0.45, easeInOutCubic);

    const a1 = clamp(1 - act1Out, 0, 1);
    const a2 = clamp(act2In - act2Out, 0, 1);
    const a3 = clamp(act3In - act3Out, 0, 1);
    const a4 = clamp(act4In, 0, 1);

    if (a1 > 0.001) renderAct1TwoTier(ctx, t, env, assets, W, H, a1);
    if (a2 > 0.001) renderAct2Backlash(ctx, t, env, assets, W, H, a2);
    if (a3 > 0.001) renderAct3HistoricalIrony(ctx, t, env, assets, W, H, a3);
    if (a4 > 0.001) renderAct4LadderAndHandoff(ctx, t, env, assets, W, H, a4);

    // Contextual source attribution (bottom-right)
    let sourceText = 'Source: Anthropic Safeguards Policy · Dec 18, 2026';
    if (t >= 21.3 && t < 34.4) {
      sourceText = 'Source: X / Hugging Face CEO Clément Delangue · Dec 2026';
    } else if (t >= 34.4 && t < 46.1) {
      sourceText = 'Sources: X (@OliverMolander) · Vaswani et al., arXiv:1706.03762 (2017)';
    } else if (t >= 46.1) {
      sourceText = 'Source: Julien Chaumond (Hugging Face) · Vaswani et al., arXiv (2017)';
    }
    drawSourceTag(ctx, sourceText, W, H, 0.72, env);
  },

  sounds() {
    return [
      // Act 1: Open coding chips & $200/mo double standard
      { at: 0.25, sound: 'pop-soft', volume: 0.35 },
      { at: 3.46, sound: 'pop-soft', volume: 0.35 },
      { at: 4.82, sound: 'pop-soft', volume: 0.35 },
      { at: 6.65, sound: 'lock-click', volume: 0.45 },
      { at: 9.68, sound: 'click', volume: 0.4 },
      { at: 12.55, sound: 'whoosh-soft', duration: 0.55, volume: 0.45 },
      { at: 17.15, sound: 'slam', volume: 0.35 },

      // Act 2: Industry backlash wave & Clement Delangue
      { at: 21.35, sound: 'whoosh-deep', duration: 0.70, volume: 0.45 },
      { at: 22.10, sound: 'notification', volume: 0.35 },
      { at: 22.65, sound: 'pop-soft', volume: 0.32 },
      { at: 23.25, sound: 'pop-soft', volume: 0.32 },
      { at: 23.85, sound: 'notification-ping', volume: 0.32 },
      { at: 26.05, sound: 'swipe-ui', duration: 0.35, volume: 0.45 },
      { at: 30.92, sound: 'impact-soft', volume: 0.45 },
      { at: 32.10, sound: 'sub-hit', volume: 0.35 },

      // Act 3: Oliver Molander tweet & 2017 Transformer paper
      { at: 34.50, sound: 'swipe-ui', duration: 0.35, volume: 0.45 },
      { at: 36.80, sound: 'paper', volume: 0.45 },
      { at: 38.15, sound: 'pop-soft', volume: 0.35 },
      { at: 38.89, sound: 'pop-soft', volume: 0.35 },
      { at: 41.80, sound: 'lock-click', volume: 0.45 },
      { at: 42.90, sound: 'shimmer', volume: 0.45 },
      { at: 44.95, sound: 'chime-soft', volume: 0.45 },

      // Act 4: Julien Chaumond ladder & handoff to sec04
      { at: 46.20, sound: 'whoosh-soft', duration: 0.50, volume: 0.45 },
      { at: 48.50, sound: 'brick-drop', volume: 0.32 },
      { at: 48.85, sound: 'brick-drop', volume: 0.32 },
      { at: 49.20, sound: 'brick-drop', volume: 0.32 },
      { at: 51.45, sound: 'whoosh-metal', duration: 0.70, volume: 0.48 },
      { at: 52.85, sound: 'tick', volume: 0.35 },
      { at: 53.65, sound: 'tick', volume: 0.35 },
      { at: 53.95, sound: 'whoosh-soft', duration: 0.50, volume: 0.45 },
      { at: 54.55, sound: 'ding', volume: 0.42 },
    ];
  },
};
