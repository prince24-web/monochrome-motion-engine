// Section 4 (2:27 - 3:22, 55.44s): "04 THE RECEIPTS"
// V2 Dekosophy cinematic X-Dark world rebuild — full-bleed dark X feed, dramatic spotlights,
// HUGE 3D-tilted phones/tweets, taped Polaroid portraits, giant rolling view counters,
// hand-drawn red marker annotations, real official logos, and the HUGE 6.6s Cat-Siren Meme!
import { loadV2Fonts, clamp } from '/shared/v2_theme.js';
import { drawWorld, drawChapterBar } from '/shared/v2_ui.js';
import {
  renderBeat1XFeedOpen,
  renderBeat2Boundaries,
  renderBeat3ElonPolaroid,
  renderBeat4ElonTweetPhone,
  renderBeat5TimSweeney,
  renderBeat6MathResearch,
  renderBeat7FutureSoftwareAI,
  renderBeat8BroadBlocks,
  renderBeat9ExchangeOnX,
  renderBeat10OstrisTweet,
  renderBeat11Paperweight200,
  renderBeat12EdwinReply,
  renderBeat13InspectMethods,
  renderBeat14Viral23M,
  renderBeat15CatSirenMeme,
  renderBeat16CanceledHandoff,
} from './scenes.js';

let imgs = {};

