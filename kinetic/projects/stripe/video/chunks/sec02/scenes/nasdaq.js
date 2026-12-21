// Scene 2 (~15.2s -> ~22.6s): 80% of the Nasdaq-100 Enterprise Tile Matrix
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  prog,
  easeOutCubic,
  easeOutQuart,
  easeInOutQuart,
  easeOutBack,
} from "/shared/ease.js";
import {
  drawCard,
  drawPill,
  drawSourceTag,
  drawStripeWordmark,
  roundRectPath,
} from "/shared/ui.js";

// Featured real Nasdaq-100 tickers distributed across the 80 illuminated tiles
const FEATURED_TICKERS = {
  0: "AMZN",
  2: "MSFT",
  5: "GOOGL",
  8: "META",
  11: "NVDA",
  14: "NFLX",
  17: "ADBE",
  20: "SHOP",
  23: "ABNB",
  26: "INTU",
  29: "CRWD",
  32: "DDOG",
  35: "BKNG",
  38: "PANW",
  41: "AVGO",
  44: "CSCO",
  47: "DASH",
  50: "COST",
  53: "APP",
  56: "TEAM",
  59: "WDAY",
  62: "ZS",
  65: "KLAC",
  68: "SNPS",
  71: "CDNS",
  74: "MAR",
  77: "SBUX",
  79: "MELI",
};

