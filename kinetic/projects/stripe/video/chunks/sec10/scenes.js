// Section 10 Scenes: The Crash and the Comeback (6:24–7:01, 36.80s)
// Theme A: Alabaster Paper & Electric Indigo (Light-Mode BetterWay Visual System)
import { COLORS, SAFE, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutBack,
  prog,
} from "/shared/ease.js";
import {
  drawCard,
  drawPill,
  drawBagIcon,
  drawSourceTag,
  roundRectPath,
} from "/shared/ui.js";
import { drawValuationChart, pointOnChart } from "./chart.js";

// Small crisp vector storefront icon for physical retail shift
function drawStorefrontIcon(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Roof awning
  ctx.beginPath();
  ctx.moveTo(-r * 0.85, -r * 0.25);
  ctx.lineTo(-r * 0.65, -r * 0.72);
  ctx.lineTo(r * 0.65, -r * 0.72);
  ctx.lineTo(r * 0.85, -r * 0.25);
  ctx.closePath();
  ctx.stroke();

  // Building walls
  ctx.beginPath();
  ctx.moveTo(-r * 0.7, -r * 0.25);
  ctx.lineTo(-r * 0.7, r * 0.72);
  ctx.lineTo(r * 0.7, r * 0.72);
  ctx.lineTo(r * 0.7, -r * 0.25);
  ctx.stroke();

  // Door
  ctx.beginPath();
  ctx.moveTo(-r * 0.2, r * 0.72);
  ctx.lineTo(-r * 0.2, r * 0.16);
  ctx.lineTo(r * 0.2, r * 0.16);
  ctx.lineTo(r * 0.2, r * 0.72);
  ctx.stroke();
  ctx.restore();
}

// Crisp circular portrait avatar with custom source crop
function drawAvatar(ctx, img, cx, cy, r, crop, borderColor = COLORS.border) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = COLORS.bgSubtle;
  ctx.fill();
  ctx.clip();

  if (img && img.width > 0) {
    const sx = crop.sx * img.width;
    const sy = crop.sy * img.height;
    const sw = crop.sw * img.width;
    const sh = crop.sh * img.height;
    ctx.drawImage(img, sx, sy, sw, sh, cx - r, cy - r, r * 2, r * 2);
  }
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Computes the unified valuation chart state across the entire 36.80s section
 * so the chart moves continuously without any jarring jumps between scenes.
 */
