// Valuation Rollercoaster Chart Renderer for Section 10 (6:24–7:01)
// Matches sec09's exact closing chart geometry at t = 0 for a seamless cut,
// then drives the full $36B -> $95B -> crimson drop -> $50B -> indigo rebound arc.
import { COLORS, SAFE, fontSpec } from "/shared/theme.js";
import { clamp, lerp, easeOutCubic } from "/shared/ease.js";
import { drawCard, drawPill, roundRectPath } from "/shared/ui.js";

// Exact chart layout matching sec09's closing frame
export function getChartLayout(w, h, dockP = 0) {
  // Full-screen layout (dockP = 0)
  const full = {
    cx: 100,
    cy: 206,
    cw: w - 200,
    ch: 774,
    padL: 128,
    padR: 72,
    padT: 68,
    padB: 92,
  };
  // Compact top timeline ribbon (dockP = 1) during Nov 2022 layoff split
  const docked = {
    cx: 100,
    cy: 92,
    cw: w - 200,
    ch: 158,
    padL: 112,
    padR: 64,
    padT: 26,
    padB: 38,
  };

  const cx = lerp(full.cx, docked.cx, dockP);
  const cy = lerp(full.cy, docked.cy, dockP);
  const cw = lerp(full.cw, docked.cw, dockP);
  const ch = lerp(full.ch, docked.ch, dockP);
  const padL = lerp(full.padL, docked.padL, dockP);
  const padR = lerp(full.padR, docked.padR, dockP);
  const padT = lerp(full.padT, docked.padT, dockP);
  const padB = lerp(full.padB, docked.padB, dockP);

  const px0 = cx + padL;
  const px1 = cx + cw - padR;
  const py0 = cy + padT;
  const py1 = cy + ch - padB;
  return { cx, cy, cw, ch, px0, px1, py0, py1, pw: px1 - px0, ph: py1 - py0 };
}

// Continuous valuation curve function: xFrac in [0, 0.96] -> valuation in $B
// Key milestones:
//   xFrac = 0.000 -> $36B (2020)
//   xFrac = 0.315 -> $92B (exact handoff point from sec09!)
//   xFrac = 0.355 -> $95B (March 2021 peak)
//   xFrac = 0.640 -> $74B (Mid 2022 rate hikes)
//   xFrac = 0.760 -> $63B (Nov 2022 layoffs)
//   xFrac = 0.875 -> $50B (March 2023 trough)
//   xFrac = 0.955 -> $56B (Indigo rebound beginning for sec11)
export function valuationAt(xFrac) {
  if (xFrac <= 0.315) {
    const norm = clamp(xFrac / 0.315, 0, 1);
    return 36 + 56 * Math.pow(norm, 1.55);
  }
  if (xFrac <= 0.355) {
    // Smooth crest into $95B peak
    const u = (xFrac - 0.315) / 0.04;
    const smooth = 1 - Math.pow(1 - u, 2);
    return 92 + 3 * smooth;
  }
  if (xFrac <= 0.875) {
    // Dramatic crimson rollercoaster descent from $95B -> $50B
    const u = (xFrac - 0.355) / (0.875 - 0.355);
    // Smooth S-curve with slight mid-2022 shelf
    const base = 95 - 45 * (3 * u * u - 2 * u * u * u);
    const shelf = Math.sin(u * Math.PI * 2) * 2.2;
    return clamp(base + shelf, 50, 95);
  }
  // Upward bend in electric indigo from $50B -> $60B (hands off to sec11)
  const u = (xFrac - 0.875) / (0.96 - 0.875);
  return 50 + 10.0 * Math.pow(clamp(u, 0, 1), 1.55);
}

export function pointOnChart(layout, xFrac, valB) {
  const x = lerp(layout.px0, layout.px1, xFrac);
  const y = lerp(layout.py1, layout.py0, valB / 100);
  return { x, y };
}

/**
 * Draws the shared Valuation Chart card, grid, axes, and multi-phase curve.
 */
