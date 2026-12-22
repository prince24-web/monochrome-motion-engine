import { COLORS, fontSpec } from '/shared/theme.js';
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  easeOutBack,
  prog,
} from '/shared/ease.js';
import {
  roundRectPath,
  drawCard,
  drawPill,
  drawLogo,
  drawPortrait,
  drawTweetCard,
  drawTweetHighlight,
  drawStamp,
} from './ui.js';

// ============================================================================
// ACT 1 & ACT 2 (0.00s – 25.00s)
// Opens from sec03's X feed rail -> Elon Musk 2.2M tweet + Blast Radius ->
// Tim Sweeney / Epic Games suspension -> Industry-wide AI Software disruption
// ============================================================================
export function drawAct1And2(ctx, t, env, imgs) {
  const W = env.width;
  const H = env.height;

  // Exit glide to left at 23.95s -> 24.85s
  const exitP = prog(t, 23.95, 0.85, easeInOutCubic);
  if (exitP >= 1) return;
  const exitX = -exitP * (W * 1.05);

  ctx.save();
  ctx.translate(exitX, 0);

  // --- Opening continuity from sec03 (0.00s – 2.20s) ---
  // Ghosted open-research stack / paper sliding off-left as X feed rail expands
  const sec03Exit = prog(t, 0.0, 1.35, easeOutCubic);
  if (sec03Exit < 1) {
    ctx.save();
    ctx.globalAlpha = 1 - sec03Exit;
    const gx = lerp(110, -480, sec03Exit);
    drawCard(ctx, gx, 160, 520, 740, { r: 18, fill: COLORS.card, border: COLORS.border });
    ctx.fillStyle = COLORS.bgSubtle;
    roundRectPath(ctx, gx + 28, 200, 464, 52, 10);
    ctx.fill();
    ctx.fillStyle = COLORS.slateLight;
    ctx.font = fontSpec(600, 17, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('OPEN RESEARCH STACK · 2017–2026', gx + 48, 226);
    for (let i = 0; i < 4; i++) {
      roundRectPath(ctx, gx + 28, 286 + i * 116, 464, 92, 12);
      ctx.fillStyle = i === 0 ? COLORS.indigoSoft : COLORS.cardMuted;
      ctx.fill();
      ctx.strokeStyle = i === 0 ? COLORS.indigoBorder : COLORS.border;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- Top Header Bar (X Feed Rail Anchor) ---
  const railExpand = prog(t, 0.0, 1.2, easeOutQuart);
  const railW = lerp(520, 1720, railExpand);
  const railX = lerp(W - 600, 100, railExpand);

  drawCard(ctx, railX, 54, railW, 68, {
    r: 14,
    fill: COLORS.card,
    border: COLORS.border,
    shadowBlur: 18,
    shadowY: 6,
  });

  // Real X logo inside top rail
  drawLogo(ctx, imgs.logoX, railX + 38, 88, 28);
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(700, 20, env);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TECH LEADERSHIP BACKLASH', railX + 68, 89);

  // Subtle status pill on right of rail
  if (railExpand > 0.45) {
    ctx.save();
    ctx.globalAlpha = clamp((railExpand - 0.45) / 0.55);
    const pillLabel = t < 11.2 ? 'SAFEGUARD BOUNDARIES' : t < 15.8 ? 'COLLATERAL SUSPENSION' : 'INDUSTRY-WIDE RISK';
    drawPill(ctx, railX + railW - 148, 88, pillLabel, env, {
      bg: COLORS.crimsonSoft,
      color: COLORS.crimson,
      border: COLORS.crimsonBorder,
      size: 14,
      padX: 14,
      padY: 6,
      dot: true,
    });
    ctx.restore();
  }

  // --- Phase 1A (0.2s – 4.8s): Pre-Musk Boundary Enforcement Preview on Left ---
  const elonEnter = prog(t, 4.75, 0.75, easeOutQuart);
  const prePanelAlpha = 1 - prog(t, 4.55, 0.45, easeOutCubic);

  if (prePanelAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = prePanelAlpha;
    const px = lerp(W - 620, 120, railExpand);
    drawCard(ctx, px, 162, 760, 810, { r: 22, shadowBlur: 30, shadowY: 12 });

    // Header with real Anthropic logo
    drawLogo(ctx, imgs.logoAnthropic, px + 56, 222, 44);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 26, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Anthropic Policy Enforcement', px + 96, 212);
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 17, env);
    ctx.fillText('Dec 18–19, 2026 · Automated Safeguard Classifier', px + 96, 240);

    // Enforcement boundary diagram inside left card
    const cx = px + 380;
    const cy = 580;
    const boundaryGrow = prog(t, 1.4, 2.2, easeOutCubic);
    const pulse = 0.5 + 0.5 * Math.sin(t * 4.2);

    // Outer aggressive enforcement ring
    const outerR = lerp(120, 275, boundaryGrow);
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(225, 29, 72, ${0.06 + 0.03 * pulse})`;
    ctx.fill();
    ctx.setLineDash([10, 8]);
    ctx.strokeStyle = COLORS.crimson;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.setLineDash([]);

    // Inner intended scope ring
    ctx.beginPath();
    ctx.arc(cx, cy, 108, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.indigoSoft;
    ctx.fill();
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    drawLogo(ctx, imgs.logoClaude, cx, cy - 12, 48);
    ctx.fillStyle = COLORS.indigo;
    ctx.font = fontSpec(700, 16, env);
    ctx.textAlign = 'center';
    ctx.fillText('LLM Pretraining', cx, cy + 40);

    // Labels around outer ring
    if (boundaryGrow > 0.35) {
      drawPill(ctx, cx, cy - outerR, 'ENFORCEMENT BOUNDARY', env, {
        bg: COLORS.crimson,
        color: '#FFFFFF',
        size: 14,
        padX: 16,
        padY: 6,
      });
    }
    ctx.restore();
  }

  // --- Phase 1B (4.75s – 24.8s): Elon Musk Portrait Card + REAL 2.2M-View Tweet ---
  if (elonEnter > 0.005) {
    ctx.save();
    // Slight shift left when Tim Sweeney enters at 11.17s
    const sweeneyShift = prog(t, 11.15, 0.75, easeInOutCubic);
    const leftCx = lerp(520, 495, sweeneyShift);
    const enterY = lerp(65, 0, elonEnter);

    ctx.globalAlpha = clamp(elonEnter * 1.4);
    ctx.translate(0, enterY);

    // Elon Musk identity header card above tweet
    const cardW = 750;
    const cardX = leftCx - cardW / 2;
    drawCard(ctx, cardX, 152, cardW, 96, { r: 16, shadowBlur: 20, shadowY: 8 });
    drawPortrait(ctx, imgs.elon, cardX + 54, 200, 34, COLORS.indigo);

    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 23, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Elon Musk', cardX + 104, 188);

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 16, env);
    ctx.fillText('@elonmusk · Dec 19, 2026', cardX + 104, 215);

    // Animated 2.2M views counter pill
    const viewsP = prog(t, 5.8, 1.0, easeOutQuart);
    const viewsVal = lerp(0.1, 2.2, viewsP).toFixed(1);
    if (viewsP > 0.02) {
      const pillScale = lerp(0.85, 1, viewsP);
      ctx.save();
      ctx.translate(cardX + cardW - 116, 200);
      ctx.scale(pillScale, pillScale);
      drawPill(ctx, 0, 0, `${viewsVal}M VIEWS`, env, {
        bg: COLORS.indigoSoft,
        color: COLORS.indigo,
        border: COLORS.indigoBorder,
        size: 16,
        padX: 16,
        padY: 8,
        dot: true,
      });
      ctx.restore();
    }

    // REAL Elon Musk 2.2M-view tweet screenshot
    const tweetRect = drawTweetCard(ctx, imgs.tweetElon, leftCx, 626, 750, 710, {
      radius: 20,
      shadowAlpha: 0.2,
    });

    // Dynamic highlights synchronized to exact narration phrases on Elon's real tweet
    // 1. "blast radius of these safeguards has been way too large" (7.3s – 11.2s)
    const hl1In = prog(t, 7.35, 0.55, easeOutCubic);
    const hl1Out = 1 - prog(t, 11.2, 0.4, easeOutCubic);
    if (hl1In * hl1Out > 0.01) {
      ctx.save();
      ctx.globalAlpha = hl1Out;
      drawTweetHighlight(ctx, tweetRect, 0.03, 0.215, 0.89, 0.12, hl1In, 'rgba(225, 29, 72, 0.24)', 'rgba(225, 29, 72, 0.85)');
      ctx.restore();
    }

    // 2. "@TimSweeneyEpic got his account suspended for doing math research!" (11.9s – 15.8s)
    const hl2In = prog(t, 11.95, 0.55, easeOutCubic);
    const hl2Out = 1 - prog(t, 15.85, 0.4, easeOutCubic);
    if (hl2In * hl2Out > 0.01) {
      ctx.save();
      ctx.globalAlpha = hl2Out;
      drawTweetHighlight(ctx, tweetRect, 0.025, 0.445, 0.92, 0.115, hl2In, 'rgba(91, 75, 255, 0.24)', 'rgba(91, 75, 255, 0.9)');
      ctx.restore();
    }

    // 3. "Pretty much anything in the future that uses software will also use AI..." (16.4s – 23.8s)
    const hl3In = prog(t, 16.5, 0.65, easeOutCubic);
    if (hl3In > 0.01) {
      drawTweetHighlight(ctx, tweetRect, 0.025, 0.615, 0.92, 0.23, hl3In, 'rgba(225, 29, 72, 0.20)', 'rgba(225, 29, 72, 0.78)');
    }

    ctx.restore();
  }

  // --- RIGHT STAGE: Evolves through 3 clean visual states ---
  // State A (1.0s – 11.3s): Blast Radius Radar (expanding dramatically at 7.44s)
  const radarIn = prog(t, 1.0, 0.8, easeOutQuart);
  const radarOut = 1 - prog(t, 10.95, 0.55, easeInOutCubic);
  if (radarIn > 0.01 && radarOut > 0.01) {
    ctx.save();
    ctx.globalAlpha = radarIn * radarOut;
    const rx = 930;
    const ry = 152;
    const rw = 890;
    const rh = 828;
    drawCard(ctx, rx, ry, rw, rh, { r: 22, shadowBlur: 28, shadowY: 12 });

    // Card header
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 24, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Safeguard Blast Radius', rx + 36, ry + 48);
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 16, env);
    ctx.fillText('Intended restriction vs. collateral impact on adjacent work', rx + 36, ry + 76);

    const cx = rx + rw / 2;
    const cy = ry + 492;

    // Blast expansion synced to "blast radius" @ 7.44s
    const blastP = prog(t, 7.4, 1.45, easeOutQuart);
    const wave = (t * 0.9) % 1;

    // Expanding crimson shockwave
    if (blastP > 0.05) {
      const shockR = lerp(95, 315, blastP);
      ctx.beginPath();
      ctx.arc(cx, cy, shockR, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(225, 29, 72, ${0.11 * blastP})`;
      ctx.fill();
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Secondary pulsing wave ring
      const pulseR = lerp(110, shockR + 22, wave);
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(225, 29, 72, ${(1 - wave) * 0.45 * blastP})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Inner intended scope
    ctx.beginPath();
    ctx.arc(cx, cy, 94, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.indigoSoft;
    ctx.fill();
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    drawLogo(ctx, imgs.logoAnthropic, cx, cy - 16, 40);
    ctx.fillStyle = COLORS.indigo;
    ctx.font = fontSpec(700, 15, env);
    ctx.textAlign = 'center';
    ctx.fillText('LLM Pretraining', cx, cy + 32);

    // Satellite nodes representing innocent technical work caught in blast radius
    const nodes = [
      { label: 'Math Research', ang: -2.4, dist: 215 },
      { label: 'Game Engines', ang: -0.75, dist: 235 },
      { label: 'Image Tooling', ang: 0.55, dist: 225 },
      { label: 'Compilers', ang: 2.35, dist: 230 },
      { label: 'Open Libraries', ang: 1.55, dist: 250 },
    ];
    const shockRNow = lerp(95, 315, blastP);
    nodes.forEach((n, idx) => {
      const nx = cx + Math.cos(n.ang) * n.dist;
      const ny = cy + Math.sin(n.ang) * n.dist;
      const hit = blastP > 0.1 && shockRNow >= n.dist - 15;
      const nodePop = prog(t, 2.2 + idx * 0.25, 0.5, easeOutBack);
      if (nodePop <= 0.01) return;
      ctx.save();
      ctx.translate(nx, ny);
      ctx.scale(nodePop, nodePop);
      drawPill(ctx, 0, 0, hit ? `✕ ${n.label}` : n.label, env, {
        bg: hit ? COLORS.crimsonSoft : COLORS.card,
        color: hit ? COLORS.crimson : COLORS.ink,
        border: hit ? COLORS.crimson : COLORS.borderStrong,
        size: 15,
        padX: 16,
        padY: 8,
      });
      ctx.restore();
    });

    if (blastP > 0.45) {
      drawPill(ctx, cx, ry + 132, 'WAY TOO LARGE', env, {
        bg: COLORS.crimson,
        color: '#FFFFFF',
        size: 16,
        padX: 20,
        padY: 7,
      });
    }
    ctx.restore();
  }

  // State B (11.15s – 24.8s): Tim Sweeney + Epic Games Suspension Card (Top-Right)
  const sweeneyIn = prog(t, 11.15, 0.7, easeOutQuart);
  if (sweeneyIn > 0.01) {
    ctx.save();
    // Slides slightly upward when the Industry Matrix enters at 16.2s
    const matrixEnter = prog(t, 16.2, 0.75, easeInOutCubic);
    const rx = 925;
    const ry = lerp(245, 152, matrixEnter);
    const rw = 895;
    const rh = lerp(420, 320, matrixEnter);
    const slideX = lerp(90, 0, sweeneyIn);

    ctx.globalAlpha = clamp(sweeneyIn * 1.3);
    ctx.translate(slideX, 0);

    drawCard(ctx, rx, ry, rw, rh, {
      r: 22,
      border: t >= 13.7 ? COLORS.crimsonBorder : COLORS.border,
      shadowBlur: 28,
      shadowY: 12,
    });

    // Portrait + Name + Real Epic Games logo
    const headY = ry + 66;
    drawPortrait(ctx, imgs.sweeney, rx + 70, headY, 40, COLORS.ink);

    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 26, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Tim Sweeney', rx + 128, headY - 12);

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 17, env);
    ctx.fillText('CEO & Founder, Epic Games', rx + 128, headY + 16);

    // Real Epic Games official logo in crisp badge
    drawCard(ctx, rx + rw - 116, headY - 34, 82, 68, {
      r: 14,
      fill: COLORS.bgSubtle,
      border: COLORS.border,
      shadow: false,
    });
    drawLogo(ctx, imgs.logoEpic, rx + rw - 75, headY, 44);

    // Divider line
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rx + 34, ry + 126);
    ctx.lineTo(rx + rw - 34, ry + 126);
    ctx.stroke();

    // Math research prompt box
    const boxY = ry + 148;
    const boxH = rh - 178;
    roundRectPath(ctx, rx + 34, boxY, rw - 68, boxH, 14);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 13, env);
    ctx.textAlign = 'left';
    ctx.fillText('SESSION ACTIVITY · PURE MATHEMATICS', rx + 56, boxY + 26);

    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 23, env);
    ctx.fillText('f(x) = ∑ ∇L(θ) · J(x)  →  Proof', rx + 56, boxY + boxH * 0.54);

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 15, env);
    ctx.fillText('Non-competitive academic & graphics math research', rx + 56, boxY + boxH - 22);

    // Crimson "ACCOUNT SUSPENDED" stamp slams at 13.71s (positioned cleanly on right, zero text overlap)
    const stampP = prog(t, 13.68, 0.35, easeOutBack);
    if (stampP > 0.01) {
      drawStamp(ctx, rx + rw - 195, boxY + boxH * 0.52, 'ACCOUNT SUSPENDED', env, {
        scale: lerp(1.5, 0.96, stampP),
        angle: -0.07,
        size: 19,
        padX: 16,
        padY: 7,
      });
    }

    ctx.restore();
  }

  // State C (16.3s – 24.8s): Industry-Wide AI Software Disruption Grid (Bottom-Right)
  const gridIn = prog(t, 16.3, 0.75, easeOutQuart);
  if (gridIn > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(gridIn * 1.3);
    const rx = 925;
    const ry = 496 + lerp(55, 0, gridIn);
    const rw = 895;
    const rh = 484;

    drawCard(ctx, rx, ry, rw, rh, { r: 22, shadowBlur: 28, shadowY: 12 });

    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 23, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Future Software Industry Exposure', rx + 36, ry + 44);

    // Sweeping disruption status pill
    const blockWave = prog(t, 20.1, 2.3, easeInOutCubic);
    drawPill(
      ctx,
      rx + rw - 148,
      ry + 44,
      blockWave > 0.15 ? 'DISRUPTION RISK' : 'AI-INTEGRATED',
      env,
      {
        bg: blockWave > 0.15 ? COLORS.crimsonSoft : COLORS.indigoSoft,
        color: blockWave > 0.15 ? COLORS.crimson : COLORS.indigo,
        border: blockWave > 0.15 ? COLORS.crimsonBorder : COLORS.indigoBorder,
        size: 14,
        padX: 14,
        padY: 6,
        dot: true,
      }
    );

    const sectors = [
      { title: 'Game Engines', sub: 'Shaders · Physics' },
      { title: 'Dev Tooling', sub: 'Compilers · IDEs' },
      { title: 'Math & CAD', sub: 'Solvers · Modeling' },
      { title: 'Cloud Systems', sub: 'Infra · Telemetry' },
      { title: 'Creative Apps', sub: 'Audio · Video · 3D' },
      { title: 'Enterprise SaaS', sub: 'Workflows · APIs' },
    ];

    const cols = 3;
    const tileW = 258;
    const tileH = 166;
    const gapX = 24;
    const gapY = 22;
    const startX = rx + 36;
    const startY = ry + 92;

    sectors.forEach((s, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const tx = startX + col * (tileW + gapX);
      const ty = startY + row * (tileH + gapY);

      const tilePop = prog(t, 16.6 + i * 0.14, 0.45, easeOutBack);
      const aiLit = prog(t, 17.6 + i * 0.25, 0.35, easeOutCubic);
      const disrupted = prog(t, 20.1 + i * 0.28, 0.4, easeOutCubic);

      if (tilePop <= 0.01) return;
      ctx.save();
      ctx.translate(tx + tileW / 2, ty + tileH / 2);
      ctx.scale(tilePop, tilePop);
      ctx.translate(-tileW / 2, -tileH / 2);

      const bgCol = disrupted > 0.5 ? COLORS.crimsonSoft : COLORS.bgSubtle;
      const bdCol = disrupted > 0.5 ? COLORS.crimson : aiLit > 0.5 ? COLORS.indigoBorder : COLORS.border;
      drawCard(ctx, 0, 0, tileW, tileH, {
        r: 14,
        fill: bgCol,
        border: bdCol,
        shadow: false,
        lineWidth: disrupted > 0.5 ? 2 : 1.5,
      });

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(700, 19, env);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(s.title, 20, 38);

      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 14, env);
      ctx.fillText(s.sub, 20, 64);

      // AI badge lights up at 17.6s–19.5s, flips to BLOCKED at 20.1s–22.5s
      if (aiLit > 0.05) {
        const isBlocked = disrupted > 0.5;
        drawPill(ctx, 84, 122, isBlocked ? '✕ DISRUPTED' : '+ AI POWERED', env, {
          bg: isBlocked ? COLORS.crimson : COLORS.indigoSoft,
          color: isBlocked ? '#FFFFFF' : COLORS.indigo,
          size: 13,
          padX: 14,
          padY: 6,
        });
      }
      ctx.restore();
    });

    ctx.restore();
  }

  ctx.restore();
}

