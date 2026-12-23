// Section 1 (0:00 - 0:33.84s): "01 THE BOMBSHELL"
// Complete V2 Dekosophy-style dark editorial rebuild.
import { loadV2Fonts, clamp } from '/shared/v2_theme.js';
import { drawWorld, drawChapterBar } from '/shared/v2_ui.js';
import {
  renderBeat1DateSlam,
  renderBeat2AnthropicPolicy,
  renderBeat3RevoltCollage,
  renderBeat4SamAnnounced,
  renderBeat5Viral31M,
  renderBeat6OpusBlocked,
  renderBeat7BlogCapture,
  renderBeat8FiveBlocked,
  renderBeat9Downgrade,
  renderBeat10SplitHandoff,
} from './scenes.js';

let imgs = {};

export default {
  async setup(env) {
    // Load editorial serif + handwritten marker fonts alongside Archivo
    const fontJob = loadV2Fonts(env);

    // Preload curated 10fps smooth cinema slices of real Opus 5.6 launch footage (frames 245..450, step 3 = 69 frames)
    const start = 245;
    const end = 450;
    const step = 3;
    const frameUrls = [];
    for (let f = start; f <= end; f += step) {
      frameUrls.push(`/assets/clips/opus-launch/f${String(f).padStart(5, '0')}.jpg`);
    }

    const [
      anthropic,
      claude,
      xLogo,
      samTweet,
      nathanTweet,
      ostrisTweet,
      blogPost,
      samAvatar,
      dario,
      ...opusList
    ] = await Promise.all([
      env.loadImage('/assets/logos/anthropic.svg'),
      env.loadImage('/assets/logos/claude.svg'),
      env.loadImage('/assets/logos/x.svg'),
      env.loadImage('/assets/creator-sam-mccandlish-dec-18-2026-announcement--fb1fc3.jpg'),
      env.loadImage('/assets/creator-nathan-lambert-tweet-cancelling-claude-m-a5770c.jpg'),
      env.loadImage('/assets/creator-ostris-tweet-calling-claude-a-month-pape-174826.jpg'),
      env.loadImage('/assets/article-vertexaisearch-cloud-google-com-86ef21.png'),
      env.loadImage('/assets/people/avatar-sam-mccandlish.jpg'),
      env.loadImage('/assets/people/dario-amodei.jpg'),
      ...frameUrls.map((u) => env.loadImage(u)),
    ]);

    await fontJob;

    imgs = {
      anthropic,
      claude,
      xLogo,
      samTweet,
      nathanTweet,
      ostrisTweet,
      blogPost,
      samAvatar,
      dario,
      opusFrames: { start, step, list: opusList },
    };
  },

  render(ctx, t, env) {
    const W = env.width;
    const H = env.height;
    const dur = env.duration || 33.84;

    // 1. Full-bleed ink-black + rust-red light leak + animated film grain world
    const glowBoost = (t >= 18.1 && t < 19.3) || (t >= 28.9 && t < 29.5) ? 0.56 : 0.38;
    drawWorld(ctx, W, H, 'inkRust', t, {
      glow: glowBoost,
      gx: 0.78 - 0.25 * Math.sin(t * 0.25),
      gy: 0.22 + 0.15 * Math.cos(t * 0.2),
      vig: 0.76,
      grain: 0.13,
    });

    // 2. Ten tightly-paced visual beats with blur-whip transitions
    renderBeat1DateSlam(ctx, t, env, imgs);
    renderBeat2AnthropicPolicy(ctx, t, env, imgs);
    renderBeat3RevoltCollage(ctx, t, env, imgs);
    renderBeat4SamAnnounced(ctx, t, env, imgs);
    renderBeat5Viral31M(ctx, t, env, imgs);
    renderBeat6OpusBlocked(ctx, t, env, imgs);
    renderBeat7BlogCapture(ctx, t, env, imgs);
    renderBeat8FiveBlocked(ctx, t, env);
    renderBeat9Downgrade(ctx, t, env, imgs);
    renderBeat10SplitHandoff(ctx, t, env, imgs);

    // 3. Persistent sleek segmented chapter progress bar at bottom (01 THE BOMBSHELL)
    drawChapterBar(ctx, W, H, 0, clamp(t / dur));
  },

  sounds() {
    return [
      // Beat 1: DEC 18, 2026 slam
      { at: 0.05, sound: 'riser', duration: 0.80, volume: 0.42 },
      { at: 0.82, sound: 'impact-deep', volume: 0.85 },
      { at: 1.56, sound: 'slam', volume: 0.78 },
      { at: 1.72, sound: 'signature', duration: 0.55, volume: 0.45 },

      // Beat 2: Anthropic policy post + crimson footage
      { at: 2.20, sound: 'whoosh-fast', duration: 0.36, volume: 0.65 },
      { at: 2.74, sound: 'thud', volume: 0.55 },
      { at: 3.46, sound: 'paper', volume: 0.60 },
      { at: 4.48, sound: 'stamp-heavy', volume: 0.72 },

      // Beat 3: Loudest developer revolt collage
      { at: 5.20, sound: 'whoosh-deep', duration: 0.38, volume: 0.72 },
      { at: 6.18, sound: 'punch', volume: 0.62 },
      { at: 6.80, sound: 'impact-deep', volume: 0.88 },
      { at: 7.45, sound: 'swipe-ui', duration: 0.28, volume: 0.60 },

      // Beat 4: Sam McCandlish Polaroid + X tweet
      { at: 8.80, sound: 'whoosh-fast', duration: 0.36, volume: 0.65 },
      { at: 8.98, sound: 'camera-shutter', volume: 0.70 },
      { at: 10.25, sound: 'signature', duration: 0.55, volume: 0.45 },
      { at: 10.65, sound: 'notification-ping', volume: 0.65 },

      // Beat 5: Giant 31M views counter + red marker circles
      { at: 11.66, sound: 'whoosh-fast', duration: 0.36, volume: 0.65 },
      { at: 11.95, sound: 'counter-roll', duration: 1.35, volume: 0.55 },
      { at: 13.23, sound: 'impact-deep', volume: 0.85 },
      { at: 13.52, sound: 'signature', duration: 0.65, volume: 0.50 },

      // Beat 6: Real Opus 5.6 launch footage + BLOCKED stamp
      { at: 14.66, sound: 'whoosh-deep', duration: 0.38, volume: 0.74 },
      { at: 18.15, sound: 'stamp-heavy', volume: 0.90 },
      { at: 18.18, sound: 'sub-drop', volume: 0.72 },

      // Beat 7: Real Anthropic Dec 18 blog capture + marker underline
      { at: 19.30, sound: 'whoosh-fast', duration: 0.36, volume: 0.65 },
      { at: 19.50, sound: 'paper', volume: 0.62 },
      { at: 20.65, sound: 'signature', duration: 0.75, volume: 0.55 },

      // Beat 8: Rapid-fire 5 blocked areas + giant BLOCKED slam
      { at: 23.32, sound: 'whoosh-fast', duration: 0.34, volume: 0.64 },
      { at: 23.62, sound: 'punch', volume: 0.68 },
      { at: 24.62, sound: 'punch', volume: 0.70 },
      { at: 25.44, sound: 'punch', volume: 0.72 },
      { at: 26.80, sound: 'punch', volume: 0.74 },
      { at: 27.78, sound: 'punch', volume: 0.76 },
      { at: 28.92, sound: 'stamp-heavy', volume: 0.92 },
      { at: 28.94, sound: 'slam', volume: 0.82 },

      // Beat 9: Opus pushed down -> Older Claude downgraded
      { at: 29.42, sound: 'whoosh-down', duration: 0.36, volume: 0.70 },
      { at: 30.35, sound: 'power-down', volume: 0.68 },
      { at: 30.92, sound: 'thud', volume: 0.75 },
      { at: 31.05, sound: 'stamp-heavy', volume: 0.80 },
      { at: 31.62, sound: 'swipe-ui', duration: 0.28, volume: 0.58 },

      // Beat 10: Bold vertical split handoff (INTERNAL vs PUBLIC)
      { at: 32.15, sound: 'whoosh-metal', duration: 0.42, volume: 0.72 },
      { at: 32.88, sound: 'lock-click', volume: 0.85 },
    ];
  },
};
