// Section 3 ("03 THE BACKLASH") - Act 2-4 Beats 7-18 (21.30s - 56.05s)
// Backlash explosion, Real Clem Delangue live interview footage, Real Oliver Molander tweet,
// Real 2017 arXiv Transformer paper, Julien Chaumond's viral ladder sliced apart, and xDark handoff!
import { V2, f, clamp, lerp, easeOutCubic, easeOutQuart, prog, wt } from '/shared/v2_theme.js';
import {
  rr, cam, withCamera, sceneWindow, drawScene, drawWorld,
  drawTiltedFrame, drawPhoneFrame,
  drawWord, drawStamp, drawSticky, drawPolaroid, drawTape,
  drawMarkerCircle, drawMarkerUnderline, drawMarkerArrow, drawHighlight,
} from '/shared/v2_ui.js';
import {
  MAT, drawLogoClean, drawThumbtack, drawRedString, drawPinnedCard,
  drawMarkerSlash, drawClemPolaroid, getClemFrame, drawPillTag,
} from './ui.js';

// ============================================================================
// BEAT 7 (21.30s - 26.15s): "WITHIN HOURS" — EXPLOSIVE BACKLASH EVIDENCE BOARD
// ============================================================================
export function renderBeat7BacklashWeb(ctx, t, env, imgs) {
  const st = sceneWindow(t, 21.30, 26.15, { d: 0.38, axis: 'x', dir: 1 });
  if (!st) return;

  const tHours = wt(env, 'b05', 0, 21.43);
  const tLeaders = wt(env, 'b05', 2, 22.21);
  const tAI = wt(env, 'b05', 5, 23.51);
  const tCalled = wt(env, 'b05', 8, 24.32);

  const c = cam(t, 21.30, 26.15, { x: 960, y: 500, zoom: 1.11, rot: -0.6 }, { x: 960, y: 500, zoom: 1.0, rot: 0.3 });

  drawScene(ctx, env, 'b7', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Red yarn web radiating outward from central Anthropic node to industry leaders
      drawRedString(g, 960, 470, 350, 245, prog(t, tLeaders, 0.45), { sag: 32 });
      drawRedString(g, 960, 470, 1560, 245, prog(t, tAI - 0.15, 0.45), { sag: 32 });
      drawRedString(g, 960, 470, 395, 700, prog(t, tCalled - 0.25, 0.45), { sag: 28 });
      drawRedString(g, 960, 470, 1525, 695, prog(t, tCalled + 0.05, 0.45), { sag: 28 });

      // Central target card: ANTHROPIC
      drawPinnedCard(g, {
        cx: 960, cy: 505, w: 420, h: 200, rot: -1.5,
        age: t - 21.32, bg: '#111419', border: MAT.crimson, borderWidth: 5,
        pin: '#D7261E', pinY: 22, pinSize: 22,
      }, (cg) => {
        drawLogoClean(cg, 'anth-b7', imgs.anthropic, 0, 8, 320, 84, V2.cream);
      });

      // Top-left Polaroid: Tim Sweeney (cleanly cleared below WITHIN HOURS headline!)
      drawPolaroid(g, {
        img: imgs.timSweeney, cx: 315, cy: 405, w: 345, rot: -4.8,
        label: 'Tim Sweeney · Epic CEO', labelSize: 44, age: t - (tLeaders - 0.1), tape: true, fx: 0.5, fy: 0.22,
      });
      drawThumbtack(g, 315, 205, '#D7261E', 20, t - tLeaders);

      // Top-right Polaroid: Elon Musk (cleanly cleared below WITHIN HOURS headline!)
      drawPolaroid(g, {
        img: imgs.elonMusk, cx: 1605, cy: 400, w: 345, rot: 4.5,
        label: 'Elon Musk · xAI', labelSize: 44, age: t - (tAI - 0.22), tape: true, fx: 0.5, fy: 0.2,
      });
      drawThumbtack(g, 1605, 200, '#D7261E', 20, t - (tAI - 0.15));

      // Bottom-left real tweet card: Nathan Lambert
      if (t >= tCalled - 0.35) {
        const pIn = easeOutQuart(prog(t, tCalled - 0.35, 0.35));
        drawTiltedFrame(g, imgs.nathanTweet, {
          key: 'b7-nathan', cx: 345, cy: 775, w: 450, h: 270,
          yaw: 12, roll: 3.2, radius: 18, border: 'rgba(255,255,255,0.22)', borderWidth: 3,
          alpha: pIn, crop: { x: 0, y: 0, w: imgs.nathanTweet.width, h: imgs.nathanTweet.height * 0.60 },
        });
        drawThumbtack(g, 345, 650, '#D7261E', 18, t - (tCalled - 0.2));
      }

      // Bottom-right real tweet card: Elon Musk 2.2M tweet
      if (t >= tCalled - 0.05) {
        const pIn = easeOutQuart(prog(t, tCalled - 0.05, 0.35));
        drawTiltedFrame(g, imgs.elonTweet, {
          key: 'b7-elon', cx: 1575, cy: 775, w: 450, h: 270,
          yaw: -12, roll: -3.0, radius: 18, border: 'rgba(255,255,255,0.22)', borderWidth: 3,
          alpha: pIn, crop: { x: 0, y: 0, w: imgs.elonTweet.width, h: imgs.elonTweet.height * 0.60 },
        });
        drawThumbtack(g, 1575, 650, '#D7261E', 18, t - (tCalled + 0.05));
      }

      // Top giant headline: WITHIN HOURS (zero overlap with Polaroids!)
      drawWord(g, 'WITHIN HOURS', 960, 118, 134, t - tHours, {
        color: V2.cream, shadow: true, punch: 0.65,
      });
      drawMarkerUnderline(g, 610, 176, 1310, 170, prog(t, tHours + 0.22, 0.38), { color: MAT.rust, w: 13, seed: 71 });

      // Giant crimson stamp: CALLED OUT centered cleanly between the two bottom tweets
      drawStamp(g, {
        text: 'CALLED OUT', cx: 960, cy: 760, size: 96, rot: -5,
        color: MAT.crimson, age: t - (tCalled + 0.32),
      });
    });
  });
}

