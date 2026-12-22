import {
  clamp,
  lerp,
  prog,
  easeOutCubic,
  easeInOutCubic,
  easeOutBack,
  easeOutQuart,
} from '/shared/ease.js';
import {
  C,
  font,
  roundRectPath,
  drawCard,
  drawPill,
  drawLogo,
  drawBrowserShot,
  drawChipIcon,
  drawSourceTag,
} from './helpers.js';

/**
 * Scene 2 (18.40s – 45.90s):
 * Anthropic's Safety Argument: "Compute Multipliers"
 * - Left: Real Anthropic blog post screenshot (cropped to the compute multiplier paragraph with live highlight).
 * - Right (18.5–32.0s): Hardware-vs-Algorithm leverage diagram (Same Hardware + Software Shortcut -> 10x Frontier Model).
 * - Right (32.0–45.6s): Shifts cleanly to Outside Labs Shortcut Propagation & Rival States Closing the Capability Gap.
 */
export function renderScene2(ctx, t, W, H, assets, env) {
  const enterP = prog(t, 18.35, 0.85, easeInOutCubic);
  const exitP = prog(t, 45.25, 0.75, easeInOutCubic);
  if (enterP <= 0.001 || exitP >= 1) return;

  ctx.save();
  const tx = lerp(W * 0.95, 0, enterP) - exitP * W * 0.15;
  ctx.translate(tx, 0);
  ctx.globalAlpha = clamp(enterP * (1 - exitP), 0, 1);

  // Subtle top section marker pill (left-aligned cleanly to x = 86)
  drawPill(ctx, 224, 86, "ANTHROPIC'S SAFETY ARGUMENT", {
    bg: C.indigoSoft,
    color: C.indigo,
    border: C.indigoBorder,
    size: 14,
    weight: 800,
    padX: 18,
    padY: 8,
    dot: true,
    env,
  });

  // ── LEFT PANEL: REAL ANTHROPIC BLOG CAPTURE (x: 86..886, y: 126..996) ──
  const blogX = 86;
  const blogY = 126;
  const blogW = 800;
  const blogH = 870;

  // Highlight "compute multiplier" at t=23.11s and "released model helps someone else" at t=33.0s
  const hl1 = prog(t, 23.0, 0.85, easeOutCubic);
  const hl2 = prog(t, 33.2, 0.9, easeOutCubic);

  drawBrowserShot(ctx, assets.anthropicBlog, blogX, blogY, blogW, blogH, {
    urlLabel: 'anthropic.com/news/expanding-our-safeguards-on-ai-research',
    // Center text column of 2560x1800 screenshot: paragraphs 1–3
    crop: { sx: 0.255, sy: 0.01, sw: 0.485, sh: 0.56 },
    highlights: [
      // Paragraph 2: "compute multiplier" line
      { x: 0.05, y: 0.35, w: 0.89, h: 0.048, p: hl1, color: 'rgba(91, 75, 255, 0.22)' },
      // Paragraph 2: "When a released model helps someone else find one, we can't do any of that."
      { x: 0.05, y: 0.452, w: 0.89, h: 0.088, p: hl2, color: 'rgba(225, 29, 72, 0.20)' },
    ],
    borderColor: C.borderStrong,
    shadowBlur: 32,
    env,
  });

  // ── RIGHT PANEL (x: 924..1834, y: 126..996) ──
  const rightX = 924;
  const rightY = 126;
  const rightW = 910;
  const rightH = 870;

  // Transition between Phase A (Compute Multiplier Leverage, 18.5..32.5s)
  // and Phase B (Outside Labs & Rival States Race, 32.0..45.6s)
  const phaseBP = prog(t, 31.8, 0.9, easeInOutCubic);

  if (phaseBP < 0.99) {
    ctx.save();
    ctx.globalAlpha = (1 - phaseBP) * clamp(enterP * (1 - exitP), 0, 1);
    ctx.translate(0, -phaseBP * 40);
    drawComputeMultiplierCard(ctx, rightX, rightY, rightW, rightH, t, env);
    ctx.restore();
  }

  if (phaseBP > 0.01) {
    ctx.save();
    ctx.globalAlpha = phaseBP * clamp(enterP * (1 - exitP), 0, 1);
    ctx.translate(0, (1 - phaseBP) * 40);
    drawProliferationRiskCard(ctx, rightX, rightY, rightW, rightH, t, assets, env);
    ctx.restore();
  }

  drawSourceTag(ctx, 'Source: Anthropic · "Expanding our safeguards on AI research" (Dec 18, 2026)', W, H, 0.72, env);
  ctx.restore();
}

