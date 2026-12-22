import { drawPaperCanvas, drawSourceTag } from './ui.js';
import {
  drawAct1DeclaudeWave,
  drawAct2GithubRepo,
  drawAct3MitSplitDiagram,
  drawAct4And5,
} from './scenes.js';

const imgs = {
  tweetNathan: null,
  githubRepo: null,
  logoGithub: null,
  logoAnthropic: null,
  logoClaude: null,
  logoX: null,
};

export default {
  async setup(env) {
    const [
      tweetNathan,
      githubRepo,
      logoGithub,
      logoAnthropic,
      logoClaude,
      logoX,
    ] = await Promise.all([
      env.loadImage('/assets/creator-nathan-lambert-tweet-cancelling-claude-m-a5770c.jpg'),
      env.loadImage('/assets/article-github-com-5069a1.png'),
      env.loadImage('/assets/logos/github.svg'),
      env.loadImage('/assets/logos/anthropic.svg'),
      env.loadImage('/assets/logos/claude.svg'),
      env.loadImage('/assets/logos/x.svg'),
    ]);

    imgs.tweetNathan = tweetNathan;
    imgs.githubRepo = githubRepo;
    imgs.logoGithub = logoGithub;
    imgs.logoAnthropic = logoAnthropic;
    imgs.logoClaude = logoClaude;
    imgs.logoX = logoX;
  },

  render(ctx, t, env) {
    const W = env.width || 1920;
    const H = env.height || 1080;

    // Gentle continuous paper grid drift matching Theme A across all sections
    const panX = -t * 14;
    const panY = -t * 6;
    drawPaperCanvas(ctx, W, H, panX, panY);

    // Render active visual acts (pure functions of t, seamless overlaps)
    drawAct1DeclaudeWave(ctx, t, env, imgs);
    drawAct2GithubRepo(ctx, t, env, imgs);
    drawAct3MitSplitDiagram(ctx, t, env, imgs);
    drawAct4And5(ctx, t, env, imgs);

    // Subtle contextual source attribution
    const src =
      t < 9.9
        ? 'Source: X (@natolambert) · #declaude (Dec 19, 2026)'
        : 'Source: GitHub (the-shop/mitnc) · MITNC-1.0 License (Dec 2026)';
    drawSourceTag(ctx, src, env, W, H, 0.72);
  },

  sounds() {
    // Subtle sound design (~3 cues per 10s, tasteful volumes 0.42–0.68)
    return [
      { at: 0.51, sound: 'pop-soft', volume: 0.45 },
      { at: 2.25, sound: 'camera-shutter', volume: 0.55 },
      { at: 3.55, sound: 'swipe-ui', duration: 0.35, volume: 0.48 },
      { at: 5.45, sound: 'notification-ping', volume: 0.52 },
      { at: 6.65, sound: 'pop', volume: 0.5 },
      { at: 9.85, sound: 'whoosh-synth', duration: 0.88, volume: 0.54 },
      { at: 12.7, sound: 'chime-soft', volume: 0.5 },
      { at: 14.15, sound: 'stamp-heavy', volume: 0.58 },
      { at: 15.35, sound: 'digital-transition', volume: 0.52 },
      { at: 18.73, sound: 'stamp-heavy', volume: 0.68 },
      { at: 20.25, sound: 'tick', volume: 0.48 },
      { at: 20.95, sound: 'tick', volume: 0.48 },
      { at: 21.75, sound: 'lock-click', volume: 0.56 },
      { at: 24.55, sound: 'whoosh-synth', duration: 0.85, volume: 0.52 },
      { at: 25.2, sound: 'counter-roll', duration: 2.4, volume: 0.42 },
      { at: 32.52, sound: 'stamp-heavy', volume: 0.62 },
      { at: 36.85, sound: 'whoosh-synth', duration: 0.88, volume: 0.52 },
      { at: 46.9, sound: 'power-down', volume: 0.52 },
    ];
  },
};