// ============================================================================
// BEAT 8 (26.15s - 29.35s): REAL CLEM DELANGUE LIVE INTERVIEW FOOTAGE +
// DIRECT CALLOUT TO SAM McCANDLISH
// ============================================================================
export function renderBeat8ClemFootage(ctx, t, env, imgs) {
  const st = sceneWindow(t, 26.15, 29.35, { d: 0.36, axis: 'x', dir: -1 });
  if (!st) return;

  const tClem = wt(env, 'b05', 13, 26.23);
  const tMcC = wt(env, 'b05', 19, 28.23);
  const c = cam(t, 26.15, 29.35, { x: 960, y: 500, zoom: 1.0, rot: 0.4 }, { x: 935, y: 495, zoom: 1.07, rot: -0.3 });

  drawScene(ctx, env, 'b8', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // HERO REAL FOOTAGE: Clem Delangue live interview (cropped cleanly to center panel!)
      const frameImg = getClemFrame(imgs.clemFrames, t - 26.15, 12);
      drawClemPolaroid(g, frameImg, imgs.huggingface, {
        cx: 605, cy: 500, w: 695, bottomPad: 118, rot: -2.2,
        label: 'Clem Delangue · Hugging Face CEO', labelSize: 50,
        age: t - (tClem - 0.12), t, videoZoom: 1.06,
      });

      // Right side: Pinned Polaroid of Sam McCandlish (appears at "told McCandlish directly")
      drawPolaroid(g, {
        img: imgs.samAvatar, cx: 1495, cy: 500, w: 445, rot: 3.4,
        label: 'Sam McCandlish', labelSize: 52,
        age: t - (tMcC - 0.38), tape: true, fx: 0.5, fy: 0.25,
      });
      drawThumbtack(g, 1495, 240, '#D7261E', 22, t - (tMcC - 0.28));

      // Bold animated crimson marker arrow pointing directly from Clem to McCandlish!
      drawMarkerArrow(g, 975, 495, 1245, 505, prog(t, tMcC - 0.08, 0.44), { color: MAT.crimson, w: 18, bend: -42 });

      // Sticky note cleanly separated between HF badge and Sam Polaroid
      drawSticky(g, {
        cx: 1175, cy: 255, w: 305, h: 170, rot: -4.2,
        lines: ['TOLD HIM', 'DIRECTLY'], size: 52, age: t - (tMcC + 0.15),
      });

      // Red yarn connecting Clem's HF badge to Sam's thumbtack
      drawRedString(g, 932, 148, 1495, 240, prog(t, tMcC - 0.15, 0.48), { sag: 38 });
    });
  });
}

// ============================================================================
// BEAT 9 (29.35s - 32.00s): CLEM DELANGUE PUSH-IN — GIANT "LESS SAFE" STAMP
// ============================================================================
export function renderBeat9LessSafe(ctx, t, env, imgs) {
  const st = sceneWindow(t, 29.35, 32.00, { d: 0.28, axis: 'x', dir: 1 });
  if (!st) return;

  const tRestrict = wt(env, 'b05', 22, 29.52);
  const tLessSafe = wt(env, 'b05', 27, 31.43);

  const shake = t >= tLessSafe && t < tLessSafe + 0.45 ? Math.sin(t * 92) * 18 * (1 - (t - tLessSafe) / 0.45) : 0;
  const c = cam(t, 29.35, 32.00, { x: 960 + shake, y: 500, zoom: 1.0, rot: -0.35 }, { x: 960 + shake, y: 495, zoom: 1.06, rot: 0.3 });

  drawScene(ctx, env, 'b9', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Clem live footage continues smoothly from exact frame offset (HUGE 66% frame!)
      const frameImg = getClemFrame(imgs.clemFrames, t - 26.15, 12);
      drawClemPolaroid(g, frameImg, imgs.huggingface, {
        cx: 595, cy: 495, w: 715, bottomPad: 112, rot: -1.6,
        label: 'Clem Delangue · Live Interview', labelSize: 50,
        age: 1, slam: 0, t, videoZoom: 1.12,
      });

      // Right column editorial tape-cards
      drawPinnedCard(g, {
        cx: 1385, cy: 265, w: 600, h: 210, rot: 2.0,
        age: t - (tRestrict - 0.1), bg: '#FAF7F0', stripeColor: MAT.crimson, stripeH: 18,
        pin: '#D7261E', pinY: 26, pinSize: 20,
      }, (cg) => {
        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(58, 900);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('RESTRICTING', 0, -24);
        cg.fillText('RESEARCH', 0, 44);
      });

      drawWord(g, 'MAKES THE WORLD', 1385, 470, 62, t - (tRestrict + 0.85), {
        font: 'serif', italic: true, color: V2.cream, shadow: true, mode: 'rise',
      });

      // GIANT weathered crimson LESS SAFE stamp cleanly framed with dramatic overlap
      drawStamp(g, {
        text: 'LESS SAFE', cx: 1275, cy: 675, size: 134, rot: -8,
        color: MAT.crimson, age: t - (tLessSafe - 0.06),
      });
    });
  });
}