function drawComputeMultiplierCard(ctx, x, y, w, h, t, env) {
  drawCard(ctx, x, y, w, h, {
    r: 22,
    fill: '#FFFFFF',
    border: C.border,
    shadowBlur: 30,
  });

  // Card header
  ctx.save();
  ctx.font = font(800, 32, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('Compute Multipliers', x + 44, y + 40);

  ctx.font = font(500, 18, env);
  ctx.fillStyle = C.slate;
  ctx.fillText('Same physical hardware · Exponentially stronger model', x + 44, y + 84);
  ctx.restore();

  // ── STAGE 1: SAME HARDWARE CLUSTER (y + 150 .. y + 340) ──
  const hwP = prog(t, 21.5, 0.7, easeOutCubic);
  const hwBoxY = y + 144;
  const hwBoxH = 192;

  ctx.save();
  ctx.globalAlpha = hwP;
  drawCard(ctx, x + 44, hwBoxY, w - 88, hwBoxH, {
    r: 18,
    fill: C.bgSubtle,
    border: C.border,
    shadow: false,
  });

  ctx.font = font(700, 14, env);
  ctx.fillStyle = C.slate;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INPUT · FIXED GPU CLUSTER', x + 72, hwBoxY + 34);

  drawPill(ctx, x + w - 144, hwBoxY + 34, '1× HARDWARE', {
    bg: '#FFFFFF',
    color: C.ink,
    border: C.borderStrong,
    size: 13.5,
    weight: 800,
    padX: 14,
    padY: 6,
    env,
  });

  // 6 crisp GPU chip icons in a neat horizontal row
  const chipCount = 6;
  const chipSpan = w - 210;
  const chipStartX = x + 105;
  const chipY = hwBoxY + 116;
  for (let i = 0; i < chipCount; i++) {
    const cx = chipStartX + (i / (chipCount - 1)) * chipSpan;
    const pulse = 0.65 + 0.35 * Math.sin(t * 3.2 + i * 0.7);
    drawChipIcon(ctx, cx, chipY, 56, '#FFFFFF', '#94A3B8', `rgba(91, 75, 255, ${0.4 + 0.4 * pulse})`);
  }
  ctx.restore();

  // ── STAGE 2: ALGORITHMIC SHORTCUT PRISM (y + 370 .. y + 530) ──
  const swP = prog(t, 25.1, 0.7, easeOutBack);
  const lensY = y + 378;
  const lensH = 148;

  // Flowing energy pipes from hardware to prism to output
  const flowP = prog(t, 25.3, 0.8, easeOutCubic);
  if (flowP > 0.01) {
    ctx.save();
    ctx.strokeStyle = C.indigoBorder;
    ctx.lineWidth = 3;
    for (let i = -1; i <= 1; i++) {
      const px = x + w / 2 + i * 160;
      ctx.beginPath();
      ctx.moveTo(px, hwBoxY + hwBoxH);
      ctx.lineTo(px, lensY);
      ctx.stroke();

      // Traveling dot
      const dotT = (t * 1.4 + (i + 1) * 0.33) % 1;
      const dy = lerp(hwBoxY + hwBoxH, lensY, dotT);
      ctx.beginPath();
      ctx.arc(px, dy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = C.indigo;
      ctx.fill();
    }
    ctx.restore();
  }

  if (swP > 0.01) {
    ctx.save();
    ctx.translate(x + w / 2, lensY + lensH / 2);
    const sc = lerp(0.86, 1, swP);
    ctx.scale(sc, sc);
    ctx.globalAlpha = clamp(swP, 0, 1);

    drawCard(ctx, -(w - 88) / 2, -lensH / 2, w - 88, lensH, {
      r: 20,
      fill: '#111318',
      border: C.indigo,
      lineWidth: 2,
      shadowColor: 'rgba(91, 75, 255, 0.25)',
      shadowBlur: 30,
      shadowY: 12,
    });

    // Indigo glowing multiplier badge on the left
    const multGlow = 0.85 + 0.15 * Math.sin(t * 4.5);
    drawCard(ctx, -(w - 88) / 2 + 28, -42, 138, 84, {
      r: 14,
      fill: C.indigo,
      border: `rgba(255,255,255,${0.3 * multGlow})`,
      shadow: false,
    });
    ctx.font = font(900, 38, env);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('×10', -(w - 88) / 2 + 97, 2);

    ctx.textAlign = 'left';
    ctx.font = font(800, 24, env);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('Software Discovery', -(w - 88) / 2 + 194, -14);

    ctx.font = font(500, 16, env);
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('Better architecture, tokenizer, optimizer or data recipe', -(w - 88) / 2 + 194, 18);

    ctx.restore();
  }

  // ── STAGE 3: FRONTIER MODEL OUTPUT COMPARISON (y + 566 .. y + 826) ──
  const outP = prog(t, 27.6, 0.8, easeOutQuart);
  const outY = y + 574;
  const outH = 248;

  if (outP > 0.01) {
    ctx.save();
    ctx.globalAlpha = outP;

    // Connecting beam down from prism
    ctx.strokeStyle = C.indigo;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, lensY + lensH);
    ctx.lineTo(x + w / 2, outY);
    ctx.stroke();

    drawCard(ctx, x + 44, outY, w - 88, outH, {
      r: 18,
      fill: C.indigoSoft,
      border: C.indigoBorder,
      shadow: false,
    });

    ctx.font = font(700, 14, env);
    ctx.fillStyle = C.indigo;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('EFFECTIVE MODEL CAPABILITY', x + 72, outY + 34);

    const barX = x + 72;
    const barMaxW = w - 340;

    // Baseline bar (1x)
    const b1Y = outY + 76;
    ctx.font = font(600, 15, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('Baseline Training', barX, b1Y);
    roundRectPath(ctx, barX, b1Y + 18, barMaxW * 0.22 * outP, 30, 8);
    ctx.fillStyle = '#94A3B8';
    ctx.fill();
    ctx.font = font(800, 16, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('1×', barX + barMaxW * 0.22 * outP + 14, b1Y + 33);

    // Multiplied bar (10x)
    const b2Y = outY + 150;
    const surgeP = prog(t, 28.2, 1.35, easeOutExpoSafe);
    ctx.font = font(800, 16, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('With Compute Multiplier', barX, b2Y);

    const surgeW = Math.max(18, barMaxW * surgeP);
    const barGrad = ctx.createLinearGradient(barX, 0, barX + barMaxW, 0);
    barGrad.addColorStop(0, C.indigo);
    barGrad.addColorStop(1, '#818CF8');
    roundRectPath(ctx, barX, b2Y + 18, surgeW, 40, 10);
    ctx.fillStyle = barGrad;
    ctx.fill();

    ctx.font = font(900, 19, env);
    ctx.fillStyle = C.indigo;
    ctx.fillText('10× STRONGER', barX + surgeW + 16, b2Y + 38);

    ctx.restore();
  }
}

function drawProliferationRiskCard(ctx, x, y, w, h, t, assets, env) {
  drawCard(ctx, x, y, w, h, {
    r: 22,
    fill: '#FFFFFF',
    border: C.border,
    shadowBlur: 30,
  });

  // Header
  ctx.save();
  ctx.font = font(800, 30, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('The Spillover Risk', x + 44, y + 38);

  ctx.font = font(500, 17, env);
  ctx.fillStyle = C.slate;
  ctx.fillText('Why Anthropic says public models must be capped', x + 44, y + 78);
  ctx.restore();

  // ── TOP HALF: CLAUDE -> OUTSIDE LABS SHORTCUT PROPAGATION (y + 132 .. y + 480) ──
  const propY = y + 132;
  const propH = 340;
  drawCard(ctx, x + 44, propY, w - 88, propH, {
    r: 18,
    fill: C.bgSubtle,
    border: C.border,
    shadow: false,
  });

  const srcX = x + 166;
  const srcY = propY + propH / 2;

  // Outside lab target nodes
  const targets = [
    { label: 'Outside Lab A', sub: 'Discovers shortcut', y: propY + 76, delay: 34.8 },
    { label: 'Outside Lab B', sub: 'Accelerates run', y: propY + 170, delay: 35.6 },
    { label: 'Rival State Lab', sub: 'Closes gap fast', y: propY + 264, delay: 36.4, danger: true },
  ];

  // Draw curved flow arcs + animated packets from Public Claude to targets
  for (let i = 0; i < targets.length; i++) {
    const tgt = targets[i];
    const p = prog(t, tgt.delay, 0.7, easeOutCubic);
    const tx = x + w - 340;
    const ty = tgt.y;

    ctx.save();
    ctx.globalAlpha = clamp(p, 0, 1);

    // Bezier curve
    const cpX = (srcX + 64 + tx) / 2;
    ctx.strokeStyle = tgt.danger ? C.crimson : C.indigo;
    ctx.lineWidth = tgt.danger ? 3 : 2.2;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(srcX + 56, srcY);
    ctx.bezierCurveTo(cpX, srcY, cpX, ty, tx, ty);
    ctx.stroke();
    ctx.setLineDash([]);

    // Moving signal pulse along bezier
    const u = (t * 0.85 + i * 0.31) % 1;
    const bx = cubicPoint(srcX + 56, cpX, cpX, tx, u);
    const by = cubicPoint(srcY, srcY, ty, ty, u);
    ctx.beginPath();
    ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = tgt.danger ? C.crimson : C.indigo;
    ctx.fill();

    // Target card
    drawCard(ctx, tx, ty - 34, 260, 68, {
      r: 14,
      fill: tgt.danger ? C.crimsonSoft : '#FFFFFF',
      border: tgt.danger ? C.crimsonBorder : C.borderStrong,
      shadow: false,
    });
    ctx.font = font(800, 16, env);
    ctx.fillStyle = tgt.danger ? C.crimson : C.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(tgt.label, tx + 20, ty - 9);
    ctx.font = font(500, 13.5, env);
    ctx.fillStyle = C.slate;
    ctx.fillText(tgt.sub, tx + 20, ty + 13);

    ctx.restore();
  }

  // Central Public Claude source node
  drawCard(ctx, srcX - 66, srcY - 66, 132, 132, {
    r: 22,
    fill: '#FFFFFF',
    border: C.crimsonBorder,
    shadowBlur: 20,
    shadowY: 8,
  });
  drawLogo(ctx, assets.claudeLogo, srcX, srcY - 12, 48);
  ctx.font = font(800, 13, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PUBLIC CLAUDE', srcX, srcY + 38);

  // ── BOTTOM HALF: RIVAL STATES CLOSING THE CAPABILITY GAP (y + 506 .. y + 824) ──
  const raceY = y + 506;
  const raceH = 318;
  const raceP = prog(t, 38.6, 0.75, easeOutCubic);

  ctx.save();
  ctx.globalAlpha = raceP;
  drawCard(ctx, x + 44, raceY, w - 88, raceH, {
    r: 18,
    fill: '#FFFFFF',
    border: C.crimsonBorder,
    shadow: false,
  });

  ctx.font = font(800, 15, env);
  ctx.fillStyle = C.crimson;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('CAPABILITY GAP · RAPIDLY CLOSING', x + 76, raceY + 38);

  const alertP = prog(t, 39.5, 0.5, easeOutBack);
  if (alertP > 0.01) {
    drawPill(ctx, x + w - 180, raceY + 38, 'UNCONTROLLED PACE', {
      bg: C.crimsonSoft,
      color: C.crimson,
      border: C.crimsonBorder,
      size: 12.5,
      weight: 800,
      padX: 14,
      padY: 6,
      dot: true,
      env,
    });
  }

  const barX = x + 76;
  const barW = w - 152;
  const closeP = prog(t, 41.8, 2.8, easeInOutCubic);

  // Track 1: Frontier Lead (Indigo)
  const t1Y = raceY + 104;
  ctx.font = font(700, 16, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'left';
  ctx.fillText('U.S. Frontier Labs', barX, t1Y - 18);
  roundRectPath(ctx, barX, t1Y, barW, 34, 10);
  ctx.fillStyle = C.bgSubtle;
  ctx.fill();
  const leadW = barW * lerp(0.84, 0.90, closeP);
  roundRectPath(ctx, barX, t1Y, leadW, 34, 10);
  ctx.fillStyle = C.indigo;
  ctx.fill();

  // Track 2: Rival States (Crimson catching up fast)
  const t2Y = raceY + 196;
  ctx.font = font(700, 16, env);
  ctx.fillStyle = C.crimson;
  ctx.fillText('Rival States (with AI shortcuts)', barX, t2Y - 18);
  roundRectPath(ctx, barX, t2Y, barW, 34, 10);
  ctx.fillStyle = C.bgSubtle;
  ctx.fill();
  const rivalW = barW * lerp(0.46, 0.85, closeP);
  roundRectPath(ctx, barX, t2Y, rivalW, 34, 10);
  ctx.fillStyle = C.crimson;
  ctx.fill();

  // Shrinking gap bracket between leadW and rivalW
  const gapLeft = barX + rivalW;
  const gapRight = barX + leadW;
  if (gapRight - gapLeft > 14) {
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gapLeft, t1Y + 46);
    ctx.lineTo(gapRight, t1Y + 46);
    ctx.moveTo(gapLeft, t1Y + 40);
    ctx.lineTo(gapLeft, t1Y + 52);
    ctx.moveTo(gapRight, t1Y + 40);
    ctx.lineTo(gapRight, t1Y + 52);
    ctx.stroke();

    ctx.font = font(800, 13, env);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'center';
    ctx.fillText(closeP > 0.65 ? 'GAP CLOSED' : 'GAP', (gapLeft + gapRight) / 2, t1Y + 62);
  }

  ctx.restore();
}

function cubicPoint(p0, p1, p2, p3, u) {
  const m = 1 - u;
  return m * m * m * p0 + 3 * m * m * u * p1 + 3 * m * u * u * p2 + u * u * u * p3;
}

function easeOutExpoSafe(t) {
  const x = clamp(t, 0, 1);
  return x === 1 ? 1 : 1 - Math.pow(2, -9 * x);
}