export function renderNasdaqScene(ctx, t, env, cues) {
  const W = env.width;
  const H = env.height;
  const { scene2Start, wEighty, wNasdaq, wInfra, scene3Start } = cues;

  const enterP = prog(t, scene2Start + 0.15, 0.78, easeOutQuart);
  const exitToTimeline = prog(t, scene3Start, 0.85, easeInOutQuart);
  if (enterP <= 0.001 || exitToTimeline >= 0.999) return;

  // Sweep illumination across the first 80 of 100 tiles (rows 0..7 illuminated, rows 8..9 muted)
  const waveP = prog(t, wEighty - 0.35, 1.85, easeOutQuart);
  const pctCount = Math.round(80 * waveP);
  const infraRailP = prog(t, wInfra - 0.55, 0.72, easeOutQuart);

  ctx.save();
  ctx.globalAlpha = enterP * clamp(1 - exitToTimeline * 1.15);

  // ==================== LEFT COLUMN: HERO 80% METRIC ====================
  const leftX = 112 - exitToTimeline * 180;
  const leftW = 540;

  drawPill(ctx, leftX, 178, "NASDAQ-100 INFRASTRUCTURE", env, {
    align: "left",
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 17,
    dotColor: COLORS.indigo,
  });

  // Giant tabular 80% figure
  ctx.font = fontSpec(800, 184, env);
  ctx.fillStyle = COLORS.indigo;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(`${pctCount}%`, leftX - 6, 396);

  // Crisp 3-word subtitle
  ctx.font = fontSpec(700, 38, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("of the Nasdaq-100", leftX, 424);

  ctx.font = fontSpec(500, 24, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText("run on Stripe infrastructure", leftX, 476);

  // Clean floating breakdown card below
  const statCardY = 556;
  const statCardH = 260;
  drawCard(ctx, leftX, statCardY, leftW, statCardH, {
    radius: 22,
    fill: "#FFFFFF",
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: 1.0,
  });

  // 80 / 100 segmented progress bar inside breakdown card
  const barX = leftX + 34;
  const barY = statCardY + 42;
  const barW = leftW - 68;
  const barH = 24;

  roundRectPath(ctx, barX, barY, barW, barH, 12);
  ctx.fillStyle = COLORS.bgSubtle;
  ctx.fill();

  const fillW = Math.max(24, barW * (pctCount / 100));
  if (pctCount > 0) {
    roundRectPath(ctx, barX, barY, fillW, barH, 12);
    ctx.fillStyle = COLORS.indigo;
    ctx.fill();
  }

  // Legend rows inside breakdown card
  const row1Y = statCardY + 114;
  ctx.fillStyle = COLORS.indigo;
  roundRectPath(ctx, barX, row1Y - 9, 18, 18, 5);
  ctx.fill();

  ctx.font = fontSpec(700, 22, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Stripe-Powered", barX + 32, row1Y);

  ctx.font = fontSpec(800, 24, env);
  ctx.fillStyle = COLORS.indigo;
  ctx.textAlign = "right";
  ctx.fillText(`${pctCount} / 100`, barX + barW, row1Y);

  const row2Y = statCardY + 168;
  ctx.fillStyle = COLORS.borderStrong;
  roundRectPath(ctx, barX, row2Y - 9, 18, 18, 5);
  ctx.fill();

  ctx.font = fontSpec(600, 20, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.fillText("Other Processors", barX + 32, row2Y);

  ctx.font = fontSpec(700, 22, env);
  ctx.fillStyle = COLORS.slateLight;
  ctx.textAlign = "right";
  ctx.fillText(`${100 - pctCount}`, barX + barW, row2Y);

  // Subtle Dow Jones bonus pill inside card footer
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(barX, statCardY + 204);
  ctx.lineTo(barX + barW, statCardY + 204);
  ctx.stroke();

  ctx.font = fontSpec(600, 17, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.fillText("Also powers ~90% of the Dow Jones", barX, statCardY + 232);

  // ==================== RIGHT SIDE: 10 x 10 NASDAQ-100 TILE MATRIX ====================
  const cols = 10;
  const rows = 10;
  const tileW = 94;
  const tileH = 62;
  const gap = 12;
  const gridW = cols * tileW + (cols - 1) * gap; // 1048px
  const gridH = rows * tileH + (rows - 1) * gap; // 728px
  const gridX = 758;
  const gridY = 126;

  // When exiting into Scene 3, compress the 10x10 grid vertically toward y=560 (the timeline rail!)
  const compressY = lerp(1, 0.04, exitToTimeline);
  const gridCenterY = gridY + gridH / 2;
  const targetRailY = 560;

  ctx.save();
  ctx.translate(gridX + gridW / 2, lerp(gridCenterY, targetRailY, exitToTimeline));
  ctx.scale(lerp(1, 1.45, exitToTimeline), compressY);
  ctx.translate(-(gridX + gridW / 2), -gridCenterY);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const tx = gridX + c * (tileW + gap);
      const ty = gridY + r * (tileH + gap);

      // Staggered entrance from center outward
      const dist = Math.hypot(c - 4.5, r - 4.5) / 6.4;
      const tileEnter = prog(t, scene2Start + 0.1 + dist * 0.35, 0.42, easeOutBack);
      if (tileEnter <= 0.01) continue;

      const isStripe = idx < 80;
      // Smooth diagonal wave illuminating the 80 Stripe tiles
      const waveThreshold = (r * 0.68 + c * 0.32) / 9.2;
      const litP = isStripe ? clamp((waveP * 1.25 - waveThreshold * 0.72) / 0.28) : 0;

      ctx.save();
      const s = lerp(0.5, 1, clamp(tileEnter));
      ctx.translate(tx + tileW / 2, ty + tileH / 2);
      ctx.scale(s, s);

      roundRectPath(ctx, -tileW / 2, -tileH / 2, tileW, tileH, 12);

      if (litP > 0.05) {
        // Illuminated electric-indigo tinted white tile
        ctx.fillStyle = litP > 0.7 ? "#FFFFFF" : COLORS.indigoSoft;
        ctx.fill();
        ctx.strokeStyle = `rgba(91, 75, 255, ${lerp(0.18, 0.52, litP)})`;
        ctx.lineWidth = litP > 0.7 ? 1.8 : 1.25;
        ctx.stroke();

        // Subtle indigo top accent bar on lit tile
        roundRectPath(ctx, -tileW / 2 + 12, -tileH / 2 + 8, (tileW - 24) * litP, 4, 2);
        ctx.fillStyle = COLORS.indigo;
        ctx.fill();
      } else {
        // Muted non-Stripe tile (bottom 20%)
        ctx.fillStyle = COLORS.cardMuted;
        ctx.fill();
        ctx.strokeStyle = COLORS.border;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Crisp ticker label on featured tiles, or subtle architectural dot on others
      const ticker = FEATURED_TICKERS[idx];
      if (ticker && litP > 0.35) {
        ctx.font = fontSpec(700, 17, env);
        ctx.fillStyle = COLORS.ink;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ticker, 0, 5);
      } else if (litP > 0.35) {
        ctx.fillStyle = "rgba(91, 75, 255, 0.32)";
        ctx.beginPath();
        ctx.arc(0, 5, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = COLORS.borderStrong;
        ctx.beginPath();
        ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }
  ctx.restore();

  // ==================== UNDERLYING STRIPE INFRASTRUCTURE RAIL ====================
  if (infraRailP > 0.01 && exitToTimeline < 0.7) {
    const railY = gridY + gridH + 34;
    const railH = 68;

    ctx.save();
    ctx.globalAlpha *= infraRailP * clamp(1 - exitToTimeline * 1.8);

    // Feeder traces connecting the 10 columns down into the Stripe rail
    ctx.strokeStyle = COLORS.indigoBorder;
    ctx.lineWidth = 2;
    for (let c = 0; c < cols; c++) {
      const cx = gridX + c * (tileW + gap) + tileW / 2;
      ctx.beginPath();
      ctx.moveTo(cx, gridY + gridH + 4);
      ctx.lineTo(cx, railY);
      ctx.stroke();
    }

    // Crisp electric-indigo infrastructure bus bar
    ctx.shadowColor = "rgba(91, 75, 255, 0.22)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    roundRectPath(ctx, gridX, railY, gridW, railH, 18);
    ctx.fillStyle = COLORS.indigo;
    ctx.fill();
    ctx.shadowColor = "transparent";

    drawStripeWordmark(ctx, gridX + 108, railY + railH / 2, 34, env, "#FFFFFF");

    ctx.font = fontSpec(600, 18, env);
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("SHARED PAYMENT INFRASTRUCTURE LAYER", gridX + gridW - 32, railY + railH / 2 + 1);

    // Animated white data packets pulsing along the rail
    for (let i = 0; i < 4; i++) {
      const px = gridX + 210 + ((t * 210 + i * 130) % 360);
      ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
      ctx.beginPath();
      ctx.arc(px, railY + railH / 2, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // Source attribution for the 80% Nasdaq-100 statistic
  drawSourceTag(ctx, W, H, "Source: Stripe 2025 Annual Letter", env, enterP * (1 - exitToTimeline));

  ctx.restore();
}