// ============================================================================
// BEAT 10 (32.00s - 34.45s): "CONCENTRATING EXTREME POWER IN FEWER HANDS"
// ============================================================================
export function renderBeat10PowerConcentration(ctx, t, env, imgs) {
  const st = sceneWindow(t, 32.00, 34.45, { d: 0.34, axis: 'y', dir: -1 });
  if (!st) return;

  const tConc = wt(env, 'b05', 30, 32.08);
  const tPower = wt(env, 'b05', 31, 32.81);
  const tHands = wt(env, 'b05', 34, 33.67);

  const pPull = easeOutCubic(prog(t, tConc, 1.35));
  const c = cam(t, 32.00, 34.45, { x: 960, y: 495, zoom: 0.99, rot: 0.25 }, { x: 960, y: 495, zoom: 1.07, rot: -0.25 });

  drawScene(ctx, env, 'b10', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // 4 outer ecosystem cards pulled taut toward one central giant node via red yarn strings
      const outer = [
        { x0: 295, y0: 185, label: 'UNIVERSITIES' },
        { x0: 1625, y0: 190, label: 'OPEN LABS' },
        { x0: 315, y0: 595, label: 'STARTUPS' },
        { x0: 1605, y0: 595, label: 'COMMUNITY' },
      ];

      // Red yarn tightening inward
      outer.forEach((n, idx) => {
        const nx = lerp(n.x0, 960, pPull * 0.24);
        const ny = lerp(n.y0, 395, pPull * 0.24);
        drawRedString(g, nx, ny, 960, 395, prog(t, 32.02 + idx * 0.06, 0.35), { sag: (idx < 2 ? 16 : -16) * (1 - pPull), width: 8 });
      });

      // Outer dimming cards
      outer.forEach((n, idx) => {
        const nx = lerp(n.x0, 960, pPull * 0.24);
        const ny = lerp(n.y0, 395, pPull * 0.24);
        drawPinnedCard(g, {
          cx: nx, cy: ny, w: 360, h: 118, rot: idx % 2 === 0 ? -3 : 3,
          age: t - 32.0, alpha: lerp(0.95, 0.42, pPull),
          bg: '#E8E0CE', pin: '#D7261E', pinY: 18, pinSize: 16,
        }, (cg) => {
          cg.fillStyle = MAT.ink;
          cg.font = f.heavy(44, 900);
          cg.textAlign = 'center';
          cg.textBaseline = 'middle';
          cg.fillText(n.label, 0, 8);
        });
      });

      // Pulsing red danger halo around the central concentrated node
      const rPulse = 190 + pPull * 110;
      const rad = g.createRadialGradient(960, 395, 20, 960, 395, rPulse);
      rad.addColorStop(0, 'rgba(215,38,30,0.58)');
      rad.addColorStop(0.55, 'rgba(215,38,30,0.18)');
      rad.addColorStop(1, 'rgba(215,38,30,0)');
      g.fillStyle = rad;
      g.beginPath();
      g.arc(960, 395, rPulse, 0, Math.PI * 2);
      g.fill();

      // Central giant card inflating with concentrated power
      const scCenter = lerp(0.92, 1.10, pPull);
      g.save();
      g.translate(960, 395);
      g.scale(scCenter, scCenter);
      drawPinnedCard(g, {
        cx: 0, cy: 0, w: 500, h: 235, rot: -1.2,
        age: t - 32.0, bg: '#111419', border: MAT.crimson, borderWidth: 6,
        pin: '#D7261E', pinY: 26, pinSize: 24,
      }, (cg) => {
        drawLogoClean(cg, 'anth-b10', imgs.anthropic, 0, -24, 330, 80, V2.cream);
        cg.fillStyle = MAT.rust;
        cg.font = f.heavy(46, 900);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('FEWER HANDS', 0, 66);
      });
      g.restore();

      // Giant stacked headline cleanly positioned with zero card overlap and generous bottom clearance
      drawWord(g, 'EXTREME POWER', 960, 725, 134, t - (tPower - 0.08), {
        color: V2.cream, shadow: true, punch: 0.65,
      });
      drawWord(g, 'IN FEWER HANDS', 960, 838, 98, t - (tHands - 0.12), {
        font: 'serif', italic: true, color: MAT.rust, shadow: true, punch: 0.5,
      });
    });
  });
}

