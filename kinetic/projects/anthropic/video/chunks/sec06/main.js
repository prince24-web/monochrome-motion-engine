import { easeInOutCubic, lerp, prog } from '/shared/ease.js';
import { drawPaperCanvas, drawSourceTag } from './ui.js';
import {
  renderWorkflowReroute,
  renderPaperCallback,
  renderTrustAndMigration,
  renderFinaleSplitCard,
} from './scenes.js';

let imgs = {};

export default {
  async setup(env) {
    const [
      anthropic,
      claude,
      google,
      openai,
      huggingface,
      pytorch,
      github,
      arxivPaper,
    ] = await Promise.all([
      env.loadImage('/assets/logos/anthropic.svg'),
      env.loadImage('/assets/logos/claude.svg'),
      env.loadImage('/assets/logos/google.svg'),
      env.loadImage('/assets/logos/openai.svg'),
      env.loadImage('/assets/logos/huggingface.svg'),
      env.loadImage('/assets/logos/pytorch.svg'),
      env.loadImage('/assets/logos/github.svg'),
      env.loadImage('/assets/article-arxiv-org-08b864.png'),
    ]);

    imgs = {
      anthropic,
      claude,
      google,
      openai,
      huggingface,
      pytorch,
      github,
      arxivPaper,
    };
  },

  render(ctx, t, env) {
    const W = env.width;
    const H = env.height;

    // Gentle continuous paper grid drift across the entire finale
    const panX = -t * 14;
    const panY = -t * 5;
    drawPaperCanvas(ctx, W, H, panX, panY);

    // Smooth overlapping transitions between the 4 visual acts
    // Phase 1: Workflow Reroute (0.00 -> 9.65s)
    const p1Exit = prog(t, 8.95, 0.72, easeInOutCubic);
    const p1Alpha = 1 - p1Exit;
    const p1OffsetX = lerp(0, -140, p1Exit);

    // Phase 2: 2017 arXiv Paper Callback vs Gatekeeper (9.05 -> 15.05s)
    const p2Enter = prog(t, 9.05, 0.65, easeInOutCubic);
    const p2Exit = prog(t, 14.35, 0.7, easeInOutCubic);
    const p2Alpha = p2Enter * (1 - p2Exit);
    const p2OffsetX = lerp(120, 0, p2Enter) + lerp(0, -140, p2Exit);

    // Phase 3: Trust Evaporating + Workflow Migration (14.45 -> 20.15s)
    const p3Enter = prog(t, 14.45, 0.65, easeInOutCubic);
    const p3Exit = prog(t, 19.45, 0.72, easeInOutCubic);
    const p3Alpha = p3Enter * (1 - p3Exit);
    const p3OffsetX = lerp(120, 0, p3Enter) + lerp(0, -90, p3Exit);

    // Phase 4: Minimalist Theme A Split Card Resolve (19.60 -> 22.814s)
    const p4Alpha = prog(t, 19.60, 0.75, easeInOutCubic);

    if (p1Alpha > 0.001) {
      renderWorkflowReroute(ctx, t, env, imgs, p1Alpha, p1OffsetX);
    }
    if (p2Alpha > 0.001) {
      renderPaperCallback(ctx, t, env, imgs, p2Alpha, p2OffsetX);
    }
    if (p3Alpha > 0.001) {
      renderTrustAndMigration(ctx, t, env, imgs, p3Alpha, p3OffsetX);
    }
    if (p4Alpha > 0.001) {
      renderFinaleSplitCard(ctx, t, env, imgs, p4Alpha);
    }

    // Subtle source attribution on bottom-right (matches video editorial language)
    if (t < 9.2) {
      drawSourceTag(ctx, 'Sources: The Decoder (Dec 2026) · GitHub MITNC-1.0', W, H, env, 0.68);
    } else if (t < 14.8) {
      drawSourceTag(ctx, 'Source: Vaswani et al., arXiv:1706.03762 (2017)', W, H, env, 0.68);
    } else if (t < 19.6) {
      drawSourceTag(ctx, 'Sources: The Decoder · #declaude Community Reports', W, H, env, 0.68);
    }
  },

  sounds() {
    return [
      { at: 0.65, sound: 'lock-click', volume: 0.5 },
      { at: 2.10, sound: 'swipe-ui', duration: 0.36, volume: 0.42 },
      { at: 4.10, sound: 'whoosh-soft', duration: 0.72, volume: 0.5 },
      { at: 5.35, sound: 'pop-soft', volume: 0.4 },
      { at: 6.45, sound: 'chime-soft', volume: 0.44 },
      { at: 9.20, sound: 'paper', volume: 0.52 },
      { at: 12.40, sound: 'stamp', volume: 0.48 },
      { at: 14.85, sound: 'whoosh-down', duration: 0.82, volume: 0.5 },
      { at: 19.75, sound: 'impact-soft', volume: 0.58 },
    ];
  },
};