export function renderUnifiedTimeline(ctx, env, t, w, h, cues, images) {
  const {
    tSurge,
    tMarch2021,
    t600M,
    t95B,
    tMostValuable,
    tHired,
    tRates,
    tShoppers,
    tBroke,
    tNov2022,
    tCollison,
    tOverhired,
    tLaidOff,
    tFourteen,
    tFourMonths,
    tMarch2023,
    t65B,
    tTaxBills,
    tCutting,
    t50B,
  } = cues;

  // 1. Continuous curve progress (maxFrac)
  // Opens at EXACT sec09 end: xFrac = 0.315 ($92B)
  let maxFrac = 0.315;
  if (t >= 0.4 && t < tRates) {
    // Climbs smoothly from $92B (0.315) to $95B peak (0.355) by March 2021
    const pPeak = prog(t, 0.5, tMarch2021 - 0.1, easeOutCubic);
    maxFrac = lerp(0.315, 0.355, pPeak);
  } else if (t >= tRates && t < tNov2022) {
    // Turns crimson and drops through 2022 toward Nov 2022 (0.76)
    const pDrop1 = prog(t, tRates, tNov2022 - tRates, easeInOutCubic);
    maxFrac = lerp(0.355, 0.74, pDrop1);
  } else if (t >= tNov2022 && t < tFourMonths) {
    // Slow slide into Nov 2022 ($63B) while docked in top ribbon
    const pNov = prog(t, tNov2022, 3.0, easeOutCubic);
    maxFrac = lerp(0.74, 0.77, pNov);
  } else if (t >= tFourMonths && t < tCutting) {
    // Slides toward March 2023 as $6.5B round is explained
    const pPreCut = prog(t, tFourMonths + 0.4, tCutting - tFourMonths - 0.4, easeInOutCubic);
    maxFrac = lerp(0.77, 0.835, pPreCut);
  } else if (t >= tCutting && t < t50B + 0.35) {
    // Drops decisively to $50B trough at March 2023 (0.875)
    const pCut = prog(t, tCutting, t50B + 0.35 - tCutting, easeOutCubic);
    maxFrac = lerp(0.835, 0.875, pCut);
  } else if (t >= t50B + 0.35) {
    // Begins bending upward in electric indigo (0.875 -> 0.955) for sec11 handoff!
    const pRebound = prog(t, t50B + 0.35, 36.80 - (t50B + 0.35), easeInOutCubic);
    maxFrac = lerp(0.875, 0.955, pRebound);
  }

  // 2. Chart dock progress (0 = full-screen, 1 = compact top ribbon during Nov 2022 layoffs)
  const dockIn = prog(t, tNov2022 - 0.15, 0.7, easeInOutCubic);
  const dockOut = prog(t, tFourMonths + 0.1, 0.75, easeInOutCubic);
  const dockP = clamp(dockIn - dockOut);

  // 3. Header state & chart annotations
  let headerPill = "VALUATION TRAJECTORY · 2021";
  let headerPillTone = "indigo";
  let headerTitle = "Stripe Valuation Chart";
  let activeYear = "2021";

  if (t >= tRates && t < tFourMonths) {
    headerPill = "2022 MACRO CONTRACTION";
    headerPillTone = "crimson";
    headerTitle = "Rates Climb, E-Commerce Cools";
    activeYear = "2022";
  } else if (t >= tFourMonths && t < t50B + 0.4) {
    headerPill = "MARCH 2023 VALUATION RESET";
    headerPillTone = "crimson";
    headerTitle = "From $95B Peak to $50B Reset";
    activeYear = "2023";
  } else if (t >= t50B + 0.4) {
    headerPill = "MARCH 2023 · THE INFLECTION";
    headerPillTone = "indigo";
    headerTitle = "From $95B Peak to $50B Reset";
    activeYear = "2023";
  }

  // Smooth transition from sec09's "2021 · $92B ↑" tip pill into the permanent March 2021 Peak badge
  const showTipPill = 1 - prog(t, tMarch2021 - 0.1, 0.45, easeOutCubic);
  const showPeakMarker = prog(t, tMarch2021, 0.55, easeOutCubic);

  // Dashed lockdown projection line (appears during hiring, cracks when assumptions break, fades before layoffs)
  const projIn = prog(t, tHired + 0.3, 0.85, easeOutCubic);
  const projOut = prog(t, tNov2022 - 0.4, 0.4, easeOutCubic);
  const showDashedProjection = clamp(projIn - projOut);
  const projectionCrack = prog(t, tBroke - 0.15, 0.55, easeOutBack);

  const showTroughMarker = prog(t, t50B - 0.15, 0.55, easeOutCubic);
  const showHalfDropBracket = prog(t, tCutting + 0.2, 0.9, easeOutCubic);

  const curVal = Math.round(lerp(92, 95, clamp((maxFrac - 0.315) / 0.04)));

  // Draw the master Valuation Chart
  const { layout } = drawValuationChart(ctx, env, t, w, h, {
    dockP,
    maxFrac,
    headerPill,
    headerPillTone,
    headerTitle,
    activeYear,
    showPeakMarker,
    showTroughMarker,
    showHalfDropBracket,
    showDashedProjection,
    projectionCrack,
    pulseHead: true,
    showTipPill,
    tipPillText: `2021 · $${curVal}B ↑`,
    tipPillTone: "indigo",
  });

  // =========================================================================
  // OVERLAY A: Right-Side Peak, #1 Startup & Rapid Hiring Panel (2.40s – 12.90s)
  // Sits cleanly inside the open right half of the chart (x: 920..1710)
  // =========================================================================
  const rightPanelFadeOut = 1 - prog(t, tRates - 0.35, 0.5, easeOutCubic);
  if (t >= tSurge - 0.2 && rightPanelFadeOut > 0.01) {
    renderPeakAndHiringOverlay(ctx, env, t, layout, cues, rightPanelFadeOut);
  }

  // =========================================================================
  // OVERLAY B: 2022 Macro Shock Cards — Interest Rates + Physical Stores (13.10s – 18.95s)
  // Positioned cleanly in the lower-left and upper-right open zones of the chart
  // =========================================================================
  const macroFadeOut = 1 - prog(t, tNov2022 - 0.35, 0.4, easeOutCubic);
  if (t >= tRates - 0.1 && macroFadeOut > 0.01) {
    renderMacroShockOverlay(ctx, env, t, layout, cues, macroFadeOut);
  }

  // =========================================================================
  // OVERLAY C: Nov 2022 Split — Collison Founders Memo + 14% Layoff Grid (18.80s – 26.35s)
  // Sits below the docked top valuation ribbon (y: 274..986)
  // =========================================================================
  const layoffIn = prog(t, tNov2022 + 0.05, 0.65, easeOutCubic);
  const layoffOut = 1 - prog(t, tFourMonths - 0.05, 0.55, easeOutCubic);
  const layoffAlpha = clamp(layoffIn * layoffOut);
  if (layoffAlpha > 0.01) {
    renderLayoffSplitScene(ctx, env, t, w, h, cues, images, layoffAlpha);
  }

  // =========================================================================
  // OVERLAY D: March 2023 $6.5B Employee Tax-Bill Flow Card (26.60s – 33.40s)
  // Sits cleanly in the lower-left / center-left open area below the curve
  // =========================================================================
  const taxCardIn = prog(t, tMarch2023 - 0.1, 0.6, easeOutCubic);
  const taxCardOut = 1 - prog(t, tCutting - 0.1, 0.55, easeOutCubic);
  const taxCardAlpha = clamp(taxCardIn * taxCardOut);
  if (taxCardAlpha > 0.01) {
    renderTaxRoundOverlay(ctx, env, t, layout, cues, taxCardAlpha);
  }

  // Subtle source tag when citing Wikipedia funding/layoff facts
  const srcAlpha = prog(t, t600M, 0.5) * (1 - prog(t, 36.2, 0.5));
  drawSourceTag(ctx, w, h, "Source: Stripe · Wikipedia Funding History (2021–2023)", env, srcAlpha);
}