// ============================================================================
// BEAT 11 (34.45s - 38.15s): REAL OLIVER MOLANDER TWEET + AVATAR + RED UNDERLINE
// ============================================================================
export function renderBeat11OliverTweet(ctx, t, env, imgs) {
  const st = sceneWindow(t, 34.45, 38.15, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;

  const tOliver = wt(env, 'b05', 38, 35.18);
  const tPoint = wt(env, 'b05', 40, 36.00);
  const tIrony = wt(env, 'b05', 44, 37.17);

  const c = cam(t, 34.45, 38.15, { x: 960, y: 500, zoom: 1.0, rot: -0.35 }, { x: 978, y: 485, zoom: 1.06, rot: 0.25 });

  drawScene(ctx, env, 'b11', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // HUGE REAL OLIVER MOLANDER TWEET SCREENSHOT (60% of frame width, 3D tilted!)
      const tw = 1110;
      const th = Math.round(tw * (imgs.oliverTweet.height / imgs.oliverTweet.width));
      const frame = drawTiltedFrame(g, imgs.oliverTweet, {
        key: 'oliver-tweet-hero', cx: 1145, cy: 495, w: tw, h: th,
        yaw: -8.0, roll: 1.4, radius: 26, border: 'rgba(255,255,255,0.24)', borderWidth: 4,
      });

      // Masking tape strips pinning the tweet onto the cutting mat
      const tl = frame.pt(0.08, 0.02);
      const br = frame.pt(0.92, 0.98);
      drawTape(g, tl.x, tl.y, 200, 58, -26);
      drawTape(g, br.x, br.y, 200, 58, -24);

      // Animated bold red marker underline right under "Google open sourcing the transformers" & "papers."
      const u1a = frame.pt(0.285, 0.312);
      const u1b = frame.pt(0.965, 0.312);
      drawMarkerUnderline(g, u1a.x, u1a.y, u1b.x, u1b.y, prog(t, tPoint - 0.1, 0.65), { color: MAT.crimson, w: 14, passes: 2, seed: 11 });

      const u2a = frame.pt(0.155, 0.388);
      const u2b = frame.pt(0.295, 0.388);
      drawMarkerUnderline(g, u2a.x, u2a.y, u2b.x, u2b.y, prog(t, tPoint + 0.45, 0.32), { color: MAT.crimson, w: 14, passes: 1, seed: 12 });

      // Red marker circle hugging "for a patent gaining an LLM monopoly"
      const pPat = frame.pt(0.515, 0.585);
      drawMarkerCircle(g, pPat.x, pPat.y, 365, 48, prog(t, tIrony - 0.15, 0.55), { color: MAT.rust, w: 12, seed: 14 });

      // Left overlapping Polaroid of Oliver Molander + real X logo badge (100% inside safe frame!)
      drawPolaroid(g, {
        img: imgs.oliverAvatar, cx: 370, cy: 385, w: 395, rot: -4.8,
        label: 'Oliver Molander', labelSize: 50, age: t - (tOliver - 0.45), tape: true, fx: 0.5, fy: 0.3,
      });
      drawThumbtack(g, 370, 165, '#D7261E', 22, t - (tOliver - 0.35));

      // Real X SVG badge on Polaroid corner
      g.save();
      g.fillStyle = '#0B0B0D';
      g.beginPath();
      g.arc(530, 210, 42, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.28)';
      g.lineWidth = 3;
      g.stroke();
      drawLogoClean(g, 'x-oliver', imgs.xLogo, 530, 210, 46, 46, V2.cream);
      g.restore();

      // Red string from Oliver's pin to tweet top-left corner
      drawRedString(g, 370, 165, tl.x, tl.y + 18, prog(t, tOliver, 0.42), { sag: 28 });

      // Yellow sticky note slapping at "historical irony"
      drawSticky(g, {
        cx: 385, cy: 740, w: 380, h: 195, rot: 4.0,
        lines: ['HISTORICAL', 'IRONY'], size: 58, age: t - (tIrony - 0.1),
      });
    });
  });
}

// ============================================================================
// BEAT 12 (38.15s - 40.55s): "ANTHROPIC AND OPENAI WOULD NEVER HAVE EXISTED"
// ============================================================================
export function renderBeat12NeverExisted(ctx, t, env, imgs) {
  const st = sceneWindow(t, 38.15, 40.55, { d: 0.34, axis: 'y', dir: 1 });
  if (!st) return;

  const tAnth = wt(env, 'b05', 46, 38.17);
  const tOpenAI = wt(env, 'b05', 48, 38.89);
  const tNever = wt(env, 'b05', 50, 39.56);

  const shake = t >= tNever && t < tNever + 0.38 ? Math.sin(t * 88) * 14 * (1 - (t - tNever) / 0.38) : 0;
  const c = cam(t, 38.15, 40.55, { x: 960 + shake, y: 500, zoom: 1.0, rot: 0.3 }, { x: 960 + shake, y: 495, zoom: 1.09, rot: -0.35 });

  drawScene(ctx, env, 'b12', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Red yarn connecting both lab cards
      drawRedString(g, 525, 222, 1395, 222, prog(t, tOpenAI - 0.1, 0.42), { sag: 46 });

      // LEFT PINNED CARD: REAL ANTHROPIC LOGO
      drawPinnedCard(g, {
        cx: 525, cy: 445, w: 690, h: 455, rot: -2.4,
        age: t - (tAnth - 0.05), slam: 0.38,
        bg: '#FAF7F0', stripeColor: MAT.ink, stripeH: 18,
        tape: 'top', pin: '#D7261E', pinY: 36, pinSize: 22,
      }, (cg) => {
        drawLogoClean(cg, 'anth-b12', imgs.anthropic, 0, -28, 490, 128, MAT.ink);
        cg.fillStyle = '#4B5563';
        cg.font = f.heavy(46, 800);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('FOUNDED 2021', 0, 115);
      });

      // RIGHT PINNED CARD: REAL OPENAI LOGO
      drawPinnedCard(g, {
        cx: 1395, cy: 445, w: 690, h: 455, rot: 2.2,
        age: t - (tOpenAI - 0.12), slam: 0.40,
        bg: '#FAF7F0', stripeColor: MAT.ink, stripeH: 18,
        tape: 'top', pin: '#D7261E', pinY: 36, pinSize: 22,
      }, (cg) => {
        drawLogoClean(cg, 'openai-b12', imgs.openai, 0, -30, 390, 148, MAT.ink);
        cg.fillStyle = '#4B5563';
        cg.font = f.heavy(46, 800);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('BUILT ON TRANSFORMERS', 0, 115);
      });

      // Violent animated crimson X slashes through BOTH cards on "never have existed"!
      drawMarkerSlash(g, 235, 265, 815, 625, prog(t, tNever - 0.04, 0.25), { w: 28 });
      drawMarkerSlash(g, 815, 265, 235, 625, prog(t, tNever + 0.10, 0.25), { w: 28 });

      drawMarkerSlash(g, 1105, 265, 1685, 625, prog(t, tNever + 0.08, 0.25), { w: 28 });
      drawMarkerSlash(g, 1685, 265, 1105, 625, prog(t, tNever + 0.22, 0.25), { w: 28 });

      // Giant kinetic punch bottom text
      drawWord(g, 'NEVER EXISTED', 960, 825, 178, t - (tNever - 0.04), {
        color: V2.cream, shadow: true, glow: 'rgba(215,38,30,0.45)', glowBlur: 55, punch: 0.65,
      });
    });
  });
}

