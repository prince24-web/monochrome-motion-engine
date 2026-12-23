// Section 1 Scenes (0.00s - 33.84s): "The December 18 Bombshell"
// Dekosophy-inspired dark editorial cinema: full-bleed ink black + rust-red light leaks,
// HUGE 3D-tilted real media (Opus 5.6 launch footage, Sam McCandlish 31M tweet, Anthropic Dec 18 blog,
// real portraits & logos), hand-made markers/stamps/tape/polaroids, 2.5-3.5s beat pacing, giant 160-280px type.
import { V2, f, clamp, lerp, easeOutCubic, easeOutQuart, easeOutBack, easeInOutCubic } from '/shared/v2_theme.js';
import {
  drawGlow, withCamera, cam, sceneWindow, drawScene,
  rr, makeCard, drawPerspective, drawTiltedFrame, drawPhoneFrame, drawTintedLogo,
  drawMarkerCircle, drawMarkerUnderline, drawMarkerArrow, drawHighlight,
  drawTape, drawStickyNote, drawPolaroid, drawStamp, drawWord, rollValue, drawRollingNumber,
} from '/shared/v2_ui.js';
import { getOpusFrame, drawCinemaUnderlay, drawBoldPadlock, drawModelHeroCard, drawImpactRing } from './ui.js';

// ============================================================================
// BEAT 1 (0.00 - 2.22s): "On December 18, 2026..." — Cold Open Date Slam
// ============================================================================
export function renderBeat1DateSlam(ctx, t, env, imgs) {
  const st = sceneWindow(t, 0.0, 2.22, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;

  drawScene(ctx, env, 'b1', st, (g) => {
    const c = cam(t, 0, 2.5, { x: 960, y: 540, zoom: 1.0, rot: -0.6 }, { x: 960, y: 540, zoom: 1.09, rot: 0.4 });
    withCamera(g, W, H, c, () => {
      // Live crimson macro texture from Opus 5.6 launch bleeding into ink black
      const fNum = 246 + Math.floor(t * 14);
      drawCinemaUnderlay(g, W, H, getOpusFrame(imgs.opusFrames, fNum), 0.28, 1.08 + t * 0.04);

      // Subtle architectural red horizon line already alive at t=0.00!
      const lineP = easeOutCubic(clamp((t + 0.15) / 0.75));
      g.save();
      g.fillStyle = V2.rust;
      g.globalAlpha = 0.85;
      g.fillRect(W / 2 - 580 * lineP, H * 0.535, 1160 * lineP, 6);
      g.restore();

      // Editorial eyebrow alive from frame 0
      drawWord(g, 'BREAKING POLICY UPDATE', W / 2, 222, 52, t + 0.25, {
        font: 'serif',
        italic: true,
        color: '#E6B8A6',
        mode: 'rise',
        alpha: 0.92,
      });

      // Real Anthropic emblem subtly glowing above date from t=0
      drawTintedLogo(g, 'anth-b1', imgs.anthropic, W / 2, 134, 68, V2.cream, clamp(0.65 + t * 0.35));

      // "DEC 18" slams on "December" (0.82s) — pre-charged outline alive from t=0
      const decAge = t < 0.82 ? -1 : t - 0.82;
      if (t < 0.82) {
        const p = easeOutCubic(clamp(t / 0.82));
        g.save();
        g.font = f.heavy(270, 900);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.strokeStyle = `rgba(244,239,230,${0.22 + 0.35 * p})`;
        g.lineWidth = 4;
        const sc = lerp(1.18, 1.02, p);
        g.translate(W / 2, 405);
        g.scale(sc, sc);
        g.strokeText('DEC 18', 0, 0);
        g.restore();
      } else {
        drawImpactRing(g, W / 2, 405, decAge, 740, V2.rust);
        drawWord(g, 'DEC 18', W / 2, 405, 278, decAge, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.55,
          shake: 14,
          shadow: true,
        });
      }

      // "2026" slams on "2026," (1.56s)
      const yrAge = t - 1.56;
      if (yrAge >= 0) {
        drawImpactRing(g, W / 2, 680, yrAge, 600, V2.cream);
        drawWord(g, '2026', W / 2, 680, 232, yrAge, {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.65,
          shake: 16,
          glow: 'rgba(232,86,47,0.55)',
          glowBlur: 75,
        });
      }

      // Hand-drawn cream marker underline sweeping cleanly under 2026 (finishes by 2.02s)
      const ulP = clamp((t - 1.62) / 0.38);
      drawMarkerUnderline(g, 665, 816, 1255, 804, ulP, { color: V2.cream, w: 14, seed: 3 });
    });
  });
}