// ============================================================================
// ACT 3 (24.00s – 47.60s)
// Ostris $200/mo paperweight tweet -> Edwin Arbus 2.3M-view reply thread ->
// Private code inspection gate
// ============================================================================
export function drawAct3(ctx, t, env, imgs) {
  const W = env.width;
  const enterP = prog(t, 24.15, 0.85, easeOutQuart);
  if (enterP <= 0.005) return;

  // At 46.85s Ostris exits left, Edwin shifts left to sit beside the Cat-Siren meme in Act 4
  const memeTransition = prog(t, 46.75, 0.85, easeInOutCubic);
  const finaleExit = prog(t, 52.35, 0.85, easeInOutCubic);
  if (finaleExit >= 1) return;

  ctx.save();
  const enterX = lerp(W * 0.95, 0, enterP);
  ctx.translate(enterX, 0);

  // --- Top X Thread Header Bar ---
  const headerAlpha = 1 - finaleExit;
  if (headerAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = headerAlpha;
    drawCard(ctx, 100, 54, 1720, 68, {
      r: 14,
      fill: COLORS.card,
      border: COLORS.border,
      shadowBlur: 18,
      shadowY: 6,
    });
    drawLogo(ctx, imgs.logoX, 138, 88, 28);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 20, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const headerText =
      t < 33.1
        ? 'DEVELOPER FRUSTRATION · @ostrisai'
        : t < 46.8
          ? 'VIRAL EXCHANGE · @ostrisai ↔ @edwinarbus'
          : 'BACKLASH HARDENS · VIRAL MEME REPLY';
    ctx.fillText(headerText, 168, 89);

    drawPill(
      ctx,
      1668,
      88,
      t < 46.8 ? 'X THREAD · DEC 2026' : '2.3M+ VIEW THREAD',
      env,
      {
        bg: t < 46.8 ? COLORS.indigoSoft : COLORS.crimsonSoft,
        color: t < 46.8 ? COLORS.indigo : COLORS.crimson,
        border: t < 46.8 ? COLORS.indigoBorder : COLORS.crimsonBorder,
        size: 14,
        padX: 16,
        padY: 6,
        dot: true,
      }
    );
    ctx.restore();
  }

  // --- OSTRIS'S REAL TWEET (25.5s – 47.6s) ---
  const ostrisIn = prog(t, 25.4, 0.8, easeOutQuart);
  const subShift = prog(t, 29.25, 0.75, easeInOutCubic);
  const edwinShift = prog(t, 33.2, 0.85, easeInOutCubic);
  const ostrisExit = prog(t, 46.75, 0.75, easeInOutCubic);

  if (ostrisIn > 0.01 && ostrisExit < 1) {
    ctx.save();
    // Enters centered (960), slides left (550) for $200/mo card, nudges to 490 for Edwin reply, exits left for Meme
    const oxBase = lerp(960, 550, subShift);
    const ox = lerp(oxBase, 490, edwinShift) - ostrisExit * 980;
    const oy = lerp(575, 535, edwinShift) + lerp(60, 0, ostrisIn);
    const maxW = lerp(840, 740, edwinShift);
    const maxH = lerp(680, 600, edwinShift);
    ctx.globalAlpha = clamp(ostrisIn * 1.4) * (1 - ostrisExit);

    // Label pill above Ostris tweet
    drawPill(ctx, ox - maxW / 2 + 165, oy - maxH / 2 - 26, 'OSTRIS · AI TOOLKIT CREATOR', env, {
      bg: COLORS.card,
      color: COLORS.ink,
      border: COLORS.borderStrong,
      size: 14,
      padX: 16,
      padY: 7,
    });

    const ostrisRect = drawTweetCard(ctx, imgs.tweetOstris, ox, oy, maxW, maxH, {
      radius: 20,
      shadowAlpha: 0.2,
    });

    // Highlight "$200/month paperweight" at 30.5s
    const hlP = prog(t, 30.5, 0.6, easeOutCubic);
    if (hlP > 0.01) {
      drawTweetHighlight(
        ctx,
        ostrisRect,
        0.145,
        0.152,
        0.80,
        0.068,
        hlP,
        'rgba(225, 29, 72, 0.28)',
        'rgba(225, 29, 72, 0.9)'
      );
    }
    ctx.restore();
  }

  // --- $200/MONTH PAPERWEIGHT SUBSCRIPTION CARD (29.5s – 34.0s, before Edwin enters) ---
  const subIn = prog(t, 29.4, 0.65, easeOutQuart);
  const subOut = 1 - prog(t, 33.15, 0.55, easeInOutCubic);
  if (subIn > 0.01 && subOut > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(subIn * 1.3) * subOut;
    const sx = 1090 + lerp(80, 0, subIn);
    const sy = 310;
    const sw = 710;
    const sh = 460;

    drawCard(ctx, sx, sy, sw, sh, {
      r: 22,
      border: t >= 30.6 ? COLORS.crimsonBorder : COLORS.border,
      shadowBlur: 30,
      shadowY: 14,
    });

    // Real Claude logo + plan header
    drawLogo(ctx, imgs.logoClaude, sx + 68, sy + 76, 52);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 28, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Claude Max Subscription', sx + 114, sy + 64);

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 17, env);
    ctx.fillText('AI-Assisted ML Research & Development', sx + 114, sy + 94);

    // Big $200/month price display
    const priceY = sy + 240;
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 92, env);
    ctx.textAlign = 'center';
    ctx.fillText('$200', sx + sw / 2 - 64, priceY);
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 34, env);
    ctx.textAlign = 'left';
    ctx.fillText('/ month', sx + sw / 2 + 62, priceY + 14);

    // Crimson strike-through + PAPERWEIGHT stamp at 30.64s
    const cancelP = prog(t, 30.64, 0.4, easeOutBack);
    if (cancelP > 0.01) {
      // Diagonal crimson slash across $200
      ctx.save();
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx + 165, priceY + 34);
      ctx.lineTo(sx + 165 + 370 * clamp(cancelP), priceY - 46 * clamp(cancelP));
      ctx.stroke();
      ctx.restore();

      drawStamp(ctx, sx + sw / 2, sy + 368, 'CANCELLING · PAPERWEIGHT', env, {
        scale: lerp(1.45, 1.0, cancelP),
        angle: -0.04,
        size: 22,
      });
    }
    ctx.restore();
  }

  // --- EDWIN ARBUS'S REAL 2.3M-VIEW REPLY (33.3s – 53.2s) ---
  const edwinIn = prog(t, 33.35, 0.8, easeOutQuart);
  if (edwinIn > 0.01) {
    ctx.save();
    // Enters on right (cx=1380), then glides to left column (cx=485) when Meme Video enters at 46.75s,
    // and slides off left during finale (52.35s)
    const ex = lerp(1380, 485, memeTransition) - finaleExit * 960;
    const ey = lerp(452, 415, memeTransition) + lerp(65, 0, edwinIn);
    const maxW = lerp(840, 740, memeTransition);
    const maxH = lerp(535, 470, memeTransition);
    ctx.globalAlpha = clamp(edwinIn * 1.4) * (1 - finaleExit);

    // Connector line from Ostris -> Edwin (visible while Ostris is on screen)
    if (ostrisExit < 0.95) {
      ctx.save();
      ctx.globalAlpha = (1 - ostrisExit) * edwinIn;
      const startX = 875;
      const endX = ex - maxW / 2 - 14;
      const lineY = 445;
      ctx.strokeStyle = COLORS.indigo;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(startX, lineY);
      ctx.lineTo(lerp(startX, endX, edwinIn), lineY);
      ctx.stroke();
      ctx.setLineDash([]);
      // Arrowhead
      ctx.fillStyle = COLORS.indigo;
      ctx.beginPath();
      ctx.moveTo(endX, lineY);
      ctx.lineTo(endX - 12, lineY - 7);
      ctx.lineTo(endX - 12, lineY + 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Anthropic Staff Header Pill above Edwin's tweet
    const headerW = 340;
    const hx = ex - maxW / 2;
    const hy = ey - maxH / 2 - 58;
    drawCard(ctx, hx, hy, headerW, 44, {
      r: 22,
      fill: COLORS.card,
      border: COLORS.borderStrong,
      shadowBlur: 12,
      shadowY: 4,
    });
    drawLogo(ctx, imgs.logoAnthropic, hx + 28, hy + 22, 22);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 15, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Edwin Arbus · Anthropic Staff', hx + 50, hy + 23);

    // 2.3M Views Badge (pops at 45.1s)
    const views2P = prog(t, 45.1, 0.75, easeOutBack);
    if (views2P > 0.01) {
      const vVal = lerp(0.5, 2.3, clamp(views2P)).toFixed(1);
      ctx.save();
      ctx.translate(ex + maxW / 2 - 96, hy + 22);
      ctx.scale(views2P, views2P);
      drawPill(ctx, 0, 0, `${vVal}M VIEWS`, env, {
        bg: COLORS.crimson,
        color: '#FFFFFF',
        size: 16,
        padX: 16,
        padY: 7,
        dot: false,
      });
      ctx.restore();
    }

    // REAL Edwin Arbus tweet screenshot
    const edwinRect = drawTweetCard(ctx, imgs.tweetEdwin, ex, ey, maxW, maxH, {
      radius: 20,
      shadowAlpha: 0.22,
    });

    // Highlight "I'd need to see the exact methods for your image tokenizer / hybrid model work" at 39.1s
    const hlInspect = prog(t, 39.1, 0.75, easeOutCubic);
    if (hlInspect > 0.01) {
      drawTweetHighlight(
        ctx,
        edwinRect,
        0.145,
        0.625,
        0.825,
        0.21,
        hlInspect,
        'rgba(225, 29, 72, 0.28)',
        'rgba(225, 29, 72, 0.92)'
      );
    }

    // --- Inspection Gate Visual beneath Edwin's tweet (38.8s – 47.4s) ---
    const gateIn = prog(t, 38.8, 0.7, easeOutQuart);
    const gateOut = 1 - prog(t, 46.65, 0.55, easeInOutCubic);
    if (gateIn > 0.01 && gateOut > 0.01) {
      ctx.save();
      ctx.globalAlpha = clamp(gateIn * 1.3) * gateOut;
      const gx = ex - maxW / 2;
      const gy = edwinRect.y + edwinRect.h + 26 + lerp(35, 0, gateIn);
      const gw = maxW;
      const gh = 228;
      drawCard(ctx, gx, gy, gw, gh, {
        r: 18,
        border: COLORS.crimsonBorder,
        shadowBlur: 22,
        shadowY: 10,
      });

      // Left box: Developer's Private Code
      drawCard(ctx, gx + 28, gy + 36, 260, 156, {
        r: 14,
        fill: COLORS.indigoSoft,
        border: COLORS.indigoBorder,
        shadow: false,
      });
      ctx.fillStyle = COLORS.indigo;
      ctx.font = fontSpec(700, 14, env);
      ctx.textAlign = 'center';
      ctx.fillText('PRIVATE CODEBASE', gx + 158, gy + 74);
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(700, 19, env);
      ctx.fillText('image_tokenizer.py', gx + 158, gy + 114);
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 14, env);
      ctx.fillText('Proprietary Methods', gx + 158, gy + 148);

      // Animated arrow + scanning sweep in middle
      const scanX = gx + 310 + ((t * 140) % 190);
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(gx + 304, gy + 114);
      ctx.lineTo(gx + gw - 304, gy + 114);
      ctx.stroke();
      ctx.setLineDash([]);

      drawPill(ctx, gx + gw / 2, gy + 114, 'INSPECT METHODS?', env, {
        bg: COLORS.crimson,
        color: '#FFFFFF',
        size: 14,
        padX: 16,
        padY: 7,
      });

      // Subtle scan dot
      ctx.beginPath();
      ctx.arc(scanX, gy + 162, 4, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.crimson;
      ctx.fill();

      // Right box: Vendor Approval Gate
      drawCard(ctx, gx + gw - 288, gy + 36, 260, 156, {
        r: 14,
        fill: COLORS.crimsonSoft,
        border: COLORS.crimsonBorder,
        shadow: false,
      });
      drawLogo(ctx, imgs.logoAnthropic, gx + gw - 158, gy + 86, 36);
      ctx.fillStyle = COLORS.crimson;
      ctx.font = fontSpec(700, 15, env);
      ctx.textAlign = 'center';
      ctx.fillText('VENDOR PERMISSION', gx + gw - 158, gy + 132);
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 14, env);
      ctx.fillText('Allowed or Blocked?', gx + gw - 158, gy + 158);

      ctx.restore();
    }

    ctx.restore();
  }

  ctx.restore();
}