// ============================================================================
// BEAT 13 (40.55s - 43.15s): "IF GOOGLE HAD PATENTED OR LOCKED DOWN..."
// ============================================================================
export function renderBeat13GooglePatent(ctx, t, env, imgs) {
  const st = sceneWindow(t, 40.55, 43.15, { d: 0.34, axis: 'x', dir: -1 });
  if (!st) return;

  const tGoogle = wt(env, 'b05', 54, 40.67);
  const tPatent = wt(env, 'b05', 57, 41.86);
  const tLocked = wt(env, 'b05', 59, 42.47);
  const c = cam(t, 40.55, 43.15, { x: 960, y: 500, zoom: 1.0, rot: -0.4 }, { x: 960, y: 495, zoom: 1.09, rot: 0.35 });

  drawScene(ctx, env, 'b13', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Left huge pinned white archival card with REAL FULL-COLOR GOOGLE LOGO
      drawPinnedCard(g, {
        cx: 585, cy: 480, w: 720, h: 520, rot: -2.6,
        age: t - (tGoogle - 0.12), slam: 0.36,
        bg: '#FFFFFF', stripeColor: '#4285F4', stripeH: 18,
        tape: 'corners', pin: '#D7261E', pinY: 36, pinSize: 24,
      }, (cg) => {
        drawLogoClean(cg, 'google-b13', imgs.google, 0, -45, 460, 175, null);
        cg.fillStyle = '#374151';
        cg.font = f.heavy(48, 800);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('GOOGLE RESEARCH · 2017', 0, 130);
      });

      // Giant tilted yellow sticky note: IF GOOGLE HAD PATENTED IT
      drawSticky(g, {
        cx: 1385, cy: 365, w: 580, h: 350, rot: 3.4,
        lines: ['IF GOOGLE HAD', 'PATENTED IT'], size: 72, age: t - (tPatent - 0.45),
      });

      // Red marker arrow from Google card to the sticky note
      drawMarkerArrow(g, 920, 445, 1095, 385, prog(t, tPatent - 0.18, 0.38), { color: MAT.crimson, w: 16, bend: -35 });

      // Heavy crimson stamp slamming cleanly inside right safe margin at "locked down"
      drawStamp(g, {
        text: 'LOCKED DOWN', cx: 1335, cy: 720, size: 84, rot: -5,
        color: MAT.crimson, age: t - (tLocked - 0.08),
      });
    });
  });
}

// ============================================================================
// BEAT 14 (43.15s - 46.25s): HUGE REAL 2017 ARXIV TRANSFORMER PAPER +
// RED STRING TO GOOGLE, OPENAI, AND ANTHROPIC
// ============================================================================
export function renderBeat14ArxivPaper(ctx, t, env, imgs) {
  const st = sceneWindow(t, 43.15, 46.25, { d: 0.38, axis: 'x', dir: 1 });
  if (!st) return;

  const t2017 = wt(env, 'b05', 62, 43.28);
  const tTrans = wt(env, 'b05', 63, 43.53);
  const tOpenly = wt(env, 'b05', 67, 45.02);

  // Camera pushes tightly into "Attention Is All You Need" while keeping all 3 real logo cards framed!
  const c = cam(t, 43.15, 46.25, { x: 960, y: 495, zoom: 1.0, rot: 0.25 }, { x: 935, y: 480, zoom: 1.06, rot: -0.25 });

  drawScene(ctx, env, 'b14', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // HUGE REAL 2017 ARXIV PAPER (65% of frame, cropped cleanly to header + title + abstract!)
      const frame = drawTiltedFrame(g, imgs.arxivPaper, {
        key: 'arxiv-2017-hero', cx: 640, cy: 495, w: 1060, h: 650,
        yaw: 6.0, roll: -1.2, radius: 14, border: 'rgba(17,19,24,0.22)', borderWidth: 4,
        crop: { x: 0, y: 0, w: 1960, h: 1120 },
      });

      // Tape strips pinning the archival arXiv printout onto the cutting mat
      const tl = frame.pt(0.08, 0.02);
      const tr = frame.pt(0.92, 0.02);
      const bl = frame.pt(0.10, 0.98);
      drawTape(g, tl.x, tl.y, 195, 54, -24);
      drawTape(g, tr.x, tr.y, 195, 54, 22);
      drawTape(g, bl.x, bl.y, 185, 52, 20);

      // Exact screen-projected coordinates of "Attention Is All You Need" inside the cropped arXiv image
      const pTitleL = frame.pt(0.015, 0.252);
      const pTitleR = frame.pt(0.325, 0.252);
      const pTitleC = frame.pt(0.172, 0.222);

      // Bold animated crimson marker circle + underline around "Attention Is All You Need"
      drawMarkerUnderline(g, pTitleL.x, pTitleL.y, pTitleR.x, pTitleR.y, prog(t, tTrans - 0.08, 0.45), { color: MAT.crimson, w: 13, passes: 2, seed: 88 });
      drawMarkerCircle(g, pTitleC.x, pTitleC.y, 205, 50, prog(t, tTrans + 0.18, 0.55), { color: MAT.crimson, w: 12, seed: 89 });

      // Red pin on the paper's title edge -> red strings connecting to Google, OpenAI, and Anthropic!
      const pPaperPin = frame.pt(0.94, 0.24);
      drawThumbtack(g, pPaperPin.x, pPaperPin.y, '#D7261E', 22, t - t2017);

      const nodes = [
        { cx: 1515, cy: 235, logo: imgs.google, key: 'g-14', tint: null, at: 43.72, rot: 2.0 },
        { cx: 1530, cy: 490, logo: imgs.openai, key: 'o-14', tint: MAT.ink, at: 44.18, rot: -1.6 },
        { cx: 1515, cy: 745, logo: imgs.anthropic, key: 'a-14', tint: MAT.ink, at: 44.62, rot: 2.2 },
      ];

      nodes.forEach((n, idx) => {
        drawRedString(g, pPaperPin.x, pPaperPin.y, n.cx - 160, n.cy, prog(t, n.at - 0.15, 0.45), { sag: (idx - 1) * 24, width: 7.5 });
      });

      nodes.forEach((n) => {
        drawPinnedCard(g, {
          cx: n.cx, cy: n.cy, w: 360, h: 175, rot: n.rot,
          age: t - n.at, slam: 0.36, bg: '#FFFFFF',
          pin: '#D7261E', pinX: -150, pinY: 88, pinSize: 18,
        }, (cg) => {
          drawLogoClean(cg, n.key, n.logo, 10, 2, 255, 86, n.tint);
        });
      });

      // Emerald stamp: PUBLISHED OPENLY cleanly positioned inside paper footer
      drawStamp(g, {
        text: 'PUBLISHED OPENLY', cx: 815, cy: 720, size: 70, rot: -4.5,
        color: '#16A34A', age: t - (tOpenly - 0.08),
      });
    });
  });
}

