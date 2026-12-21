// Valuation Comeback Chart + Cost Discipline + 2024 Volume & Profitability Milestones
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  invLerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  easeOutBack,
  prog,
} from "/shared/ease.js";
import {
  roundRectPath,
  drawCard,
  drawPill,
  drawCheckmark,
  setFittedFont,
} from "/shared/ui.js";

// Valuation curve keypoints in normalized chart coordinates:
// x: 0 (Mar 2021) -> 1 (Feb 2026)
// val: billions ($B), mapped from $30B..$175B
const CURVE_PTS = [
  { x: 0.00, val: 95,  label: "Mar 2021", tag: "$95B",   color: "crimson" },
  { x: 0.14, val: 74,  label: "2022",     tag: "",       color: "crimson" },
  { x: 0.28, val: 50,  label: "Mar 2023", tag: "$50B",   color: "trough"  },
  { x: 0.50, val: 68,  label: "2024",     tag: "$1.4T",  color: "indigo"  },
  { x: 0.74, val: 91.5,label: "Feb 2025", tag: "$91.5B", color: "indigo"  },
  { x: 0.96, val: 159, label: "Feb 2026", tag: "$159B",  color: "indigo"  },
];

// Smooth cubic interpolation along CURVE_PTS for any normalized u in [0, 1]
function sampleCurve(u) {
  const xTarget = clamp(u, 0, 0.96);
  for (let i = 0; i < CURVE_PTS.length - 1; i++) {
    const a = CURVE_PTS[i];
    const b = CURVE_PTS[i + 1];
    if (xTarget >= a.x && xTarget <= b.x) {
      const f = (xTarget - a.x) / (b.x - a.x);
      // Smooth Hermite S-curve for graceful valuation bend
      const s = f * f * (3 - 2 * f);
      // Slight dip curve around trough & sharp acceleration toward 159B
      const val = lerp(a.val, b.val, s);
      return { x: xTarget, val };
    }
  }
  const last = CURVE_PTS[CURVE_PTS.length - 1];
  return { x: last.x, val: last.val };
}

export function getChartPoint(u, rect, maxVal = 175, minVal = 30) {
  const pt = sampleCurve(u);
  const px = rect.x + (pt.x / 0.96) * rect.w;
  const py = rect.y + rect.h - ((pt.val - minVal) / (maxVal - minVal)) * rect.h;
  return { x: px, y: py, val: pt.val };
}

