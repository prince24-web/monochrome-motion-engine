// Section 5 (3:22 - 4:13, 50.56s): "05 THE REVOLT"
// Complete V2 Dekosophy cinematic rebuild — 'terminal' world (#040A05 + #7CFF6B + #E8562F).
import { loadV2Fonts, clamp } from '/shared/v2_theme.js';
import { drawWorld, drawChapterBar } from '/shared/v2_ui.js';
import { drawTerminalAtmosphere } from './ui.js';
import {
  renderBeat01HandoffDate,
  renderBeat02CancelScreenshot,
  renderBeat03DeclaudeSlam,
  renderBeat04NathanLambert,
  renderBeat05GithubCapture,
  renderBeat06MitncBadge,
  renderBeat07EveryoneVsAnthropic,
  renderBeat08ThreeBarred,
  renderBeat09Stars48Hours,
  renderBeat10LegalRule,
  renderBeat11OsiSticky,
  renderBeat12ThisFight,
  renderBeat13BrokenTrust,
  renderBeat14ClaudeCodeFootage,
  renderBeat15EngineerFriendly,
  renderBeat16UnplugHandoff,
} from './scenes.js';

let imgs = {};

export default {
  async setup(env) {
    const fontJob = loadV2Fonts(env);

    // Preload curated 10fps cinema slices across all 10s of real Claude Code conference footage (f00001..f00300, step 3 = 100 frames)
    const start = 1;
    const end = 300;
    const step = 3;
    const frameUrls = [];
    for (let f = start; f <= end; f += step) {
      frameUrls.push(`/assets/clips/claude-code-demo/f${String(f).padStart(5, '0')}.jpg`);
    }

    const [
      github,
      anthropic,
      claude,
      xLogo,
      nathanTweet,
      nathanAvatar,
      githubCapture,
      ...clipList
    ] = await Promise.all([
      env.loadImage('/assets/logos/github.svg'),
      env.loadImage('/assets/logos/anthropic.svg'),
      env.loadImage('/assets/logos/claude.svg'),
      env.loadImage('/assets/logos/x.svg'),
      env.loadImage('/assets/creator-nathan-lambert-tweet-cancelling-claude-m-a5770c.jpg'),
      env.loadImage('/assets/people/avatar-nathan-lambert.jpg'),
      env.loadImage('/assets/article-github-com-5069a1.png'),
      ...frameUrls.map((u) => env.loadImage(u)),
    ]);

    await fontJob;

    imgs = {
      github,
      anthropic,
      claude,
      xLogo,
      nathanTweet,
      nathanAvatar,
      githubCapture,
      claudeCodeClip: { start, step, list: clipList },
    };
  },

  render(ctx, t, env) {
    const W = env.width;
    const H = env.height;
    const dur = env.duration || 50.56;

    // 1. Full-bleed 'terminal' world (high-contrast near-black + phosphor green glow + scanlines + film grain)
    const glowBoost =
      (t >= 5.85 && t < 6.7) || (t >= 18.65 && t < 19.35) || (t >= 27.35 && t < 28.2)
        ? 0.26
        : 0.17;
    drawWorld(ctx, W, H, 'terminal', t, {
      glow: glowBoost,
      vig: 0.78,
      grain: 0.11,
    });
    drawTerminalAtmosphere(ctx, W, H, t, t < 42.7 ? 1 : 0.45);

    // 2. Sixteen tightly-paced V2 visual beats synced to word timings
    renderBeat01HandoffDate(ctx, t, env, imgs);
    renderBeat02CancelScreenshot(ctx, t, env, imgs);
    renderBeat03DeclaudeSlam(ctx, t, env, imgs);
    renderBeat04NathanLambert(ctx, t, env, imgs);
    renderBeat05GithubCapture(ctx, t, env, imgs);
    renderBeat06MitncBadge(ctx, t, env, imgs);
    renderBeat07EveryoneVsAnthropic(ctx, t, env, imgs);
    renderBeat08ThreeBarred(ctx, t, env, imgs);
    renderBeat09Stars48Hours(ctx, t, env, imgs);
    renderBeat10LegalRule(ctx, t, env, imgs);
    renderBeat11OsiSticky(ctx, t, env);
    renderBeat12ThisFight(ctx, t, env, imgs);
    renderBeat13BrokenTrust(ctx, t, env);
    renderBeat14ClaudeCodeFootage(ctx, t, env, imgs);
    renderBeat15EngineerFriendly(ctx, t, env, imgs);
    const paperP = renderBeat16UnplugHandoff(ctx, t, env, imgs);

    // 3. Persistent chapter progress bar (index 4 = "05 THE REVOLT")
    // Light cream text on dark terminal world; switches to dark ink once the cream paper wipe covers the bar!
    drawChapterBar(ctx, W, H, 4, clamp(t / dur), { dark: paperP > 0.55 });
  },

  sounds() {
    // 52 punchy, high-impact cues (strictly <= 60 cap so every single cue through 50.56s plays!)
    return [
      // Beat 1: Handoff scatter -> DEC 19 + MASS CANCEL
      { at: 0.44, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: 0.66, sound: 'impact-deep', volume: 0.88 },
      { at: 1.39, sound: 'slam', volume: 0.80 },
      { at: 1.78, sound: 'signature', duration: 0.50, volume: 0.48 },

      // Beat 2: Cancelled Claude Max screenshot + CANCELED stamp
      { at: 2.55, sound: 'whoosh-fast', duration: 0.34, volume: 0.65 },
      { at: 3.47, sound: 'stamp-heavy', volume: 0.92 },
      { at: 3.98, sound: 'signature', duration: 0.52, volume: 0.48 },

      // Beat 3: Giant #DECLAUDE slam + circle + sticky
      { at: 5.45, sound: 'whoosh-deep', duration: 0.36, volume: 0.72 },
      { at: 5.88, sound: 'impact-deep', volume: 0.92 },
      { at: 6.22, sound: 'signature', duration: 0.55, volume: 0.48 },
      { at: 6.72, sound: 'swipe-ui', duration: 0.28, volume: 0.64 },

      // Beat 4: Nathan Lambert Polaroid + X phone tweet
      { at: 8.05, sound: 'whoosh-fast', duration: 0.34, volume: 0.65 },
      { at: 8.20, sound: 'camera-shutter', volume: 0.74 },
      { at: 8.62, sound: 'signature', duration: 0.48, volume: 0.48 },

      // Beat 5: Huge GitHub MITNC-1.0 browser capture + highlights
      { at: 10.65, sound: 'whoosh-metal', duration: 0.38, volume: 0.70 },
      { at: 11.10, sound: 'stamp-heavy', volume: 0.78 },
      { at: 12.76, sound: 'signature', duration: 0.48, volume: 0.52 },
      { at: 13.24, sound: 'signature', duration: 0.46, volume: 0.52 },

      // Beat 6: MITNC-1.0 terminal badge + open-source permission pills
      { at: 13.75, sound: 'whoosh-fast', duration: 0.34, volume: 0.66 },
      { at: 13.94, sound: 'metal-hit', volume: 0.78 },
      { at: 15.48, sound: 'pop', volume: 0.60 },
      { at: 16.48, sound: 'beep-confirm', volume: 0.66 },

      // Beat 7: Everyone on Earth ✓ vs Anthropic BARRED
      { at: 16.95, sound: 'whoosh-deep', duration: 0.36, volume: 0.70 },
      { at: 17.92, sound: 'success', volume: 0.64 },
      { at: 18.73, sound: 'stamp-heavy', volume: 0.95 },
      { at: 18.76, sound: 'slam', volume: 0.85 },

      // Beat 8: Crawlers / Employees / Training Pipelines barred
      { at: 19.35, sound: 'whoosh-fast', duration: 0.34, volume: 0.66 },
      { at: 20.42, sound: 'stamp', volume: 0.82 },
      { at: 21.01, sound: 'stamp', volume: 0.84 },
      { at: 21.85, sound: 'stamp-heavy', volume: 0.90 },
      { at: 22.90, sound: 'lock-click', volume: 0.86 },

      // Beat 9: Giant rolling stars + 48 HRS
      { at: 24.45, sound: 'whoosh-deep', duration: 0.36, volume: 0.72 },
      { at: 25.05, sound: 'counter-roll', duration: 1.85, volume: 0.62 },
      { at: 26.85, sound: 'ding', volume: 0.76 },
      { at: 27.40, sound: 'impact-deep', volume: 0.90 },

      // Beat 10: Legal observers rule card + company target
      { at: 28.45, sound: 'whoosh-fast', duration: 0.34, volume: 0.64 },
      { at: 28.60, sound: 'paper', volume: 0.66 },
      { at: 30.78, sound: 'gavel', volume: 0.78 },

      // Beat 11: OSI DISQUALIFIED + yellow sticky note
      { at: 32.50, sound: 'whoosh-fast', duration: 0.34, volume: 0.66 },
      { at: 32.64, sound: 'stamp-heavy', volume: 0.94 },
      { at: 34.95, sound: 'swipe-ui', duration: 0.28, volume: 0.76 },
      { at: 35.52, sound: 'signature', duration: 0.45, volume: 0.50 },

      // Beat 12: Evidence wings + THIS FIGHT
      { at: 36.85, sound: 'whoosh-deep', duration: 0.36, volume: 0.72 },
      { at: 39.18, sound: 'impact-deep', volume: 0.90 },

      // Beat 13: Legal enforceability slashed -> BROKEN TRUST
      { at: 40.30, sound: 'whoosh-fast', duration: 0.34, volume: 0.66 },
      { at: 40.98, sound: 'punch', volume: 0.76 },
      { at: 41.48, sound: 'impact-deep', volume: 0.88 },

      // Beat 14: Nostalgic real Claude Code conference footage
      { at: 42.75, sound: 'whoosh-soft', duration: 0.46, volume: 0.64 },
      { at: 42.95, sound: 'chime-soft', volume: 0.58 },

      // Beat 15: Most engineer-friendly lab in AI
      { at: 46.80, sound: 'whoosh-air', duration: 0.40, volume: 0.60 },
      { at: 47.92, sound: 'impact-soft', volume: 0.74 },

      // Beat 16: Unplugging terminal cords + electric spark -> Cream paper wipe to sec06
      { at: 49.48, sound: 'electric-spark', volume: 0.88 },
      { at: 49.54, sound: 'power-down', duration: 0.85, volume: 0.80 },
      { at: 49.90, sound: 'page-flip', volume: 0.84 },
    ];
  },
};