// ============================================================================
// BEAT 15 (46.25s - 50.45s): JULIEN CHAUMOND & HUGGING FACE — VIRAL CARTOON
// ============================================================================
export function renderBeat15JulienIntro(ctx, t, env, imgs) {
  const st = sceneWindow(t, 46.25, 50.45, { d: 0.36, axis: 'y', dir: -1 });
  if (!st) return;

  const tHF = wt(env, 'b05', 70, 46.33);
  const tJulien = wt(env, 'b05', 73, 47.57);
  const tViral = wt(env, 'b05', 80, 49.87);
  const c = cam(t, 46.25, 50.45, { x: 960, y: 500, zoom: 1.0, rot: -0.4 }, { x: 960, y: 495, zoom: 1.08, rot: 0.3 });

  drawScene(ctx, env, 'b15', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Left pinned Hugging Face co-founder dossier card
      drawPinnedCard(g, {
        cx: 530, cy: 485, w: 720, h: 610, rot: -2.2,
        age: t - (tHF - 0.1), slam: 0.36,
        bg: '#FAF7F0', stripeColor: '#FFD21E', stripeH: 22,
        tape: 'corners', pin: '#D7261E', pinY: 36, pinSize: 24,
      }, (cg) => {
        drawLogoClean(cg, 'hf-b15', imgs.huggingface, 0, -135, 200, 200, null);
        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(64, 900);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('JULIEN CHAUMOND', 0, 35);

        cg.fillStyle = '#4B5563';
        cg.font = f.hand(54);
        cg.fillText('Hugging Face Co-Founder & CTO', 0, 128);
      });

      // Right side: Chalk blueprint sketch of ladder rising on cutting mat
      const pSketch = easeOutCubic(prog(t, tJulien + 0.15, 0.95));
      g.save();
      g.strokeStyle = 'rgba(244,239,230,0.45)';
      g.lineWidth = 10;
      g.lineCap = 'round';
      const lx1 = 1235, lx2 = 1595, yBot = 825, yTop = lerp(825, 165, pSketch);
      g.beginPath();
      g.moveTo(lx1, yBot); g.lineTo(lx1, yTop);
      g.moveTo(lx2, yBot); g.lineTo(lx2, yTop);
      g.stroke();
      for (let i = 0; i < 4; i++) {
        const ry = 715 - i * 145;
        if (ry >= yTop + 10) {
          g.beginPath();
          g.moveTo(lx1 - 12, ry);
          g.lineTo(lx2 + 12, ry);
          g.stroke();
        }
      }
      g.restore();

      // Sticky note slapping onto the ladder blueprint
      drawSticky(g, {
        cx: 1415, cy: 365, w: 465, h: 255, rot: 4.2,
        lines: ['PULLING UP', 'THE LADDER'], size: 68, age: t - (tJulien + 0.65),
      });

      // Giant punch phrase cleanly inside right safe margin on "viral cartoon"
      drawWord(g, 'VIRAL CARTOON', 1355, 720, 98, t - (tViral - 0.25), {
        color: V2.cream, shadow: true, glow: 'rgba(232,86,47,0.38)', glowBlur: 48, punch: 0.6,
      });
      drawMarkerUnderline(g, 1005, 782, 1705, 777, prog(t, tViral, 0.38), { color: MAT.rust, w: 13, seed: 51 });
    });
  });
}

