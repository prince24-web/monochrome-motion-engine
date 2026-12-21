// Scene 2 (~13.4s -> ~21.1s): $1.9 Trillion Total Volume -> 1.6% of Global GDP Ring
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  prog,
  easeOutCubic,
  easeOutQuart,
  easeInOutCubic,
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

export function renderVolumeScene(ctx, t, env, cues) {
  const W = env.width;
  const H = env.height;
  const { scene2Start, w19, w16, scene3Start } = cues;

  const enterP = prog(t, scene2Start, 0.85, easeOutQuart);
  const exitP = prog(t, scene3Start - 0.1, 0.75, easeInOutCubic);
  if (enterP <= 0.001 || exitP >= 0.999) return;

  // Phase A: $1.9T ring builds centered ("in 2025 they processed 1.9 trillion dollars")
  const arcP = prog(t, w19 - 0.45, 1.35, easeOutQuart);
  const countP = prog(t, w19 - 0.25, 1.05, easeOutCubic);
  const yoyP = prog(t, w19 + 0.55, 0.55, easeOutBack);

  // Phase B: Shift ring left & reveal 1.6% of Global GDP wedge + callout card ("equal to roughly 1.6 percent of the global economy")
  const splitP = prog(t, w16 - 0.75, 0.95, easeInOutQuart);
  const gdpWedgeP = prog(t, w16 - 0.25, 0.95, easeOutQuart);
  const cardP = prog(t, w16 - 0.15, 0.75, easeOutCubic);

  ctx.save();
  ctx.globalAlpha = enterP * (1 - exitP);

  // Ring geometry: starts centered (960, 540), glides smoothly left (560, 548) when 1.6% lands
  const ringCx = lerp(W * 0.5, W * 0.31, splitP);
  const ringCy = lerp(H * 0.53, H * 0.54, splitP);
  const ringR = lerp(268, 248, splitP) * lerp(0.84, 1, enterP) * lerp(1, 0.92, exitP);

  // Subtle ambient circular ticks around the ring
  ctx.save();
  ctx.translate(ringCx, ringCy);
  const tickCount = 60;
  for (let i = 0; i < tickCount; i++) {
    const a = (i / tickCount) * Math.PI * 2 - Math.PI / 2;
    const isMajor = i % 5 === 0;
    const r1 = ringR + 26;
    const r2 = r1 + (isMajor ? 14 : 7);
    ctx.strokeStyle = isMajor ? "rgba(17, 19, 24, 0.18)" : "rgba(17, 19, 24, 0.08)";
    ctx.lineWidth = isMajor ? 2 : 1.25;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
    ctx.stroke();
  }
  ctx.restore();

  // Soft white disc behind ring
  ctx.save();
  ctx.shadowColor = "rgba(17, 19, 24, 0.075)";
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, ringR + 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Outer hairline border
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, ringR + 12, 0, Math.PI * 2);
  ctx.stroke();

  // Base full track (100% Global GDP track)
  const strokeW = 24;
  ctx.strokeStyle = COLORS.bgSubtle;
  ctx.lineWidth = strokeW;
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, ringR - 14, 0, Math.PI * 2);
  ctx.stroke();

  // Phase A full electric-indigo payment flow arc (recedes into the crisp 1.6% wedge during Phase B)
  const startAngle = -Math.PI / 2;
  const fullSweep = Math.PI * 2 * 0.78 * arcP;
  // Visually legible wedge for 1.6% (~18 degrees with a clean razor-sharp highlight, annotated accurately as 1.6%)
  const gdpSweep = Math.PI * 2 * 0.055 * gdpWedgeP;
  const activeSweep = lerp(fullSweep, Math.max(gdpSweep, 0.01), splitP);

  // Electric indigo ring arc
  ctx.save();
  ctx.strokeStyle = COLORS.indigo;
  ctx.lineWidth = strokeW;
  ctx.lineCap = "round";
  ctx.shadowColor = COLORS.indigoGlow;
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, ringR - 14, startAngle, startAngle + activeSweep);
  ctx.stroke();
  ctx.restore();

  // When splitP > 0.25, draw a subtle dashed magnified wedge callout from the 1.6% arc toward the right data card
  if (splitP > 0.2) {
    const wedgeAlpha = clamp((splitP - 0.2) / 0.55) * cardP;
    const midA = startAngle + activeSweep * 0.55;
    const ax = ringCx + Math.cos(midA) * (ringR + 12);
    const ay = ringCy + Math.sin(midA) * (ringR + 12);
    const targetX = W * 0.56;
    const targetY = H * 0.42;

    ctx.save();
    ctx.globalAlpha = wedgeAlpha;
    // Indigo highlight dot on the wedge
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(ax, ay, 7, 0, Math.PI * 2);
    ctx.fill();

    // Connector line to GDP card
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax + 70, targetY);
    ctx.lineTo(targetX, targetY);
    ctx.stroke();
    ctx.restore();
  }

  // Center figure inside the ring: $1.9T
  const valNum = lerp(0.1, 1.9, countP);
  const valStr = `$${valNum.toFixed(1)}T`;

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Small Stripe eyebrow inside top of ring
  drawStripeWordmark(ctx, ringCx, ringCy - 102, 34, env, COLORS.indigo);

  // Hero $1.9T number
  ctx.font = fontSpec(800, lerp(112, 98, splitP), env);
  ctx.fillStyle = COLORS.ink;
  ctx.fillText(valStr, ringCx, ringCy - 6);

  // Crisp subtitle
  ctx.font = fontSpec(600, 21, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText("2025 PAYMENT VOLUME", ringCx, ringCy + 64);

  // Emerald +34% YoY pill
  if (yoyP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(yoyP);
    drawPill(ctx, ringCx, ringCy + 114, "+34% YoY", env, {
      align: "center",
      bg: COLORS.emeraldSoft,
      fg: COLORS.emerald,
      border: COLORS.emeraldBorder,
      fontSize: 18,
      dotColor: COLORS.emerald,
    });
    ctx.restore();
  }
  ctx.restore();

  // Top label above ring during Phase B: "GLOBAL ECONOMY (100%)"
  if (splitP > 0.25) {
    ctx.save();
    ctx.globalAlpha = clamp((splitP - 0.25) / 0.5);
    drawPill(ctx, ringCx, ringCy - ringR - 72, "GLOBAL ECONOMY · 100%", env, {
      align: "center",
      bg: "#FFFFFF",
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 16,
    });
    ctx.restore();
  }

  // Phase B Right-Side Data Card: 1.6% OF GLOBAL GDP
  if (cardP > 0.01) {
    const cardX = W * 0.56 + lerp(70, 0, cardP);
    const cardY = H * 0.26;
    const cardW = 680;
    const cardH = 490;

    ctx.save();
    ctx.globalAlpha = clamp(cardP * 1.2) * (1 - exitP);

    drawCard(ctx, cardX, cardY, cardW, cardH, {
      radius: 28,
      elevation: 1.25,
      border: COLORS.indigoBorder,
      borderWidth: 1.75,
      accentGlow: true,
    });

    // Card eyebrow
    drawPill(ctx, cardX + 44, cardY + 56, "GLOBAL ECONOMIC FOOTPRINT", env, {
      align: "left",
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
      dotColor: COLORS.indigo,
    });

    // Big 1.6% metric
    const pctNum = lerp(0, 1.6, gdpWedgeP);
    ctx.font = fontSpec(800, 134, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(`${pctNum.toFixed(1)}%`, cardX + 44, cardY + 236);

    ctx.font = fontSpec(700, 32, env);
    ctx.fillStyle = COLORS.ink;
    ctx.fillText("of Global GDP", cardX + 44, cardY + 292);

    // Proportional visual bar (100% bar with vivid indigo sliver + magnified indicator)
    const barX = cardX + 44;
    const barY = cardY + 344;
    const barW = cardW - 88;
    const barH = 26;

    roundRectPath(ctx, barX, barY, barW, barH, 13);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Proportional 1.6% fill (with minimum crisp pill visibility)
    const fillW = Math.max(16, barW * 0.016 * gdpWedgeP * 3.5);
    roundRectPath(ctx, barX, barY, fillW, barH, 13);
    ctx.fillStyle = COLORS.indigo;
    ctx.fill();

    // Scale labels under bar
    ctx.font = fontSpec(600, 18, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "left";
    ctx.fillText("$1.9T Stripe", barX, barY + 56);

    ctx.fillStyle = COLORS.slateLight;
    ctx.textAlign = "right";
    ctx.fillText("~$115T Global Economy", barX + barW, barY + 56);

    // Subtle divider & single-fact footer inside card
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(barX, barY + 82);
    ctx.lineTo(barX + barW, barY + 82);
    ctx.stroke();

    ctx.font = fontSpec(500, 18, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.fillText("5M+ businesses worldwide", barX, barY + 114);

    ctx.restore();
  }

  // Source attribution
  drawSourceTag(ctx, W, H, "Source: Stripe 2025 Annual Letter", env, enterP * (1 - exitP));

  ctx.restore();
}