/**
 * Overlay A: $600M Round, $95B #1 Private Startup Leaderboard, and Rapid Hiring Grid
 */
function renderPeakAndHiringOverlay(ctx, env, t, layout, cues, masterAlpha) {
  const { tSurge, t600M, t95B, tMostValuable, tHired } = cues;

  // Compact Pandemic E-Commerce Surge pill near the rising curve (left side, 2.40s–12.5s)
  const surgeP = prog(t, tSurge, 0.5, easeOutCubic);
  if (surgeP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(surgeP * masterAlpha);
    const sx = layout.px0 + 48;
    const sy = layout.py0 + 18 + (1 - surgeP) * 14;
    drawCard(ctx, sx, sy, 290, 68, {
      radius: 16,
      fill: COLORS.bg,
      border: COLORS.indigoBorder,
      elevation: 0.4,
    });
    drawBagIcon(ctx, sx + 34, sy + 34, 15, COLORS.indigo);
    ctx.font = fontSpec(700, 15, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("PANDEMIC E-COMMERCE", sx + 62, sy + 25);
    ctx.font = fontSpec(600, 14, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("Online spending surge ↑", sx + 62, sy + 46);
    ctx.restore();
  }

  // Right-side Hero Detail Card (sits cleanly in open space right of 2021 peak)
  // Expands smoothly from compact $600M/$95B height to full height when #1 leaderboard enters
  const cardIn = prog(t, t600M - 0.25, 0.6, easeOutCubic);
  if (cardIn <= 0.01) return;

  const rankExpand = prog(t, tMostValuable - 0.75, 0.55, easeOutCubic);
  const rx = layout.px0 + layout.pw * 0.46;
  const ry = layout.py0 + 26 + (1 - cardIn) * 24;
  const rw = layout.pw * 0.51;
  const fullRh = layout.ph - 52;
  const rh = lerp(226, fullRh, rankExpand);

  ctx.save();
  ctx.globalAlpha = clamp(cardIn * masterAlpha);
  drawCard(ctx, rx, ry, rw, rh, {
    radius: 24,
    fill: COLORS.bg,
    border: COLORS.indigoBorder,
    borderWidth: 1.6,
    elevation: 0.85,
    accentGlow: true,
  });

  // Top Header Row inside card: Series H $600M + $95B Valuation
  const p95 = prog(t, t95B - 0.15, 0.55, easeOutCubic);
  drawPill(ctx, rx + 32, ry + 40, "MARCH 2021 · SERIES H", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 14,
    dotColor: COLORS.indigo,
  });

  // Two crisp metric tiles side-by-side
  const mY = ry + 72;
  const mW = (rw - 80) / 2;
  const mH = 118;

  // Left Metric: $600M Raised
  drawCard(ctx, rx + 32, mY, mW, mH, {
    radius: 18,
    fill: COLORS.card,
    border: COLORS.border,
    elevation: 0.3,
  });
  ctx.font = fontSpec(600, 14, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("NEW INVESTMENT", rx + 52, mY + 20);
  ctx.font = fontSpec(800, 42, env);
  ctx.fillStyle = COLORS.ink;
  ctx.fillText("$600M", rx + 52, mY + 48);

  // Right Metric: $95B Valuation
  const valScale = lerp(0.92, 1, p95);
  ctx.save();
  ctx.globalAlpha = clamp(cardIn * masterAlpha * (0.25 + 0.75 * p95));
  drawCard(ctx, rx + 48 + mW, mY, mW, mH, {
    radius: 18,
    fill: COLORS.indigo,
    border: null,
    elevation: 0.6,
    accentGlow: true,
  });
  ctx.font = fontSpec(700, 14, env);
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.fillText("VALUATION PEAK", rx + 68 + mW, mY + 20);
  ctx.font = fontSpec(800, Math.round(44 * valScale), env);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText("$95B", rx + 68 + mW, mY + 46);
  ctx.restore();

  // Lower Zone of Card: Cross-fades from "#1 US Private Startup" Leaderboard (6.95s)
  // to "Rapid Hiring Expansion" Grid (9.33s)
  const subY = mY + mH + 24;
  const subH = fullRh - (subY - ry) - 28;
  const rankIn = prog(t, tMostValuable - 0.55, 0.55, easeOutCubic);
  const hireIn = prog(t, tHired - 0.1, 0.6, easeOutCubic);

  // Sub-panel A: #1 Most Valuable US Private Startup
  const rankAlpha = clamp(rankIn * (1 - hireIn * 1.4));
  if (rankAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(cardIn * masterAlpha * rankAlpha);
    drawCard(ctx, rx + 32, subY, rw - 64, subH, {
      radius: 18,
      fill: COLORS.card,
      border: COLORS.border,
      elevation: 0.3,
    });

    drawPill(ctx, rx + 54, subY + 34, "#1 MOST VALUABLE US PRIVATE STARTUP", env, {
      bg: COLORS.emeraldSoft,
      fg: COLORS.emerald,
      border: COLORS.emeraldBorder,
      fontSize: 13,
      weight: 800,
    });

    const bars = [
      { name: "Stripe", val: 95, label: "$95B", highlight: true },
      { name: "SpaceX", val: 74, label: "$74B", highlight: false },
      { name: "Instacart", val: 39, label: "$39B", highlight: false },
    ];
    const barMaxW = rw - 270;
    for (let i = 0; i < bars.length; i++) {
      const b = bars[i];
      const by = subY + 76 + i * 68;
      const bp = prog(t, tMostValuable + i * 0.14, 0.55, easeOutCubic);
      const bw = Math.max(12, barMaxW * (b.val / 100) * bp);

      ctx.font = fontSpec(b.highlight ? 800 : 600, 17, env);
      ctx.fillStyle = b.highlight ? COLORS.ink : COLORS.slate;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(b.name, rx + 54, by + 20);

      // Bar track
      roundRectPath(ctx, rx + 158, by + 4, barMaxW, 32, 10);
      ctx.fillStyle = COLORS.bgSubtle;
      ctx.fill();

      // Bar fill
      roundRectPath(ctx, rx + 158, by + 4, bw, 32, 10);
      ctx.fillStyle = b.highlight ? COLORS.indigo : COLORS.bankSlate;
      ctx.fill();

      ctx.font = fontSpec(800, 17, env);
      ctx.fillStyle = b.highlight ? COLORS.indigo : COLORS.slate;
      ctx.textAlign = "left";
      ctx.fillText(b.label, rx + 170 + bw, by + 20);
    }
    ctx.restore();
  }

  // Sub-panel B: Rapid Hiring Expansion (9.33s – 12.90s)
  if (hireIn > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(cardIn * masterAlpha * hireIn);
    drawCard(ctx, rx + 32, subY, rw - 64, subH, {
      radius: 18,
      fill: COLORS.card,
      border: COLORS.indigoBorder,
      elevation: 0.35,
    });

    drawPill(ctx, rx + 54, subY + 34, "RAPID HEADCOUNT EXPANSION", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 13,
      weight: 800,
    });

    // Live headcount counter climbing rapidly from ~3,000 -> 8,000+
    const fillP = prog(t, tHired + 0.15, 2.2, easeOutCubic);
    const staffCount = Math.round(lerp(3100, 8000, fillP));
    ctx.font = fontSpec(800, 26, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(`${staffCount.toLocaleString()}+ staff`, rx + rw - 54, subY + 34);

    // 16x4 crisp headcount tile grid rapidly filling in electric indigo
    const cols = 16;
    const rows = 4;
    const total = cols * rows;
    const filledCount = Math.floor(lerp(22, total, fillP));
    const gx = rx + 54;
    const gy = subY + 72;
    const gw = rw - 108;
    const gh = subH - 104;
    const gap = 8;
    const tw = (gw - gap * (cols - 1)) / cols;
    const th = (gh - gap * (rows - 1)) / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const active = idx < filledCount;
        const isNew = idx >= 22 && active;
        const x = gx + c * (tw + gap);
        const y = gy + r * (th + gap);
        roundRectPath(ctx, x, y, tw, th, 6);
        ctx.fillStyle = isNew
          ? COLORS.indigo
          : active
          ? "rgba(91, 75, 255, 0.38)"
          : COLORS.bgSubtle;
        ctx.fill();
      }
    }
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Overlay B: 2022 Macro Shock — Rising Interest Rates Staircase + Physical Retail Shift
 */
function renderMacroShockOverlay(ctx, env, t, layout, cues, masterAlpha) {
  const { tRates, tShoppers } = cues;

  // Card 1: Fed Interest Rates Climbing (2022) — sits in upper-right open area above crimson descent
  const rateP = prog(t, tRates + 0.15, 0.55, easeOutCubic);
  if (rateP > 0.01) {
    const rx = layout.px0 + layout.pw * 0.64;
    const ry = layout.py0 + 14 + (1 - rateP) * 18;
    const rw = layout.pw * 0.34;
    const rh = 200;

    ctx.save();
    ctx.globalAlpha = clamp(rateP * masterAlpha);
    drawCard(ctx, rx, ry, rw, rh, {
      radius: 20,
      fill: COLORS.card,
      border: COLORS.crimsonBorder,
      borderWidth: 1.6,
      elevation: 0.7,
    });

    drawPill(ctx, rx + 22, ry + 32, "FED INTEREST RATES · 2022", env, {
      bg: COLORS.crimsonSoft,
      fg: COLORS.crimson,
      border: COLORS.crimsonBorder,
      fontSize: 13,
      weight: 800,
    });

    const climbP = prog(t, tRates + 0.3, 1.8, easeOutCubic);
    const rateVal = lerp(0.25, 4.5, climbP).toFixed(2);
    ctx.font = fontSpec(800, 32, env);
    ctx.fillStyle = COLORS.crimson;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(`${rateVal}% ↑`, rx + rw - 24, ry + 34);

    // Rising step-staircase bars (7 Fed rate hikes in 2022)
    const steps = [0.25, 0.5, 1.0, 1.75, 2.5, 3.25, 4.0, 4.5];
    const sx0 = rx + 24;
    const sy1 = ry + rh - 22;
    const sw = rw - 48;
    const sh = 104;
    const gap = 8;
    const bw = (sw - gap * (steps.length - 1)) / steps.length;

    for (let i = 0; i < steps.length; i++) {
      const sp = prog(t, tRates + 0.25 + i * 0.16, 0.35, easeOutCubic);
      const bh = Math.max(8, (steps[i] / 4.8) * sh * sp);
      const bx = sx0 + i * (bw + gap);
      roundRectPath(ctx, bx, sy1 - bh, bw, bh, 5);
      ctx.fillStyle = i >= 5 ? COLORS.crimson : "rgba(225, 29, 72, 0.55)";
      ctx.fill();
    }
    ctx.restore();
  }

  // Card 2: Shoppers Return to Physical Stores — sits cleanly in lower-left open area below the 2020-2021 curve
  const shopP = prog(t, tShoppers - 0.1, 0.55, easeOutCubic);
  if (shopP > 0.01) {
    const sx = layout.px0 + 44;
    const sy = layout.py1 - 190 + (1 - shopP) * 18;
    const sw = 440;
    const sh = 158;

    ctx.save();
    ctx.globalAlpha = clamp(shopP * masterAlpha);
    drawCard(ctx, sx, sy, sw, sh, {
      radius: 20,
      fill: COLORS.card,
      border: COLORS.borderStrong,
      borderWidth: 1.5,
      elevation: 0.7,
    });

    drawPill(ctx, sx + 22, sy + 32, "CONSUMER SHIFT · 2022", env, {
      bg: COLORS.bgSubtle,
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 13,
      weight: 800,
    });

    // Animated balance bar shifting from Online (indigo) -> In-Store (crimson)
    const shiftP = prog(t, tShoppers + 0.2, 1.4, easeInOutCubic);
    const barX = sx + 24;
    const barY = sy + 96;
    const barW = sw - 48;
    const barH = 26;

    // Icons & labels
    drawBagIcon(ctx, barX + 14, barY - 22, 11, COLORS.slateLight);
    ctx.font = fontSpec(700, 14, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("ONLINE", barX + 34, barY - 22);

    drawStorefrontIcon(ctx, barX + barW - 14, barY - 22, 12, COLORS.crimson);
    ctx.font = fontSpec(800, 14, env);
    ctx.fillStyle = COLORS.crimson;
    ctx.textAlign = "right";
    ctx.fillText("PHYSICAL STORES", barX + barW - 34, barY - 22);

    // Split bar track
    roundRectPath(ctx, barX, barY, barW, barH, 10);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();

    const onlineFrac = lerp(0.68, 0.34, shiftP);
    const onlineW = barW * onlineFrac;
    roundRectPath(ctx, barX, barY, onlineW, barH, 10);
    ctx.fillStyle = "rgba(91, 75, 255, 0.45)";
    ctx.fill();

    roundRectPath(ctx, barX + onlineW + 4, barY, barW - onlineW - 4, barH, 10);
    ctx.fillStyle = COLORS.crimson;
    ctx.fill();

    ctx.restore();
  }
}

/**
 * Overlay C: Nov 2022 Collison Founders Letter Card + Crisp 14% Workforce Reduction Grid
 */
function renderLayoffSplitScene(ctx, env, t, w, h, cues, images, alpha) {
  const { tNov2022, tCollison, tOverhired, tLaidOff, tFourteen } = cues;

  const topY = 276;
  const cardH = 706;
  const gap = 36;
  const leftW = 810;
  const rightW = w - 200 - leftW - gap; // 874
  const leftX = 100;
  const rightX = leftX + leftW + gap;

  const slideY = (1 - alpha) * 24;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(0, slideY);

  // ==========================================================
  // LEFT CARD: November 2022 Collison Founders Letter Card
  // ==========================================================
  drawCard(ctx, leftX, topY, leftW, cardH, {
    radius: 26,
    fill: COLORS.card,
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: 1.0,
  });

  // Top editorial bar
  drawPill(ctx, leftX + 36, topY + 46, "NOVEMBER 3, 2022 · INTERNAL MEMO", env, {
    bg: COLORS.crimsonSoft,
    fg: COLORS.crimson,
    border: COLORS.crimsonBorder,
    fontSize: 14,
    weight: 800,
    dotColor: COLORS.crimson,
  });

  // Founders Row with real circular portraits
  const avY = topY + 122;
  const avP = prog(t, tCollison - 0.35, 0.55, easeOutCubic);
  ctx.save();
  ctx.globalAlpha = alpha * (0.35 + 0.65 * avP);

  // Patrick Collison avatar
  drawAvatar(
    ctx,
    images.patrick,
    leftX + 74,
    avY,
    38,
    { sx: 0.1, sy: 0.04, sw: 0.8, sh: 0.6 },
    COLORS.indigoBorder
  );
  // John Collison avatar (cropped tightly on John's face on right side of TNW photo)
  drawAvatar(
    ctx,
    images.john,
    leftX + 136,
    avY,
    38,
    { sx: 0.695, sy: 0.34, sw: 0.19, sh: 0.285 },
    COLORS.indigoBorder
  );

  ctx.font = fontSpec(800, 24, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Patrick & John Collison", leftX + 194, avY - 12);

  ctx.font = fontSpec(500, 16, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText("Co-Founders · Message to Stripe Employees", leftX + 194, avY + 16);
  ctx.restore();

  // Divider
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(leftX + 36, topY + 186);
  ctx.lineTo(leftX + leftW - 36, topY + 186);
  ctx.stroke();

  // Subtle top document skeleton lines (evokes real memo without wall of text)
  const skelWidths = [0.76, 0.92, 0.62];
  for (let i = 0; i < skelWidths.length; i++) {
    roundRectPath(ctx, leftX + 36, topY + 214 + i * 26, (leftW - 72) * skelWidths[i], 10, 5);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
  }

  // Highlighted Editorial Quote Block ("We overhired for the world we're in.")
  const hiP = prog(t, tOverhired - 0.2, 0.65, easeOutCubic);
  const qx = leftX + 36;
  const qy = topY + 318;
  const qw = leftW - 72;
  const qh = 186;

  drawCard(ctx, qx, qy, qw, qh, {
    radius: 18,
    fill: COLORS.crimsonSoft,
    border: COLORS.crimsonBorder,
    borderWidth: 1.5,
    elevation: 0.2,
  });

  // Left crimson accent bar
  roundRectPath(ctx, qx, qy, 7, qh, 4);
  ctx.fillStyle = COLORS.crimson;
  ctx.fill();

  // Animated highlight sweep behind key phrase
  const sweepW = Math.max(0, (qw - 64) * hiP);
  roundRectPath(ctx, qx + 30, qy + 34, sweepW, 44, 8);
  ctx.fillStyle = "rgba(225, 29, 72, 0.14)";
  ctx.fill();

  ctx.font = fontSpec(800, 32, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("“We overhired for the world", qx + 36, qy + 40);
  ctx.fillText("we’re in.”", qx + 36, qy + 84);

  ctx.font = fontSpec(600, 16, env);
  ctx.fillStyle = COLORS.crimson;
  ctx.fillText("Reducing headcount by ~14%", qx + 36, qy + 138);

  // Subtle bottom document skeleton lines + founder signatures
  const skelBot = [0.88, 0.72];
  for (let i = 0; i < skelBot.length; i++) {
    roundRectPath(ctx, leftX + 36, topY + 534 + i * 26, (leftW - 72) * skelBot[i], 10, 5);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
  }

  ctx.font = fontSpec(700, 18, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("— Patrick & John", leftX + 36, topY + cardH - 36);

  // ==========================================================
  // RIGHT CARD: Crisp 10×10 Workforce Reduction Grid (14%)
  // ==========================================================
  drawCard(ctx, rightX, topY, rightW, cardH, {
    radius: 26,
    fill: COLORS.card,
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: 1.0,
  });

  drawPill(ctx, rightX + 36, topY + 46, "WORKFORCE REDUCTION · 100-TILE GRID", env, {
    bg: COLORS.bgSubtle,
    fg: COLORS.slate,
    border: COLORS.border,
    fontSize: 14,
    weight: 800,
  });

  // Big crimson -14% counter in top-right of card
  const cutProg = prog(t, tLaidOff - 0.05, tFourteen + 1.15 - tLaidOff, easeInOutCubic);
  const pctCut = Math.round(lerp(0, 14, cutProg));

  ctx.font = fontSpec(800, 52, env);
  ctx.fillStyle = pctCut > 0 ? COLORS.crimson : COLORS.ink;
  ctx.textAlign = "right";
  ctx.textBaseline = "top";
  ctx.fillText(`-${pctCut}%`, rightX + rightW - 36, topY + 26);

  ctx.font = fontSpec(600, 16, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText(
    pctCut > 0 ? `~${Math.round(lerp(0, 1100, cutProg)).toLocaleString()} roles impacted` : "8,000+ total staff",
    rightX + rightW - 36,
    topY + 86
  );

  // 10×10 Grid of 100 crisp rounded employee tiles
  const cols = 10;
  const rows = 10;
  const gx = rightX + 42;
  const gy = topY + 132;
  const gw = rightW - 84;
  const gh = 474;
  const cellGap = 10;
  const cwCell = (gw - cellGap * (cols - 1)) / cols;
  const chCell = (gh - cellGap * (rows - 1)) / rows;

  // Last 14 tiles (indices 86..99, bottom-right block) sweep crimson and gently detach
  const tilesCutExact = cutProg * 14;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const isCutSlot = idx >= 86;
      const cutOrder = idx - 86; // 0..13
      const localCut = isCutSlot ? clamp(tilesCutExact - cutOrder, 0, 1) : 0;

      const bx = gx + c * (cwCell + cellGap);
      const by = gy + r * (chCell + cellGap) + localCut * 7;

      if (isCutSlot && localCut > 0.01) {
        // Ghost dashed slot behind detaching tile
        ctx.save();
        roundRectPath(ctx, gx + c * (cwCell + cellGap), gy + r * (chCell + cellGap), cwCell, chCell, 9);
        ctx.strokeStyle = COLORS.crimsonBorder;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Crimson cut tile
        ctx.save();
        ctx.globalAlpha = alpha * lerp(1, 0.88, localCut);
        roundRectPath(ctx, bx, by, cwCell, chCell, 9);
        ctx.fillStyle = COLORS.crimson;
        ctx.fill();

        // Crisp mini X inside cut tile
        const mcx = bx + cwCell / 2;
        const mcy = by + chCell / 2;
        ctx.strokeStyle = "rgba(255,255,255,0.88)";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(mcx - 5, mcy - 5);
        ctx.lineTo(mcx + 5, mcy + 5);
        ctx.moveTo(mcx + 5, mcy - 5);
        ctx.lineTo(mcx - 5, mcy + 5);
        ctx.stroke();
        ctx.restore();
      } else {
        // Retained employee tile (clean subtle indigo-slate)
        roundRectPath(ctx, bx, by, cwCell, chCell, 9);
        ctx.fillStyle = COLORS.indigoSoft;
        ctx.fill();
        ctx.strokeStyle = COLORS.indigoBorder;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Tiny person dot inside tile
        ctx.fillStyle = COLORS.indigo;
        ctx.beginPath();
        ctx.arc(bx + cwCell / 2, by + chCell / 2, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Bottom Legend Row
  const legY = topY + cardH - 46;
  // Retained legend
  roundRectPath(ctx, gx, legY - 8, 16, 16, 4);
  ctx.fillStyle = COLORS.indigoSoft;
  ctx.fill();
  ctx.strokeStyle = COLORS.indigoBorder;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.font = fontSpec(700, 15, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(`Retained (${100 - pctCut}%)`, gx + 26, legY);

  // Reduced legend
  roundRectPath(ctx, gx + 210, legY - 8, 16, 16, 4);
  ctx.fillStyle = COLORS.crimson;
  ctx.fill();
  ctx.fillStyle = COLORS.crimson;
  ctx.fillText(`Laid Off (${pctCut}%)`, gx + 236, legY);

  ctx.restore();
}

/**
 * Overlay D: March 2023 $6.5B Round -> Expiring Employee Stock Grants -> Tax Bills
 * Sits cleanly in the lower-left / center-left open zone of the full-screen chart
 */
function renderTaxRoundOverlay(ctx, env, t, layout, cues, alpha) {
  const { t65B, tTaxBills } = cues;

  const cx = layout.px0 + 116;
  const cy = layout.py1 - 224 + (1 - alpha) * 20;
  const cw = 760;
  const ch = 204;

  ctx.save();
  ctx.globalAlpha = alpha;
  drawCard(ctx, cx, cy, cw, ch, {
    radius: 22,
    fill: COLORS.card,
    border: COLORS.indigoBorder,
    borderWidth: 1.6,
    elevation: 0.9,
  });

  drawPill(ctx, cx + 26, cy + 34, "MARCH 2023 · SERIES I LIQUIDITY ROUND", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 13,
    weight: 800,
    dotColor: COLORS.indigo,
  });

  // 3-step horizontal flow: [$6.5B Raised] ---> [Expiring Stock Grants] ---> [Employee Tax Bills]
  const nodeY = cy + 72;
  const nodeH = 104;
  const n1W = 190;
  const n2W = 228;
  const n3W = 216;
  const arrowGap = 36;
  const n1X = cx + 26;
  const n2X = n1X + n1W + arrowGap;
  const n3X = n2X + n2W + arrowGap;

  const p1 = prog(t, t65B - 0.3, 0.5, easeOutCubic);
  const p2 = prog(t, tTaxBills - 0.5, 0.5, easeOutCubic);
  const p3 = prog(t, tTaxBills + 0.35, 0.5, easeOutCubic);

  // Node 1: $6.5B Raised
  ctx.save();
  ctx.globalAlpha = alpha * (0.25 + 0.75 * p1);
  drawCard(ctx, n1X, nodeY, n1W, nodeH, {
    radius: 16,
    fill: COLORS.indigo,
    border: null,
    elevation: 0.4,
  });
  ctx.font = fontSpec(700, 13, env);
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("CAPITAL RAISED", n1X + 18, nodeY + 18);
  ctx.font = fontSpec(800, 38, env);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText("$6.5B", n1X + 18, nodeY + 42);
  ctx.restore();

  // Animated connector arrow 1 -> 2
  drawFlowArrow(ctx, n1X + n1W + 6, nodeY + nodeH / 2, n2X - 6, t, p2, COLORS.indigo);

  // Node 2: Expiring Stock Grants
  ctx.save();
  ctx.globalAlpha = alpha * (0.2 + 0.8 * p2);
  drawCard(ctx, n2X, nodeY, n2W, nodeH, {
    radius: 16,
    fill: COLORS.bg,
    border: COLORS.borderStrong,
    elevation: 0.25,
  });
  ctx.font = fontSpec(700, 12, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("EMPLOYEE EQUITY", n2X + 18, nodeY + 18);
  ctx.font = fontSpec(800, 21, env);
  ctx.fillStyle = COLORS.ink;
  ctx.fillText("Expiring Stock", n2X + 18, nodeY + 42);
  ctx.fillText("Grants (RSUs)", n2X + 18, nodeY + 68);
  ctx.restore();

  // Animated connector arrow 2 -> 3
  drawFlowArrow(ctx, n2X + n2W + 6, nodeY + nodeH / 2, n3X - 6, t, p3, COLORS.crimson);

  // Node 3: Employee Tax Bills
  ctx.save();
  ctx.globalAlpha = alpha * (0.2 + 0.8 * p3);
  drawCard(ctx, n3X, nodeY, n3W, nodeH, {
    radius: 16,
    fill: COLORS.crimsonSoft,
    border: COLORS.crimsonBorder,
    borderWidth: 1.5,
    elevation: 0.3,
  });
  ctx.font = fontSpec(700, 12, env);
  ctx.fillStyle = COLORS.crimson;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("PRIMARY USE", n3X + 18, nodeY + 18);
  ctx.font = fontSpec(800, 21, env);
  ctx.fillStyle = COLORS.ink;
  ctx.fillText("Employee Tax", n3X + 18, nodeY + 42);
  ctx.fillText("Withholding", n3X + 18, nodeY + 68);
  ctx.restore();

  ctx.restore();
}

function drawFlowArrow(ctx, x0, y, x1, t, p, color) {
  if (p <= 0.05) return;
  ctx.save();
  ctx.globalAlpha *= clamp(p);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x0, y);
  ctx.lineTo(x1 - 5, y);
  ctx.stroke();

  // Arrowhead
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x1 - 8, y - 5);
  ctx.lineTo(x1 - 8, y + 5);
  ctx.closePath();
  ctx.fill();

  // Travelling dot pulse
  const u = (t * 1.6) % 1;
  const px = lerp(x0, x1 - 6, u);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(px, y, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