export default {
  async setup(env) {
    const fontJob = loadV2Fonts(env);

    // Preload real 6.6s Cat-Siren Meme Video (197 frames @ 30fps -> step 2 = 99 frames @ 15fps buttery smooth!)
    const start = 1;
    const end = 197;
    const step = 2;
    const memeUrls = [];
    for (let f = start; f <= end; f += step) {
      memeUrls.push(`/assets/clips/meme-clip/f${String(f).padStart(5, '0')}.jpg`);
    }

    const [
      xLogo,
      epicLogo,
      anthropic,
      claude,
      elonPhoto,
      timPhoto,
      ostrisAvatar,
      edwinAvatar,
      elonTweet,
      ostrisTweet,
      edwinTweet,
      ...memeList
    ] = await Promise.all([
      env.loadImage('/assets/logos/x.svg'),
      env.loadImage('/assets/logos/epicgames.svg'),
      env.loadImage('/assets/logos/anthropic.svg'),
      env.loadImage('/assets/logos/claude.svg'),
      env.loadImage('/assets/people/elon-musk.jpg'),
      env.loadImage('/assets/people/tim-sweeney.jpg'),
      env.loadImage('/assets/people/avatar-ostris.jpg'),
      env.loadImage('/assets/people/avatar-edwin-arbus.jpg'),
      env.loadImage('/assets/creator-elon-musk-2-2m-view-tweet-on-safeguard-b-425796.jpg'),
      env.loadImage('/assets/creator-ostris-tweet-calling-claude-a-month-pape-174826.jpg'),
      env.loadImage('/assets/creator-edwin-arbus-anthropic-staff-reply-asking-11880d.jpg'),
      ...memeUrls.map((u) => env.loadImage(u)),
    ]);

    await fontJob;

    imgs = {
      xLogo,
      epicLogo,
      anthropic,
      claude,
      elonPhoto,
      timPhoto,
      ostrisAvatar,
      edwinAvatar,
      elonTweet,
      ostrisTweet,
      edwinTweet,
      memeFrames: { start, step, list: memeList },
    };
  },

  render(ctx, t, env) {
    const W = env.width;
    const H = env.height;
    const dur = env.duration || 55.44;

    // 1. Full-bleed sleek moody 'xDark' world with electric blue/rust light leaks, vignette & film grain
    drawWorld(ctx, W, H, 'xDark', t, {
      vig: 0.78,
      grain: 0.11,
    });

    // 2. Sixteen tightly-paced Dekosophy visual beats with blur-whip transitions
    renderBeat1XFeedOpen(ctx, t, env, imgs);
    renderBeat2Boundaries(ctx, t, env, imgs);
    renderBeat3ElonPolaroid(ctx, t, env, imgs);
    renderBeat4ElonTweetPhone(ctx, t, env, imgs);
    renderBeat5TimSweeney(ctx, t, env, imgs);
    renderBeat6MathResearch(ctx, t, env, imgs);
    renderBeat7FutureSoftwareAI(ctx, t, env, imgs);
    renderBeat8BroadBlocks(ctx, t, env);
    renderBeat9ExchangeOnX(ctx, t, env, imgs);
    renderBeat10OstrisTweet(ctx, t, env, imgs);
    renderBeat11Paperweight200(ctx, t, env, imgs);
    renderBeat12EdwinReply(ctx, t, env, imgs);
    renderBeat13InspectMethods(ctx, t, env, imgs);
    renderBeat14Viral23M(ctx, t, env, imgs);
    renderBeat15CatSirenMeme(ctx, t, env, imgs);
    renderBeat16CanceledHandoff(ctx, t, env, imgs);

    // 3. Persistent sleek segmented chapter bar along bottom: 04 THE RECEIPTS
    // Note: o.dark=false renders bright cream text (#F4EFE6) on the dark X canvas!
    drawChapterBar(ctx, W, H, 3, clamp(t / dur), { dark: false });
  },

  sounds() {
    // Curated 54 punchy sound cues (strictly <= 60 cap so every cue through 55.44s plays cleanly!)
    return [
      // Beat 1 (0.00-2.52s): X feed whip-in + TECH LEADERS / PUSHED BACK
      { at: 0.04, sound: 'whoosh-deep', duration: 0.38, volume: 0.72 },
      { at: 0.75, sound: 'impact-deep', volume: 0.86 },
      { at: 1.45, sound: 'slam', volume: 0.82 },
      { at: 1.62, sound: 'signature', duration: 0.48, volume: 0.50 },

      // Beat 2 (2.52-4.82s): Anthropic boundaries + ENFORCED stamp
      { at: 2.52, sound: 'whoosh-fast', duration: 0.36, volume: 0.68 },
      { at: 3.36, sound: 'punch', volume: 0.76 },
      { at: 4.02, sound: 'stamp-heavy', volume: 0.90 },

      // Beat 3 (4.82-7.38s): Elon Musk Polaroid + giant 2.2M VIEWS counter
      { at: 4.82, sound: 'whoosh-fast', duration: 0.36, volume: 0.68 },
      { at: 4.92, sound: 'camera-shutter', volume: 0.72 },
      { at: 5.55, sound: 'counter-roll', duration: 1.15, volume: 0.56 },
      { at: 6.68, sound: 'impact-deep', volume: 0.88 },

      // Beat 4 (7.38-11.15s): Elon 2.2M tweet in 3D phone + blast radius circle + sticky note
      { at: 7.38, sound: 'whoosh-deep', duration: 0.36, volume: 0.70 },
      { at: 7.46, sound: 'signature', duration: 0.58, volume: 0.54 },
      { at: 9.60, sound: 'signature', duration: 0.48, volume: 0.50 },
      { at: 9.75, sound: 'paper', volume: 0.68 },

      // Beat 5 (11.15-14.22s): Tim Sweeney Polaroid + Epic Games logo + SUSPENDED stamp
      { at: 11.15, sound: 'whoosh-fast', duration: 0.36, volume: 0.68 },
      { at: 11.24, sound: 'camera-shutter', volume: 0.72 },
      { at: 12.35, sound: 'signature', duration: 0.52, volume: 0.50 },
      { at: 13.65, sound: 'stamp-heavy', volume: 0.94 },
      { at: 13.68, sound: 'sub-drop', volume: 0.76 },

      // Beat 6 (14.22-16.62s): Macro zoom "for doing math research!" + yellow sticky note
      { at: 14.22, sound: 'whoosh-fast', duration: 0.34, volume: 0.66 },
      { at: 14.45, sound: 'signature', duration: 0.62, volume: 0.54 },
      { at: 14.88, sound: 'paper', volume: 0.72 },

      // Beat 7 (16.62-20.02s): Musk warning -> EVERY SOFTWARE + AI
      { at: 16.62, sound: 'whoosh-deep', duration: 0.36, volume: 0.68 },
      { at: 18.88, sound: 'impact-deep', volume: 0.86 },
      { at: 19.22, sound: 'signature', duration: 0.50, volume: 0.52 },

      // Beat 8 (20.02-24.30s): Broad blocks shockwave + 4 sector slashes + INDUSTRY
      { at: 20.02, sound: 'whoosh-fast', duration: 0.36, volume: 0.68 },
      { at: 20.38, sound: 'punch', volume: 0.72 },
      { at: 21.02, sound: 'punch', volume: 0.74 },
      { at: 21.75, sound: 'punch', volume: 0.76 },
      { at: 22.45, sound: 'punch', volume: 0.78 },
      { at: 22.88, sound: 'impact-deep', volume: 0.90 },

      // Beat 9 (24.30-27.36s): Giant X flash + EVEN WORSE
      { at: 24.30, sound: 'whoosh-deep', duration: 0.36, volume: 0.72 },
      { at: 25.12, sound: 'electric-spark', volume: 0.70 },
      { at: 26.50, sound: 'impact-deep', volume: 0.90 },

      // Beat 10 (27.36-30.65s): Ostris Polaroid + huge tweet + CANCELLING stamp
      { at: 27.36, sound: 'whoosh-fast', duration: 0.36, volume: 0.68 },
      { at: 27.46, sound: 'camera-shutter', volume: 0.70 },
      { at: 29.95, sound: 'stamp-heavy', volume: 0.90 },

      // Beat 11 (30.65-33.18s): $200/MO slam + red underline on paperweight + sticky note
      { at: 30.65, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: 30.80, sound: 'impact-deep', volume: 0.90 },
      { at: 31.12, sound: 'signature', duration: 0.50, volume: 0.52 },
      { at: 31.85, sound: 'paper', volume: 0.70 },

      // Beat 12 (33.18-38.22s): Edwin Arbus Polaroid + Anthropic staff + huge reply tweet
      { at: 33.18, sound: 'whoosh-deep', duration: 0.36, volume: 0.68 },
      { at: 35.38, sound: 'swipe-ui', duration: 0.32, volume: 0.72 },
      { at: 36.68, sound: 'signature', duration: 0.52, volume: 0.50 },

      // Beat 13 (38.22-44.68s): Macro push-in -> exact methods circle + image tokenizer + ALLOWED?
      { at: 38.22, sound: 'whoosh-fast', duration: 0.36, volume: 0.66 },
      { at: 39.75, sound: 'signature', duration: 0.60, volume: 0.58 },
      { at: 41.22, sound: 'signature', duration: 0.52, volume: 0.54 },
      { at: 43.82, sound: 'stamp-heavy', volume: 0.90 },

      // Beat 14 (44.68-47.46s): Giant rolling 2.3M VIEWS + receipt circle
      { at: 44.68, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: 44.88, sound: 'counter-roll', duration: 1.44, volume: 0.58 },
      { at: 46.28, sound: 'impact-deep', volume: 0.92 },

      // Beat 15 (47.46-52.32s): HUGE Cat-Siren Meme Video + pulsing amber siren!
      { at: 47.46, sound: 'whoosh-deep', duration: 0.36, volume: 0.72 },
      { at: 47.62, sound: 'siren', duration: 2.85, volume: 0.42 },
      { at: 50.35, sound: 'beep-error', volume: 0.70 },
      { at: 51.62, sound: 'slam', volume: 0.82 },

      // Beat 16 (52.32-55.44s): Rapid-fire CANCELED stamps + terminal green scanline handoff
      { at: 53.28, sound: 'stamp-heavy', volume: 0.84 },
      { at: 53.90, sound: 'stamp-heavy', volume: 0.88 },
      { at: 54.45, sound: 'stamp-heavy', volume: 0.95 },
      { at: 54.15, sound: 'scan-sweep', duration: 1.25, volume: 0.68 },
    ];
  },
};