// ============================================================================
// BEAT 16 (50.45s - 52.85s): ANTHROPIC AT THE SUMMIT — SAWING OFF THE LADDER
// ============================================================================
export function renderBeat16SawingLadder(ctx, t, env, imgs) {
  const st = sceneWindow(t, 50.45, 52.85, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;

  const tAnth = wt(env, 'b05', 83, 51.00);
  const tSaw = wt(env, 'b05', 84, 51.52);
  const tLadder = wt(env, 'b05', 87, 52.17);

  const shake = t >= tSaw && t < tSaw + 0.55 ? Math.sin(t * 96) * 14 * (1 - (t - tSaw) / 0.55) : 0;
  const c = cam(t, 50.45, 52.85, { x: 960 + shake, y: 500, zoom: 1.0, rot: 0.3 }, { x: 960 + shake, y: 495, zoom: 1.08, rot: -0.35 });

  drawScene(ctx, env, 'b16', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Tall physical vertical wooden/cream ladder rails on cutting mat
      const railL = 620, railR = 1300;
      g.save();
      g.shadowColor = 'rgba(0,0,0,0.65)';
      g.shadowBlur = 35;
      g.shadowOffsetY = 18;
      g.fillStyle = '#E5D3B3';
      rr(g, railL - 18, 95, 36, 825, 10); g.fill();
      rr(g, railR - 18, 95, 36, 825, 10); g.fill();
      g.restore();

      // Top summit rung card: ANTHROPIC + CLAUDE perched safely at the top!
      drawPinnedCard(g, {
        cx: 960, cy: 205, w: 790, h: 195, rot: -0.8,
        age: t - (tAnth - 0.45), bg: '#111419', border: MAT.emeraldNeon, borderWidth: 5,
        pin: '#16A34A', pinY: 22, pinSize: 22,
      }, (cg) => {
        drawLogoClean(cg, 'claude-b16', imgs.claude, -255, 4, 100, 100, null);
        drawLogoClean(cg, 'anth-b16', imgs.anthropic, 68, 4, 430, 96, V2.cream);
      });

      // Lower ladder rungs (previewing the open-source foundation below)
      const lowerRungs = [
        { y: 535, label: 'OPEN RESEARCH', sz: 52 },
        { y: 745, label: 'PYTORCH · TRANSFORMERS', sz: 46 },
      ];
      lowerRungs.forEach((rg, idx) => {
        drawPinnedCard(g, {
          cx: 960, cy: rg.y, w: 740, h: 145, rot: idx === 0 ? 1.0 : -1.0,
          age: t - (50.55 + idx * 0.14), bg: '#F4EFE6', stripeColor: MAT.rust, stripeH: 14,
          pin: '#D7261E', pinY: 20, pinSize: 18,
        }, (cg) => {
          cg.fillStyle = MAT.ink;
          cg.font = f.heavy(rg.sz, 900);
          cg.textAlign = 'center';
          cg.textBaseline = 'middle';
          cg.fillText(rg.label, 0, 8);
        });
      });

      // Aggressive animated crimson marker saw-cuts slicing right across the rails beneath Anthropic!
      const pSaw1 = prog(t, tSaw - 0.06, 0.36);
      const pSaw2 = prog(t, tSaw + 0.18, 0.36);
      drawMarkerSlash(g, 430, 365, 1490, 395, pSaw1, { w: 30, bendY: -22 });
      drawMarkerSlash(g, 1480, 410, 440, 380, pSaw2, { w: 22, bendY: 16 });

      // Side stacked kinetic punch phrases (100% inside safe left/right margins!)
      drawWord(g, 'SAWING', 345, 485, 84, t - (tSaw - 0.06), {
        color: MAT.crimson, shadow: true, rot: -5, punch: 0.6,
      });
      drawWord(g, 'OFF', 345, 575, 84, t - (tSaw + 0.05), {
        color: MAT.crimson, shadow: true, rot: -5, punch: 0.55,
      });
      drawWord(g, 'THE', 1575, 485, 84, t - (tLadder - 0.1), {
        color: V2.cream, shadow: true, rot: 4, punch: 0.6,
      });
      drawWord(g, 'LADDER', 1575, 575, 84, t - (tLadder - 0.02), {
        color: V2.cream, shadow: true, rot: 4, punch: 0.55,
      });
    });
  });
}

