import { drawPaperCanvas } from './ui.js';
import {
  renderScene1Breaking,
  renderScene2Tweet,
  renderScene3BlogBlock,
  renderScene4Downgrade,
  renderScene5SplitHandoff,
} from './scenes.js';

let imgs = {};

export default {
  async setup(env) {
    const [anthropic, claude, xLogo, samTweet, blogPost] = await Promise.all([
      env.loadImage('/assets/logos/anthropic.svg'),
      env.loadImage('/assets/logos/claude.svg'),
      env.loadImage('/assets/logos/x.svg'),
      env.loadImage('/assets/creator-sam-mccandlish-dec-18-2026-announcement--fb1fc3.jpg'),
      env.loadImage('/assets/article-vertexaisearch-cloud-google-com-86ef21.png'),
    ]);
    imgs = { anthropic, claude, xLogo, samTweet, blogPost };
  },

  render(ctx, t, env) {
    const W = env.width;
    const H = env.height;

    // Gentle continuous paper grid drift so the canvas always feels alive
    const panX = -t * 14;
    const panY = -t * 6;
    drawPaperCanvas(ctx, W, H, panX, panY);

    // Scene 1: Dec 18, 2026 Breaking Policy Card + Revolt Ripples (0.0 – 9.1s)
    if (t < 9.2) {
      renderScene1Breaking(ctx, t, env, imgs);
    }

    // Scene 2: Sam McCandlish Real 31M-View Tweet + Viral Reach (8.4 – 15.1s)
    if (t >= 8.4 && t < 15.1) {
      renderScene2Tweet(ctx, t, env, imgs);
    }

    // Scene 3: Real Anthropic Blog Post Capture + Visible Block (14.2 – 22.8s)
    if (t >= 14.2 && t < 22.8) {
      renderScene3BlogBlock(ctx, t, env, imgs);
    }

    // Scene 4: 5 Pretraining Prompt Chips -> Crimson Block -> Downgrade (22.0 – 32.6s)
    if (t >= 22.0 && t < 32.6) {
      renderScene4Downgrade(ctx, t, env, imgs);
    }

    // Scene 5: Vertical Split-Screen Divider Handoff to sec02 (31.8 – 33.84s)
    if (t >= 31.8) {
      renderScene5SplitHandoff(ctx, t, env, imgs);
    }
  },

  sounds() {
    return [
      { at: 0.15, sound: 'whoosh-soft', duration: 0.55, volume: 0.45 },
      { at: 2.65, sound: 'paper', volume: 0.40 },
      { at: 4.48, sound: 'impact-soft', volume: 0.50 },
      { at: 8.55, sound: 'whoosh-soft', duration: 0.60, volume: 0.45 },
      { at: 12.15, sound: 'counter-roll', duration: 1.45, volume: 0.35 },
      { at: 13.55, sound: 'ding', volume: 0.40 },
      { at: 14.35, sound: 'whoosh-soft', duration: 0.60, volume: 0.45 },
      { at: 17.65, sound: 'stamp', volume: 0.50 },
      { at: 22.10, sound: 'digital-transition', volume: 0.45 },
      { at: 23.45, sound: 'pop-soft', volume: 0.35 },
      { at: 24.55, sound: 'pop-soft', volume: 0.35 },
      { at: 25.45, sound: 'pop-soft', volume: 0.35 },
      { at: 26.75, sound: 'pop-soft', volume: 0.35 },
      { at: 27.75, sound: 'pop-soft', volume: 0.35 },
      { at: 29.00, sound: 'slam', volume: 0.55 },
      { at: 29.85, sound: 'whoosh-down', duration: 0.65, volume: 0.45 },
      { at: 32.00, sound: 'whoosh-metal', duration: 0.85, volume: 0.45 },
      { at: 32.90, sound: 'lock-click', volume: 0.50 },
    ];
  },
};
