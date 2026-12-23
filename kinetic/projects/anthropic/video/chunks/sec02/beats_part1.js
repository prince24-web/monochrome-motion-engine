// sec02 PART 1 (0.00 - 19.20s): Beats 1 to 6 (Narration segment b02)
// Seamless handoff from sec01 vertical split -> warm Cream Paper editorial world
import {
  V2, f, clamp, lerp, easeOutCubic, easeOutQuart, easeInOutCubic, easeOutBack, wt,
} from '/shared/v2_theme.js';
import {
  rr, coverDraw, makeCard, drawPerspective, drawTiltedFrame, drawTintedLogo,
  drawMarkerCircle, drawMarkerUnderline, drawMarkerArrow, drawHighlight,
  drawTape, drawStickyNote, drawPolaroid, drawStamp, drawWord,
  drawWorld, drawGlow, withCamera, cam, sceneWindow, drawScene,
} from '/shared/v2_ui.js';
import {
  getDarioFrame, drawImpactRing, drawBoldPadlock, drawBroadcastTag, drawEditorialRule,
} from '/chunk/ui.js';

// ============================================================================
// BEAT 0 / OPENING HANDOFF (0.00 - 0.56s): Exact match of sec01's final frame
// Glowing Rust-Red INTERNAL/UNCAPPED + Dario Polaroid vs Cold PUBLIC/LOCKED
// Whips cleanly out to the left at 0.36s as Cream Paper Beat 1 whips in!
// ============================================================================
export function renderBeat0Handoff(ctx, t, env, imgs) {
  const st = sceneWindow(t, 0, 0.34, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const mid = W / 2;

  drawScene(ctx, env, 's2-b0', st, (g) => {
    const liveZoom = 1.03 + clamp(t / 0.4) * 0.02;
    withCamera(g, W, H, { x: mid, y: H / 2, zoom: liveZoom, rot: 0 }, () => {
      // LEFT HALF: INTERNAL (Obsidian + rust glow)
      g.save();
      g.beginPath();
      g.rect(0, 0, mid, H);
      g.clip();
      g.fillStyle = '#0D090A';
      g.fillRect(0, 0, mid, H);

      const pulse = 0.90 + 0.10 * Math.sin(t * 4.2 + 2.1);
      drawGlow(g, W, H, mid * 0.52, H * 0.40, 720, '232,86,47', 0.48 * pulse);

      drawTintedLogo(g, 's2-b0-anth', imgs.anthropic, 415, 178, 76, V2.cream);
      drawTintedLogo(g, 's2-b0-claude', imgs.claude, 535, 178, 84, '#E8562F');

      drawWord(g, 'INTERNAL', 480, 365, 134, 1.5, {
        font: 'heavy',
        color: V2.cream,
        mode: 'fade',
        shadow: true,
      });

      drawHighlight(g, 480, 515, 500, 108, 1, V2.rust, -1.8);
      drawWord(g, 'UNCAPPED', 480, 515, 74, 1.5, {
        font: 'heavy',
        color: V2.ink,
        mode: 'fade',
        rot: -1.8,
      });

      if (imgs.dario) {
        drawPolaroid(g, {
          img: imgs.dario,
          cx: 295,
          cy: 760,
          w: 258,
          rot: -6.5,
          label: 'Dario Amodei',
          labelSize: 46,
          fx: 0.5,
          fy: 0.24,
          age: 1.5,
          tape: true,
        });
      }

      drawWord(g, 'full power →', 645, 760, 62, 1.5, {
        font: 'hand',
        color: '#F4C1AC',
        rot: -3,
        mode: 'fade',
      });
      g.restore();

      // RIGHT HALF: PUBLIC (Cold Charcoal + Padlock + LOCKED stamp)
      g.save();
      g.beginPath();
      g.rect(mid, 0, mid, H);
      g.clip();
      g.fillStyle = '#131418';
      g.fillRect(mid, 0, mid, H);

      g.strokeStyle = 'rgba(255,255,255,0.032)';
      g.lineWidth = 22;
      for (let x = mid - H; x < W + 200; x += 64) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x + H, H);
        g.stroke();
      }

      drawBoldPadlock(g, 1440, 195, 136, '#7A7C84', 0.92);
      drawWord(g, 'PUBLIC', 1440, 375, 134, 1.5, {
        font: 'heavy',
        color: '#9A9B9F',
        mode: 'fade',
      });
      drawWord(g, 'Older · Restricted', 1440, 520, 62, 1.5, {
        font: 'serif',
        italic: true,
        color: '#76787F',
        mode: 'fade',
      });
      drawStamp(g, {
        text: 'LOCKED',
        cx: 1440,
        cy: 720,
        size: 120,
        rot: 6,
        color: V2.rust,
        age: 1.0,
      });
      g.restore();

      // Glowing center split blade
      g.save();
      g.shadowColor = 'rgba(232,86,47,0.95)';
      g.shadowBlur = 32;
      g.fillStyle = V2.rust;
      g.fillRect(mid - 5, 0, 10, H);
      g.fillStyle = V2.cream;
      g.fillRect(mid - 1.5, 0, 3, H);
      g.restore();
    });
  });
}