// ============================================================================
// BEAT 17 (52.85s - 55.25s): THREE PINNED RUNGS SLICED APART —
// REAL HUGGING FACE, PYTORCH, AND 2017 TRANSFORMER PAPER CARDS
// ============================================================================
export function renderBeat17SlicedRungs(ctx, t, env, imgs) {
  const st = sceneWindow(t, 52.85, 55.25, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;

  const tOpenRes = wt(env, 'b05', 90, 52.93);
  const tPyTorch = wt(env, 'b05', 92, 53.76);
  const tTransPaper = wt(env, 'b05', 95, 54.69);
  const tSlash = 54.78;

  const pSplit = easeOutQuart(prog(t, tSlash, 0.42));
  const shake = t >= tSlash && t < tSlash + 0.40 ? Math.sin(t * 95) * 18 * (1 - (t - tSlash) / 0.40) : 0;
  const c = cam(t, 52.85, 55.25, { x: 960 + shake, y: 495, zoom: 1.0, rot: -0.35 }, { x: 960 + shake, y: 495, zoom: 1.08, rot: 0.35 });

  drawScene(ctx, env, 'b17', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Vertical ladder rails on cutting mat (splitting apart on the crimson slash!)
      const splitOffset = pSplit * 44;
      g.save();
      g.fillStyle = '#E5D3B3';
      rr(g, 385 - splitOffset, 75, 34, 845, 8); g.fill();
      rr(g, 1500 + splitOffset, 75, 34, 845, 8); g.fill();
      g.restore();

      // RUNG 1: OPEN RESEARCH (real Hugging Face logo)
      drawPinnedCard(g, {
        cx: 960 - splitOffset * 0.55, cy: 205 + splitOffset * 0.16, w: 1210, h: 192, rot: -0.9 - pSplit * 2.2,
        age: t - (tOpenRes - 0.12), slam: 0.38,
        bg: '#FAF7F0', stripeColor: '#FFD21E', stripeH: 16,
        tape: 'corners', pin: '#D7261E', pinY: 26, pinSize: 20,
      }, (cg) => {
        drawLogoClean(cg, 'hf-rung', imgs.huggingface, -425, 6, 128, 128, null);
        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(84, 900);
        cg.textAlign = 'left';
        cg.textBaseline = 'middle';
        cg.fillText('OPEN RESEARCH', -315, 8);
      });

      // RUNG 2: PYTORCH (real PyTorch SVG logo)
      drawPinnedCard(g, {
        cx: 960 + splitOffset * 0.65, cy: 465 + splitOffset * 0.36, w: 1210, h: 192, rot: 0.8 + pSplit * 2.5,
        age: t - (tPyTorch - 0.18), slam: 0.40,
        bg: '#FAF7F0', stripeColor: '#EE4C2C', stripeH: 16,
        tape: 'corners', pin: '#D7261E', pinY: 26, pinSize: 20,
      }, (cg) => {
        drawLogoClean(cg, 'pytorch-rung', imgs.pytorch, -425, 4, 124, 124, null);
        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(90, 900);
        cg.textAlign = 'left';
        cg.textBaseline = 'middle';
        cg.fillText('PYTORCH', -315, 8);
      });

      // RUNG 3: 2017 TRANSFORMER PAPER (real arXiv thumbnail + real Google SVG logo — generous padding!)
      drawPinnedCard(g, {
        cx: 960 - splitOffset * 0.7, cy: 725 + splitOffset * 0.52, w: 1210, h: 198, rot: -0.7 - pSplit * 2.6,
        age: t - (tTransPaper - 0.35), slam: 0.42,
        bg: '#FAF7F0', stripeColor: '#4285F4', stripeH: 16,
        tape: 'corners', pin: '#D7261E', pinY: 26, pinSize: 20,
      }, (cg) => {
        // Real arXiv paper mini-printout thumbnail on left of rung
        cg.save();
        rr(cg, -545, -68, 190, 140, 8);
        cg.clip();
        cg.drawImage(imgs.arxivPaper, 0, 0, 1400, 980, -545, -68, 190, 140);
        cg.restore();
        cg.strokeStyle = 'rgba(17,19,24,0.22)';
        cg.lineWidth = 3;
        rr(cg, -545, -68, 190, 140, 8);
        cg.stroke();

        // Real Google logo + title (cleanly fitted inside card width!)
        drawLogoClean(cg, 'google-rung', imgs.google, -240, -32, 152, 54, null);
        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(58, 900);
        cg.textAlign = 'left';
        cg.textBaseline = 'middle';
        cg.fillText('2017 TRANSFORMER PAPER', -315, 36);
      });

      // MASSIVE BOLD CRIMSON MARKER SLASH tearing diagonally across all 3 rung cards!
      drawMarkerSlash(g, 330, 885, 1610, 95, prog(t, tSlash - 0.04, 0.34), { w: 42, color: '#E11D2E', bendY: -28 });
      drawMarkerSlash(g, 375, 905, 1635, 130, prog(t, tSlash + 0.08, 0.30), { w: 20, color: '#FF5A47', bendY: -18 });
    });
  });
}

// ============================================================================
// BEAT 18 (55.25s - 56.05s): AGGRESSIVE WHIP HANDOFF TO xDark PHONE FEED (SEC04)
// ============================================================================
export function renderBeat18HandoffXDark(ctx, t, env, imgs) {
  const st = sceneWindow(t, 55.25, null, { d: 0.38, axis: 'x', dir: 1 });
  if (!st) return;

  const W = env.width, H = env.height;
  const age = t - 55.25;
  const c = cam(t, 55.25, 56.05, { x: 985, y: 540, zoom: 1.01, rot: 1.0 }, { x: 960, y: 535, zoom: 1.04, rot: 0.15 });

  drawScene(ctx, env, 'b18-xdark', st, (g) => {
    // Full-bleed xDark world for seamless continuity straight into sec04 ("04 THE RECEIPTS")!
    drawWorld(g, W, H, 'xDark', t, { vig: 0.72, grain: 0.11 });

    withCamera(g, W, H, c, () => {
      // Subtle ambient real X logo glow on left side (generous left safe margin!)
      drawLogoClean(g, 'x-handoff-bg', imgs.xLogo, 495, 475, 290, 290, 'rgba(244,239,230,0.16)');
      drawPillTag(g, 'X  LIVE BACKLASH', 495, 360, {
        size: 46, bg: 'rgba(29,155,240,0.16)', border: '#1D9BF0', color: '#F4EFE6', rot: -1.5,
      });
      drawWord(g, 'THE RECEIPTS', 495, 505, 84, age - 0.12, {
        color: V2.cream, shadow: true, mode: 'rise',
      });
      drawWord(g, 'POUR IN...', 495, 610, 74, age - 0.22, {
        font: 'serif', italic: true, color: '#1D9BF0', shadow: true, mode: 'rise',
      });

      // Sleek 3D tilted dark X phone gliding in alive on the right side with real tweet feed!
      const phoneY = lerp(635, 520, easeOutQuart(clamp(age / 0.65)));
      drawPhoneFrame(g, 'handoff-x-phone', imgs.elonTweet, {
        cx: 1335, cy: phoneY, w: 615, h: 885, yaw: -11, roll: -2.4,
      });
    });
  });
}
