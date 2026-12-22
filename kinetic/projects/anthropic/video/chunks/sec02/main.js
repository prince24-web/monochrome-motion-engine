import { drawPaperCanvas } from './helpers.js';
import { renderScene1 } from './scene1_split.js';
import { renderScene2 } from './scene2_multipliers.js';
import { renderScene3 } from './scene3_waiting_and_handoff.js';

const assets = {
  anthropicLogo: null,
  claudeLogo: null,
  darioPortrait: null,
  decoderArticle: null,
  anthropicBlog: null,
};

export default {
  async setup(env) {
    const [
      anthropicLogo,
      claudeLogo,
      darioPortrait,
      decoderArticle,
      anthropicBlog,
    ] = await Promise.all([
      env.loadImage('/assets/logos/anthropic.svg'),
      env.loadImage('/assets/logos/claude.svg'),
      env.loadImage('/assets/people/dario-amodei.jpg'),
      env.loadImage('/assets/article-vertexaisearch-cloud-google-com-7ed3cb.png'),
      env.loadImage('/assets/article-vertexaisearch-cloud-google-com-86ef21.png'),
    ]);

    assets.anthropicLogo = anthropicLogo;
    assets.claudeLogo = claudeLogo;
    assets.darioPortrait = darioPortrait;
    assets.decoderArticle = decoderArticle;
    assets.anthropicBlog = anthropicBlog;
  },

  render(ctx, t, env) {
    const W = env.width || 1920;
    const H = env.height || 1080;

    // Gentle parallax grid drift across the entire section
    const panX = -t * 14;
    const panY = -t * 4;
    drawPaperCanvas(ctx, W, H, panX, panY);

    if (t < 19.05) {
      renderScene1(ctx, t, W, H, assets, env);
    }
    if (t >= 18.35 && t < 46.05) {
      renderScene2(ctx, t, W, H, assets, env);
    }
    if (t >= 45.20) {
      renderScene3(ctx, t, W, H, assets, env);
    }
  },

  sounds() {
    // Subtle, sparse cues synced to key visual moments
    return [
      { at: 1.55, sound: 'paper', volume: 0.22 },
      { at: 3.30, sound: 'tick', volume: 0.20 },
      { at: 6.95, sound: 'lock-click', volume: 0.26 },
      { at: 9.35, sound: 'rise-short', duration: 0.8, volume: 0.22 },
      { at: 12.20, sound: 'impact-soft', volume: 0.28 },
      { at: 17.25, sound: 'stamp', volume: 0.26 },
      { at: 18.40, sound: 'whoosh-soft', duration: 0.6, volume: 0.24 },
      { at: 23.05, sound: 'ding', volume: 0.22 },
      { at: 25.15, sound: 'power-up', duration: 0.7, volume: 0.20 },
      { at: 31.85, sound: 'swipe-ui', duration: 0.38, volume: 0.22 },
      { at: 45.25, sound: 'whoosh-soft', duration: 0.6, volume: 0.24 },
      { at: 50.85, sound: 'lock-click', volume: 0.25 },
      { at: 52.95, sound: 'swipe-ui', duration: 0.38, volume: 0.24 },
      { at: 53.70, sound: 'lock-click', volume: 0.28 },
    ];
  },
};
