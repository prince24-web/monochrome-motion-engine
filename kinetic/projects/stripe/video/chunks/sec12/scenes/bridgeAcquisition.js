// Scene 2 (~8.87s – ~15.38s): Feb 2025 $1.1B Bridge Acquisition Hero Card
// ("Largest Acquisition Ever") anchored by the electric-indigo rail & compact 1:1 coin badge
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutBack,
  easeOutExpo,
  prog,
} from "/shared/ease.js";
import {
  drawCard,
  drawPill,
  drawCheckmark,
  drawSourceTag,
  drawStripeWordmark,
} from "/shared/ui.js";
import {
  drawBridgeMark,
  drawUsdCoin,
  drawStablecoinToken,
  drawBezierRail,
} from "../helpers.js";

export function renderBridgeAcquisition(ctx, t, env, tm) {
  const { width: w, height: h } = env;

  const pEnter = prog(t, tm.s2Start, 0.72, easeOutCubic);
  const pLargest = prog(t, tm.wLargest - 0.1, 0.55, easeOutBack);
  const pBridge = prog(t, tm.wBridge1 - 0.15, 0.6, easeOutBack);
  const pAmount = prog(t, tm.wOnePointOne - 0.12, 0.72, easeOutExpo);
  const pCheck = prog(t, tm.wOnePointOne + 0.35, 0.55, easeOutCubic);

  // Smooth exit into Scene 3
  const pExit = prog(t, tm.s3Start - 0.32, 0.52, easeInOutCubic);
  const alpha = clamp(pEnter) * (1 - pExit);
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(lerp(90, 0, pEnter) + lerp(0, -110, pExit), 0);

  // Incoming electric-indigo rail from the left connecting straight into the acquisition card
  const railY = 535;
  drawBezierRail(
    ctx,
    { x: -20, y: railY },
    { x: 110, y: railY },
    { x: 170, y: railY },
    { x: 255, y: railY },
    {
      drawP: clamp(pEnter * 1.3),
      color: COLORS.indigo,
      width: 5,
      glow: true,
      pulses: [(t * 0.55) % 1],
    }
  );

  // Outgoing rail stub on the right (ready to feed Bridge API in Scene 3)
  drawBezierRail(
    ctx,
    { x: 1665, y: railY },
    { x: 1760, y: railY },
    { x: 1840, y: railY },
    { x: 1960, y: railY },
    {
      drawP: clamp(pAmount),
      color: COLORS.indigo,
      width: 5,
      glow: true,
      pulses: [((t * 0.55) + 0.35) % 1],
      alpha: 0.7,
    }
  );

  // Compact top bar badge carrying continuity from 1:1 USD-to-Stablecoin
  const topChipW = 410;
  const topChipH = 66;
  const topChipX = (w - topChipW) / 2;
  const topChipY = 104;
  drawCard(ctx, topChipX, topChipY, topChipW, topChipH, {
    radius: 33,
    fill: "#FFFFFF",
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: 0.7,
  });
  drawUsdCoin(ctx, topChipX + 42, topChipY + 33, 19, env);
  ctx.fillStyle = COLORS.indigo;
  ctx.font = fontSpec(800, 18, env);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("1 : 1", topChipX + 94, topChipY + 34);
  drawStablecoinToken(ctx, topChipX + 146, topChipY + 33, 19, env, t);

  ctx.fillStyle = COLORS.slate;
  ctx.font = fontSpec(700, 16, env);
  ctx.textAlign = "left";
  ctx.fillText("STABLECOIN RAIL · BET 01", topChipX + 182, topChipY + 34);

  // ── Main Hero Acquisition Card ──────────────────────────────────────────
  const cardW = 1410;
  const cardH = 660;
  const cardX = (w - cardW) / 2;
  const cardY = 205;

  drawCard(ctx, cardX, cardY, cardW, cardH, {
    radius: 32,
    fill: "#FFFFFF",
    border: COLORS.indigoBorder,
    borderWidth: 2,
    elevation: 1.4,
    accentGlow: true,
  });

  // Top subtle indigo header accent bar
  ctx.save();
  ctx.fillStyle = COLORS.indigo;
  ctx.beginPath();
  ctx.roundRect(cardX + 44, cardY, cardW - 88, 6, [0, 0, 6, 6]);
  ctx.fill();
  ctx.restore();

  // Header Row: Date Pill (left) + Largest Acquisition Ever Pill (right)
  drawPill(ctx, cardX + 56, cardY + 66, "FEBRUARY 2025", env, {
    bg: COLORS.bgSubtle,
    fg: COLORS.ink,
    border: COLORS.borderStrong,
    fontSize: 18,
    padX: 20,
    padY: 10,
  });

  if (pLargest > 0.01) {
    ctx.save();
    const rx = cardX + cardW - 56;
    const ry = cardY + 66;
    ctx.translate(rx, ry);
    ctx.scale(clamp(pLargest, 0, 1.06), clamp(pLargest, 0, 1.06));
    drawPill(ctx, 0, 0, "LARGEST ACQUISITION EVER", env, {
      align: "right",
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigo,
      fontSize: 18,
      padX: 22,
      padY: 10,
      dotColor: COLORS.indigo,
    });
    ctx.restore();
  }

  // Hairline divider
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 56, cardY + 118);
  ctx.lineTo(cardX + cardW - 56, cardY + 118);
  ctx.stroke();

  // ── Middle Row: Stripe × Bridge Brand Lockup ────────────────────────────
  const brandY = cardY + 236;
  const midX = w / 2;

  // Left: Stripe box
  const stripeBoxX = midX - 410;
  drawCard(ctx, stripeBoxX, brandY - 62, 320, 124, {
    radius: 22,
    fill: COLORS.bg,
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: 0.4,
  });
  drawStripeWordmark(ctx, stripeBoxX + 160, brandY, 58, env, COLORS.indigo);

  // Center connector badge (+)
  ctx.save();
  ctx.fillStyle = COLORS.indigoSoft;
  ctx.beginPath();
  ctx.arc(midX, brandY, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = COLORS.indigoBorder;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = COLORS.indigo;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(midX - 12, brandY);
  ctx.lineTo(midX + 12, brandY);
  ctx.moveTo(midX, brandY - 12);
  ctx.lineTo(midX, brandY + 12);
  ctx.stroke();
  ctx.restore();

  // Right: Bridge box (pops on "Bridge")
  const bridgeBoxX = midX + 90;
  const bScale = pBridge > 0.01 ? clamp(pBridge, 0.85, 1.04) : 0.88;
  const bAlpha = lerp(0.28, 1, clamp(pBridge));
  ctx.save();
  ctx.globalAlpha = bAlpha;
  ctx.translate(bridgeBoxX + 160, brandY);
  ctx.scale(bScale, bScale);
  drawCard(ctx, -160, -62, 320, 124, {
    radius: 22,
    fill: pBridge > 0.2 ? COLORS.indigoSoft : COLORS.bg,
    border: pBridge > 0.2 ? COLORS.indigo : COLORS.border,
    borderWidth: 2,
    elevation: pBridge > 0.2 ? 0.9 : 0.3,
    accentGlow: pBridge > 0.2,
  });
  drawBridgeMark(ctx, -78, 0, 58, COLORS.indigo);
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(800, 46, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Bridge", -32, 2);
  ctx.restore();

  // ── Bottom Hero Metric: $1.1B ───────────────────────────────────────────
  const numY = cardY + 468;
  if (pAmount > 0.01) {
    const val = lerp(0.1, 1.1, pAmount);
    const valStr = `$${val.toFixed(1)}B`;

    ctx.save();
    ctx.globalAlpha = clamp(pAmount * 1.4);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(900, 148, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(valStr, midX - 28, numY);

    // Emerald ACQUIRED checkmark right beside $1.1B
    if (pCheck > 0.01) {
      drawCheckmark(ctx, midX + 245, numY - 8, 34, pCheck);
    }

    // Crisp electric-indigo underline bar
    const barW = lerp(0, 420, pAmount);
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.roundRect(midX - barW / 2, numY + 86, barW, 7, 4);
    ctx.fill();

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(700, 22, env);
    ctx.fillText("STABLECOIN ORCHESTRATION PLATFORM", midX, numY + 126);
    ctx.restore();
  } else {
    // Subtle waiting placeholder bar before $1.1B lands
    ctx.fillStyle = COLORS.slateLight;
    ctx.font = fontSpec(600, 24, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("STABLECOIN PLATFORM ACQUISITION", midX, numY + 10);
  }

  // Source attribution
  drawSourceTag(ctx, w, h, "Source: Stripe / Fintech News, Feb 2025", env, clamp(pEnter));

  ctx.restore();
}