// ============================================================================
// BEAT 1 (0.34 - 3.22s): "Anthropic also revealed something that confirmed months of user suspicion."
// Warm Cream Paper world! HUGE taped The Decoder "Earlier coverage" cutout + red marker underline + CONFIRMED stamp
// ============================================================================
export function renderBeat1Suspicion(ctx, t, env, imgs) {
  const tConfirmed = wt(env, 'b02', 5, 1.72);
  const tMonths = wt(env, 'b02', 6, 2.10);
  const st = sceneWindow(t, 0.34, 3.22, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 0.34;

  drawScene(ctx, env, 's2-b1', st, (g) => {
    const c = cam(t, 0.34, 3.28, { x: 960, y: 540, zoom: 1.0, rot: -0.3 }, { x: 965, y: 534, zoom: 1.04, rot: 0.25 });
    withCamera(g, W, H, c, () => {
      // Left editorial stack on warm cream paper (zero overlap with right clipping!)
      drawTintedLogo(g, 'b1-anth', imgs.anthropic, 155, 168, 66, V2.ink);
      drawWord(g, 'THE DECODER ARCHIVE', 206, 168, 44, age, {
        font: 'heavy',
        color: '#6C665D',
        mode: 'rise',
        align: 'left',
      });

      drawWord(g, 'MONTHS OF', 118, 338, 92, t - 0.85, {
        font: 'serif',
        italic: true,
        color: V2.ink,
        mode: 'rise',
        align: 'left',
      });

      drawWord(g, 'SUSPICION', 114, 464, 96, t - 1.25, {
        font: 'heavy',
        color: V2.ink,
        mode: 'slam',
        punch: 0.45,
        align: 'left',
      });

      // CONFIRMED rubber stamp slamming cleanly inside left column on "confirmed" (1.72s)
      const confAge = t - tConfirmed;
      if (confAge >= 0) {
        drawImpactRing(g, 395, 675, confAge, 520, V2.rust);
        drawStamp(g, {
          text: 'CONFIRMED',
          cx: 395,
          cy: 675,
          size: 74,
          rot: -6,
          color: V2.rust,
          age: confAge,
        });
      }

      // Handwritten attribution (>= 48px)
      drawWord(g, 'the-decoder.com · 2026', 118, 845, 50, age - 0.2, {
        font: 'hand',
        color: '#6C5E51',
        mode: 'fade',
        align: 'left',
      });

      // RIGHT: HUGE real The Decoder "Earlier coverage" cutout (clean crop, ZERO overlap!)
      const doc = drawTiltedFrame(g, imgs.decoderArticle, {
        key: 'b1-decoder-earlier',
        cx: 1325,
        cy: 525,
        w: 1015,
        h: 540,
        cardW: 1320,
        cardH: 695,
        crop: { x: 255, y: 735, w: 1365, h: 520 },
        yaw: 10 - age * 1.1,
        roll: 2.0,
        radius: 18,
        bg: '#FFFFFF',
        border: 'rgba(11,11,13,0.18)',
        borderWidth: 4,
        shadowAlpha: 0.46,
        shadowBlur: 78,
        shadowDy: 42,
      });

      // Tape holding the real newspaper/web clipping
      const tl = doc.pt(0.10, 0.01);
      const tr = doc.pt(0.90, 0.01);
      drawTape(g, tl.x, tl.y, 195, 56, -20);
      drawTape(g, tr.x, tr.y, 195, 56, 22);

      // Animated rust-red marker underline directly under "invisibly throttling rival AI researchers"
      const u1 = doc.pt(0.42, 0.82);
      const u2 = doc.pt(0.96, 0.82);
      drawMarkerUnderline(g, u1.x, u1.y, u2.x, u2.y, clamp((t - tConfirmed) / 0.65), {
        color: V2.rust,
        w: 14,
        seed: 4,
      });

      // Red marker circle around "Jun 11, 2026" -> "Dec 11, 2026" dates on "months"
      const datePt = doc.pt(0.15, 0.50);
      drawMarkerCircle(g, datePt.x, datePt.y, 108, 170, clamp((t - tMonths) / 0.58), {
        color: V2.rust,
        w: 11,
        seed: 12,
      });
    });
  });
}

// ============================================================================
// BEAT 2 (3.22 - 6.48s): "Since Fable 5.2, they had already changed how they train publicly released models"
// Giant centered kinetic FABLE 5.2 + real Claude emblem + taped editorial spec card + yellow sticky
// ============================================================================
export function renderBeat2Fable52(ctx, t, env, imgs) {
  const tFable = wt(env, 'b02', 11, 3.44);
  const t52 = wt(env, 'b02', 12, 3.66);
  const tChanged = wt(env, 'b02', 16, 4.66);
  const tPublic = wt(env, 'b02', 20, 5.52);
  const st = sceneWindow(t, 3.22, 6.48, { d: 0.34, axis: 'y', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 3.22;

  drawScene(ctx, env, 's2-b2', st, (g) => {
    const c = cam(t, 3.22, 6.55, { x: 960, y: 540, zoom: 1.0, rot: 0.35 }, { x: 960, y: 525, zoom: 1.07, rot: -0.35 });
    withCamera(g, W, H, c, () => {
      // Subtle top editorial rule & eyebrow
      drawWord(g, 'SINCE RELEASE', W / 2, 148, 52, age, {
        font: 'serif',
        italic: true,
        color: '#6B6258',
        mode: 'rise',
      });
      drawEditorialRule(g, 320, 202, 1600, 'rgba(11,11,13,0.14)', 3);

      // Real Claude SVG logo beside giant FABLE 5.2
      const logoAge = t - tFable;
      if (logoAge >= 0) {
        const sc = easeOutBack(clamp(logoAge / 0.32));
        g.save();
        g.translate(310, 412);
        g.scale(sc, sc);
        drawTintedLogo(g, 'b2-claude', imgs.claude, 0, 0, 148, V2.rust);
        g.restore();
      }

      // Giant FABLE (ink black) + 5.2 (rust red slam)
      drawWord(g, 'FABLE', 775, 415, 224, t - tFable, {
        font: 'heavy',
        color: V2.ink,
        mode: 'slam',
        punch: 0.55,
      });

      const age52 = t - t52;
      if (age52 >= 0) {
        drawImpactRing(g, 1410, 415, age52, 640, V2.rust);
        drawWord(g, '5.2', 1410, 415, 274, age52, {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.72,
          shake: 14,
        });
      }

      // Animated double rust-red marker underline under FABLE 5.2
      drawMarkerUnderline(g, 415, 558, 1630, 548, clamp((t - 4.02) / 0.52), {
        color: V2.rust,
        w: 17,
        seed: 8,
      });

      // Bottom left: TRAINING CHANGED highlight band on "changed" (4.66s)
      const chAge = t - tChanged;
      if (chAge >= 0) {
        drawHighlight(g, 585, 730, 810, 114, clamp(chAge / 0.34), V2.ink, -1.4);
        drawWord(g, 'TRAINING CHANGED', 585, 730, 68, chAge, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.35,
          rot: -1.4,
        });
      }

      // PUBLIC MODELS pill popping at 5.52s ("publicly released models")
      const pubAge = t - tPublic;
      if (pubAge >= 0) {
        drawWord(g, 'for publicly released models', 585, 858, 62, pubAge, {
          font: 'serif',
          italic: true,
          color: '#3A352E',
          mode: 'rise',
        });
      }

      // Yellow sticky note slapping onto bottom-right
      drawStickyNote(g, {
        cx: 1465,
        cy: 765,
        w: 390,
        h: 255,
        rot: 5.5,
        lines: ['quietly altered', 'before launch!'],
        size: 62,
        age: t - (tChanged + 0.35),
      });
    });
  });
}

// ============================================================================
// BEAT 3 (6.48 - 9.25s): "...to intentionally slow down how fast those models improve at AI research."
// Giant SLOWED DOWN typography + massive tactile progress track hitting a rust-red THROTTLED brake wall!
// ============================================================================
export function renderBeat3SlowDown(ctx, t, env) {
  const tIntent = wt(env, 'b02', 24, 6.58);
  const tSlow = wt(env, 'b02', 25, 7.12);
  const tDown = wt(env, 'b02', 26, 7.31);
  const tResearch = wt(env, 'b02', 34, 8.84);
  const st = sceneWindow(t, 6.48, 9.25, { d: 0.34, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 6.48;

  drawScene(ctx, env, 's2-b3', st, (g) => {
    const c = cam(t, 6.48, 9.3, { x: 960, y: 540, zoom: 1.0, rot: -0.35 }, { x: 960, y: 550, zoom: 1.06, rot: 0.3 });
    withCamera(g, W, H, c, () => {
      drawWord(g, 'INTENTIONALLY', W / 2, 198, 102, t - tIntent, {
        font: 'serif',
        italic: true,
        color: '#464038',
        mode: 'rise',
      });

      const slowAge = t - tSlow;
      if (slowAge >= 0) {
        drawImpactRing(g, 585, 405, slowAge, 660, V2.rust);
        drawWord(g, 'SLOWED', 585, 405, 196, slowAge, {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.65,
          shake: 14,
          rot: -1.8,
        });
      }

      const downAge = t - tDown;
      if (downAge >= 0) {
        drawWord(g, 'DOWN', 1385, 405, 196, downAge, {
          font: 'heavy',
          color: V2.ink,
          mode: 'slam',
          punch: 0.62,
          shake: 14,
          rot: 1.8,
        });
      }

      // Huge tactile editorial brake track (NOT a tiny chart — 1500px wide, 118px tall!)
      const bx = 210, by = 625, bw = 1500, bh = 118;
      g.save();
      g.shadowColor = 'rgba(11,11,13,0.22)';
      g.shadowBlur = 36;
      g.shadowOffsetY = 16;
      g.fillStyle = '#FAF6EC';
      rr(g, bx, by, bw, bh, 22);
      g.fill();
      g.shadowColor = 'transparent';
      g.strokeStyle = V2.ink;
      g.lineWidth = 5;
      g.stroke();

      // Clip interior of track
      g.save();
      rr(g, bx, by, bw, bh, 22);
      g.clip();

      // Bar surges quickly to 42%, then slams into brake wall and crawls very slowly
      const surge = easeOutQuart(clamp((t - 6.65) / 0.72)) * 0.40;
      const crawl = clamp((t - 7.37) / 2.2) * 0.05;
      const fillW = bw * (surge + crawl);

      g.fillStyle = V2.ink;
      g.fillRect(bx, by, fillW, bh);

      // Blocked/stalled hatched zone on right half
      const wallX = bx + bw * 0.46;
      g.fillStyle = 'rgba(232,86,47,0.14)';
      g.fillRect(wallX, by, bx + bw - wallX, bh);
      g.strokeStyle = 'rgba(232,86,47,0.45)';
      g.lineWidth = 10;
      for (let x = wallX - bh; x < bx + bw + 40; x += 42) {
        g.beginPath();
        g.moveTo(x, by + bh);
        g.lineTo(x + bh, by);
        g.stroke();
      }
      // Hard rust-red brake barrier
      g.fillStyle = V2.rust;
      g.fillRect(wallX - 8, by, 16, bh);
      g.restore();

      // Track labels (>= 48px!)
      drawWord(g, 'AI RESEARCH IMPROVEMENT', bx + 26, by + bh + 66, 52, age, {
        font: 'heavy',
        color: V2.ink,
        align: 'left',
        mode: 'fade',
      });

      const thrAge = t - 7.55;
      if (thrAge >= 0) {
        drawStamp(g, {
          text: 'THROTTLED',
          cx: bx + bw * 0.74,
          cy: by + bh / 2,
          size: 72,
          rot: -4,
          color: V2.rust,
          age: thrAge,
        });
      }

      // Red marker arrow pointing at the brake wall when "AI research" lands
      drawMarkerArrow(g, bx + bw * 0.56, by + bh + 92, bx + bw * 0.46 + 10, by + bh + 6, clamp((t - (tResearch - 0.55)) / 0.48), {
        color: V2.rust,
        w: 13,
        bend: 32,
      });
      g.restore();
    });
  });
}

// ============================================================================
// BEAT 4 (9.25 - 12.14s): "Their own internal models inside Anthropic face none of these limits."
// HUGE REAL 60 Minutes Dario Amodei interview footage (frames 116..202) in tilted taped frame!
// ============================================================================
export function renderBeat4DarioInternal(ctx, t, env, imgs) {
  const tInternal = wt(env, 'b02', 37, 9.72);
  const tNone = wt(env, 'b02', 42, 11.16);
  const tLimits = wt(env, 'b02', 45, 11.68);
  const st = sceneWindow(t, 9.25, 12.14, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 9.25;

  drawScene(ctx, env, 's2-b4', st, (g) => {
    const c = cam(t, 9.25, 12.2, { x: 960, y: 540, zoom: 1.0, rot: -0.3 }, { x: 955, y: 534, zoom: 1.04, rot: 0.25 });
    withCamera(g, W, H, c, () => {
      // REAL 60 Minutes Dario Amodei footage playing smoothly at ~30fps!
      const fNum = Math.round(lerp(116, 202, clamp(age / 2.9)));
      const frameImg = getDarioFrame(imgs.darioFrames, fNum);

      const card = makeCard('b4-dario-clip', frameImg, 1280, 720, {
        radius: 22,
        bg: '#0B0B0D',
        border: '#17171B',
        borderWidth: 10,
      });
      const proj = drawPerspective(g, card, {
        cx: 685,
        cy: 515,
        w: 1110,
        h: 625,
        yaw: -8 + age * 1.1,
        roll: -1.8,
        shadowAlpha: 0.56,
        shadowBlur: 95,
        shadowDy: 48,
      });

      // Masking tape corners on the cinema frame
      const tl = proj.pt(0.08, 0.01);
      const br = proj.pt(0.92, 0.99);
      drawTape(g, tl.x, tl.y, 210, 58, -22);
      drawTape(g, br.x, br.y, 210, 58, -20);

      // Handwritten broadcast tag pinned cleanly at top-right of the video frame
      const tagPt = proj.pt(0.66, 0.02);
      drawBroadcastTag(g, tagPt.x, tagPt.y - 8, '60 MINUTES · DARIO AMODEI', 2.2, age - 0.12);

      // Right foreground editorial column (100% clear of video frame AND right edge!)
      drawTintedLogo(g, 'b4-anth', imgs.anthropic, 1525, 210, 88, V2.ink);

      drawWord(g, 'INTERNAL', 1525, 348, 84, t - tInternal, {
        font: 'heavy',
        color: V2.ink,
        mode: 'slam',
        punch: 0.45,
      });

      drawWord(g, 'MODELS', 1525, 444, 70, t - (tInternal + 0.25), {
        font: 'serif',
        italic: true,
        color: '#5B5349',
        mode: 'rise',
      });

      // NO LIMITS rust-red highlight + marker circle on "none of these limits"
      const noneAge = t - tNone;
      if (noneAge >= 0) {
        drawImpactRing(g, 1525, 595, noneAge, 500, V2.rust);
        drawHighlight(g, 1525, 595, 440, 102, clamp(noneAge / 0.30), V2.rust, -2.2);
        drawWord(g, 'NO LIMITS', 1525, 595, 68, noneAge, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.5,
          rot: -2.2,
        });
      }

      drawMarkerCircle(g, 1525, 595, 240, 80, clamp((t - tLimits) / 0.45), {
        color: V2.ink,
        w: 11,
        seed: 19,
      });

      drawStickyNote(g, {
        cx: 1535,
        cy: 808,
        w: 325,
        h: 190,
        rot: 4.5,
        lines: ['own labs:', '100% exempt'],
        size: 56,
        age: t - 10.65,
      });
    });
  });
}

// ============================================================================
// BEAT 5 (12.14 - 15.85s): "That gap between what Anthropic keeps for themselves and what they allow paying customers to do"
// HUGE real Anthropic Dec 18 blog Paragraph 1 cutout ("keeping a capability for ourselves") + Dario Polaroid + PAYING CUSTOMERS
// ============================================================================
export function renderBeat5TheGap(ctx, t, env, imgs) {
  const tGap = wt(env, 'b02', 48, 12.33);
  const tKeeps = wt(env, 'b02', 52, 13.35);
  const tPaying = wt(env, 'b02', 59, 14.89);
  const st = sceneWindow(t, 12.14, 15.85, { d: 0.34, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 12.14;

  drawScene(ctx, env, 's2-b5', st, (g) => {
    const c = cam(t, 12.14, 15.9, { x: 960, y: 540, zoom: 1.0, rot: 0.25 }, { x: 965, y: 534, zoom: 1.04, rot: -0.25 });
    withCamera(g, W, H, c, () => {
      // LEFT COLUMN: Giant THE GAP + Dario Amodei taped Polaroid (100% clear of left edge!)
      drawWord(g, 'THE GAP', 390, 198, 114, t - tGap, {
        font: 'heavy',
        color: V2.ink,
        mode: 'slam',
        punch: 0.55,
      });

      if (imgs.dario) {
        drawPolaroid(g, {
          img: imgs.dario,
          cx: 380,
          cy: 565,
          w: 380,
          rot: -5.2,
          label: 'Anthropic Labs',
          labelSize: 54,
          fx: 0.5,
          fy: 0.24,
          age: age - 0.1,
          tape: true,
        });
      }

      // RIGHT TOP: HUGE cropped Paragraph 1 of REAL Anthropic Dec 18 Blog!
      const doc = drawTiltedFrame(g, imgs.blogPost, {
        key: 'b5-blog-para1',
        cx: 1245,
        cy: 395,
        w: 1090,
        h: 435,
        cardW: 1260,
        cardH: 500,
        crop: { x: 660, y: 0, w: 1220, h: 285 },
        yaw: 9 - age * 0.9,
        roll: 1.4,
        radius: 16,
        bg: '#F7F5EE',
        border: 'rgba(11,11,13,0.18)',
        borderWidth: 4,
        shadowAlpha: 0.45,
        shadowBlur: 75,
        shadowDy: 40,
      });

      const tl = doc.pt(0.09, 0.01);
      const tr = doc.pt(0.91, 0.01);
      drawTape(g, tl.x, tl.y, 195, 56, -20);
      drawTape(g, tr.x, tr.y, 195, 56, 22);

      // Animated red marker circle around "don't have the limits"
      const cPt = doc.pt(0.55, 0.14);
      drawMarkerCircle(g, cPt.x, cPt.y, 210, 36, clamp((t - 12.65) / 0.55), {
        color: V2.rust,
        w: 11,
        seed: 3,
      });

      // Animated red marker underline under "keeping a capability for" + "ourselves"
      const k1 = doc.pt(0.56, 0.36);
      const k2 = doc.pt(0.95, 0.36);
      drawMarkerUnderline(g, k1.x, k1.y, k2.x, k2.y, clamp((t - tKeeps) / 0.55), {
        color: V2.rust,
        w: 14,
        seed: 7,
      });
      const k3 = doc.pt(0.04, 0.53);
      const k4 = doc.pt(0.20, 0.53);
      drawMarkerUnderline(g, k3.x, k3.y, k4.x, k4.y, clamp((t - (tKeeps + 0.35)) / 0.35), {
        color: V2.rust,
        w: 14,
        seed: 14,
        passes: 1,
      });

      // RIGHT BOTTOM: PAYING CUSTOMERS -> CAPPED cleanly spaced with visible arrow!
      const payAge = t - tPaying;
      if (payAge >= 0) {
        drawHighlight(g, 975, 768, 540, 102, clamp(payAge / 0.30), V2.ink, -1.2);
        drawWord(g, 'PAYING CUSTOMERS', 975, 768, 50, payAge, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.4,
          rot: -1.2,
        });

        drawMarkerArrow(g, 1265, 768, 1410, 768, clamp((payAge - 0.12) / 0.35), {
          color: V2.rust,
          w: 14,
          bend: 14,
        });

        drawStamp(g, {
          text: 'CAPPED',
          cx: 1590,
          cy: 768,
          size: 66,
          rot: 5,
          color: V2.rust,
          age: payAge - 0.25,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 6 (15.85 - 19.20s): "...is what turned a safety announcement into a full-scale backlash."
// HIGH-CONTRAST DARK INK BEAT: Clean corporate "Safety Announcement" card shattered by giant BACKLASH!
// ============================================================================
export function renderBeat6Backlash(ctx, t, env, imgs) {
  const tSafety = wt(env, 'b02', 67, 16.38);
  const tFull = wt(env, 'b02', 71, 17.40);
  const tBacklash = wt(env, 'b02', 72, 17.82);
  const st = sceneWindow(t, 15.85, 19.20, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 15.85;

  drawScene(ctx, env, 's2-b6', st, (g) => {
    // Full-bleed ink-black dark world for shock contrast!
    drawWorld(g, W, H, 'ink', t, { glow: t >= tBacklash ? 0.52 : 0.24 });

    const hitAge = t - tBacklash;
    const shakeX = hitAge >= 0 && hitAge < 0.45 ? Math.sin(hitAge * 95) * 18 * (1 - hitAge / 0.45) : 0;
    const shakeY = hitAge >= 0 && hitAge < 0.45 ? Math.cos(hitAge * 82) * 14 * (1 - hitAge / 0.45) : 0;

    const c = cam(t, 15.85, 19.25, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 960 + shakeX, y: 540 + shakeY, zoom: 1.09, rot: 0.6 });
    withCamera(g, W, H, c, () => {
      // Corporate cream press-release card that gets pushed back & slashed when BACKLASH slams!
      const smashP = easeOutQuart(clamp((t - tFull) / 0.42));
      g.save();
      g.translate(W / 2, lerp(505, 535, smashP));
      g.rotate((lerp(-1.5, -6.5, smashP) * Math.PI) / 180);
      g.scale(lerp(1, 0.86, smashP), lerp(1, 0.86, smashP));
      g.globalAlpha = lerp(1, 0.34, smashP);

      const cw = 1120, ch = 560;
      g.shadowColor = 'rgba(0,0,0,0.72)';
      g.shadowBlur = 90;
      g.shadowOffsetY = 44;
      g.fillStyle = '#F4EFE6';
      rr(g, -cw / 2, -ch / 2, cw, ch, 24);
      g.fill();
      g.shadowColor = 'transparent';

      drawTintedLogo(g, 'b6-anth', imgs.anthropic, -cw / 2 + 120, -ch / 2 + 95, 76, V2.ink);
      drawTintedLogo(g, 'b6-claude', imgs.claude, cw / 2 - 115, -ch / 2 + 95, 82, V2.rust);
      drawEditorialRule(g, -cw / 2 + 65, -ch / 2 + 158, cw / 2 - 65, 'rgba(11,11,13,0.16)', 3);

      drawWord(g, 'DEC 18 · POLICY POST', 0, -35, 50, age, {
        font: 'heavy',
        color: '#6B655C',
        mode: 'fade',
      });
      drawWord(g, 'Safety Announcement', 0, 88, 120, t - (tSafety - 0.35), {
        font: 'serif',
        italic: true,
        color: V2.ink,
        mode: 'rise',
      });

      // Red marker X slashing through the corporate announcement
      const xP = clamp((t - tFull) / 0.36);
      if (xP > 0) {
        drawMarkerUnderline(g, -cw * 0.42, -ch * 0.36, cw * 0.42, ch * 0.36, xP, { color: V2.rust, w: 22, passes: 1, seed: 2 });
        drawMarkerUnderline(g, cw * 0.42, -ch * 0.36, -cw * 0.42, ch * 0.36, clamp((xP - 0.3) / 0.7), { color: V2.rust, w: 22, passes: 1, seed: 5 });
      }
      g.restore();

      // FULL-SCALE (serif italic) + MASSIVE BACKLASH slam dead-center!
      const fullAge = t - tFull;
      if (fullAge >= 0) {
        drawWord(g, 'FULL-SCALE', W / 2, 330, 126, fullAge, {
          font: 'serif',
          italic: true,
          color: V2.cream,
          mode: 'slam',
          punch: 0.5,
          shadow: true,
        });
      }

      if (hitAge >= 0) {
        drawImpactRing(g, W / 2, 560, hitAge, 960, V2.rust);
        drawWord(g, 'BACKLASH', W / 2, 560, 248, hitAge, {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.75,
          shake: 20,
          glow: 'rgba(232,86,47,0.65)',
          glowBlur: 90,
          maxW: 1700,
        });

        drawMarkerUnderline(g, 240, 706, 1680, 694, clamp((hitAge - 0.16) / 0.42), {
          color: V2.cream,
          w: 16,
          seed: 15,
        });
      }
    });
  });
}
