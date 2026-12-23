// sec02 ("02 THE EXCUSE", 0:34-1:31, 56.67s) — V2 Dekosophy Cream Paper Editorial Rebuild
import { loadV2Fonts, clamp, wt } from '/shared/v2_theme.js';
import { drawWorld, drawChapterBar } from '/shared/v2_ui.js';
import {
  renderBeat0Handoff,
  renderBeat1Suspicion,
  renderBeat2Fable52,
  renderBeat3SlowDown,
  renderBeat4DarioInternal,
  renderBeat5TheGap,
  renderBeat6Backlash,
} from '/chunk/beats_part1.js';
import {
  renderBeat7StatedReason,
  renderBeat8ComputeMultipliers,
  renderBeat9SameHardware,
  renderBeat10PublicClaude,
  renderBeat11Shortcuts,
  renderBeat12Uncontrolled,
} from '/chunk/beats_part2.js';
import {
  renderBeat13RivalStates,
  renderBeat14GovRules,
  renderBeat15WaitingPeriods,
  renderBeat16MaxLockedHandoff,
} from '/chunk/beats_part3.js';

const imgs = {
  dario: null,
  decoderArticle: null,
  blogPost: null,
  anthropic: null,
  claude: null,
  darioFrames: { start: 116, step: 2, list: [] },
};

async function safeLoad(env, path) {
  try {
    return await env.loadImage(path);
  } catch (e) {
    return null;
  }
}

