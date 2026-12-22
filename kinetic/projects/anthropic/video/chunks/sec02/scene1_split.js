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
  drawPortrait,
  drawBrowserShot,
  drawLockIcon,
  drawSourceTag,
} from './helpers.js';

/**
 * Scene 1 (0.00s – 19.00s):
 * Opens seamlessly from sec01's vertical split-screen divider.
 * Left: Public Claude (silently slowed since Fable 5.2, paying customers $200/mo, real Decoder article capture)
 * Right: Internal Anthropic (uncapped models, Dario Amodei real portrait, exponential capability surge)
 * Climax (12.1s – 18.4s): Glowing "CAPABILITY GAP" wedge opens between curves as backlash mounts.
 */
export function renderScene1(ctx, t, W, H, assets, env) {
  // Exit slide to the left (18.10s -> 19.05s)
  const exitP = prog(t, 18.15, 0.85, easeInOutCubic);
  if (exitP >= 1) return;

  ctx.save();
  ctx.translate(-exitP * W * 1.05, 0);
  ctx.globalAlpha = 1 - exitP * 0.35;

  const midX = W / 2;

  // Soft tinted half-backdrops so the split is unmistakable right from t=0
  const splitReveal = prog(t, 0.0, 0.55, easeOutCubic);
  ctx.save();
  ctx.fillStyle = 'rgba(225, 29, 72, 0.025)';
  ctx.fillRect(0, 0, midX, H);
  ctx.fillStyle = 'rgba(91, 75, 255, 0.032)';
  ctx.fillRect(midX, 0, midX, H);
  ctx.restore();

  // Vertical center divider (already present at t=0 for continuity from sec01)
  ctx.save();
  const divGrad = ctx.createLinearGradient(midX, 60, midX, H - 60);
  divGrad.addColorStop(0, 'rgba(203, 213, 225, 0.15)');
  divGrad.addColorStop(0.5, 'rgba(148, 163, 184, 0.75)');
  divGrad.addColorStop(1, 'rgba(203, 213, 225, 0.15)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(midX, 64);
  ctx.lineTo(midX, H - 64);
  ctx.stroke();
  ctx.restore();

  // Top Header Cards (present from t=0, settling smoothly into place)
  const leftCardX = 86;
  const rightCardX = midX + 54;
  const panelW = midX - 140; // 820px each

  // ── LEFT HEADER: PUBLIC CLAUDE ──
  const headY = 74;
  const headH = 114;
  drawCard(ctx, leftCardX, headY, panelW, headH, {
    r: 18,
    fill: '#FFFFFF',
    border: C.crimsonBorder,
    shadowBlur: 22,
    shadowY: 8,
  });

  // Left coral accent bar
  ctx.save();
  roundRectPath(ctx, leftCardX, headY, 8, headH, 4);
  ctx.fillStyle = C.crimson;
  ctx.fill();
  ctx.restore();

  // Real Claude SVG logo
  drawLogo(ctx, assets.claudeLogo, leftCardX + 56, headY + headH / 2, 48);

  ctx.save();
  ctx.font = font(800, 28, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Public Claude', leftCardX + 98, headY + 42);

  ctx.font = font(500, 17, env);
  ctx.fillStyle = C.slate;
  ctx.fillText('Released models for paying users', leftCardX + 98, headY + 76);
  ctx.restore();

  // Status pill on left header
  const slowPillP = prog(t, 6.9, 0.45, easeOutBack);
  const pillLabel = t >= 6.9 ? 'INTENTIONALLY SLOWED' : 'RESTRICTED';
  drawPill(ctx, leftCardX + panelW - 140, headY + headH / 2, pillLabel, {
    bg: C.crimsonSoft,
    color: C.crimson,
    border: C.crimsonBorder,
    size: 14,
    weight: 800,
    padX: 14,
    padY: 7,
    dot: true,
    env,
  });

  // ── RIGHT HEADER: INTERNAL ANTHROPIC + DARIO AMODEI ──
  const rightGlow = prog(t, 9.35, 0.6, easeOutCubic);
  drawCard(ctx, rightCardX, headY, panelW, headH, {
    r: 18,
    fill: '#FFFFFF',
    border: rightGlow > 0.1 ? C.indigo : C.indigoBorder,
    lineWidth: lerp(1.5, 2.2, rightGlow),
    shadowColor: rightGlow > 0.1 ? 'rgba(91, 75, 255, 0.16)' : C.shadow,
    shadowBlur: lerp(22, 34, rightGlow),
    shadowY: 10,
  });

  ctx.save();
  roundRectPath(ctx, rightCardX, headY, 8, headH, 4);
  ctx.fillStyle = C.indigo;
  ctx.fill();
  ctx.restore();

  // Real Anthropic SVG logo
  drawLogo(ctx, assets.anthropicLogo, rightCardX + 54, headY + headH / 2, 42);

  ctx.save();
  ctx.font = font(800, 28, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Internal Anthropic', rightCardX + 96, headY + 42);

  ctx.font = font(500, 17, env);
  ctx.fillStyle = C.slate;
  ctx.fillText('In-house research models', rightCardX + 96, headY + 76);
  ctx.restore();

  // Dario Amodei real portrait inside right header
  const darioX = rightCardX + panelW - 196;
  const darioY = headY + headH / 2;
  if (rightGlow > 0.05) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(darioX, darioY, 34 + Math.sin(t * 4) * 2.5, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(91, 75, 255, ${0.35 * rightGlow})`;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }
  drawPortrait(ctx, assets.darioPortrait, darioX, darioY, 29, rightGlow > 0.2 ? C.indigo : C.indigoBorder);

  ctx.save();
  ctx.font = font(700, 14, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Dario Amodei', darioX + 40, darioY - 11);
  ctx.font = font(600, 12.5, env);
  ctx.fillStyle = C.indigo;
  ctx.fillText('CEO · UNCAPPED', darioX + 40, darioY + 10);
  ctx.restore();

  // ── MAIN CHART COMPARISON STAGE (y: 214..614) ──
  const chartY = 214;
  const chartH = 398;

  // When t >= 12.14 ("That gap..."), we draw a unified bridge highlighting the gap across both cards
  const gapP = prog(t, 12.2, 0.9, easeOutCubic);

  // Left Chart Card: Public AI Research Pace (throttled since Fable 5.2)
  drawCard(ctx, leftCardX, chartY, panelW, chartH, {
    r: 20,
    fill: '#FFFFFF',
    border: C.border,
  });

  // Right Chart Card: Internal AI Research Pace (uncapped exponential)
  drawCard(ctx, rightCardX, chartY, panelW, chartH, {
    r: 20,
    fill: '#FFFFFF',
    border: rightGlow > 0.2 ? C.indigoBorder : C.border,
  });

  drawCapabilityChart(ctx, {
    x: leftCardX + 34,
    y: chartY + 34,
    w: panelW - 68,
    h: chartH - 68,
    t,
    mode: 'public',
    env,
  });

  drawCapabilityChart(ctx, {
    x: rightCardX + 34,
    y: chartY + 34,
    w: panelW - 68,
    h: chartH - 68,
    t,
    mode: 'internal',
    env,
  });

  // Center "THE GAP" floating badge connecting the two charts at t >= 12.2s
  if (gapP > 0.01) {
    ctx.save();
    ctx.globalAlpha = gapP;
    const sc = lerp(0.85, 1, easeOutBack(gapP));
    ctx.translate(midX, chartY + chartH / 2);
    ctx.scale(sc, sc);

    // Connecting horizontal pulse line
    ctx.strokeStyle = 'rgba(225, 29, 72, 0.35)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(-95, 0);
    ctx.lineTo(95, 0);
    ctx.stroke();
    ctx.setLineDash([]);

    drawCard(ctx, -84, -44, 168, 88, {
      r: 18,
      fill: '#111318',
      border: C.crimson,
      lineWidth: 2,
      shadowColor: 'rgba(225, 29, 72, 0.28)',
      shadowBlur: 28,
      shadowY: 10,
    });

    ctx.font = font(800, 13, env);
    ctx.fillStyle = '#FB7185';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CAPABILITY', 0, -14);

    ctx.font = font(900, 26, env);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('GAP', 0, 14);
    ctx.restore();
  }

  // ── LOWER STAGE (y: 650..996) ──
  // Left Lower: Real The Decoder article capture ("confirmed months of user suspicion")
  const decoderP = prog(t, 1.55, 0.75, easeOutQuart);
  if (decoderP > 0.01) {
    ctx.save();
    const dy = lerp(42, 0, decoderP);
    ctx.globalAlpha = decoderP;
    const hlP = prog(t, 3.25, 0.85, easeOutCubic);
    drawBrowserShot(ctx, assets.decoderArticle, leftCardX, 650 + dy, panelW, 344, {
      urlLabel: 'the-decoder.com · Earlier coverage',
      // Crop cleanly into the "Earlier coverage" timeline, hiding the subscription paywall above
      crop: { sx: 0.10, sy: 0.425, sw: 0.52, sh: 0.25 },
      highlights: [
        // Highlight "Claude Fable 5: Anthropic admits 'wrong tradeoff' after invisibly throttling rival AI researchers"
        { x: 0.04, y: 0.74, w: 0.92, h: 0.14, p: hlP, color: 'rgba(251, 113, 133, 0.34)' },
      ],
      borderColor: C.borderStrong,
      shadowBlur: 28,
      env,
    });
    ctx.restore();
  }

  // Right Lower: Internal vs Paying Customer Contrast Card
  const rightLowerP = prog(t, 9.6, 0.7, easeOutQuart);
  if (rightLowerP > 0.01) {
    ctx.save();
    const ry = lerp(36, 0, rightLowerP);
    ctx.globalAlpha = rightLowerP;
    const boxY = 650 + ry;
    const boxH = 344;
    drawCard(ctx, rightCardX, boxY, panelW, boxH, {
      r: 20,
      fill: '#FFFFFF',
      border: C.border,
      shadowBlur: 24,
    });

    // Header inside lower-right card
    ctx.font = font(700, 15, env);
    ctx.fillStyle = C.slate;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('ACCESS ASYMMETRY', rightCardX + 34, boxY + 40);

    // Row 1: Anthropic Internal Labs (UNCAPPED)
    const r1Y = boxY + 82;
    drawCard(ctx, rightCardX + 32, r1Y, panelW - 64, 102, {
      r: 14,
      fill: C.indigoSoft,
      border: C.indigoBorder,
      shadow: false,
    });
    drawLogo(ctx, assets.anthropicLogo, rightCardX + 74, r1Y + 51, 32);
    ctx.font = font(800, 22, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('Anthropic Internal Labs', rightCardX + 110, r1Y + 38);
    ctx.font = font(500, 15.5, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('Full pretraining, tokenizers, optimizers & scaling', rightCardX + 110, r1Y + 68);
    drawPill(ctx, rightCardX + panelW - 126, r1Y + 51, 'NO LIMITS', {
      bg: C.indigo,
      color: '#FFFFFF',
      size: 13.5,
      weight: 800,
      padX: 16,
      padY: 7,
      env,
    });

    // Row 2: Paying Customers ($200/mo -> Throttled & Blocked)
    const payP = prog(t, 14.5, 0.55, easeOutBack);
    const r2Y = boxY + 206;
    ctx.save();
    ctx.globalAlpha = rightLowerP * clamp(0.35 + payP * 0.65, 0, 1);
    drawCard(ctx, rightCardX + 32, r2Y, panelW - 64, 102, {
      r: 14,
      fill: C.crimsonSoft,
      border: C.crimsonBorder,
      shadow: false,
    });
    drawLogo(ctx, assets.claudeLogo, rightCardX + 74, r2Y + 51, 34);
    ctx.font = font(800, 22, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('Paying Customers ($200/mo)', rightCardX + 110, r2Y + 38);
    ctx.font = font(500, 15.5, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('Silently slowed since Fable 5.2 · Blocked on Opus', rightCardX + 110, r2Y + 68);
    drawLockIcon(ctx, rightCardX + panelW - 126, r2Y + 51, 26, C.crimson, true);
    ctx.restore();

    ctx.restore();
  }

  // Backlash stamp accent right at t=17.3s ("full-scale backlash") — sits cleanly in the gutter between rows
  const backlashP = prog(t, 17.25, 0.35, easeOutBack);
  if (backlashP > 0.01) {
    ctx.save();
    ctx.translate(midX, 634);
    ctx.scale(lerp(1.25, 1, backlashP), lerp(1.25, 1, backlashP));
    ctx.globalAlpha = clamp(backlashP, 0, 1);
    drawPill(ctx, 0, 0, 'FULL-SCALE BACKLASH', {
      bg: C.crimson,
      color: '#FFFFFF',
      border: '#FFFFFF',
      size: 15,
      weight: 900,
      padX: 24,
      padY: 10,
      env,
    });
    ctx.restore();
  }

  drawSourceTag(ctx, 'Sources: Anthropic (Dec 18, 2026) · The Decoder (Dec 19, 2026)', W, H, 0.72 * splitReveal, env);
  ctx.restore();
}

function drawCapabilityChart(ctx, { x, y, w, h, t, mode, env }) {
  const isPublic = mode === 'public';

  // Chart header
  ctx.save();
  ctx.font = font(700, 15, env);
  ctx.fillStyle = isPublic ? C.crimson : C.indigo;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(isPublic ? 'AI RESEARCH IMPROVEMENT RATE' : 'INTERNAL RESEARCH PACE', x, y);

  ctx.font = font(500, 14, env);
  ctx.fillStyle = C.slateLight;
  ctx.textAlign = 'right';
  ctx.fillText(isPublic ? 'Public Release Track' : 'Unrestricted Lab Track', x + w, y);

  const plotX = x + 12;
  const plotY = y + 46;
  const plotW = w - 24;
  const plotH = h - 86;

  // Horizontal grid lines
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const gy = plotY + (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(plotX, gy);
    ctx.lineTo(plotX + plotW, gy);
    ctx.stroke();
  }

  // Fable 5.2 vertical milestone at x = 42%
  const fableFrac = 0.42;
  const fableX = plotX + plotW * fableFrac;
  const fableP = prog(t, 3.25, 0.5, easeOutCubic);

  if (fableP > 0.01) {
    ctx.save();
    ctx.globalAlpha = fableP;
    ctx.strokeStyle = isPublic ? 'rgba(225, 29, 72, 0.45)' : 'rgba(91, 75, 255, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(fableX, plotY);
    ctx.lineTo(fableX, plotY + plotH);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = font(700, 13, env);
    ctx.fillStyle = isPublic ? C.crimson : C.indigo;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('FABLE 5.2', fableX, plotY + plotH + 12);
    ctx.restore();
  }

  // Axis endpoints
  ctx.font = font(600, 12.5, env);
  ctx.fillStyle = C.slateLight;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('EARLIER', plotX, plotY + plotH + 12);
  ctx.textAlign = 'right';
  ctx.fillText('DEC 2026', plotX + plotW, plotY + plotH + 12);

  // Curve drawing progress (starts with a live 18% baseline at t=0 so charts are never blank on entry)
  const curveP = isPublic
    ? lerp(0.18, 1.0, prog(t, 2.2, 5.4, easeOutCubic))
    : lerp(0.18, 1.0, prog(t, 9.2, 3.2, easeOutCubic));

  const steps = 60;
  const maxStep = Math.floor(steps * curveP);

  // Helper for curves (normalized 0..1 height)
  const naturalY = (u) => 0.12 + 0.82 * Math.pow(u, 1.55);
  const throttledY = (u) => {
    if (u <= fableFrac) return naturalY(u);
    const base = naturalY(fableFrac);
    const extra = (u - fableFrac) / (1 - fableFrac);
    return base + 0.10 * Math.pow(extra, 0.7); // sharply flattened!
  };

  // On Public chart, show ghost dashed "natural" line above the flattened crimson curve
  if (isPublic && curveP > fableFrac) {
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    for (let i = Math.floor(steps * fableFrac); i <= maxStep; i++) {
      const u = i / steps;
      const px = plotX + u * plotW;
      const py = plotY + plotH * (1 - naturalY(u));
      if (i === Math.floor(steps * fableFrac)) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Draw active area + main stroke
  if (maxStep >= 1) {
    const valFn = isPublic ? throttledY : naturalY;
    const strokeCol = isPublic ? C.crimson : C.indigo;

    // Area fill
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      const px = plotX + u * plotW;
      const py = plotY + plotH * (1 - valFn(u));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    const lastU = maxStep / steps;
    ctx.lineTo(plotX + lastU * plotW, plotY + plotH);
    ctx.lineTo(plotX, plotY + plotH);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, plotY, 0, plotY + plotH);
    if (isPublic) {
      grad.addColorStop(0, 'rgba(225, 29, 72, 0.16)');
      grad.addColorStop(1, 'rgba(225, 29, 72, 0.01)');
    } else {
      grad.addColorStop(0, 'rgba(91, 75, 255, 0.24)');
      grad.addColorStop(1, 'rgba(91, 75, 255, 0.02)');
    }
    ctx.fillStyle = grad;
    ctx.fill();

    // Main curve stroke
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      const px = plotX + u * plotW;
      const py = plotY + plotH * (1 - valFn(u));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Glowing endpoint dot
    const endX = plotX + lastU * plotW;
    const endY = plotY + plotH * (1 - valFn(lastU));
    ctx.beginPath();
    ctx.arc(endX, endY, 7, 0, Math.PI * 2);
    ctx.fillStyle = strokeCol;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(endX, endY, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Ceiling clamp bar on public chart after Fable 5.2
    if (isPublic && curveP > 0.72) {
      const capP = prog(t, 6.95, 0.45, easeOutCubic);
      const capY = plotY + plotH * (1 - throttledY(1)) - 14;
      ctx.save();
      ctx.globalAlpha = capP;
      ctx.strokeStyle = C.crimson;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(fableX + 10, capY);
      ctx.lineTo(plotX + plotW, capY);
      ctx.stroke();

      drawPill(ctx, plotX + plotW - 102, capY - 22, 'THROTTLED CAP', {
        bg: C.crimsonSoft,
        color: C.crimson,
        border: C.crimsonBorder,
        size: 12,
        weight: 800,
        padX: 12,
        padY: 5,
        env,
      });
      ctx.restore();
    }

    // Uncapped badge on internal chart
    if (!isPublic && curveP > 0.75) {
      const uncapP = prog(t, 11.1, 0.45, easeOutBack);
      ctx.save();
      ctx.globalAlpha = uncapP;
      drawPill(ctx, plotX + plotW - 96, plotY + 24, 'UNCAPPED', {
        bg: C.indigoSoft,
        color: C.indigo,
        border: C.indigoBorder,
        size: 12.5,
        weight: 800,
        padX: 14,
        padY: 6,
        dot: true,
        env,
      });
      ctx.restore();
    }
  }

  ctx.restore();
}
