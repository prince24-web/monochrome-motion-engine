// Scene 1 (0.00s – ~8.87s): $159B milestone splits into two forward electric-indigo rails
// -> focuses on Top Rail (Bet 01: Stablecoins) -> opens 1:1 USD-to-Stablecoin coin graphic
import { COLORS, fontSpec } from "/shared/theme.js";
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
  drawAIIcon,
  drawStripeWordmark,
} from "/shared/ui.js";
import {
  drawBezierRail,
  drawUsdCoin,
  drawStablecoinToken,
} from "../helpers.js";

export function renderRailsIntro(ctx, t, env, tm) {
  const { width: w, height: h } = env;

  // Phase timings
  const pBets = prog(t, tm.wTwo - 0.15, 0.75, easeOutCubic);          // Two bet cards dock
  const pFocus = prog(t, tm.wFirst - 0.05, 0.95, easeInOutCubic);    // Focus top rail (Stablecoins)
  const pCoinCard = prog(t, tm.wStablecoins + 0.05, 0.75, easeOutCubic); // 1:1 card expands
  const pUsd = prog(t, tm.wStablecoins + 0.18, 0.65, easeOutBack);   // Coins appear immediately with card
  const pPeg = prog(t, tm.wOneToOne - 0.15, 0.65, easeOutBack);      // 1:1 peg locks
  const pDollarGlow = prog(t, tm.wUsDollar - 0.1, 0.5, easeOutCubic);

  // Exit transition into Scene 2
  const pExit = prog(t, tm.s2Start - 0.35, 0.55, easeInOutCubic);
  const exitShiftX = lerp(0, -140, pExit);
  const exitAlpha = 1 - pExit;
  if (exitAlpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = exitAlpha;
  ctx.translate(exitShiftX, 0);

  // ── 1. Origin $159B Milestone Node (from sec11) ─────────────────────────
  // Starts anchored on left-center, shifts slightly left & fades cleanly to 0 as 1:1 card opens
  const originX = lerp(290, 150, pFocus);
  const originY = 540;
  const originAlpha = 1 - clamp(pFocus * 1.45);

  // Two forward-looking electric-indigo rails branching right from $159B
  const topEndX = lerp(1640, 1180, pBets);
  const topEndY = lerp(340, 270, pFocus);
  const botEndX = lerp(1640, 1180, pBets);
  const botEndY = lerp(740, 880, pFocus);

  const p0 = { x: originX + 110, y: originY };
  const topP1 = { x: lerp(originX + 460, originX + 360, pFocus), y: originY };
  const topP2 = { x: lerp(720, 600, pFocus), y: topEndY };
  const topP3 = { x: topEndX, y: topEndY };

  const botP1 = { x: originX + 440, y: originY };
  const botP2 = { x: 720, y: botEndY };
  const botP3 = { x: botEndX, y: botEndY };

  // Continuous traveling signal pulses along both rails (keeps t=0 alive!)
  const pulse1 = (t * 0.42 + 0.15) % 1;
  const pulse2 = (t * 0.42 + 0.65) % 1;
  const pulseB = (t * 0.36 + 0.40) % 1;

  // Bottom rail (Bet 02: AI Commerce) fades cleanly to 0 when focusing on Stablecoins
  const botAlpha = 1 - clamp(pFocus * 1.45);
  if (botAlpha > 0.02) {
    drawBezierRail(ctx, p0, botP1, botP2, botP3, {
      drawP: 1,
      color: COLORS.indigo,
      width: 4,
      glow: true,
      pulses: [pulseB],
      alpha: botAlpha * 0.65,
    });
  }

  // Top rail (Bet 01: Stablecoins) fades cleanly as the 1:1 card opens
  const topRailAlpha = 1 - clamp(pCoinCard * 1.45);
  if (topRailAlpha > 0.02) {
    drawBezierRail(ctx, p0, topP1, topP2, topP3, {
      drawP: 1,
      color: COLORS.indigo,
      width: lerp(4.5, 6, pFocus),
      glow: true,
      pulses: [pulse1, pulse2],
      alpha: topRailAlpha,
    });
  }

  // Origin $159B milestone card
  if (originAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = originAlpha;
    const cardW = 240;
    const cardH = 148;
    drawCard(ctx, originX - cardW / 2, originY - cardH / 2, cardW, cardH, {
      radius: 22,
      border: COLORS.indigoBorder,
      borderWidth: 2,
      elevation: 1.1,
      accentGlow: true,
    });
    drawStripeWordmark(ctx, originX, originY - 38, 22, env, COLORS.indigo);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 52, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("$159B", originX, originY + 12);

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 16, env);
    ctx.fillText("VALUATION", originX, originY + 50);

    // Connector node dot on right edge
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(originX + cardW / 2, originY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  // ── 2. Two Forward Bet Cards ("two major bets") ─────────────────────────
  // Top Card: Bet 01 — Stablecoins (glides smoothly to top header of 1:1 stage)
  if (pBets > 0.01) {
    const c1W = lerp(520, 460, pFocus);
    const c1H = lerp(176, 84, pFocus);
    const c1X = lerp(lerp(1320, 1180, pBets), (w - c1W) / 2, pFocus);
    const c1Y = lerp(340 - c1H / 2, 116, pFocus);

    ctx.save();
    ctx.globalAlpha = clamp(pBets);
    drawCard(ctx, c1X, c1Y, c1W, c1H, {
      radius: lerp(22, 42, pFocus),
      border: COLORS.indigo,
      borderWidth: 2,
      elevation: lerp(1.2, 0.85, pFocus),
      accentGlow: true,
    });

    if (pFocus < 0.65) {
      const fA = 1 - clamp(pFocus / 0.65);
      ctx.save();
      ctx.globalAlpha = fA;
      drawPill(ctx, c1X + 28, c1Y + 42, "BET 01 · NEXT RAIL", env, {
        fontSize: 14,
        dotColor: COLORS.indigo,
      });
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 44, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Stablecoins", c1X + 28, c1Y + 114);
      drawStablecoinToken(ctx, c1X + c1W - 72, c1Y + c1H / 2, 38, env, t);
      ctx.restore();
    } else {
      const fB = clamp((pFocus - 0.55) / 0.45);
      ctx.save();
      ctx.globalAlpha = fB;
      drawStablecoinToken(ctx, c1X + 48, c1Y + c1H / 2, 22, env, t);
      ctx.fillStyle = COLORS.indigo;
      ctx.font = fontSpec(700, 16, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("BET 01", c1X + 86, c1Y + c1H / 2);

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 28, env);
      ctx.fillText("Stablecoins", c1X + 162, c1Y + c1H / 2);
      ctx.restore();
    }
    ctx.restore();

    // Bottom Card: Bet 02 — AI Commerce (fades down as we focus on Bet 01)
    if (botAlpha > 0.02) {
      const c2W = 520;
      const c2H = 176;
      const c2X = lerp(1320, 1180, pBets);
      const c2Y = lerp(740, 900, pFocus) - c2H / 2;

      ctx.save();
      ctx.globalAlpha = clamp(pBets) * botAlpha;
      drawCard(ctx, c2X, c2Y, c2W, c2H, {
        radius: 22,
        fill: "#FFFFFF",
        border: COLORS.borderStrong,
        borderWidth: 1.5,
        elevation: 0.9,
      });
      drawPill(ctx, c2X + 28, c2Y + 42, "BET 02 · UP NEXT", env, {
        bg: COLORS.bgSubtle,
        fg: COLORS.slate,
        border: COLORS.border,
        fontSize: 14,
      });
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 42, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("AI Commerce", c2X + 28, c2Y + 114);
      drawAIIcon(ctx, c2X + c2W - 72, c2Y + c2H / 2, 34, COLORS.slate);
      ctx.restore();
    }
  }

  // ── 3. Hero 1:1 USD-to-Stablecoin Graphic ───────────────────────────────
  if (pCoinCard > 0.01) {
    const stageW = 1380;
    const stageH = 600;
    const stageX = (w - stageW) / 2;
    const stageY = lerp(320, 250, pCoinCard);

    ctx.save();
    ctx.globalAlpha = clamp(pCoinCard);
    drawCard(ctx, stageX, stageY, stageW, stageH, {
      radius: 30,
      fill: "#FFFFFF",
      border: COLORS.border,
      borderWidth: 1.5,
      elevation: 1.3,
    });

    const cy = stageY + stageH * 0.47;
    const leftCx = stageX + 330;
    const rightCx = stageX + stageW - 330;
    const midCx = stageX + stageW / 2;
    const coinR = 114;

    // Connecting peg bridge track between coins
    const bridgeStartX = leftCx + coinR + 28;
    const bridgeEndX = rightCx - coinR - 28;
    const bridgeP = prog(t, tm.wOneToOne - 0.2, 0.55, easeOutCubic);

    if (bridgeP > 0.01) {
      ctx.save();
      // Background rail track
      ctx.strokeStyle = COLORS.border;
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(bridgeStartX, cy);
      ctx.lineTo(lerp(bridgeStartX, bridgeEndX, bridgeP), cy);
      ctx.stroke();

      // Active indigo peg rail
      ctx.strokeStyle = COLORS.indigo;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(bridgeStartX, cy);
      ctx.lineTo(lerp(bridgeStartX, bridgeEndX, bridgeP), cy);
      ctx.stroke();

      // Synced bidirectional pulse dots
      const uA = (t * 0.65) % 1;
      const uB = 1 - ((t * 0.65 + 0.5) % 1);
      for (const u of [uA, uB]) {
        const px = lerp(bridgeStartX, bridgeEndX, u);
        ctx.fillStyle = COLORS.indigo;
        ctx.beginPath();
        ctx.arc(px, cy, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Center 1:1 Badge
    if (pPeg > 0.01) {
      ctx.save();
      ctx.translate(midCx, cy);
      ctx.scale(pPeg, pPeg);
      const bw = 186;
      const bh = 98;
      drawCard(ctx, -bw / 2, -bh / 2, bw, bh, {
        radius: 24,
        fill: COLORS.indigo,
        border: "#FFFFFF",
        borderWidth: 3,
        elevation: 1.2,
        accentGlow: true,
      });
      ctx.fillStyle = "#FFFFFF";
      ctx.font = fontSpec(900, 52, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("1 : 1", 0, 2);
      ctx.restore();

      // Sub-pill under 1:1
      ctx.save();
      ctx.globalAlpha = clamp(pPeg);
      drawPill(ctx, midCx, cy + 90, "FIXED CURRENCY PEG", env, {
        align: "center",
        fontSize: 15,
        dotColor: COLORS.emerald,
        bg: COLORS.emeraldSoft,
        fg: COLORS.emerald,
        border: COLORS.emeraldBorder,
      });
      ctx.restore();
    }

    // Left Coin: US Dollar ($1.00 USD)
    if (pUsd > 0.01) {
      const usdScale = clamp(pUsd, 0, 1.08);
      ctx.save();
      ctx.translate(leftCx, cy);
      ctx.scale(usdScale, usdScale);
      if (pDollarGlow > 0.01) {
        ctx.beginPath();
        ctx.arc(0, 0, coinR + 18 + Math.sin(t * 4) * 3, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(16, 185, 129, ${pDollarGlow * 0.35})`;
        ctx.lineWidth = 4;
        ctx.stroke();
      }
      drawUsdCoin(ctx, 0, 0, coinR, env);
      ctx.restore();

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 34, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("US Dollar", leftCx, cy + coinR + 54);

      ctx.fillStyle = COLORS.emerald;
      ctx.font = fontSpec(700, 22, env);
      ctx.fillText("$1.00 USD", leftCx, cy + coinR + 92);
    }

    // Right Coin: Digital Stablecoin (1.00 Token)
    if (pUsd > 0.01) {
      const scScale = clamp(pUsd, 0, 1.08);
      ctx.save();
      ctx.translate(rightCx, cy);
      ctx.scale(scScale, scScale);
      drawStablecoinToken(ctx, 0, 0, coinR, env, t);
      ctx.restore();

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 34, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Stablecoin", rightCx, cy + coinR + 54);

      ctx.fillStyle = COLORS.indigo;
      ctx.font = fontSpec(700, 22, env);
      ctx.fillText("1.00 DIGITAL TOKEN", rightCx, cy + coinR + 92);
    }

    ctx.restore();
  }

  ctx.restore();
}