// ============================================================================
// BEAT 2 (2.22 - 5.22s): "Anthropic published a policy post that triggered..."
// Huge 3D-tilted live Opus 5.6 crimson footage + real Anthropic & Claude logos
// ============================================================================
export function renderBeat2AnthropicPolicy(ctx, t, env, imgs) {
  const st = sceneWindow(t, 2.22, 5.22, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 2.22;

  drawScene(ctx, env, 'b2', st, (g) => {
    const c = cam(t, 2.22, 5.3, { x: 960, y: 540, zoom: 1.0, rot: 0.4 }, { x: 950, y: 530, zoom: 1.05, rot: -0.5 });
    withCamera(g, W, H, c, () => {
      // HUGE 3D-tilted live crimson launch footage filling left/center 64% of canvas
      const fNum = 252 + Math.floor(age * 16);
      const frameImg = getOpusFrame(imgs.opusFrames, fNum) || imgs.samTweet;
      const card = makeCard('b2-opus-live', frameImg, 1240, 720, {
        radius: 26,
        border: 'rgba(232,86,47,0.65)',
        borderWidth: 5,
      });
      const proj = drawPerspective(g, card, {
        cx: 745,
        cy: 525,
        w: 1170,
        h: 680,
        yaw: -11 + age * 1.2,
        roll: -1.8,
        shadowBlur: 110,
        shadowDy: 58,
      });

      // Masking tape anchoring top-right and bottom-left corners (clear of the Anthropic badge!)
      const tr = proj.pt(0.91, 0.01);
      const bl = proj.pt(0.08, 0.99);
      drawTape(g, tr.x, tr.y, 210, 62, 19);
      drawTape(g, bl.x, bl.y, 200, 60, 24);

      // Real Anthropic + Claude logos badge cleanly floating on upper-left
      const logoAge = t - 2.28;
      if (logoAge >= 0) {
        const p = easeOutBack(clamp(logoAge / 0.36));
        g.save();
        g.translate(390, 255);
        g.scale(p, p);
        g.shadowColor = 'rgba(0,0,0,0.78)';
        g.shadowBlur = 45;
        g.fillStyle = 'rgba(11,11,13,0.92)';
        rr(g, -270, -74, 580, 148, 26);
        g.fill();
        g.strokeStyle = 'rgba(244,239,230,0.24)';
        g.lineWidth = 3;
        g.stroke();
        g.restore();

        g.save();
        g.globalAlpha = clamp(logoAge / 0.2);
        drawTintedLogo(g, 'anth-b2', imgs.anthropic, 188, 255, 74, V2.cream);
        drawTintedLogo(g, 'claude-b2', imgs.claude, 296, 255, 74, '#E8562F');
        g.fillStyle = V2.cream;
        g.font = f.heavy(52, 900);
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillText('ANTHROPIC', 352, 257);
        g.restore();
      }

      // Giant right-anchored editorial title cleanly inside safe margins!
      const pubAge = t - 2.74;
      if (pubAge >= 0) {
        drawWord(g, 'POLICY', 1475, 425, 146, pubAge, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.45,
          shake: 10,
          shadow: true,
        });
      }

      const postAge = t - 3.46;
      if (postAge >= 0) {
        const hiP = clamp(postAge / 0.35);
        drawHighlight(g, 1485, 608, 465, 152, hiP, V2.rust, -2.5);
        drawWord(g, 'POST', 1485, 608, 168, postAge, {
          font: 'serif',
          italic: true,
          color: V2.ink,
          mode: 'slam',
          punch: 0.45,
          rot: -2,
        });
      }

      // At 4.48s ("triggered"), crimson shockwave + stamp punch
      const trigAge = t - 4.48;
      if (trigAge >= 0) {
        drawImpactRing(g, 745, 590, trigAge, 760, V2.rust);
        drawStamp(g, {
          text: 'TRIGGERED',
          cx: 745,
          cy: 590,
          size: 112,
          rot: -8,
          color: V2.rust,
          age: trigAge,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 3 (5.22 - 8.82s): "...one of the loudest developer revolts in recent AI history."
// Erupting collage of real X backlash tweets behind MASSIVE stacked revolt typography
// ============================================================================
export function renderBeat3RevoltCollage(ctx, t, env, imgs) {
  const st = sceneWindow(t, 5.22, 8.82, { d: 0.36, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 5.22;

  drawScene(ctx, env, 'b3', st, (g) => {
    const c = cam(t, 5.22, 8.9, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 960, y: 525, zoom: 1.06, rot: 0.6 });
    withCamera(g, W, H, c, () => {
      // Back layer: Real developer revolt tweets fanned dramatically in 3D depth
      const fanP = easeOutQuart(clamp(age / 0.65));

      const cards = [
        { key: 'b3-sam', img: imgs.samTweet, cx: 280 - (1 - fanP) * 260, cy: 360, w: 485, h: 555, yaw: -18, roll: -9 },
        { key: 'b3-nat', img: imgs.nathanTweet, cx: 1635 + (1 - fanP) * 260, cy: 325, w: 495, h: 555, yaw: 18, roll: 8 },
        { key: 'b3-ost', img: imgs.ostrisTweet, cx: 340 - (1 - fanP) * 200, cy: 785, w: 530, h: 420, yaw: -14, roll: 6 },
      ];
      for (const cd of cards) {
        if (!cd.img) continue;
        drawTiltedFrame(g, cd.img, {
          key: cd.key,
          cx: cd.cx,
          cy: cd.cy,
          w: cd.w,
          h: cd.h,
          yaw: cd.yaw,
          roll: cd.roll,
          radius: 24,
          border: 'rgba(232,86,47,0.45)',
          borderWidth: 3,
          alpha: 0.42,
          shadowBlur: 75,
        });
      }

      // Dramatic dark radial backdrop behind center typography for killer legibility
      drawGlow(g, W, H, 880, 495, 780, '11,11,13', 0.94);
      drawGlow(g, W, H, 880, 560, 620, '232,86,47', 0.28);

      // Slightly left-of-center anchor (850) so sticky note on bottom-right NEVER overlaps "REVOLT"!
      drawWord(g, 'LOUDEST', 865, 255, 174, t - 5.45, {
        font: 'serif',
        italic: true,
        color: V2.cream,
        mode: 'slam',
        punch: 0.45,
        rot: -2,
        shadow: true,
      });

      drawWord(g, 'DEVELOPER', 865, 442, 162, t - 6.18, {
        font: 'heavy',
        color: V2.cream,
        mode: 'slam',
        punch: 0.5,
        shake: 10,
        shadow: true,
      });

      const revAge = t - 6.80;
      if (revAge >= 0) {
        drawImpactRing(g, 865, 665, revAge, 820, V2.rust);
        drawWord(g, 'REVOLT', 865, 665, 252, revAge, {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.72,
          shake: 20,
          glow: 'rgba(232,86,47,0.62)',
          glowBlur: 85,
        });
      }

      // Cream double marker underline slashing cleanly under REVOLT
      const ulP = clamp((t - 7.05) / 0.5);
      drawMarkerUnderline(g, 370, 804, 1345, 792, ulP, { color: V2.cream, w: 16, seed: 11 });

      // Yellow sticky note cleanly tucked to the right of REVOLT with ZERO letter overlap!
      drawStickyNote(g, {
        cx: 1625,
        cy: 755,
        w: 335,
        h: 235,
        rot: -7,
        lines: ['in recent', 'AI history!'],
        size: 66,
        age: t - 7.45,
      });
    });
  });
}

// ============================================================================
// BEAT 4 (8.82 - 11.68s): "Co-founder Sam McCandlish announced on X..."
// Huge taped Polaroid of Sam (clean full-bleed face!) + real X phone frame + marker arrow
// ============================================================================
export function renderBeat4SamAnnounced(ctx, t, env, imgs) {
  const st = sceneWindow(t, 8.82, 11.68, { d: 0.36, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 8.82;

  drawScene(ctx, env, 'b4', st, (g) => {
    const c = cam(t, 8.82, 11.8, { x: 960, y: 540, zoom: 1.0, rot: 0.4 }, { x: 980, y: 530, zoom: 1.06, rot: -0.4 });
    withCamera(g, W, H, c, () => {
      // Role eyebrow above Polaroid (>= 48px)
      drawWord(g, 'ANTHROPIC CO-FOUNDER', 525, 132, 48, age, {
        font: 'heavy',
        color: V2.rust,
        mode: 'rise',
      });

      // HUGE taped Polaroid portrait of real Sam McCandlish (photoZoom: 1.24 eliminates circular avatar black corners!)
      drawPolaroid(g, {
        img: imgs.samAvatar,
        cx: 525,
        cy: 535,
        w: 530,
        rot: -5.2,
        label: 'Sam McCandlish',
        labelSize: 64,
        fx: 0.5,
        fy: 0.48,
        photoZoom: 1.48,
        age: t - 8.95,
        tape: true,
      });

      // Real X logo badge popping cleanly above the arrow at 10.65s ("announced on X")
      const xAge = t - 10.65;
      if (xAge >= 0) {
        const sc = easeOutBack(clamp(xAge / 0.32));
        g.save();
        g.translate(925, 290);
        g.scale(sc, sc);
        g.fillStyle = '#141418';
        g.shadowColor = 'rgba(232,86,47,0.55)';
        g.shadowBlur = 45;
        rr(g, -64, -64, 128, 128, 28);
        g.fill();
        g.strokeStyle = V2.rust;
        g.lineWidth = 4;
        g.stroke();
        g.restore();
        drawTintedLogo(g, 'x-b4', imgs.xLogo, 925, 290, 72, V2.cream, clamp(xAge / 0.15));
      }

      // Huge 3D-tilted X Phone Frame sliding up on right
      const phP = easeOutQuart(clamp((t - 9.35) / 0.65));
      const phoneY = lerp(1280, 520, phP);
      drawPhoneFrame(g, 'sam-tweet-b4', imgs.samTweet, {
        cx: 1355,
        cy: phoneY,
        w: 610,
        h: 875,
        yaw: 12,
        roll: 3.2,
        shadowBlur: 110,
        shadowDy: 62,
      });

      // Hand-drawn rust-red marker arrow curving cleanly BELOW the X badge from Sam's Polaroid to his tweet!
      const arrP = clamp((t - 10.25) / 0.55);
      drawMarkerArrow(g, 800, 560, 1028, 505, arrP, { color: V2.rust, w: 16, bend: 45 });
    });
  });
}

// ============================================================================
// BEAT 5 (11.68 - 14.68s): "...in a post that quickly passed 31 million views..."
// Giant tilted Sam tweet phone on LEFT + MASSIVE rolling 31M counter + red marker circles
// ============================================================================
export function renderBeat5Viral31M(ctx, t, env, imgs) {
  const st = sceneWindow(t, 11.68, 14.68, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 11.68;

  drawScene(ctx, env, 'b5', st, (g) => {
    const c = cam(t, 11.68, 14.75, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 985, y: 535, zoom: 1.07, rot: 0.4 });
    withCamera(g, W, H, c, () => {
      // Left: HUGE real Sam McCandlish tweet phone (85% of screen height!)
      const phone = drawPhoneFrame(g, 'sam-tweet-b5', imgs.samTweet, {
        cx: 585,
        cy: 520,
        w: 635,
        h: 910,
        yaw: -11,
        roll: -2.4,
        shadowBlur: 120,
        shadowDy: 64,
      });

      // Pin a bright red marker circle directly around the REAL "31M" view count at the bottom of the tweet!
      const receiptPt = phone.pt(0.75, 0.855);
      const smallCircleP = clamp((t - 13.40) / 0.45);
      drawMarkerCircle(g, receiptPt.x, receiptPt.y, 72, 34, smallCircleP, { color: V2.rust, w: 11, seed: 7 });

      // Right: GIANT rolling 31M counter!
      const val = rollValue(t, 11.95, 13.32, 31);
      const locked = t >= 13.23;
      const lockAge = Math.max(0, t - 13.23);

      drawWord(g, 'POST REACH ON X', 1375, 240, 48, age, {
        font: 'heavy',
        color: '#9C968B',
        mode: 'rise',
      });

      if (locked) {
        drawImpactRing(g, 1375, 470, lockAge, 680, V2.rust);
      }

      drawRollingNumber(g, val, 1375, 470, 285, {
        suffix: 'M',
        color: locked ? V2.rust : V2.cream,
        age: age + 0.3,
        mode: 'fade',
        glow: locked ? 'rgba(232,86,47,0.60)' : 'rgba(244,239,230,0.22)',
        glowBlur: locked ? 85 : 30,
        shake: locked ? 15 : 0,
      });

      // Animated cream marker circle drawn stroke-by-stroke cleanly around "31M"
      const bigCircleP = clamp((t - 13.52) / 0.58);
      drawMarkerCircle(g, 1375, 470, 345, 158, bigCircleP, { color: V2.cream, w: 15, seed: 21 });

      // "VIEWS" italic serif cleanly BELOW the marker circle (zero overlap!)
      drawWord(g, 'VIEWS', 1375, 742, 118, t - 13.15, {
        font: 'serif',
        italic: true,
        color: V2.cream,
        mode: 'rise',
      });

      // Hand-drawn arrow connecting the real 31M receipt on the tweet straight up to the giant 31M!
      const linkP = clamp((t - 13.78) / 0.50);
      drawMarkerArrow(g, receiptPt.x + 68, receiptPt.y - 12, 1105, 615, linkP, { color: V2.rust, w: 13, bend: 68 });
    });
  });
}

// ============================================================================
// BEAT 6 (14.68 - 19.32s): "...starting with their next Opus model, Claude will visibly block users..."
// REAL Opus 5.6 MRI brain-scan launch video filling 70% of screen + MASSIVE BLOCKED stamp!
// ============================================================================
export function renderBeat6OpusBlocked(ctx, t, env, imgs) {
  const st = sceneWindow(t, 14.68, 19.32, { d: 0.36, axis: 'y', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 14.68;

  drawScene(ctx, env, 'b6', st, (g) => {
    const c = cam(t, 14.68, 19.4, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 960, y: 530, zoom: 1.08, rot: 0.5 });
    withCamera(g, W, H, c, () => {
      // 14.68..16.95 -> "Opus 5.6 and Sonnet 5.6" brain scan (frames 312..372)
      // 16.95..19.32 -> "* Claude" brain scan reveal (frames 395..445)
      let fNum;
      if (t < 16.95) {
        const p = clamp((t - 14.68) / 2.27);
        fNum = Math.round(lerp(312, 372, p));
      } else {
        const p = clamp((t - 16.95) / 2.38);
        fNum = Math.round(lerp(395, 445, p));
      }
      const frameImg = getOpusFrame(imgs.opusFrames, fNum);

      // Clean eyebrow strictly ABOVE the cinema screen (zero overlap with tape!)
      drawWord(g, t < 16.95 ? 'NEXT OPUS MODEL' : 'CLAUDE SAFEGUARD', W / 2, 76, 48, age + 0.2, {
        font: 'heavy',
        color: t >= 18.15 ? V2.rust : V2.cream,
        mode: 'fade',
        shadow: true,
      });

      // HUGE 3D-tilted cinema screen showing real Opus 5.6 launch footage
      const card = makeCard('b6-opus-video', frameImg, 1480, 810, {
        radius: 26,
        border: t >= 18.15 ? 'rgba(232,86,47,0.95)' : 'rgba(244,239,230,0.22)',
        borderWidth: t >= 18.15 ? 8 : 4,
      });
      const proj = drawPerspective(g, card, {
        cx: 960,
        cy: 535,
        w: 1440,
        h: 790,
        yaw: -7 + age * 1.3,
        roll: -1.1,
        shadowBlur: 120,
        shadowDy: 66,
      });

      // Tape cleanly at top-right and bottom-left corners (far away from header!)
      const tr = proj.pt(0.92, 0.01);
      const bl = proj.pt(0.08, 0.99);
      drawTape(g, tr.x, tr.y, 220, 62, 18);
      drawTape(g, bl.x, bl.y, 210, 60, 22);

      // Crimson red warning wash + MASSIVE BLOCKED rubber stamp at 18.15s ("block")!
      const blkAge = t - 18.15;
      if (blkAge >= 0) {
        const flash = Math.max(0, 1 - blkAge / 0.35);
        g.save();
        g.fillStyle = `rgba(232,86,47,${0.28 * flash})`;
        g.fillRect(0, 0, W, H);
        g.restore();

        drawImpactRing(g, 960, 515, blkAge, 920, V2.rust);
        drawStamp(g, {
          text: 'BLOCKED',
          cx: 960,
          cy: 515,
          size: 184,
          rot: -9,
          color: V2.rust,
          age: blkAge,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 7 (19.32 - 23.34s): "...from doing large language model pretraining research."
// HUGE real Anthropic Dec 18 blog post capture + animated red marker underline & circle!
// ============================================================================
export function renderBeat7BlogCapture(ctx, t, env, imgs) {
  const st = sceneWindow(t, 19.32, 23.34, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 19.32;

  drawScene(ctx, env, 'b7', st, (g) => {
    // Gentle camera push-in keeping ALL left text 100% inside safe margins!
    const c = cam(t, 19.32, 23.4, { x: 960, y: 540, zoom: 1.0, rot: 0.3 }, { x: 970, y: 530, zoom: 1.05, rot: -0.3 });
    withCamera(g, W, H, c, () => {
      // HUGE 3D-tilted real Anthropic Dec 18 blog capture (tightly cropped to the crisp editorial column!)
      const doc = drawTiltedFrame(g, imgs.blogPost, {
        key: 'b7-anthropic-blog',
        cx: 1295,
        cy: 525,
        w: 1015,
        h: 800,
        cardW: 1140,
        cardH: 880,
        crop: { x: 640, y: 8, w: 1280, h: 980 },
        yaw: 11 - age * 0.9,
        roll: -1.8,
        radius: 22,
        bg: '#F7F5EE',
        border: 'rgba(232,86,47,0.55)',
        borderWidth: 5,
        shadowBlur: 115,
        shadowDy: 62,
      });

      // Masking tape strips holding the archival blog printout
      const tl = doc.pt(0.08, 0.01);
      const tr = doc.pt(0.92, 0.01);
      drawTape(g, tl.x, tl.y, 200, 58, -24);
      drawTape(g, tr.x, tr.y, 200, 58, 21);

      // Animated rust-red marker underline sweeping directly under "delayed our next major pretraining run"
      const p1 = doc.pt(0.24, 0.742);
      const p2 = doc.pt(0.76, 0.742);
      const ulP = clamp((t - 20.65) / 0.72);
      drawMarkerUnderline(g, p1.x, p1.y, p2.x, p2.y, ulP, { color: V2.rust, w: 14, seed: 9 });

      // Animated marker circle cleanly INSIDE the paper around "keeping a capability for ourselves"
      const topC = doc.pt(0.50, 0.135);
      drawMarkerCircle(g, topC.x, topC.y, 295, 48, clamp((t - 21.55) / 0.65), { color: V2.rust, w: 11, seed: 5 });

      // Left foreground editorial column — 100% clear of the blog paper edge AND left safe margin!
      drawWord(g, 'LLM', 115, 310, 148, t - 19.55, {
        font: 'heavy',
        color: V2.cream,
        mode: 'slam',
        punch: 0.45,
        align: 'left',
        shadow: true,
      });

      const preAge = t - 20.78;
      if (preAge >= 0) {
        drawHighlight(g, 376, 490, 540, 110, clamp(preAge / 0.35), V2.rust, -1.8);
        drawWord(g, 'PRETRAINING', 124, 490, 72, preAge, {
          font: 'heavy',
          color: V2.ink,
          mode: 'slam',
          punch: 0.4,
          align: 'left',
          rot: -1.8,
        });
      }

      drawWord(g, 'RESEARCH', 118, 650, 108, t - 21.52, {
        font: 'serif',
        italic: true,
        color: V2.cream,
        mode: 'rise',
        align: 'left',
        shadow: true,
      });

      // Source attribution in handwritten marker (>= 48px!)
      drawWord(g, 'anthropic.com · Dec 18', 124, 778, 48, age, {
        font: 'hand',
        color: '#E6B8A6',
        mode: 'fade',
        align: 'left',
      });
    });
  });
}

// ============================================================================
// BEAT 8 (23.34 - 29.42s): Rapid-fire 5 blocked areas + MASSIVE BLOCKED slam!
// ============================================================================
export function renderBeat8FiveBlocked(ctx, t, env) {
  const st = sceneWindow(t, 23.34, 29.42, { d: 0.34, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;

  const ITEMS = [
    { num: '01', top: '', main: 'TRAINING DATA', t0: 23.62, t1: 24.62, slash: 24.18, size: 178, rot: -2.2 },
    { num: '02', top: '', main: 'TOKENIZERS', t0: 24.62, t1: 25.44, slash: 25.05, size: 210, rot: 2.0 },
    { num: '03', top: 'MODEL', main: 'ARCHITECTURES', t0: 25.44, t1: 26.80, slash: 26.25, size: 168, rot: -1.8 },
    { num: '04', top: '', main: 'OPTIMIZERS', t0: 26.80, t1: 27.78, slash: 27.30, size: 214, rot: 2.2 },
    { num: '05', top: '', main: 'SCALING LAWS', t0: 27.78, t1: 28.92, slash: 28.35, size: 186, rot: -1.6 },
  ];

  drawScene(ctx, env, 'b8', st, (g) => {
    if (t < 23.62) {
      drawWord(g, 'ANY PROMPT', W / 2, 435, 168, t - 23.34, {
        font: 'heavy',
        color: V2.cream,
        mode: 'slam',
        punch: 0.4,
      });
      drawWord(g, 'INVOLVING...', W / 2, 600, 96, t - 23.40, {
        font: 'serif',
        italic: true,
        color: V2.rust,
        mode: 'rise',
      });
      return;
    }

    if (t < 28.92) {
      const active = ITEMS.find((it) => t >= it.t0 && t < it.t1) || ITEMS[ITEMS.length - 1];
      const itemAge = t - active.t0;
      const c = cam(t, active.t0, active.t1, { x: 960, y: 540, zoom: 1.0, rot: active.rot * 0.25 }, { x: 960, y: 540, zoom: 1.09, rot: -active.rot * 0.2 });

      withCamera(g, W, H, c, () => {
        g.save();
        g.font = f.heavy(480, 900);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = 'rgba(232,86,47,0.16)';
        g.fillText(active.num, W / 2, 505);
        g.restore();

        drawWord(g, `RESTRICTED  ${active.num} / 05`, W / 2, 235, 48, itemAge + 0.2, {
          font: 'heavy',
          color: V2.rust,
          mode: 'fade',
        });

        if (active.top) {
          drawWord(g, active.top, W / 2, 392, 86, itemAge, {
            font: 'serif',
            italic: true,
            color: '#E6B8A6',
            mode: 'slam',
            punch: 0.35,
          });
        }

        drawImpactRing(g, W / 2, active.top ? 555 : 515, itemAge, 640, V2.rust);
        const wDrawn = drawWord(g, active.main, W / 2, active.top ? 555 : 515, active.size, itemAge, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.62,
          shake: 14,
          rot: active.rot,
          maxW: 1680,
          shadow: true,
        });

        const slP = clamp((t - active.slash) / 0.24);
        const cy = active.top ? 555 : 515;
        drawMarkerUnderline(g, W / 2 - wDrawn * 0.54, cy + 20, W / 2 + wDrawn * 0.54, cy - 28, slP, {
          color: V2.rust,
          w: 22,
          seed: parseInt(active.num, 10) * 5,
          passes: 1,
        });
      });
      return;
    }

    // 28.92..29.42: ALL FIVE stacked & struck out behind a MASSIVE "BLOCKED" rubber stamp!
    const blkAge = t - 28.92;
    const c = cam(t, 28.92, 29.45, { x: 960, y: 540, zoom: 1.05 }, { x: 960, y: 540, zoom: 1.0 });
    withCamera(g, W, H, c, () => {
      const ys = [215, 350, 485, 620, 755];
      ITEMS.forEach((it, idx) => {
        drawWord(g, it.main, W / 2, ys[idx], 106, 1, {
          font: 'heavy',
          color: 'rgba(244,239,230,0.28)',
          mode: 'fade',
        });
        g.save();
        g.strokeStyle = 'rgba(232,86,47,0.48)';
        g.lineWidth = 10;
        g.beginPath();
        g.moveTo(300, ys[idx]);
        g.lineTo(1620, ys[idx]);
        g.stroke();
        g.restore();
      });

      drawImpactRing(g, W / 2, 485, blkAge, 950, V2.rust);
      drawStamp(g, {
        text: 'BLOCKED',
        cx: W / 2,
        cy: 485,
        size: 205,
        rot: -7,
        color: V2.rust,
        age: blkAge,
      });
    });
  });
}

// ============================================================================
// BEAT 9 (29.42 - 32.15s): "...and automatically downgraded to an older, weaker Claude model."
// Glowing Opus 5.6 hero card violently pushed down & replaced by dim Older Claude + DOWNGRADED stamp
// ============================================================================
export function renderBeat9Downgrade(ctx, t, env, imgs) {
  const st = sceneWindow(t, 29.42, 32.15, { d: 0.34, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;

  drawScene(ctx, env, 'b9', st, (g) => {
    const dropP = easeInOutCubic(clamp((t - 30.30) / 0.68));
    const impactAge = t - 30.92;
    const jolt = impactAge >= 0 && impactAge < 0.35 ? Math.sin(impactAge * 60) * 14 * (1 - impactAge / 0.35) : 0;

    const c = cam(t, 29.42, 32.2, { x: 960, y: 540, zoom: 1.0, rot: -0.3 }, { x: 960, y: 540 + jolt, zoom: 1.06, rot: 0.3 });
    withCamera(g, W, H, c, () => {
      const opusImg = getOpusFrame(imgs.opusFrames, 355);

      drawWord(g, dropP < 0.5 ? 'AUTOMATIC FALLBACK TRIGGERED' : 'REROUTED AUTOMATICALLY', W / 2, 128, 50, t - 29.45, {
        font: 'heavy',
        color: V2.rust,
        mode: 'fade',
      });

      // Glowing Opus 5.6 card — shoved violently downward off-screen!
      if (dropP < 0.99) {
        const opusY = lerp(515, 1460, dropP * dropP);
        const opusRot = lerp(-2.2, -16, dropP);
        drawModelHeroCard(g, {
          cx: 960,
          cy: opusY,
          w: 1120,
          h: 590,
          rot: opusRot,
          opusImg,
          claudeLogo: imgs.claude,
          title: 'CLAUDE OPUS 5.6',
          subtitle: 'Frontier pretraining capability',
          mode: 'opus',
          alpha: 1 - dropP * 0.85,
        });
      }

      // Big hand-drawn red downward arrow slashing across the swap
      const arrowP = clamp((t - 30.05) / 0.45);
      if (arrowP > 0 && dropP < 0.88) {
        drawMarkerArrow(g, 1600, 260, 1600, 740, arrowP, { color: V2.rust, w: 18, bend: 35 });
      }

      // Dim, desaturated OLDER CLAUDE card dropping heavily from above to replace Opus!
      if (dropP > 0.08) {
        const inP = easeOutQuart(clamp((dropP - 0.08) / 0.88));
        const oldY = lerp(-420, 535, inP);
        drawModelHeroCard(g, {
          cx: 960,
          cy: oldY,
          w: 1100,
          h: 580,
          rot: lerp(8, 1.6, inP),
          claudeLogo: imgs.claude,
          title: 'OLDER CLAUDE',
          subtitle: 'Earlier, weaker fallback model',
          mode: 'older',
          alpha: clamp(inP * 1.4),
        });
      }

      // DOWNGRADED rubber stamp cleanly in the UPPER zone of the card so OLDER CLAUDE text below is 100% readable!
      const stmpAge = t - 31.05;
      if (stmpAge >= 0) {
        drawImpactRing(g, 960, 425, stmpAge, 780, V2.rust);
        drawStamp(g, {
          text: 'DOWNGRADED',
          cx: 960,
          cy: 425,
          size: 118,
          rot: -6,
          color: V2.rust,
          age: stmpAge,
        });
      }

      // Yellow sticky note slapping onto right corner at 31.62s ("older, weaker")
      drawStickyNote(g, {
        cx: 1585,
        cy: 725,
        w: 340,
        h: 225,
        rot: 6,
        lines: ['older,', 'weaker!'],
        size: 72,
        age: t - 31.62,
      });
    });
  });
}

// ============================================================================
// BEAT 10 (32.15 - 33.84s): Closing Handoff to sec02 — Bold Vertical Split
// Glowing Rust-Red "INTERNAL" (Uncapped) vs Cold Locked Dim "PUBLIC" (Locked)
// ============================================================================
export function renderBeat10SplitHandoff(ctx, t, env, imgs) {
  const st = sceneWindow(t, 32.15, null, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 32.15;

  drawScene(ctx, env, 'b10', st, (g) => {
    const splitP = easeOutQuart(clamp(age / 0.55));
    const mid = W / 2;

    // Gentle living breathing zoom into the split so the final frame stays alive for sec02!
    const liveZoom = 1.0 + clamp(age / 1.7) * 0.03;
    withCamera(g, W, H, { x: mid, y: H / 2, zoom: liveZoom, rot: 0 }, () => {
      // --- LEFT HALF: INTERNAL (Glowing Obsidian + Rust-Red Light Leak + Crimson Macro Texture) ---
      g.save();
      g.beginPath();
      g.rect(0, 0, mid, H);
      g.clip();

      g.fillStyle = '#0D090A';
      g.fillRect(0, 0, mid, H);

      // Rich organic crimson macro footage (frames 255..280, NO background text clash!)
      const fNum = 256 + Math.floor(age * 14);
      drawCinemaUnderlay(g, mid, H, getOpusFrame(imgs.opusFrames, fNum), 0.30, 1.18);

      const pulse = 0.88 + 0.12 * Math.sin(t * 4.2);
      drawGlow(g, W, H, mid * 0.52, H * 0.40, 720, '232,86,47', 0.48 * pulse);

      // Real Anthropic + glowing Claude logos
      drawTintedLogo(g, 'anth-b10', imgs.anthropic, 415, 178, 76, V2.cream);
      drawTintedLogo(g, 'claude-b10', imgs.claude, 535, 178, 84, '#E8562F');

      // Giant INTERNAL typography
      drawWord(g, 'INTERNAL', 480, 365, 134, age, {
        font: 'heavy',
        color: V2.cream,
        mode: 'slam',
        punch: 0.35,
        shadow: true,
      });

      // Highlighted UNCAPPED badge
      const unAge = age - 0.18;
      if (unAge >= 0) {
        drawHighlight(g, 480, 515, 500, 108, clamp(unAge / 0.38), V2.rust, -1.8);
        drawWord(g, 'UNCAPPED', 480, 515, 74, unAge, {
          font: 'heavy',
          color: V2.ink,
          mode: 'slam',
          punch: 0.3,
          rot: -1.8,
        });
      }

      // Real Dario Amodei taped Polaroid cleanly ABOVE the chapter bar (bottom ~915, well clear of y=990!)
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
          age: age - 0.15,
          tape: true,
        });
      }

      // Handwritten editorial note right of Dario
      drawWord(g, 'full power →', 645, 760, 62, age - 0.3, {
        font: 'hand',
        color: '#F4C1AC',
        rot: -3,
        mode: 'rise',
      });

      g.restore();

      // --- RIGHT HALF: PUBLIC (Cold Desaturated Charcoal + Locked Padlock + LOCKED Stamp) ---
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

      drawWord(g, 'PUBLIC', 1440, 375, 134, age, {
        font: 'heavy',
        color: '#9A9B9F',
        mode: 'slam',
        punch: 0.35,
      });

      drawWord(g, 'Older · Restricted', 1440, 520, 62, age - 0.15, {
        font: 'serif',
        italic: true,
        color: '#76787F',
        mode: 'rise',
      });

      const lockAge = t - 32.88;
      if (lockAge >= 0) {
        drawImpactRing(g, 1440, 720, lockAge, 520, V2.rust);
        drawStamp(g, {
          text: 'LOCKED',
          cx: 1440,
          cy: 720,
          size: 120,
          rot: 6,
          color: V2.rust,
          age: lockAge,
        });
      }

      g.restore();

      // --- RAZOR-SHARP GLOWING VERTICAL SPLIT BLADE SLIDING DOWN CENTER ---
      const bladeH = H * splitP;
      g.save();
      g.shadowColor = 'rgba(232,86,47,0.95)';
      g.shadowBlur = 32;
      g.fillStyle = V2.rust;
      g.fillRect(mid - 5, 0, 10, bladeH);
      g.fillStyle = V2.cream;
      g.fillRect(mid - 1.5, 0, 3, bladeH);
      g.restore();
    });
  });
}
