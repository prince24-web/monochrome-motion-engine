// sec02 PART 2 (19.20 - 42.05s): Beats 7 to 12 (Narration segment b03, first two-thirds)
// Dario 60 Minutes rationale -> COMPUTE MULTIPLIERS -> SAME HARDWARE/10x STRONGER -> PUBLIC CLAUDE -> SHORTCUTS -> UNCONTROLLED
import {
  V2, f, clamp, lerp, easeOutCubic, easeOutQuart, easeOutBack, wt,
} from '/shared/v2_theme.js';
import {
  rr, makeCard, drawPerspective, drawTiltedFrame, drawTintedLogo,
  drawMarkerCircle, drawMarkerUnderline, drawMarkerArrow, drawHighlight,
  drawTape, drawStickyNote, drawStamp, drawWord, rollValue, drawRollingNumber,
  drawWorld, drawGlow, withCamera, cam, sceneWindow, drawScene,
} from '/shared/v2_ui.js';
import {
  getDarioFrame, drawImpactRing, drawBroadcastTag, drawHardwareChipCard, drawEditorialRule,
} from '/chunk/ui.js';

// ============================================================================
// BEAT 7 (19.20 - 22.90s): "Anthropic's stated reason comes down to what they call..."
// Back to warm Cream Paper! REAL 60 Minutes Dario Amodei footage Part 2 (frames 204..296) + STATED REASON
// ============================================================================
export function renderBeat7StatedReason(ctx, t, env, imgs) {
  const tStated = wt(env, 'b03', 1, 20.17);
  const tReason = wt(env, 'b03', 2, 20.66);
  const st = sceneWindow(t, 19.20, 22.90, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 19.20;

  drawScene(ctx, env, 's2-b7', st, (g) => {
    const c = cam(t, 19.20, 22.95, { x: 960, y: 540, zoom: 1.0, rot: 0.25 }, { x: 970, y: 534, zoom: 1.04, rot: -0.25 });
    withCamera(g, W, H, c, () => {
      // Left editorial column (100% clear of right video frame!)
      drawTintedLogo(g, 'b7-anth', imgs.anthropic, 158, 198, 76, V2.ink);
      drawWord(g, 'ANTHROPIC', 220, 198, 50, age, {
        font: 'heavy',
        color: V2.ink,
        mode: 'rise',
        align: 'left',
      });

      drawWord(g, 'STATED', 115, 392, 116, t - tStated, {
        font: 'serif',
        italic: true,
        color: V2.ink,
        mode: 'rise',
        align: 'left',
      });

      const rAge = t - tReason;
      if (rAge >= 0) {
        drawWord(g, 'REASON', 112, 526, 122, rAge, {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.55,
          align: 'left',
        });
        drawMarkerUnderline(g, 114, 606, 615, 598, clamp((rAge - 0.12) / 0.45), {
          color: V2.ink,
          w: 14,
          seed: 3,
        });
      }

      drawWord(g, '"for safety..."', 120, 735, 64, t - 21.35, {
        font: 'hand',
        color: '#635A50',
        mode: 'fade',
        align: 'left',
      });

      // Right: HUGE real 60 Minutes Dario Amodei footage Part 2 (frames 204..296)
      const fNum = Math.round(lerp(204, 296, clamp(age / 3.7)));
      const frameImg = getDarioFrame(imgs.darioFrames, fNum);
      const card = makeCard('b7-dario-clip2', frameImg, 1280, 720, {
        radius: 22,
        bg: '#0B0B0D',
        border: '#17171B',
        borderWidth: 10,
      });
      const proj = drawPerspective(g, card, {
        cx: 1290,
        cy: 525,
        w: 1030,
        h: 580,
        yaw: 10 - age * 0.9,
        roll: 1.8,
        shadowAlpha: 0.55,
        shadowBlur: 92,
        shadowDy: 46,
      });

      const tr = proj.pt(0.91, 0.01);
      const bl = proj.pt(0.09, 0.99);
      drawTape(g, tr.x, tr.y, 195, 54, 20);
      drawTape(g, bl.x, bl.y, 195, 54, 22);

      const tagPt = proj.pt(0.42, 0.02);
      drawBroadcastTag(g, tagPt.x, tagPt.y - 10, '60 MINUTES · CEO DARIO AMODEI', -2.0, age - 0.15);

      // Sweeping red marker arrow linking REASON -> Dario's interview
      drawMarkerArrow(g, 585, 685, 765, 585, clamp((t - 21.15) / 0.55), {
        color: V2.rust,
        w: 14,
        bend: 38,
      });
    });
  });
}

// ============================================================================
// BEAT 8 (22.90 - 26.85s): "...compute multipliers, which are software discoveries..."
// Giant COMPUTE MULTIPLIERS slam -> smooth push revealing real Anthropic Dec 18 blog cutout + red circle + yellow sticky!
// ============================================================================
export function renderBeat8ComputeMultipliers(ctx, t, env, imgs) {
  const tCompute = wt(env, 'b03', 9, 23.11);
  const tMult = wt(env, 'b03', 10, 23.67);
  const tSoft = wt(env, 'b03', 13, 25.36);
  const st = sceneWindow(t, 22.90, 26.85, { d: 0.34, axis: 'y', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 22.90;

  drawScene(ctx, env, 's2-b8', st, (g) => {
    // 22.90..24.85: Poster-scale COMPUTE MULTIPLIERS; 24.85..26.85: Shift up smoothly as REAL blog receipt slides up!
    const revealP = easeOutQuart(clamp((t - 24.75) / 0.58));
    const c = cam(t, 22.90, 26.9, { x: 960, y: 540, zoom: 1.0, rot: -0.35 }, { x: 960, y: 530, zoom: 1.05, rot: 0.3 });

    withCamera(g, W, H, c, () => {
      // Subtle giant watermark "×" behind on paper
      g.save();
      g.font = f.heavy(660, 900);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = 'rgba(232,86,47,0.08)';
      g.fillText('×', W / 2, lerp(510, 280, revealP));
      g.restore();

      // COMPUTE + MULTIPLIERS hero typography lifting smoothly to header when real blog cutout enters
      const titleY1 = lerp(375, 165, revealP);
      const titleY2 = lerp(575, 292, revealP);
      const titleScale = lerp(1.0, 0.56, revealP);

      g.save();
      g.translate(W / 2, titleY1);
      g.scale(titleScale, titleScale);
      drawWord(g, 'COMPUTE', 0, 0, 212, t - tCompute, {
        font: 'heavy',
        color: V2.ink,
        mode: 'slam',
        punch: 0.58,
      });
      g.restore();

      const mAge = t - tMult;
      if (mAge >= 0) {
        if (revealP < 0.25) drawImpactRing(g, W / 2, titleY2, mAge, 780, V2.rust);
        g.save();
        g.translate(W / 2, titleY2);
        g.scale(titleScale, titleScale);
        drawWord(g, 'MULTIPLIERS', 0, 0, 198, mAge, {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.68,
          shake: 14,
        });
        g.restore();
      }

      if (revealP < 0.5) {
        g.save();
        g.globalAlpha = 1 - revealP * 2;
        drawMarkerUnderline(g, 285, 705, 1635, 692, clamp((t - 23.95) / 0.45), {
          color: V2.ink,
          w: 18,
          seed: 10,
        });
        g.restore();
      }

      // REAL Anthropic Dec 18 blog Paragraph 2 cutout rising HUGE at 24.75s!
      if (revealP > 0.01) {
        const docY = lerp(1320, 625, revealP);
        const doc = drawTiltedFrame(g, imgs.blogPost, {
          key: 'b8-blog-para2',
          cx: 855,
          cy: docY,
          w: 1180,
          h: 455,
          cardW: 1280,
          cardH: 495,
          crop: { x: 660, y: 285, w: 1220, h: 290 },
          yaw: -6,
          roll: -1.4,
          radius: 18,
          bg: '#F7F5EE',
          border: 'rgba(11,11,13,0.18)',
          borderWidth: 4,
          shadowAlpha: 0.46,
          shadowBlur: 78,
          shadowDy: 40,
        });

        const tl = doc.pt(0.08, 0.01);
        const tr = doc.pt(0.92, 0.01);
        drawTape(g, tl.x, tl.y, 190, 54, -18);
        drawTape(g, tr.x, tr.y, 190, 54, 19);

        // Animated red marker circle directly around "compute multiplier" in Paragraph 2!
        const cmPt = doc.pt(0.80, 0.33);
        drawMarkerCircle(g, cmPt.x, cmPt.y, 180, 40, clamp((t - 25.15) / 0.55), {
          color: V2.rust,
          w: 12,
          seed: 22,
        });

        // Yellow sticky note slapping onto right edge on "software discoveries" (25.36s)
        drawStickyNote(g, {
          cx: 1605,
          cy: 645,
          w: 365,
          h: 255,
          rot: 6,
          lines: ['software', 'discoveries!'],
          size: 68,
          age: t - tSoft,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 9 (26.85 - 31.50s): "...that let a lab train a far stronger model using the same hardware."
// Tactile paper-craft transformation: SAME HARDWARE chip block -> +SOFTWARE arrow -> 10x FAR STRONGER monolith!
// ============================================================================
export function renderBeat9SameHardware(ctx, t, env) {
  const tStrong = wt(env, 'b03', 21, 28.38);
  const tSame = wt(env, 'b03', 26, 30.37);
  const st = sceneWindow(t, 26.85, 31.50, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 26.85;

  drawScene(ctx, env, 's2-b9', st, (g) => {
    // Gentle pan from full diagram to locking on SAME HARDWARE + 10x jump
    const c = cam(t, 26.85, 31.55, { x: 960, y: 540, zoom: 1.0, rot: 0.25 }, { x: 950, y: 530, zoom: 1.06, rot: -0.25 });
    withCamera(g, W, H, c, () => {
      drawWord(g, 'THE MULTIPLIER EFFECT', W / 2, 118, 48, age, {
        font: 'heavy',
        color: '#6C655B',
        mode: 'fade',
      });

      // LEFT: Tactile illustrated GPU / SAME HARDWARE card
      drawHardwareChipCard(g, 445, 545, 455, 515, -2.5, age);

      // SAME CHIPS heavy stamp cleanly BELOW the card edge so the GPU chip stays 100% crisp!
      const sameAge = t - tSame;
      if (sameAge >= 0) {
        drawImpactRing(g, 485, 845, sameAge, 480, V2.rust);
        drawStamp(g, {
          text: 'SAME CHIPS',
          cx: 485,
          cy: 845,
          size: 62,
          rot: -5,
          color: V2.rust,
          age: sameAge,
        });
      }

      // CENTER: Giant sweeping hand-drawn rust-red arrow + "+ SOFTWARE" handwritten label
      const arrP = clamp((t - 27.35) / 0.62);
      drawMarkerArrow(g, 695, 535, 1025, 515, arrP, {
        color: V2.rust,
        w: 18,
        bend: -48,
      });
      drawWord(g, '+ software', 860, 412, 68, t - 27.55, {
        font: 'hand',
        color: V2.ink,
        rot: -5,
        mode: 'rise',
      });

      // RIGHT: Giant growing FAR STRONGER model monolith + rolling 1x -> 10x counter!
      const growP = easeOutQuart(clamp((t - 27.95) / 0.85));
      const baseBottom = 835;
      const monW = 540;
      const monH = lerp(190, 560, growP);
      const monX = 1410 - monW / 2;
      const monY = baseBottom - monH;

      g.save();
      g.shadowColor = 'rgba(232,86,47,0.34)';
      g.shadowBlur = 65;
      g.shadowOffsetY = 26;
      const grad = g.createLinearGradient(0, monY, 0, baseBottom);
      grad.addColorStop(0, V2.rust);
      grad.addColorStop(1, '#B83314');
      g.fillStyle = grad;
      rr(g, monX, monY, monW, monH, 26);
      g.fill();
      g.shadowColor = 'transparent';
      g.strokeStyle = V2.ink;
      g.lineWidth = 5;
      g.stroke();
      g.restore();

      // Giant rolling 1x -> 10x number INSIDE the rising monolith!
      const multVal = 1 + rollValue(t, 28.05, 29.15, 9);
      const strongAge = t - tStrong;
      if (strongAge >= 0) {
        drawRollingNumber(g, multVal, 1410, monY + monH * 0.44, 188, {
          suffix: '×',
          color: V2.cream,
          age: strongAge + 0.3,
          mode: 'fade',
          shadow: true,
        });
        drawWord(g, 'FAR STRONGER', 1410, monY + monH * 0.78, 56, t - (tStrong + 0.25), {
          font: 'heavy',
          color: V2.cream,
          mode: 'rise',
        });
      }

      // Red/ink marker circle looping around the 10x jump once locked
      drawMarkerCircle(g, 1410, 520, 235, 130, clamp((t - 29.45) / 0.55), {
        color: V2.cream,
        w: 12,
        seed: 29,
      });
    });
  });
}

// ============================================================================
// BEAT 10 (31.50 - 35.40s): "They argue that if publicly available Claude models help outside labs..."
// Asymmetric Cream Paper spread: HUGE tilted dark Claude card (real SVG logo!) radiating red marker arrows to OUTSIDE LABS!
// ============================================================================
export function renderBeat10PublicClaude(ctx, t, env, imgs) {
  const tPublic = wt(env, 'b03', 32, 32.94);
  const tClaude = wt(env, 'b03', 34, 34.27);
  const st = sceneWindow(t, 31.50, 35.40, { d: 0.34, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 31.50;

  drawScene(ctx, env, 's2-b10', st, (g) => {
    const c = cam(t, 31.50, 35.45, { x: 960, y: 540, zoom: 1.0, rot: -0.35 }, { x: 990, y: 530, zoom: 1.06, rot: 0.35 });
    withCamera(g, W, H, c, () => {
      // LEFT: HUGE tilted dark Claude Model Card (real Claude SVG logo!)
      g.save();
      g.translate(495, 525);
      g.rotate((-2.6 * Math.PI) / 180);
      const cw = 620, ch = 665;
      g.shadowColor = 'rgba(11,11,13,0.45)';
      g.shadowBlur = 78;
      g.shadowOffsetY = 38;
      g.fillStyle = '#151519';
      rr(g, -cw / 2, -ch / 2, cw, ch, 30);
      g.fill();
      g.shadowColor = 'transparent';
      g.strokeStyle = V2.rust;
      g.lineWidth = 5;
      g.stroke();

      // Real Claude logo HUGE inside card
      drawTintedLogo(g, 'b10-claude', imgs.claude, 0, -90, 235, V2.rust);
      drawWord(g, 'PUBLIC', 0, 118, 66, t - (tPublic - 0.5), {
        font: 'serif',
        italic: true,
        color: '#CFC8BC',
        mode: 'rise',
      });
      drawWord(g, 'CLAUDE', 0, 212, 114, t - (tClaude - 0.8), {
        font: 'heavy',
        color: V2.cream,
        mode: 'slam',
        punch: 0.4,
      });

      drawTape(g, 0, -ch / 2 + 4, 215, 58, 3);
      g.restore();

      // RIGHT TOP: "THEY ARGUE" eyebrow + editorial divider
      drawWord(g, 'ANTHROPIC ARGUES', 1355, 175, 50, age, {
        font: 'heavy',
        color: '#6C645A',
        mode: 'rise',
      });
      drawEditorialRule(g, 1020, 224, 1690, 'rgba(11,11,13,0.16)', 3);

      // 3 radiating red marker arrows shooting out from Claude to Outside Lab folders!
      const labYs = [360, 560, 760];
      const labLabels = ['RIVAL LAB A', 'OUTSIDE LAB B', 'OPEN WEIGHTS'];
      labYs.forEach((ly, i) => {
        const aP = clamp((t - (32.75 + i * 0.34)) / 0.45);
        drawMarkerArrow(g, 835, 520 + (i - 1) * 95, 1095, ly, aP, {
          color: V2.rust,
          w: 14,
          bend: (i - 1) * -35,
        });

        const cardAge = t - (33.15 + i * 0.34);
        if (cardAge >= 0) {
          const sc = easeOutBack(clamp(cardAge / 0.30));
          g.save();
          g.translate(1410, ly);
          g.rotate(((i - 1) * 1.8 * Math.PI) / 180);
          g.scale(sc, sc);
          g.shadowColor = 'rgba(11,11,13,0.22)';
          g.shadowBlur = 32;
          g.shadowOffsetY = 14;
          g.fillStyle = '#FCF9F2';
          rr(g, -295, -62, 590, 124, 16);
          g.fill();
          g.shadowColor = 'transparent';
          g.strokeStyle = V2.ink;
          g.lineWidth = 4;
          g.stroke();

          g.fillStyle = V2.ink;
          g.font = f.heavy(54, 900);
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(labLabels[i], 0, 2);
          g.restore();
        }
      });
    });
  });
}

// ============================================================================
// BEAT 11 (35.40 - 38.30s): "...help outside labs discover those shortcuts..."
// Tight macro push-in on REAL Anthropic blog quote ("When a released model helps someone else find one, we can't do any of that.") + GIANT SHORTCUTS!
// ============================================================================
export function renderBeat11Shortcuts(ctx, t, env, imgs) {
  const tOutside = wt(env, 'b03', 37, 35.59);
  const tShort = wt(env, 'b03', 41, 37.53);
  const st = sceneWindow(t, 35.40, 38.30, { d: 0.34, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 35.40;

  drawScene(ctx, env, 's2-b11', st, (g) => {
    const c = cam(t, 35.40, 38.35, { x: 960, y: 540, zoom: 1.0, rot: 0.35 }, { x: 950, y: 515, zoom: 1.08, rot: -0.35 });
    withCamera(g, W, H, c, () => {
      // HUGE real Anthropic Dec 18 blog Paragraph 2 cutout angled boldly across upper-center!
      const doc = drawTiltedFrame(g, imgs.blogPost, {
        key: 'b11-blog-para2-macro',
        cx: 960,
        cy: 395,
        w: 1460,
        h: 530,
        cardW: 1480,
        cardH: 540,
        crop: { x: 660, y: 285, w: 1220, h: 290 },
        yaw: -7 + age * 1.1,
        roll: -1.5,
        radius: 20,
        bg: '#F7F5EE',
        border: 'rgba(11,11,13,0.20)',
        borderWidth: 5,
        shadowAlpha: 0.48,
        shadowBlur: 88,
        shadowDy: 44,
      });

      const tl = doc.pt(0.08, 0.01);
      const tr = doc.pt(0.92, 0.01);
      drawTape(g, tl.x, tl.y, 210, 58, -20);
      drawTape(g, tr.x, tr.y, 210, 58, 22);

      // Animated red marker underline slashing across "When a released model helps someone else find one, we can't" + "do any of that."
      const p1 = doc.pt(0.15, 0.72);
      const p2 = doc.pt(0.95, 0.72);
      drawMarkerUnderline(g, p1.x, p1.y, p2.x, p2.y, clamp((t - (tOutside + 0.15)) / 0.68), {
        color: V2.rust,
        w: 16,
        seed: 11,
      });
      const p3 = doc.pt(0.04, 0.89);
      const p4 = doc.pt(0.24, 0.89);
      drawMarkerUnderline(g, p3.x, p3.y, p4.x, p4.y, clamp((t - (tOutside + 0.65)) / 0.35), {
        color: V2.rust,
        w: 16,
        seed: 13,
        passes: 1,
      });

      // Bottom-Left: GIANT SHORTCUTS slamming on "shortcuts" (37.53s) with rust-red highlight!
      const shAge = t - (tShort - 0.45);
      if (shAge >= 0) {
        drawHighlight(g, 695, 790, 995, 146, clamp(shAge / 0.32), V2.rust, -1.6);
        drawWord(g, 'SHORTCUTS', 695, 790, 144, shAge, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.62,
          rot: -1.6,
        });
      }

      // Bottom-Right: Yellow sticky note
      drawStickyNote(g, {
        cx: 1520,
        cy: 775,
        w: 360,
        h: 230,
        rot: 5.5,
        lines: ['"we can\'t', 'do any of that"'],
        size: 56,
        age: t - 36.45,
      });
    });
  });
}

// ============================================================================
// BEAT 12 (38.30 - 42.05s): "...it could trigger rapid, uncontrolled model progress..."
// HIGH-VOLTAGE DARK INK BEAT: Exponential rust-red curve rockets across screen + RAPID / UNCONTROLLED slams!
// ============================================================================
export function renderBeat12Uncontrolled(ctx, t, env) {
  const tTrigger = wt(env, 'b03', 44, 39.00);
  const tRapid = wt(env, 'b03', 45, 39.56);
  const tUnctrl = wt(env, 'b03', 46, 40.13);
  const tProgress = wt(env, 'b03', 48, 41.47);
  const st = sceneWindow(t, 38.30, 42.05, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;

  drawScene(ctx, env, 's2-b12', st, (g) => {
    drawWorld(g, W, H, 'ink', t, { glow: 0.46 });

    const uAge = t - tUnctrl;
    const jx = uAge >= 0 && uAge < 0.4 ? Math.sin(uAge * 92) * 16 * (1 - uAge / 0.4) : 0;
    const jy = uAge >= 0 && uAge < 0.4 ? Math.cos(uAge * 78) * 12 * (1 - uAge / 0.4) : 0;
    const c = cam(t, 38.30, 42.1, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 960 + jx, y: 540 + jy, zoom: 1.09, rot: 0.5 });

    withCamera(g, W, H, c, () => {
      // Giant hand-drawn glowing exponential breakout curve rocketing across full canvas!
      const curveP = easeOutCubic(clamp((t - 38.55) / 1.55));
      if (curveP > 0) {
        const steps = 70;
        const maxI = Math.max(1, Math.floor(steps * curveP));
        g.save();
        g.lineCap = 'round';
        g.lineJoin = 'round';

        // Glow under-pass
        g.strokeStyle = 'rgba(232,86,47,0.34)';
        g.lineWidth = 42;
        g.beginPath();
        for (let i = 0; i <= maxI; i++) {
          const u = i / steps;
          const x = lerp(110, 1850, u);
          const y = lerp(915, 70, Math.pow(u, 3.1));
          if (i === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        }
        g.stroke();

        // Crisp blazing core stroke
        g.strokeStyle = V2.rust;
        g.lineWidth = 16;
        g.stroke();

        // Arrowhead at leading tip
        const uTip = maxI / steps;
        const tx = lerp(110, 1850, uTip);
        const ty = lerp(915, 70, Math.pow(uTip, 3.1));
        g.fillStyle = V2.cream;
        g.beginPath();
        g.arc(tx, ty, 16, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }

      // Subtle dark radial legibility vignette behind center typography
      drawGlow(g, W, H, W / 2, 515, 740, '11,11,13', 0.82);

      // RAPID (serif italic)
      drawWord(g, 'RAPID,', 595, 295, 164, t - tRapid, {
        font: 'serif',
        italic: true,
        color: V2.cream,
        mode: 'slam',
        punch: 0.5,
        rot: -2.2,
        shadow: true,
      });

      // UNCONTROLLED (giant rust-red slam with shockwave!)
      if (uAge >= 0) {
        drawImpactRing(g, W / 2, 520, uAge, 900, V2.rust);
        drawWord(g, 'UNCONTROLLED', W / 2, 520, 178, uAge, {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.72,
          shake: 18,
          glow: 'rgba(232,86,47,0.58)',
          glowBlur: 80,
          maxW: 1720,
        });
      }

      // MODEL PROGRESS
      drawWord(g, 'MODEL PROGRESS', W / 2, 725, 96, t - (tProgress - 0.55), {
        font: 'heavy',
        color: V2.cream,
        mode: 'rise',
        shadow: true,
      });

      drawWord(g, '⚠  TRIGGER RISK', 1480, 225, 48, t - tTrigger, {
        font: 'heavy',
        color: V2.rust,
        mode: 'fade',
      });
    });
  });
}