export function drawValuationChart(ctx, env, t, w, h, opts = {}) {
  const {
    dockP = 0,
    maxFrac = 0.315,
    headerPill = "VALUATION TRAJECTORY · 2021",
    headerPillTone = "indigo", // "indigo" | "crimson"
    headerTitle = "Stripe Valuation Chart",
    activeYear = "2021",
    showPeakMarker = 0,
    showTroughMarker = 0,
    showHalfDropBracket = 0,
    showDashedProjection = 0,
    projectionCrack = 0,
    pulseHead = true,
    showTipPill = 0,
    tipPillText = "",
    tipPillTone = "indigo",
  } = opts;

  const layout = getChartLayout(w, h, dockP);
  const { cx, cy, cw, ch, px0, px1, py0, py1 } = layout;

  // Header (fades out cleanly as chart docks into top ribbon)
  const headerAlpha = clamp(1 - dockP * 2.4);
  if (headerAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = headerAlpha;
    const isCrimson = headerPillTone === "crimson";
    drawPill(ctx, SAFE.x, 96, headerPill, env, {
      bg: isCrimson ? COLORS.crimsonSoft : COLORS.indigoSoft,
      fg: isCrimson ? COLORS.crimson : COLORS.indigo,
      border: isCrimson ? COLORS.crimsonBorder : COLORS.indigoBorder,
      fontSize: 15,
      dotColor: isCrimson ? COLORS.crimson : COLORS.indigo,
    });
    ctx.font = fontSpec(800, 44, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(headerTitle, SAFE.x, 134);
    ctx.restore();
  }

  // Main chart card
  drawCard(ctx, cx, cy, cw, ch, {
    radius: lerp(28, 22, dockP),
    fill: COLORS.card,
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: lerp(1.1, 0.7, dockP),
  });

  // Horizontal valuation gridlines
  const yTicks = dockP > 0.5
    ? [
        { val: 100, label: "$100B" },
        { val: 50, label: "$50B" },
      ]
    : [
        { val: 100, label: "$100B" },
        { val: 75, label: "$75B" },
        { val: 50, label: "$50B" },
        { val: 25, label: "$25B" },
        { val: 0, label: "$0B" },
      ];

  for (const yt of yTicks) {
    const y = lerp(py1, py0, yt.val / 100);
    ctx.strokeStyle = yt.val === 0 ? COLORS.borderStrong : COLORS.border;
    ctx.lineWidth = yt.val === 0 ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(px0, y);
    ctx.lineTo(px1, y);
    ctx.stroke();

    ctx.font = fontSpec(600, lerp(16, 13, dockP), env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(yt.label, px0 - lerp(22, 16, dockP), y);
  }

  // Vertical year ticks (2020, 2021, 2022, 2023)
  const xTicks = [
    { frac: 0.0, label: "2020" },
    { frac: 0.30, label: "2021" },
    { frac: 0.64, label: "2022" },
    { frac: 0.96, label: "2023" },
  ];
  for (const xt of xTicks) {
    const x = lerp(px0, px1, xt.frac);
    const isActive = xt.label === activeYear;
    const activeColor = (xt.label === "2022" || xt.label === "2023") && maxFrac > 0.42
      ? COLORS.crimson
      : COLORS.indigo;
    const activeBorder = (xt.label === "2022" || xt.label === "2023") && maxFrac > 0.42
      ? COLORS.crimsonBorder
      : COLORS.indigoBorder;

    ctx.strokeStyle = isActive ? activeBorder : COLORS.gridLine;
    ctx.lineWidth = isActive ? 1.8 : 1;
    ctx.setLineDash(isActive ? [6, 6] : []);
    ctx.beginPath();
    ctx.moveTo(x, py0);
    ctx.lineTo(x, py1);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = fontSpec(isActive ? 800 : 600, lerp(17, 13, dockP), env);
    ctx.fillStyle = isActive ? activeColor : COLORS.slate;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(xt.label, x, py1 + lerp(22, 10, dockP));
  }

  // Optional dashed "Lockdown Assumption" straight-up extrapolation line from March 2021 peak
  if (showDashedProjection > 0.01 && dockP < 0.7) {
    const projAlpha = showDashedProjection * (1 - dockP * 1.4);
    if (projAlpha > 0.01) {
      const pStart = pointOnChart(layout, 0.355, 95);
      const pEnd = pointOnChart(layout, lerp(0.355, 0.62, showDashedProjection), lerp(95, 106, showDashedProjection));
      ctx.save();
      ctx.globalAlpha = clamp(projAlpha);
      const cracked = projectionCrack > 0.01;
      ctx.strokeStyle = cracked ? "rgba(225, 29, 72, 0.45)" : "rgba(91, 75, 255, 0.45)";
      ctx.lineWidth = 3;
      ctx.setLineDash([9, 8]);
      ctx.beginPath();
      if (!cracked) {
        ctx.moveTo(pStart.x, pStart.y);
        ctx.lineTo(pEnd.x, pEnd.y);
      } else {
        // Broken into two drifting halves
        const midX = lerp(pStart.x, pEnd.x, 0.5);
        const midY = lerp(pStart.y, pEnd.y, 0.5);
        ctx.moveTo(pStart.x, pStart.y);
        ctx.lineTo(midX - 8, midY - 2);
        const dropY = projectionCrack * 34;
        ctx.moveTo(midX + 10, midY + dropY);
        ctx.lineTo(pEnd.x + 8, pEnd.y + dropY * 1.45);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Label above dashed line (positioned cleanly right of the MAR 2021 peak pill)
      if (showDashedProjection > 0.45 && projectionCrack < 0.7) {
        ctx.font = fontSpec(700, 14, env);
        ctx.fillStyle = cracked ? COLORS.crimson : COLORS.indigo;
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        ctx.globalAlpha = clamp(projAlpha) * (1 - projectionCrack * 0.9);
        ctx.fillText("LOCKDOWN PROJECTION ↗", pStart.x + 128, pStart.y - 24);
      }

      // Crisp crimson fracture X when assumptions break
      if (projectionCrack > 0.05) {
        const cxMid = lerp(pStart.x, pEnd.x, 0.5);
        const cyMid = lerp(pStart.y, pEnd.y, 0.5) + projectionCrack * 10;
        const r = 14 * easeOutCubic(projectionCrack);
        ctx.globalAlpha = clamp(projAlpha) * clamp(projectionCrack * 1.3);
        ctx.fillStyle = COLORS.crimsonSoft;
        ctx.strokeStyle = COLORS.crimson;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cxMid, cyMid, r + 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cxMid - r * 0.55, cyMid - r * 0.55);
        ctx.lineTo(cxMid + r * 0.55, cyMid + r * 0.55);
        ctx.moveTo(cxMid + r * 0.55, cyMid - r * 0.55);
        ctx.lineTo(cxMid - r * 0.55, cyMid + r * 0.55);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Sample curve into three semantic segments:
  // 1) Indigo surge: [0, min(maxFrac, 0.355)]
  // 2) Crimson crash: [0.355, min(maxFrac, 0.875)]
  // 3) Indigo rebound: [0.875, maxFrac]
  const strokeW = lerp(5.5, 3.6, dockP);

  // Helper to draw one colored segment with area fill
  function drawSegment(f0, f1, strokeColor, fillTopRgba, fillBotRgba, samples = 48) {
    if (f1 <= f0 + 0.0005) return null;
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const f = lerp(f0, f1, i / samples);
      const val = valuationAt(f);
      const pt = pointOnChart(layout, f, val);
      pts.push({ x: pt.x, y: pt.y, val, f });
    }

    // Area fill
    const grad = ctx.createLinearGradient(0, py0, 0, py1);
    grad.addColorStop(0, fillTopRgba);
    grad.addColorStop(1, fillBotRgba);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, py1);
    for (const p of pts) ctx.lineTo(p.x, p.y);
    ctx.lineTo(pts[pts.length - 1].x, py1);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Crisp stroke
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeW;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    return pts[pts.length - 1];
  }

  let head = null;
  const seg1End = Math.min(maxFrac, 0.355);
  head = drawSegment(0, seg1End, COLORS.indigo, "rgba(91, 75, 255, 0.22)", "rgba(91, 75, 255, 0.01)", 52);

  if (maxFrac > 0.355) {
    const seg2End = Math.min(maxFrac, 0.875);
    head = drawSegment(0.355, seg2End, COLORS.crimson, "rgba(225, 29, 72, 0.19)", "rgba(225, 29, 72, 0.01)", 64) || head;
  }

  if (maxFrac > 0.875) {
    head = drawSegment(0.875, maxFrac, COLORS.indigo, "rgba(91, 75, 255, 0.22)", "rgba(91, 75, 255, 0.01)", 24) || head;
  }

  // March 2021 $95B Peak Marker
  if (showPeakMarker > 0.01) {
    const pPeak = pointOnChart(layout, 0.355, 95);
    ctx.save();
    ctx.globalAlpha = clamp(showPeakMarker);

    // Subtle vertical guide line from peak to x-axis
    if (dockP < 0.5) {
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(pPeak.x, pPeak.y + 12);
      ctx.lineTo(pPeak.x, py1);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Glowing peak ring
    const pulse = (Math.sin(t * 4.5) + 1) * 0.5;
    ctx.fillStyle = `rgba(91, 75, 255, ${0.14 + 0.1 * pulse})`;
    ctx.beginPath();
    ctx.arc(pPeak.x, pPeak.y, lerp(20, 10, dockP) + pulse * 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(pPeak.x, pPeak.y, lerp(8, 5, dockP), 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(pPeak.x, pPeak.y, lerp(3.4, 2, dockP), 0, Math.PI * 2);
    ctx.fill();

    if (dockP < 0.45) {
      // Peak pill directly above/left of $95B dot
      drawPill(ctx, pPeak.x, pPeak.y - 36, "MAR 2021 · $95B PEAK", env, {
        bg: COLORS.indigo,
        fg: "#FFFFFF",
        border: null,
        fontSize: 16,
        weight: 800,
        padX: 16,
        padY: 8,
        align: "center",
      });
    } else {
      ctx.font = fontSpec(800, 13, env);
      ctx.fillStyle = COLORS.indigo;
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText("$95B", pPeak.x, pPeak.y - 10);
    }
    ctx.restore();
  }

  // -47% Valuation Drop Bracket ($95B peak horizontal ref -> $50B trough)
  if (showHalfDropBracket > 0.01 && dockP < 0.4) {
    const pPeak = pointOnChart(layout, 0.355, 95);
    const pTrough = pointOnChart(layout, 0.875, 50);
    const bx = pTrough.x;
    const animY = lerp(pPeak.y, pTrough.y, easeOutCubic(showHalfDropBracket));

    ctx.save();
    ctx.globalAlpha = clamp(showHalfDropBracket);
    // Horizontal dashed reference line from $95B peak across to March 2023
    ctx.strokeStyle = "rgba(225, 29, 72, 0.32)";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.moveTo(pPeak.x + 16, pPeak.y);
    ctx.lineTo(bx, pPeak.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Vertical drop arrow from $95B down to $50B
    ctx.strokeStyle = COLORS.crimson;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(bx, pPeak.y + 8);
    ctx.lineTo(bx, animY - 14);
    ctx.stroke();

    // Arrowhead
    if (showHalfDropBracket > 0.35) {
      ctx.fillStyle = COLORS.crimson;
      ctx.beginPath();
      ctx.moveTo(bx, animY - 12);
      ctx.lineTo(bx - 7, animY - 24);
      ctx.lineTo(bx + 7, animY - 24);
      ctx.closePath();
      ctx.fill();
    }

    // "-47% · NEARLY IN HALF" crimson badge centered on drop line
    const midY = (pPeak.y + pTrough.y) * 0.5;
    drawPill(ctx, bx - 18, midY, "-47%  ($95B → $50B)", env, {
      bg: COLORS.crimsonSoft,
      fg: COLORS.crimson,
      border: COLORS.crimsonBorder,
      fontSize: 16,
      weight: 800,
      padX: 16,
      padY: 8,
      align: "right",
    });
    ctx.restore();
  }

  // March 2023 $50B Trough Marker
  if (showTroughMarker > 0.01 && dockP < 0.4) {
    const pTrough = pointOnChart(layout, 0.875, 50);
    ctx.save();
    ctx.globalAlpha = clamp(showTroughMarker);

    ctx.fillStyle = COLORS.crimson;
    ctx.beginPath();
    ctx.arc(pTrough.x, pTrough.y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(pTrough.x, pTrough.y, 3.2, 0, Math.PI * 2);
    ctx.fill();

    drawPill(ctx, pTrough.x, pTrough.y + 42, "MAR 2023 · $50B", env, {
      bg: COLORS.crimson,
      fg: "#FFFFFF",
      border: null,
      fontSize: 17,
      weight: 800,
      padX: 18,
      padY: 9,
      align: "center",
    });
    ctx.restore();
  }

  // Live pulsing head node
  if (head && pulseHead) {
    const isRebound = maxFrac > 0.875;
    const isCrash = maxFrac > 0.355 && !isRebound;
    const nodeColor = isCrash ? COLORS.crimson : COLORS.indigo;
    const glowRgba = isCrash ? "rgba(225, 29, 72," : "rgba(91, 75, 255,";
    const pulse = (Math.sin(t * 6.5) + 1) * 0.5;

    ctx.fillStyle = `${glowRgba} ${0.18 + 0.16 * pulse})`;
    ctx.beginPath();
    ctx.arc(head.x, head.y, lerp(18, 10, dockP) + pulse * lerp(6, 3, dockP), 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = nodeColor;
    ctx.beginPath();
    ctx.arc(head.x, head.y, lerp(8, 5, dockP), 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(head.x, head.y, lerp(3.2, 2, dockP), 0, Math.PI * 2);
    ctx.fill();

    // Floating tip pill (matches sec09's opening callout pill at t = 0)
    if (showTipPill > 0.01 && tipPillText && dockP < 0.35) {
      ctx.save();
      ctx.globalAlpha = clamp(showTipPill);
      const isCrimsonPill = tipPillTone === "crimson";
      drawPill(ctx, head.x + 22, head.y - 14, tipPillText, env, {
        bg: isCrimsonPill ? COLORS.crimson : COLORS.indigo,
        fg: "#FFFFFF",
        border: null,
        fontSize: 18,
        weight: 800,
        padX: 18,
        padY: 9,
      });
      ctx.restore();
    }
  }

  return { layout, head };
}
