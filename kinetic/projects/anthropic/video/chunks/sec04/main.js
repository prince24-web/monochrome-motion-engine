import { drawPaperCanvas, drawSourceTag } from './ui.js';
import { drawAct1And2, drawAct3, drawAct4And5 } from './scenes.js';

const MEME_FRAME_COUNT = 197;

const imgs = {
  elon: null,
  sweeney: null,
  logoX: null,
  logoEpic: null,
  logoAnthropic: null,
  logoClaude: null,
  tweetElon: null,
  tweetOstris: null,
  tweetEdwin: null,
  memeFrames: [],
};

function pad5(n) {
  return String(n).padStart(5, '0');
}

export default {
  async setup(env) {
    // Load core portraits, official brand logos, and real tweet screenshots in parallel
    const [
      elon,
      sweeney,
      logoX,
      logoEpic,
      logoAnthropic,
      logoClaude,
      tweetElon,
      tweetOstris,
      tweetEdwin,
    ] = await Promise.all([
      env.loadImage('/assets/people/elon-musk.jpg'),
      env.loadImage('/assets/people/tim-sweeney.jpg'),
      env.loadImage('/assets/logos/x.svg'),
      env.loadImage('/assets/logos/epicgames.svg'),
      env.loadImage('/assets/logos/anthropic.svg'),
      env.loadImage('/assets/logos/claude.svg'),
      env.loadImage('/assets/creator-elon-musk-2-2m-view-tweet-on-safeguard-b-425796.jpg'),
      env.loadImage('/assets/creator-ostris-tweet-calling-claude-a-month-pape-174826.jpg'),
      env.loadImage('/assets/creator-edwin-arbus-anthropic-staff-reply-asking-11880d.jpg'),
    ]);

    imgs.elon = elon;
    imgs.sweeney = sweeney;
    imgs.logoX = logoX;
    imgs.logoEpic = logoEpic;
    imgs.logoAnthropic = logoAnthropic;
    imgs.logoClaude = logoClaude;
    imgs.tweetElon = tweetElon;
    imgs.tweetOstris = tweetOstris;
    imgs.tweetEdwin = tweetEdwin;

    // Preload all 197 frames of the real cat-siren meme clip in batches of 24
    const frames = new Array(MEME_FRAME_COUNT);
    const BATCH = 24;
    for (let start = 1; start <= MEME_FRAME_COUNT; start += BATCH) {
      const end = Math.min(MEME_FRAME_COUNT, start + BATCH - 1);
      const batchPromises = [];
      for (let i = start; i <= end; i++) {
        batchPromises.push(
          env.loadImage(`/assets/clips/meme-clip/f${pad5(i)}.jpg`).then((img) => {
            frames[i - 1] = img;
          })
        );
      }
      await Promise.all(batchPromises);
    }
    imgs.memeFrames = frames;
  },

  render(ctx, t, env) {
    const W = env.width;
    const H = env.height;

    // Continuous subtle architectural paper grid with gentle motion
    const panX = -t * 9;
    const panY = -t * 3.5;
    drawPaperCanvas(ctx, W, H, panX, panY);

    // Act 1 & 2: Opening X Rail -> Elon Musk 2.2M tweet + Blast Radius -> Tim Sweeney + Industry Risk
    if (t < 25.0) {
      drawAct1And2(ctx, t, env, imgs);
    }

    // Act 3: Ostris $200/mo paperweight tweet -> Edwin Arbus 2.3M-view reply + Inspection Gate
    if (t >= 24.0 && t < 53.3) {
      drawAct3(ctx, t, env, imgs);
    }

    // Act 4 & 5: Real 197-frame Cat-Siren meme video -> Finale Cancelled Claude Max stack
    if (t >= 46.7) {
      drawAct4And5(ctx, t, env, imgs);
    }

    // Subtle source attribution in bottom-right
    let srcText = 'Source: X / @elonmusk (Dec 19, 2026)';
    if (t >= 24.5 && t < 33.4) {
      srcText = 'Source: X / @ostrisai (Dec 2026)';
    } else if (t >= 33.4 && t < 47.0) {
      srcText = 'Source: X / @ostrisai & @edwinarbus (Dec 2026)';
    } else if (t >= 47.0) {
      srcText = 'Source: X / @tk_vishal_tk, @edwinarbus & @ostrisai';
    }
    drawSourceTag(ctx, srcText, env, W, H, 0.72);
  },

  sounds() {
    return [
      { at: 0.12, sound: 'whoosh-soft', duration: 0.54, volume: 0.24 },
      { at: 4.82, sound: 'notification', volume: 0.30 },
      { at: 7.42, sound: 'sub-drop', volume: 0.24 },
      { at: 11.25, sound: 'swipe-ui', duration: 0.38, volume: 0.26 },
      { at: 13.70, sound: 'stamp-heavy', volume: 0.36 },
      { at: 17.65, sound: 'pop-soft', volume: 0.20 },
      { at: 20.20, sound: 'beep-error', volume: 0.22 },
      { at: 24.25, sound: 'whoosh-fast', duration: 0.42, volume: 0.26 },
      { at: 25.55, sound: 'notification-ping', volume: 0.28 },
      { at: 30.64, sound: 'stamp', volume: 0.32 },
      { at: 33.45, sound: 'notification', volume: 0.30 },
      { at: 39.15, sound: 'scanner-beep', volume: 0.22 },
      { at: 45.15, sound: 'ding', volume: 0.26 },
      { at: 46.85, sound: 'whoosh-synth', duration: 0.65, volume: 0.26 },
      { at: 47.35, sound: 'siren', duration: 2.2, volume: 0.14 },
      { at: 52.45, sound: 'whoosh-soft', duration: 0.54, volume: 0.24 },
      { at: 52.65, sound: 'thud', volume: 0.24 },
      { at: 53.05, sound: 'thud', volume: 0.24 },
      { at: 53.45, sound: 'thud', volume: 0.24 },
      { at: 53.85, sound: 'thud', volume: 0.24 },
      { at: 54.25, sound: 'thud', volume: 0.24 },
    ];
  },
};