// ============================================================================
// ACT 4 & ACT 5 (46.70s – 55.441s)
// REAL 197-frame Cat-Siren "matrix multiplication" meme video playing smoothly
// -> Finale: Meme slides up as cancelled Claude Max cards stack in crimson
// ============================================================================
export function drawAct4And5(ctx, t, env, imgs) {
  const memeIn = prog(t, 46.8, 0.8, easeOutQuart);
  if (memeIn <= 0.005) return;

  // Finale transition: Meme slides up as cancelled Claude Max cards stack in crimson (52.35s -> 55.441s)
  const finaleP = prog(t, 52.35, 1.35, easeInOutCubic);

  // --- Left-Bottom Trust Friction Card (48.4s – 52.8s) under Edwin's tweet ---
  const trustIn = prog(t, 48.35, 0.65, easeOutQuart);
  const trustOut = 1 - prog(t, 52.2, 0.6, easeInOutCubic);
  if (trustIn > 0.01 && trustOut > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(trustIn * 1.3) * trustOut;
    const tx = 115;
    const ty = 696 + lerp(40, 0, trustIn);
    const tw = 740;
    const th = 270;

    drawCard(ctx, tx, ty, tw, th, {
      r: 20,
      border: COLORS.crimsonBorder,
      shadowBlur: 24,
      shadowY: 10,
    });

    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 21, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('The Developer Red Line', tx + 32, ty + 42);

    // Two clean visual pills separated by a crimson X
    drawCard(ctx, tx + 32, ty + 84, 286, 150, {
      r: 14,
      fill: COLORS.indigoSoft,
      border: COLORS.indigoBorder,
      shadow: false,
    });
    ctx.fillStyle = COLORS.indigo;
    ctx.font = fontSpec(800, 20, env);
    ctx.textAlign = 'center';
    ctx.fillText('PRIVATE CODE', tx + 175, ty + 144);
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 15, env);
    ctx.fillText('Paying Developers', tx + 175, ty + 178);

    // Crimson X in center
    ctx.beginPath();
    ctx.arc(tx + tw / 2, ty + 159, 26, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.crimson;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = fontSpec(800, 24, env);
    ctx.fillText('✕', tx + tw / 2, ty + 161);

    drawCard(ctx, tx + tw - 318, ty + 84, 286, 150, {
      r: 14,
      fill: COLORS.crimsonSoft,
      border: COLORS.crimsonBorder,
      shadow: false,
    });
    ctx.fillStyle = COLORS.crimson;
    ctx.font = fontSpec(800, 20, env);
    ctx.textAlign = 'center';
    ctx.fillText('PERMISSION SLIP', tx + tw - 175, ty + 144);
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 15, env);
    ctx.fillText('Vendor Review Gate', tx + tw - 175, ty + 178);

    ctx.restore();
  }

  // --- REAL 197-FRAME CAT-SIREN MEME VIDEO CARD ---
  // Plays smoothly at 30fps starting at t = 46.85s
  const MEME_START = 46.85;
  const memeFrames = imgs.memeFrames || [];
  const rawIdx = Math.max(0, Math.floor((t - MEME_START) * 30));
  const frameIdx = memeFrames.length > 0 ? rawIdx % memeFrames.length : 0;
  const currentFrame = memeFrames[frameIdx];

  ctx.save();
  // Position: enters on center-right (cx=1360, cy=568), then slides UP-LEFT in finale cleanly inside safe margin (cx=530, cy=352, scale=0.58)
  const mCx = lerp(1360, 530, finaleP) + lerp(160, 0, memeIn);
  const mCy = lerp(568, 352, finaleP);
  const mScale = lerp(0.88, 1.0, memeIn) * lerp(1.0, 0.58, finaleP);
  const cardW = 730;
  const cardH = 790;

  ctx.globalAlpha = clamp(memeIn * 1.4);
  ctx.translate(mCx, mCy);
  ctx.scale(mScale, mScale);

  // Outer crisp light-mode card bezel around the dark meme video
  drawCard(ctx, -cardW / 2 - 18, -cardH / 2 - 58, cardW + 36, cardH + 76, {
    r: 26,
    fill: COLORS.card,
    border: COLORS.crimsonBorder,
    shadowBlur: 38,
    shadowY: 16,
    lineWidth: 2,
  });

  // Top bezel bar: pulsing red siren dot + label
  const sirenPulse = 0.5 + 0.5 * Math.sin(t * 10);
  ctx.beginPath();
  ctx.arc(-cardW / 2 + 10, -cardH / 2 - 28, 7, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(225, 29, 72, ${0.45 + 0.55 * sirenPulse})`;
  ctx.fill();

  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(700, 17, env);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('VIRAL REPLY · DEVELOPER BACKLASH MEME', -cardW / 2 + 28, -cardH / 2 - 27);

  drawLogo(ctx, imgs.logoX, cardW / 2 - 12, -cardH / 2 - 28, 22);

  // Draw the REAL meme video frame inside rounded dark screen
  if (currentFrame && currentFrame.naturalWidth) {
    const scale = Math.min(cardW / currentFrame.naturalWidth, cardH / currentFrame.naturalHeight);
    const dw = currentFrame.naturalWidth * scale;
    const dh = currentFrame.naturalHeight * scale;
    const dx = -dw / 2;
    const dy = -dh / 2;

    ctx.save();
    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, 18);
    ctx.fillStyle = '#000000';
    ctx.fill();
    ctx.clip();
    ctx.drawImage(currentFrame, dx, dy, dw, dh);
    ctx.restore();

    ctx.save();
    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, 18);
    ctx.strokeStyle = 'rgba(17, 19, 24, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();

  // --- FINALE (52.50s – 55.441s): WAVE OF CANCELLED CLAUDE MAX CARDS STACKING IN CRIMSON ---
  // Handoff to sec05 (#declaude boycott & Nathan Lambert cancellation tweet)
  if (t >= 52.4) {
    const cards = [
      { user: '@ml_researcher', plan: 'Claude Max · $200/mo', delay: 52.55, xOff: 0, yOff: 0 },
      { user: '@ostrisai', plan: 'Claude Max · $200/mo', delay: 52.95, xOff: 26, yOff: -102 },
      { user: '@cuda_dev', plan: 'Claude Max · $200/mo', delay: 53.35, xOff: 52, yOff: -204 },
      { user: '@open_weights', plan: 'Claude Max · $200/mo', delay: 53.75, xOff: 78, yOff: -306 },
      { user: '@kernel_eng', plan: 'Claude Max · $200/mo', delay: 54.15, xOff: 104, yOff: -408 },
    ];

    // Live subtle drift at end so final frames stay alive for sec05 handoff
    const aliveDrift = Math.max(0, t - 54.0) * 14;

    // Header badge on top-right for incoming wave
    const waveHeaderP = prog(t, 52.6, 0.65, easeOutQuart);
    if (waveHeaderP > 0.01) {
      ctx.save();
      ctx.globalAlpha = waveHeaderP;
      drawPill(ctx, 1340, 128 - aliveDrift * 0.25, '#declaude · CANCELLATIONS RISING', env, {
        bg: COLORS.crimson,
        color: '#FFFFFF',
        size: 18,
        padX: 22,
        padY: 10,
        dot: false,
      });
      ctx.restore();
    }

    cards.forEach((c, idx) => {
      const p = prog(t, c.delay, 0.7, easeOutBack);
      if (p <= 0.005) return;

      const cw = 720;
      const ch = 136;
      const baseX = 955 + c.xOff;
      const baseY = 840 + c.yOff - aliveDrift;
      const cy = lerp(1160, baseY, p);

      ctx.save();
      ctx.globalAlpha = clamp(p * 1.4);

      drawCard(ctx, baseX, cy, cw, ch, {
        r: 18,
        fill: COLORS.card,
        border: COLORS.crimson,
        shadowColor: 'rgba(225, 29, 72, 0.16)',
        shadowBlur: 28,
        shadowY: 12,
        lineWidth: 2,
      });

      // Crimson left accent bar
      roundRectPath(ctx, baseX, cy, 10, ch, 5);
      ctx.fillStyle = COLORS.crimson;
      ctx.fill();

      // Real Claude logo
      drawLogo(ctx, imgs.logoClaude, baseX + 58, cy + ch / 2, 42);

      // Plan & user text
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(700, 22, env);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.plan, baseX + 102, cy + 48);

      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 16, env);
      ctx.fillText(`${c.user} · Subscription Terminated`, baseX + 102, cy + 84);

      // Crimson CANCELLED stamp
      const stampP = prog(t, c.delay + 0.22, 0.3, easeOutBack);
      if (stampP > 0.01) {
        drawStamp(ctx, baseX + cw - 122, cy + ch / 2, 'CANCELLED', env, {
          scale: lerp(1.35, 0.92, stampP),
          angle: -0.06,
          size: 18,
          padX: 14,
          padY: 6,
        });
      }

      ctx.restore();
    });

    // Subtle crimson counter bar at lower-left under the raised meme card
    const subCounterP = prog(t, 53.0, 0.75, easeOutQuart);
    if (subCounterP > 0.01) {
      ctx.save();
      ctx.globalAlpha = subCounterP;
      const boxY = 708 - aliveDrift * 0.35;
      drawCard(ctx, 190, boxY, 680, 168, {
        r: 20,
        fill: COLORS.crimsonSoft,
        border: COLORS.crimsonBorder,
        shadowBlur: 24,
        shadowY: 10,
      });
      drawLogo(ctx, imgs.logoClaude, 252, boxY + 84, 48);
      ctx.fillStyle = COLORS.crimson;
      ctx.font = fontSpec(800, 30, env);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Claude Max Boycott Wave', 302, boxY + 62);
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(600, 18, env);
      ctx.fillText('Paying developers begin cancelling en masse →', 302, boxY + 106);
      ctx.restore();
    }
  }
}