export function drawValuationChart(ctx, t, env, layout, state) {
  const { rect, alpha = 1, maxVal = 175, compact = false } = layout;
  if (alpha <= 0.01) return { p159: { x: rect.x + rect.w, y: rect.y + 40 } };

  const {
    drawProgress,      // 0.30 (at trough + stub) -> 0.96 ($159B)
    skepticAlpha,      // 0..1 dashed ceiling / skeptic forecast
    profLineProg,      // 0..1 emerald profitability horizon
    show2024,          // 0..1 2024 node pop
    show2025,          // 0..1 Feb 2025 $91.5B node pop
    show2026,          // 0..1 Feb 2026 $159B node pop
    troughGlow,        // 0..1 crimson trough glow
  } = state;

  const minVal = 30;
  const valToY = (v) => rect.y + rect.h - ((v - minVal) / (maxVal - minVal)) * rect.h;
  const uToX = (u) => rect.x + (u / 0.96) * rect.w;

  ctx.save();
  ctx.globalAlpha = clamp(alpha);

  // Floating white chart surface card
  drawCard(ctx, rect.x - 42, rect.y - 54, rect.w + 84, rect.h + 116, {
    radius: 26,
    fill: "rgba(255, 255, 255, 0.92)",
    border: COLORS.border,
    elevation: 1.0,
  });

  // Top header inside chart card
  ctx.font = fontSpec(700, compact ? 18 : 20, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("STRIPE PRIVATE VALUATION TRAJECTORY", rect.x, rect.y - 24);

  // Horizontal value gridlines
  const yTicks = maxVal > 130 ? [50, 95, 159] : [50, 75, 95, 115];
  for (const v of yTicks) {
    const gy = valToY(v);
    if (gy < rect.y - 6 || gy > rect.y + rect.h + 6) continue;
    ctx.save();
    ctx.strokeStyle = v === 95 ? "rgba(17, 19, 24, 0.14)" : "rgba(17, 19, 24, 0.065)";
    ctx.lineWidth = v === 95 ? 1.5 : 1;
    if (v === 95) ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(rect.x, gy);
    ctx.lineTo(rect.x + rect.w, gy);
    ctx.stroke();
    ctx.restore();

    // Y-axis tick label
    ctx.font = fontSpec(600, compact ? 16 : 18, env);
    ctx.fillStyle = v === 159 ? COLORS.indigo : v === 50 ? COLORS.crimson : COLORS.slateLight;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(`$${v}B`, rect.x - 12, gy);
  }

  // X-axis year ticks
  const xTicks = [
    { u: 0.00, text: "2021" },
    { u: 0.28, text: "Mar 2023" },
    { u: 0.50, text: "2024" },
    { u: 0.74, text: "Feb 2025" },
    { u: 0.96, text: "Feb 2026" },
  ];
  for (const xt of xTicks) {
    if (xt.u > drawProgress + 0.14 && xt.u > 0.50) continue;
    const tx = uToX(xt.u);
    ctx.font = fontSpec(600, compact ? 15 : 17, env);
    ctx.fillStyle = xt.u === 0.28 ? COLORS.crimson : xt.u === 0.96 && show2026 > 0.2 ? COLORS.indigo : COLORS.slate;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(xt.text, tx, rect.y + rect.h + 16);
  }

  // Skeptic dashed ceiling & flat/downward forecast (Beat 1: 0.8s..5.5s)
  if (skepticAlpha > 0.01) {
    const pTrough = getChartPoint(0.28, rect, maxVal, minVal);
    const yPeak = valToY(95);
    ctx.save();
    ctx.globalAlpha = clamp(alpha * skepticAlpha);

    // Dashed flat-to-declining skeptic projection from Mar 2023 trough
    ctx.strokeStyle = "rgba(225, 29, 72, 0.45)";
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(pTrough.x, pTrough.y);
    ctx.quadraticCurveTo(
      pTrough.x + rect.w * 0.22,
      pTrough.y + 8,
      pTrough.x + rect.w * 0.48,
      pTrough.y + 26
    );
    ctx.stroke();

    // "IPO WINDOW · MISSED?" pill along old $95B ceiling
    drawPill(ctx, rect.x + rect.w * 0.54, yPeak - 24, "IPO WINDOW · MISSED?", env, {
      bg: COLORS.crimsonSoft,
      fg: COLORS.crimson,
      border: COLORS.crimsonBorder,
      fontSize: 17,
      dotColor: COLORS.crimson,
      align: "center",
    });

    // Subtle "GROWTH PEAKED?" tag on the flat dashed line
    const tagP = prog(t, 3.55, 0.55, easeOutCubic);
    if (tagP > 0.01) {
      ctx.globalAlpha = clamp(alpha * skepticAlpha * tagP);
      drawPill(ctx, pTrough.x + rect.w * 0.34, pTrough.y + 44, "GROWTH PEAKED?", env, {
        bg: COLORS.cardMuted,
        fg: COLORS.slate,
        border: COLORS.borderStrong,
        fontSize: 16,
        align: "center",
      });
    }
    ctx.restore();
  }

  // Emerald profitability threshold line (Beat 3: 13.8s+)
  if (profLineProg > 0.01) {
    const p24 = getChartPoint(0.50, rect, maxVal, minVal);
    ctx.save();
    ctx.globalAlpha = clamp(alpha * profLineProg * 0.9);
    const endX = lerp(p24.x, rect.x + rect.w, profLineProg);
    ctx.strokeStyle = "rgba(16, 185, 129, 0.42)";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(p24.x, p24.y);
    ctx.lineTo(endX, p24.y);
    ctx.stroke();
    ctx.restore();
  }

  // 1) Crimson descent segment: u in [0, 0.28]
  const steps = 64;
  ctx.save();
  // Soft crimson fill under descent
  const crimGrad = ctx.createLinearGradient(0, valToY(95), 0, rect.y + rect.h);
  crimGrad.addColorStop(0, "rgba(225, 29, 72, 0.12)");
  crimGrad.addColorStop(1, "rgba(225, 29, 72, 0.00)");

  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const u = (i / 24) * 0.28;
    const p = getChartPoint(u, rect, maxVal, minVal);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  const pTrough = getChartPoint(0.28, rect, maxVal, minVal);
  const pStart = getChartPoint(0, rect, maxVal, minVal);
  ctx.lineTo(pTrough.x, rect.y + rect.h);
  ctx.lineTo(pStart.x, rect.y + rect.h);
  ctx.closePath();
  ctx.fillStyle = crimGrad;
  ctx.fill();

  // Crimson descent stroke
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const u = (i / 24) * 0.28;
    const p = getChartPoint(u, rect, maxVal, minVal);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.strokeStyle = COLORS.crimson;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();

  // 2) Electric Indigo rebound segment: u in [0.28, drawProgress]
  const endU = clamp(drawProgress, 0.28, 0.96);
  if (endU > 0.282) {
    ctx.save();
    const indGrad = ctx.createLinearGradient(0, valToY(159), 0, rect.y + rect.h);
    indGrad.addColorStop(0, "rgba(91, 75, 255, 0.20)");
    indGrad.addColorStop(1, "rgba(91, 75, 255, 0.00)");

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = lerp(0.28, endU, i / steps);
      const p = getChartPoint(u, rect, maxVal, minVal);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    const pHead = getChartPoint(endU, rect, maxVal, minVal);
    ctx.lineTo(pHead.x, rect.y + rect.h);
    ctx.lineTo(pTrough.x, rect.y + rect.h);
    ctx.closePath();
    ctx.fillStyle = indGrad;
    ctx.fill();

    // Indigo rebound stroke
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = lerp(0.28, endU, i / steps);
      const p = getChartPoint(u, rect, maxVal, minVal);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    // Active leading tip dot
    if (endU < 0.955) {
      ctx.fillStyle = "rgba(91, 75, 255, 0.22)";
      ctx.beginPath();
      ctx.arc(pHead.x, pHead.y, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = COLORS.indigo;
      ctx.beginPath();
      ctx.arc(pHead.x, pHead.y, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Node: Mar 2021 ($95B)
  drawDot(ctx, pStart.x, pStart.y, 6, COLORS.crimson, "#FFFFFF");
  ctx.font = fontSpec(700, compact ? 18 : 20, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("$95B Peak", pStart.x + 12, pStart.y - 10);

  // Node: Mar 2023 ($50B trough)
  if (troughGlow > 0.01) {
    ctx.fillStyle = `rgba(225, 29, 72, ${0.18 * troughGlow})`;
    ctx.beginPath();
    ctx.arc(pTrough.x, pTrough.y, 20 + Math.sin(t * 4) * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  drawDot(ctx, pTrough.x, pTrough.y, 8, COLORS.crimson, "#FFFFFF");
  drawPill(ctx, pTrough.x, pTrough.y + 32, "$50B TROUGH", env, {
    bg: COLORS.crimsonSoft,
    fg: COLORS.crimson,
    border: COLORS.crimsonBorder,
    fontSize: compact ? 15 : 17,
    align: "center",
  });

  // Node: 2024 ($1.4T + Profitable)
  const p2024 = getChartPoint(0.50, rect, maxVal, minVal);
  if (show2024 > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(alpha * show2024);
    drawDot(ctx, p2024.x, p2024.y, 8 * easeOutBack(show2024), COLORS.emerald, "#FFFFFF");
    if (compact) {
      drawPill(ctx, p2024.x, p2024.y - 30, "2024 · PROFITABLE", env, {
        bg: COLORS.emeraldSoft,
        fg: COLORS.emerald,
        border: COLORS.emeraldBorder,
        fontSize: 15,
        dotColor: COLORS.emerald,
        align: "center",
      });
    }
    ctx.restore();
  }

  // Node: Feb 2025 ($91.5B)
  const p2025 = getChartPoint(0.74, rect, maxVal, minVal);
  if (show2025 > 0.01) {
    const s = easeOutBack(show2025);
    ctx.save();
    ctx.globalAlpha = clamp(alpha * show2025);
    drawDot(ctx, p2025.x, p2025.y, 8.5 * s, COLORS.indigo, "#FFFFFF");

    // Compact badge for $91.5B
    const bw = compact ? 142 : 168;
    const bh = compact ? 58 : 66;
    const bx = p2025.x - bw / 2;
    const by = p2025.y - bh - 20;
    drawCard(ctx, bx, by, bw, bh, {
      radius: 14,
      fill: COLORS.card,
      border: COLORS.indigoBorder,
      elevation: 0.7,
    });
    ctx.font = fontSpec(800, compact ? 24 : 28, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("$91.5B", p2025.x, by + bh * 0.40);
    ctx.font = fontSpec(600, compact ? 13 : 14, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.fillText("FEB 2025 TENDER", p2025.x, by + bh * 0.78);
    ctx.restore();
  }

  // Node: Feb 2026 ($159B)
  const p159 = getChartPoint(0.96, rect, maxVal, minVal);
  if (show2026 > 0.01) {
    const s = easeOutBack(show2026);
    ctx.save();
    ctx.globalAlpha = clamp(alpha * show2026);
    // Pulsing indigo halo
    const pulse = 1 + Math.sin(t * 4.5) * 0.14;
    ctx.fillStyle = "rgba(91, 75, 255, 0.16)";
    ctx.beginPath();
    ctx.arc(p159.x, p159.y, 24 * pulse * s, 0, Math.PI * 2);
    ctx.fill();
    drawDot(ctx, p159.x, p159.y, 10 * s, COLORS.indigo, "#FFFFFF");

    // Hero $159B callout card tucked cleanly to upper-left of the peak
    const bw = compact ? 236 : 254;
    const bh = compact ? 88 : 96;
    const bx = p159.x - bw - 22;
    const by = p159.y - 22;
    drawCard(ctx, bx, by, bw, bh, {
      radius: 18,
      fill: COLORS.card,
      border: COLORS.indigo,
      borderWidth: 2,
      elevation: 1.1,
      accentGlow: true,
    });
    ctx.font = fontSpec(800, compact ? 40 : 44, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("$159B", bx + 20, by + 35);

    ctx.font = fontSpec(700, 14, env);
    ctx.fillStyle = COLORS.emerald;
    ctx.fillText("FEB 2026 · +218% REBOUND", bx + 20, by + 69);
    ctx.restore();
  }

  ctx.restore();
  return { p159, p2024, p2025, pTrough };
}

function drawDot(ctx, x, y, r, fill, ring) {
  ctx.save();
  ctx.fillStyle = ring;
  ctx.beginPath();
  ctx.arc(x, y, r + 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Beat 2 & Beat 3 right-side metric cards:
// 1. Strict Cost Discipline (6.0s..15.2s)
// 2. >30% Annual Payment Volume Compounding + $1.4T & Full Profitability (8.0s..15.5s)
export function drawResetMetrics(ctx, t, env, x, y, w, alpha, timing) {
  if (alpha <= 0.01) return;

  const costIn = prog(t, timing.costStart, 0.55, easeOutCubic);
  const volIn = prog(t, timing.volStart, 0.55, easeOutCubic);
  const t14In = prog(t, timing.vol14Start, 0.65, easeOutQuart);
  const profIn = prog(t, timing.profStart, 0.60, easeOutCubic);

  ctx.save();
  ctx.globalAlpha = clamp(alpha);

  // Card 1: Cost Discipline (top card)
  if (costIn > 0.01) {
    const cy = y + (1 - costIn) * 28;
    const ch = 198;
    ctx.save();
    ctx.globalAlpha = clamp(alpha * costIn);
    drawCard(ctx, x, cy, w, ch, { radius: 22, elevation: 0.9 });

    drawPill(ctx, x + 24, cy + 32, "COST DISCIPLINE", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 15,
      dotColor: COLORS.indigo,
    });

    // Visual metaphor: OPEX bar trimming down cleanly vs Margin expanding
    const trimP = prog(t, timing.costStart + 0.35, 0.95, easeInOutCubic);
    const barX = x + 24;
    const barW = w - 48;

    // Row 1: Operating Costs trimming down
    ctx.font = fontSpec(600, 17, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Operating Overhead", barX, cy + 78);

    const oldW = barW * 0.86;
    const newW = lerp(oldW, barW * 0.54, trimP);
    // Ghost trimmed area
    roundRectPath(ctx, barX, cy + 94, oldW, 18, 9);
    ctx.fillStyle = COLORS.crimsonSoft;
    ctx.fill();
    // Active disciplined bar
    roundRectPath(ctx, barX, cy + 94, newW, 18, 9);
    ctx.fillStyle = COLORS.ink;
    ctx.fill();

    ctx.font = fontSpec(700, 16, env);
    ctx.fillStyle = COLORS.crimson;
    ctx.textAlign = "right";
    ctx.fillText("TRIMMED", barX + barW, cy + 78);

    // Row 2: Operating Margin expanding in emerald
    ctx.font = fontSpec(600, 17, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.fillText("Operating Leverage", barX, cy + 138);

    const levW = lerp(barW * 0.22, barW * 0.84, trimP);
    roundRectPath(ctx, barX, cy + 154, barW, 18, 9);
    ctx.fillStyle = COLORS.cardMuted;
    ctx.fill();
    roundRectPath(ctx, barX, cy + 154, levW, 18, 9);
    ctx.fillStyle = COLORS.emerald;
    ctx.fill();

    ctx.font = fontSpec(700, 16, env);
    ctx.fillStyle = COLORS.emerald;
    ctx.textAlign = "right";
    ctx.fillText("EFFICIENCY UP", barX + barW, cy + 138);

    ctx.restore();
  }

  // Card 2: Payment Volume Compounding (>30%/yr -> $1.4T -> Full Profitability)
  if (volIn > 0.01) {
    const vy = y + 224 + (1 - volIn) * 32;
    const vh = 436;
    ctx.save();
    ctx.globalAlpha = clamp(alpha * volIn);
    drawCard(ctx, x, vy, w, vh, {
      radius: 24,
      border: profIn > 0.2 ? COLORS.emeraldBorder : COLORS.border,
      borderWidth: profIn > 0.2 ? 2 : 1.5,
      elevation: 1.0,
    });

    drawPill(ctx, x + 24, vy + 34, "ANNUAL PAYMENT VOLUME", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 15,
      dotColor: COLORS.indigo,
    });

    // +30%+ / YR compounding badge on top right
    const badgeP = prog(t, timing.thirtyStart, 0.45, easeOutBack);
    if (badgeP > 0.01) {
      ctx.save();
      ctx.globalAlpha = clamp(alpha * volIn * badgeP);
      drawPill(ctx, x + w - 24, vy + 34, "+30%+ / YR", env, {
        bg: COLORS.emeraldSoft,
        fg: COLORS.emerald,
        border: COLORS.emeraldBorder,
        fontSize: 16,
        align: "right",
      });
      ctx.restore();
    }

    // Hero figure: counts up to $1.4T when 2024 hits
    const volVal = lerp(0.82, 1.40, t14In);
    const heroText = t14In > 0.05 ? `$${volVal.toFixed(1)}T` : "30%+ CAGR";
    ctx.font = fontSpec(800, t14In > 0.05 ? 60 : 44, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(heroText, x + 24, vy + 94);

    if (t14In > 0.15) {
      ctx.font = fontSpec(700, 17, env);
      ctx.fillStyle = COLORS.indigo;
      ctx.fillText("2024 TOTAL VOLUME (+38% YoY)", x + 210, vy + 98);
    }

    // 3 Compounding bars: 2022 ($817B), 2023 ($1.0T), 2024 ($1.4T)
    const bars = [
      { yr: "2022", val: "$0.8T", frac: 0.56, start: timing.volStart + 0.10 },
      { yr: "2023", val: "$1.0T", frac: 0.72, start: timing.volStart + 0.35 },
      { yr: "2024", val: "$1.4T", frac: 1.00, start: timing.vol14Start - 0.15 },
    ];
    const barAreaX = x + 36;
    const barAreaW = w - 72;
    const barBaseY = vy + 314;
    const barMaxH = 128;
    const gap = 28;
    const bw = (barAreaW - gap * 2) / 3;

    for (let i = 0; i < bars.length; i++) {
      const b = bars[i];
      const bp = prog(t, b.start, 0.55, easeOutQuart);
      const bh = barMaxH * b.frac * bp;
      const bx = barAreaX + i * (bw + gap);
      const by = barBaseY - bh;

      // Subtle background track
      roundRectPath(ctx, bx, barBaseY - barMaxH, bw, barMaxH, 12);
      ctx.fillStyle = COLORS.cardMuted;
      ctx.fill();

      if (bh > 2) {
        roundRectPath(ctx, bx, by, bw, bh, 12);
        ctx.fillStyle = i === 2 ? COLORS.indigo : "rgba(91, 75, 255, 0.42)";
        ctx.fill();
      }

      // Value label above bar
      if (bp > 0.35) {
        ctx.font = fontSpec(700, 18, env);
        ctx.fillStyle = i === 2 ? COLORS.indigo : COLORS.ink;
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(b.val, bx + bw / 2, by - 6);
      }

      // Year label below
      ctx.font = fontSpec(600, 16, env);
      ctx.fillStyle = COLORS.slate;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(b.yr, bx + bw / 2, barBaseY + 10);
    }

    // Emerald Full Profitability Strip at bottom of card (13.8s+)
    if (profIn > 0.01) {
      const py = vy + 356;
      ctx.save();
      ctx.globalAlpha = clamp(alpha * volIn * profIn);
      roundRectPath(ctx, x + 22, py, w - 44, 58, 16);
      ctx.fillStyle = COLORS.emeraldSoft;
      ctx.fill();
      ctx.strokeStyle = COLORS.emeraldBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      drawCheckmark(ctx, x + 56, py + 29, 18, prog(t, timing.profStart + 0.1, 0.55, easeOutCubic));

      ctx.font = fontSpec(800, 22, env);
      ctx.fillStyle = COLORS.emerald;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("FULL PROFITABILITY REACHED", x + 88, py + 30);
      ctx.restore();
    }

    ctx.restore();
  }

  ctx.restore();
}