export default {
  async setup(env) {
    await loadV2Fonts(env);

    // Load all mandatory real media in parallel!
    const coreJobs = [
      safeLoad(env, '/assets/people/dario-amodei.jpg'),
      safeLoad(env, '/assets/article-vertexaisearch-cloud-google-com-7ed3cb.png'),
      safeLoad(env, '/assets/article-vertexaisearch-cloud-google-com-86ef21.png'),
      safeLoad(env, '/assets/logos/anthropic.svg'),
      safeLoad(env, '/assets/logos/claude.svg'),
    ];

    // Preload 91 smooth frames of the REAL 60 Minutes Dario Amodei interview (f00116..f00296 step 2)
    const frameJobs = [];
    for (let fNum = imgs.darioFrames.start; fNum <= 296; fNum += imgs.darioFrames.step) {
      const padded = String(fNum).padStart(5, '0');
      frameJobs.push(safeLoad(env, `/assets/clips/dario-interview/f${padded}.jpg`));
    }

    const [coreRes, frameRes] = await Promise.all([
      Promise.all(coreJobs),
      Promise.all(frameJobs),
    ]);

    imgs.dario = coreRes[0];
    imgs.decoderArticle = coreRes[1];
    imgs.blogPost = coreRes[2];
    imgs.anthropic = coreRes[3];
    imgs.claude = coreRes[4];
    imgs.darioFrames.list = frameRes.filter(Boolean);
  },

  render(ctx, t, env) {
    const W = env.width;
    const H = env.height;
    const dur = env.duration || 56.67;

    // Warm Cream Paper World as our chapter 2 base canvas!
    drawWorld(ctx, W, H, 'creamPaper', t, { vig: 0.40, grain: 0.08 });

    // Render active beats (overlaps handled cleanly by sceneWindow blur-whips)
    renderBeat0Handoff(ctx, t, env, imgs);
    renderBeat1Suspicion(ctx, t, env, imgs);
    renderBeat2Fable52(ctx, t, env, imgs);
    renderBeat3SlowDown(ctx, t, env);
    renderBeat4DarioInternal(ctx, t, env, imgs);
    renderBeat5TheGap(ctx, t, env, imgs);
    renderBeat6Backlash(ctx, t, env, imgs);
    renderBeat7StatedReason(ctx, t, env, imgs);
    renderBeat8ComputeMultipliers(ctx, t, env, imgs);
    renderBeat9SameHardware(ctx, t, env);
    renderBeat10PublicClaude(ctx, t, env, imgs);
    renderBeat11Shortcuts(ctx, t, env, imgs);
    renderBeat12Uncontrolled(ctx, t, env);
    renderBeat13RivalStates(ctx, t, env);
    renderBeat14GovRules(ctx, t, env, imgs);
    renderBeat15WaitingPeriods(ctx, t, env, imgs);
    renderBeat16MaxLockedHandoff(ctx, t, env, imgs);

    // Chapter progress bar: index 1 ("02 THE EXCUSE")
    // In v2_ui.js: { dark: true } draws dark ink (#111318) for light cream paper;
    // { dark: false } draws crisp cream (#F4EFE6) for dark ink beats!
    const isDarkBeat =
      t < 0.42 ||
      (t >= 15.92 && t < 19.30) ||
      (t >= 38.36 && t < 42.15);

    const chIdx = t < 0.34 ? 0 : 1;
    const chProg = t < 0.34 ? 1.0 : clamp(t / dur);
    drawChapterBar(ctx, W, H, chIdx, chProg, { dark: !isDarkBeat });
  },

  sounds(env) {
    const tConfirmed = wt(env, 'b02', 5, 1.72);
    const t52 = wt(env, 'b02', 12, 3.66);
    const tChanged = wt(env, 'b02', 16, 4.66);
    const tSlow = wt(env, 'b02', 25, 7.12);
    const tNone = wt(env, 'b02', 42, 11.16);
    const tGap = wt(env, 'b02', 48, 12.33);
    const tKeeps = wt(env, 'b02', 52, 13.35);
    const tPaying = wt(env, 'b02', 59, 14.89);
    const tFull = wt(env, 'b02', 71, 17.40);
    const tBacklash = wt(env, 'b02', 72, 17.82);

    const tReason = wt(env, 'b03', 2, 20.66);
    const tCompute = wt(env, 'b03', 9, 23.11);
    const tMult = wt(env, 'b03', 10, 23.67);
    const tSoft = wt(env, 'b03', 13, 25.36);
    const tStrong = wt(env, 'b03', 21, 28.38);
    const tSame = wt(env, 'b03', 26, 30.37);
    const tShort = wt(env, 'b03', 41, 37.53);
    const tRapid = wt(env, 'b03', 45, 39.56);
    const tUnctrl = wt(env, 'b03', 46, 40.13);
    const tRival = wt(env, 'b03', 51, 42.63);
    const tClose = wt(env, 'b03', 53, 43.53);
    const tGov = wt(env, 'b03', 66, 49.23);
    const tImpose = wt(env, 'b03', 70, 51.17);
    const t60 = wt(env, 'b03', 71, 51.66);
    const t90 = wt(env, 'b03', 73, 52.05);
    const tBegin = wt(env, 'b03', 82, 55.77);

    return [
      // Beat 1: whip into Cream Paper + stamp + marker (49 crisp cues total, all with explicit durations!)
      { at: 0.34, sound: 'whoosh-fast', duration: 0.34, volume: 0.72 },
      { at: tConfirmed, sound: 'stamp-heavy', volume: 0.85 },
      { at: tConfirmed + 0.08, sound: 'signature', volume: 0.55 },

      // Beat 2: FABLE 5.2 whip + slam + sticky slap
      { at: 3.22, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: t52, sound: 'impact-deep', volume: 0.82 },
      { at: tChanged, sound: 'thud', volume: 0.68 },
      { at: tChanged + 0.35, sound: 'swipe-ui', duration: 0.28, volume: 0.62 },

      // Beat 3: SLOWED DOWN slam + brake stamp
      { at: 6.48, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: tSlow, sound: 'slam', volume: 0.85 },
      { at: 7.55, sound: 'stamp', volume: 0.78 },

      // Beat 4: 60 Minutes Dario Amodei clip + NO LIMITS punch
      { at: 9.25, sound: 'whoosh-fast', duration: 0.34, volume: 0.72 },
      { at: 9.38, sound: 'camera-shutter', volume: 0.55 },
      { at: tNone, sound: 'punch', volume: 0.82 },

      // Beat 5: THE GAP + real blog cutout + marker + CAPPED stamp
      { at: 12.14, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: tGap, sound: 'thud', volume: 0.75 },
      { at: tKeeps, sound: 'signature', volume: 0.58 },
      { at: tPaying + 0.25, sound: 'stamp', volume: 0.78 },

      // Beat 6: Dark shock beat — Safety Announcement -> BACKLASH impact!
      { at: 15.85, sound: 'whoosh-deep', duration: 0.52, volume: 0.78 },
      { at: tFull, sound: 'swipe-ui', duration: 0.28, volume: 0.68 },
      { at: tBacklash, sound: 'impact-deep', volume: 0.95 },

      // Beat 7: Whip back to Cream Paper + Dario interview Part 2
      { at: 19.20, sound: 'whoosh-fast', duration: 0.34, volume: 0.72 },
      { at: tReason, sound: 'thud', volume: 0.72 },

      // Beat 8: COMPUTE MULTIPLIERS + real blog cutout + sticky slap
      { at: 22.90, sound: 'whoosh-fast', duration: 0.34, volume: 0.70 },
      { at: tMult, sound: 'impact-deep', volume: 0.85 },
      { at: 24.75, sound: 'paper', volume: 0.70 },
      { at: tSoft, sound: 'swipe-ui', duration: 0.28, volume: 0.65 },

      // Beat 9: SAME HARDWARE -> 10x FAR STRONGER + counter roll + SAME CHIPS stamp
      { at: 26.85, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: 28.05, sound: 'counter-roll', duration: 1.10, volume: 0.58 },
      { at: tSame, sound: 'stamp-heavy', volume: 0.85 },

      // Beat 10: PUBLIC CLAUDE -> OUTSIDE LABS radiating pops
      { at: 31.50, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: 33.15, sound: 'pop', volume: 0.62 },
      { at: 33.49, sound: 'pop', volume: 0.62 },
      { at: 33.83, sound: 'pop', volume: 0.62 },

      // Beat 11: Macro blog quote + red marker + SHORTCUTS slam
      { at: 35.40, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: 35.74, sound: 'signature', volume: 0.62 },
      { at: tShort - 0.45, sound: 'slam', volume: 0.80 },

      // Beat 12: Dark high-voltage exponential breakout -> UNCONTROLLED!
      { at: 38.30, sound: 'whoosh-deep', duration: 0.52, volume: 0.78 },
      { at: tRapid, sound: 'punch', volume: 0.75 },
      { at: tUnctrl, sound: 'impact-deep', volume: 0.92 },

      // Beat 13: RIVAL STATES closing the capability gap -> slam collision!
      { at: 42.05, sound: 'whoosh-fast', duration: 0.34, volume: 0.72 },
      { at: tRival - 0.35, sound: 'thud', volume: 0.74 },
      { at: tClose + 0.82, sound: 'slam', volume: 0.90 },

      // Beat 14: Real blog Paragraph 4 + GOVERNMENT RULES + MANDATED stamp
      { at: 45.50, sound: 'whoosh-fast', duration: 0.34, volume: 0.68 },
      { at: 48.00, sound: 'signature', volume: 0.58 },
      { at: tGov - 0.15, sound: 'slam', volume: 0.82 },
      { at: tImpose - 0.12, sound: 'stamp', volume: 0.78 },

      // Beat 15: Giant rolling 60-90 DAYS + red circle receipt
      { at: 51.50, sound: 'whoosh-fast', duration: 0.34, volume: 0.70 },
      { at: t60, sound: 'counter-roll', duration: 0.65, volume: 0.60 },
      { at: t90, sound: 'impact-deep', volume: 0.86 },

      // Beat 16: Closing handoff $200/MO CLAUDE MAX bill + LOCKED rubber stamp!
      { at: 54.15, sound: 'whoosh-fast', duration: 0.34, volume: 0.72 },
      { at: 54.30, sound: 'paper', volume: 0.68 },
      { at: tBegin - 0.55, sound: 'stamp-heavy', volume: 0.92 },
    ];
  },
};
