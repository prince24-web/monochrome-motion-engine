// Scene 3 (~15.38s – ~22.86s): Bridge API abstracting raw blockchain complexity
// + bold 4× post-deal transaction volume multiplier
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
  drawSourceTag,
  setFittedFont,
} from "/shared/ui.js";
import {
  drawBridgeMark,
  drawShieldIcon,
} from "../helpers.js";

export function renderBridgeApi(ctx, t, env, tm) {
  const { width: w, height: h } = env;

  const pEnter = prog(t, tm.s3Start, 0.65, easeOutCubic);
  const pAccept = prog(t, tm.wAccept - 0.08, 0.35, easeOutBack);
  const pHold = prog(t, tm.wHold - 0.08, 0.35, easeOutBack);
  const pSend = prog(t, tm.wSend - 0.08, 0.35, easeOutBack);
  const pShield = prog(t, tm.wWithout - 0.1, 0.75, easeOutCubic);
  const pSplit = prog(t, tm.wVolume - 0.85, 0.85, easeInOutCubic); // Dock API left, open 4x card right
  const pFourX = prog(t, tm.wQuadrupled - 0.12, 0.85, easeOutExpo);

  // Exit transition into Scene 4
  const pExit = prog(t, tm.s4Start - 0.32, 0.52, easeInOutCubic);
  const alpha = clamp(pEnter) * (1 - pExit);
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(lerp(80, 0, pEnter) + lerp(0, -100, pExit), 0);

  // ── Left/Center Architecture: Bridge API Abstraction Stack ──────────────
  // Starts wide & centered (w=1140), smoothly docks left (w=880) when 4x card enters
  const apiW = lerp(1140, 880, pSplit);
  const apiX = lerp((w - 1140) / 2, 108, pSplit);

  // Eyebrow badge
  drawPill(ctx, apiX, 126, "BRIDGE ORCHESTRATION API", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 16,
    dotColor: COLORS.indigo,
  });

  // ── Tier 1: Business App + Accept / Hold / Send Chips ───────────────────
  const t1Y = 176;
  const t1H = 212;
  drawCard(ctx, apiX, t1Y, apiW, t1H, {
    radius: 26,
    fill: "#FFFFFF",
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: 1.1,
  });

  ctx.fillStyle = COLORS.slate;
  ctx.font = fontSpec(700, 17, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("BUSINESS APPLICATION", apiX + 34, t1Y + 42);

  // 3 Action chips: ACCEPT, HOLD, SEND
  const actions = [
    { label: "ACCEPT", sub: "Pay-ins", p: pAccept, glyph: "↓" },
    { label: "HOLD", sub: "Treasury", p: pHold, glyph: "◆" },
    { label: "SEND", sub: "Payouts", p: pSend, glyph: "→" },
  ];
  const gap = 22;
  const chipW = (apiW - 68 - gap * 2) / 3;
  const chipH = 104;
  const chipY = t1Y + 78;

  for (let i = 0; i < 3; i++) {
    const a = actions[i];
    const cx = apiX + 34 + i * (chipW + gap);
    const active = a.p > 0.05;
    const scale = active ? lerp(0.92, 1, clamp(a.p)) : 0.94;

    ctx.save();
    ctx.translate(cx + chipW / 2, chipY + chipH / 2);
    ctx.scale(scale, scale);
    drawCard(ctx, -chipW / 2, -chipH / 2, chipW, chipH, {
      radius: 18,
      fill: active ? COLORS.indigoSoft : COLORS.bgSubtle,
      border: active ? COLORS.indigo : COLORS.border,
      borderWidth: active ? 2 : 1.5,
      elevation: active ? 0.7 : 0.15,
      accentGlow: active,
    });

    // Mini icon circle
    ctx.fillStyle = active ? COLORS.indigo : COLORS.borderStrong;
    ctx.beginPath();
    ctx.arc(-chipW / 2 + 38, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = fontSpec(800, 20, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(a.glyph, -chipW / 2 + 38, 1);

    // Label + sub
    ctx.fillStyle = active ? COLORS.ink : COLORS.slate;
    ctx.font = fontSpec(800, 23, env);
    ctx.textAlign = "left";
    ctx.fillText(a.label, -chipW / 2 + 72, -11);

    ctx.fillStyle = active ? COLORS.indigo : COLORS.slateLight;
    ctx.font = fontSpec(600, 15, env);
    ctx.fillText(a.sub, -chipW / 2 + 72, 15);
    ctx.restore();
  }

  // Clean vertical flow arrows from Tier 1 -> Tier 2
  const flowY1 = t1Y + t1H;
  const t2Y = 442;
  const t2H = 132;
  for (let i = 0; i < 3; i++) {
    const fx = apiX + 34 + i * (chipW + gap) + chipW / 2;
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(fx, flowY1 + 4);
    ctx.lineTo(fx, t2Y - 4);
    ctx.stroke();

    // Animated pulse dot traveling down into Bridge API
    const py = lerp(flowY1 + 8, t2Y - 8, (t * 0.9 + i * 0.33) % 1);
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(fx, py, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // ── Tier 2: Hero Electric-Indigo Bridge API Bar ─────────────────────────
  drawCard(ctx, apiX, t2Y, apiW, t2H, {
    radius: 24,
    fill: COLORS.indigo,
    border: "#FFFFFF",
    borderWidth: 2,
    elevation: 1.5,
    accentGlow: true,
  });

  drawBridgeMark(ctx, apiX + 64, t2Y + t2H / 2, 56, "#4338CA");
  ctx.fillStyle = "#FFFFFF";
  ctx.font = fontSpec(800, 34, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Bridge API", apiX + 112, t2Y + t2H / 2 - 14);

  ctx.fillStyle = "rgba(255, 255, 255, 0.84)";
  ctx.font = fontSpec(600, 18, env);
  ctx.fillText("Unified stablecoin infrastructure", apiX + 112, t2Y + t2H / 2 + 20);

  // Monospace endpoint chip on right side of bar
  const epW = 248;
  const epH = 44;
  const epX = apiX + apiW - epW - 30;
  const epY = t2Y + (t2H - epH) / 2;
  ctx.fillStyle = "rgba(17, 19, 24, 0.28)";
  ctx.beginPath();
  ctx.roundRect(epX, epY, epW, epH, 12);
  ctx.fill();
  ctx.fillStyle = "#E0E7FF";
  ctx.font = fontSpec(700, 17, env);
  ctx.textAlign = "center";
  ctx.fillText("POST /v1/transfers", epX + epW / 2, epY + epH / 2 + 1);

  // ── Abstraction Shield Divider Line ─────────────────────────────────────
  const divY = 630;
  ctx.save();
  ctx.strokeStyle = pShield > 0.1 ? COLORS.crimson : COLORS.borderStrong;
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(apiX + 16, divY);
  ctx.lineTo(apiX + apiW - 16, divY);
  ctx.stroke();
  ctx.setLineDash([]);

  if (pShield > 0.05) {
    ctx.globalAlpha = clamp(pShield);
    drawPill(ctx, apiX + apiW / 2, divY, "RAW BLOCKCHAIN COMPLEXITY HIDDEN", env, {
      align: "center",
      bg: COLORS.crimsonSoft,
      fg: COLORS.crimson,
      border: COLORS.crimsonBorder,
      fontSize: 15,
      padX: 18,
      padY: 7,
    });
  }
  ctx.restore();

  // ── Tier 3: Muted Tangled Raw Blockchain Software (Shielded Below) ──────
  const t3Y = 684;
  const t3H = 228;
  const rawAlpha = lerp(0.92, 0.48, pShield);

  ctx.save();
  ctx.globalAlpha = rawAlpha;
  drawCard(ctx, apiX, t3Y, apiW, t3H, {
    radius: 24,
    fill: COLORS.cardMuted,
    border: COLORS.borderStrong,
    borderWidth: 1.5,
    elevation: 0.3,
  });

  // Tangled gray/crimson wires in background of Tier 3
  ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const xA = apiX + 90 + i * ((apiW - 180) / 3);
    const xB = apiX + 140 + ((i + 2) % 4) * ((apiW - 220) / 3);
    ctx.beginPath();
    ctx.moveTo(xA, t3Y + 34);
    ctx.bezierCurveTo(xA, t3Y + 130, xB, t3Y + 90, xB, t3Y + 190);
    ctx.stroke();
  }

  // 4 Raw complexity pills
  const rawItems = ["RPC Nodes", "Gas Fees", "Key Custody", "Chain Bridges"];
  const rawGap = 18;
  const rawW = (apiW - 64 - rawGap * 3) / 4;
  for (let i = 0; i < 4; i++) {
    const rx = apiX + 32 + i * (rawW + rawGap);
    const ry = t3Y + 66;
    drawCard(ctx, rx, ry, rawW, 96, {
      radius: 16,
      fill: "#FFFFFF",
      border: COLORS.borderStrong,
      borderWidth: 1.25,
      elevation: 0.2,
    });
    ctx.fillStyle = COLORS.slate;
    setFittedFont(ctx, rawItems[i], rawW - 24, 700, 19, 14, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(rawItems[i], rx + rawW / 2, ry + 48);

    // Subtle crimson strikethrough once "without touching" lands
    if (pShield > 0.25) {
      const sP = clamp((pShield - 0.25) / 0.75);
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(rx + 24, ry + 48);
      ctx.lineTo(lerp(rx + 24, rx + rawW - 24, sP), ry + 48);
      ctx.stroke();
    }
  }
  ctx.restore();

  // ── Right Panel: 4× Volume Multiplier Card ──────────────────────────────
  if (pSplit > 0.02) {
    const volX = lerp(1960, 1036, pSplit);
    const volY = 176;
    const volW = 776;
    const volH = 736;

    ctx.save();
    ctx.globalAlpha = clamp(pSplit * 1.2);
    drawCard(ctx, volX, volY, volW, volH, {
      radius: 28,
      fill: "#FFFFFF",
      border: pFourX > 0.2 ? COLORS.emeraldBorder : COLORS.border,
      borderWidth: 2,
      elevation: 1.35,
    });

    drawPill(ctx, volX + 40, volY + 52, "POST-ACQUISITION GROWTH", env, {
      bg: COLORS.emeraldSoft,
      fg: COLORS.emerald,
      border: COLORS.emeraldBorder,
      fontSize: 15,
      dotColor: COLORS.emerald,
    });

    // Giant 4x Hero Counter
    const multVal = lerp(1.0, 4.0, pFourX);
    const multText = multVal >= 3.95 ? "4×" : `${multVal.toFixed(1)}×`;

    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(900, 132, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(multText, volX + 40, volY + 168);

    // Emerald upward arrow badge beside 4x
    if (pFourX > 0.15) {
      const badgeX = volX + 275;
      const badgeY = volY + 152;
      drawPill(ctx, badgeX, badgeY, "MORE THAN QUADRUPLED", env, {
        bg: COLORS.emerald,
        fg: "#FFFFFF",
        border: null,
        fontSize: 16,
        padX: 18,
        padY: 9,
      });
    }

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(700, 22, env);
    ctx.fillText("BRIDGE TRANSACTION VOLUME", volX + 42, volY + 252);

    // ── Bar Comparison Chart (1× Pre-Deal vs 4×+ Post-Deal) ───────────────
    const chartX = volX + 54;
    const chartBaseY = volY + volH - 96;
    const chartH = 320;
    const chartW = volW - 108;

    // Horizontal grid lines (1x, 2x, 3x, 4x)
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.25;
    for (let g = 1; g <= 4; g++) {
      const gy = chartBaseY - (g / 4) * chartH;
      ctx.beginPath();
      ctx.moveTo(chartX, gy);
      ctx.lineTo(chartX + chartW, gy);
      ctx.stroke();

      ctx.fillStyle = COLORS.slateLight;
      ctx.font = fontSpec(600, 16, env);
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(`${g}×`, chartX - 10, gy);
    }

    // Baseline axis
    ctx.strokeStyle = COLORS.borderStrong;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(chartX, chartBaseY);
    ctx.lineTo(chartX + chartW, chartBaseY);
    ctx.stroke();

    // Bar 1: Pre-Deal (1×)
    const barW = 170;
    const b1X = chartX + 95;
    const b1H = (chartH / 4) * clamp(pSplit * 1.4);
    ctx.fillStyle = COLORS.bankSlateFill;
    ctx.beginPath();
    ctx.roundRect(b1X, chartBaseY - b1H, barW, b1H, [14, 14, 0, 0]);
    ctx.fill();

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(700, 20, env);
    ctx.textAlign = "center";
    ctx.fillText("Pre-Deal", b1X + barW / 2, chartBaseY + 34);
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(800, 22, env);
    ctx.fillText("1.0×", b1X + barW / 2, chartBaseY - b1H - 18);

    // Bar 2: Post-Deal (4×+) surging upward in electric-indigo -> emerald gradient
    const b2X = chartX + chartW - barW - 95;
    const b2H = lerp(chartH / 4, chartH * 1.04, pFourX);
    const barGrad = ctx.createLinearGradient(0, chartBaseY - b2H, 0, chartBaseY);
    barGrad.addColorStop(0, COLORS.emerald);
    barGrad.addColorStop(1, COLORS.indigo);
    ctx.fillStyle = barGrad;
    ctx.beginPath();
    ctx.roundRect(b2X, chartBaseY - b2H, barW, b2H, [16, 16, 0, 0]);
    ctx.fill();

    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 20, env);
    ctx.textAlign = "center";
    ctx.fillText("Post-Deal", b2X + barW / 2, chartBaseY + 34);

    if (pFourX > 0.2) {
      ctx.fillStyle = COLORS.emerald;
      ctx.font = fontSpec(900, 28, env);
      ctx.fillText("4×+", b2X + barW / 2, chartBaseY - b2H - 22);
    }

    ctx.restore();
  }

  drawSourceTag(ctx, w, h, "Source: Stripe 2025 Annual Letter", env, clamp(pEnter));
  ctx.restore();
}
