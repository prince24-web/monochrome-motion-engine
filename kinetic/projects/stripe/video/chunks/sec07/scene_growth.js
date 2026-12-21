// Scene 1 (0.0–15.6s): Startup nodes -> Lyft, Instacart, DoorDash, Shopify compounding growth ribbons
// Scene 2 (15.6–25.7s): Checkout-switch risk diagram + crimson error + Lock-in padlock
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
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
  drawStripeWordmark,
  drawCarIcon,
  drawBagIcon,
} from "/shared/ui.js";
import {
  growthCurveY,
  drawInstacartIcon,
  drawDoorDashIcon,
  drawPadlockIcon,
  drawAlertIcon,
  formatInt,
} from "./helpers.js";

const COMPANIES = [
  {
    id: "lyft",
    name: "Lyft",
    category: "RIDESHARE",
    accent: "#EC4899",
    accentSoft: "#FDF2F8",
    startXFrac: 0.14,
    endYFrac: 0.62,
    power: 2.15,
    revealAt: 7.52,
    icon: "car",
  },
  {
    id: "instacart",
    name: "Instacart",
    category: "GROCERY",
    accent: COLORS.emerald,
    accentSoft: COLORS.emeraldSoft,
    startXFrac: 0.30,
    endYFrac: 0.44,
    power: 2.35,
    revealAt: 7.98,
    icon: "basket",
  },
  {
    id: "doordash",
    name: "DoorDash",
    category: "DELIVERY",
    accent: COLORS.crimson,
    accentSoft: COLORS.crimsonSoft,
    startXFrac: 0.46,
    endYFrac: 0.26,
    power: 2.55,
    revealAt: 8.70,
    icon: "wing",
  },
  {
    id: "shopify",
    name: "Shopify",
    category: "COMMERCE",
    accent: COLORS.indigo,
    accentSoft: COLORS.indigoSoft,
    startXFrac: 0.62,
    endYFrac: 0.08,
    power: 2.75,
    revealAt: 9.60,
    icon: "bag",
  },
];

function drawCompanyIcon(ctx, icon, cx, cy, r, color) {
  if (icon === "car") drawCarIcon(ctx, cx, cy, r, color);
  else if (icon === "basket") drawInstacartIcon(ctx, cx, cy, r, color);
  else if (icon === "wing") drawDoorDashIcon(ctx, cx, cy, r, color);
  else drawBagIcon(ctx, cx, cy, r, color);
}

export function renderGrowthAndLockIn(ctx, t, env, alpha = 1) {
  if (alpha <= 0.005) return;
  const { width: w, height: h } = env;

  ctx.save();
  ctx.globalAlpha = clamp(alpha);

  // Split transition when Scene 2 begins around 15.5s
  const splitP = prog(t, 15.35, 1.35, easeInOutCubic);

  // Growth chart bounding box: full-width in Scene 1, compresses neatly to left column in Scene 2
  const chartL = lerp(130, 100, splitP);
  const chartR = lerp(w - 130, 830, splitP);
  const chartW = chartR - chartL;
  const baseY = lerp(890, 845, splitP);
  const topY = lerp(175, 225, splitP);
  const chartH = baseY - topY;

  // --- 1. Architectural volume gridlines (fade in as curves begin rising) ---
  const gridP = prog(t, 3.2, 1.2, easeOutCubic);
  if (gridP > 0.01) {
    ctx.save();
    ctx.globalAlpha *= gridP;
    const levels = [
      { frac: 0.0, label: "DAY 1" },
      { frac: 0.33, label: "$100K / MO" },
      { frac: 0.66, label: "$10M / MO" },
      { frac: 0.96, label: "1M+ ORDERS / DAY" },
    ];
    ctx.font = fontSpec(600, 14, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    for (const lv of levels) {
      const yy = baseY - lv.frac * chartH;
      ctx.strokeStyle = lv.frac === 0 ? COLORS.borderStrong : "rgba(17, 19, 24, 0.075)";
      ctx.lineWidth = lv.frac === 0 ? 1.5 : 1;
      ctx.setLineDash(lv.frac === 0 ? [] : [6, 6]);
      ctx.beginPath();
      ctx.moveTo(chartL, yy);
      ctx.lineTo(chartR, yy);
      ctx.stroke();

      ctx.fillStyle = COLORS.slateLight;
      ctx.fillText(lv.label, chartL, yy - 7);
    }
    ctx.setLineDash([]);
    ctx.restore();
  }

  // --- 2. Bottom Stripe Foundation Rail (always present from t=0 for sec06 continuity, swells at 13.2s) ---
  const dayOneGlow = prog(t, 0.65, 1.1, easeOutCubic);
  const stripeSwell = prog(t, 13.0, 2.0, easeInOutCubic);

  // Rising Stripe infrastructure tide beneath the compounding curves
  if (stripeSwell > 0.01) {
    ctx.save();
    const tideMaxH = chartH * 0.42 * stripeSwell;
    const grad = ctx.createLinearGradient(0, baseY - tideMaxH, 0, baseY + 60);
    grad.addColorStop(0, "rgba(91, 75, 255, 0.22)");
    grad.addColorStop(0.55, "rgba(91, 75, 255, 0.10)");
    grad.addColorStop(1, "rgba(91, 75, 255, 0.03)");

    ctx.beginPath();
    ctx.moveTo(chartL, baseY);
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const xx = chartL + u * chartW;
      const curveLift = growthCurveY(u, 2.3) * tideMaxH;
      const wave = Math.sin(u * Math.PI * 3 - t * 2.2) * 4 * stripeSwell;
      ctx.lineTo(xx, baseY - curveLift + wave);
    }
    ctx.lineTo(chartR, baseY);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Crisp top indigo border of the rising Stripe layer
    ctx.strokeStyle = `rgba(91, 75, 255, ${0.65 * stripeSwell})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const xx = chartL + u * chartW;
      const curveLift = growthCurveY(u, 2.3) * tideMaxH;
      const wave = Math.sin(u * Math.PI * 3 - t * 2.2) * 4 * stripeSwell;
      if (i === 0) ctx.moveTo(xx, baseY - curveLift + wave);
      else ctx.lineTo(xx, baseY - curveLift + wave);
    }
    ctx.stroke();

    // Embedded Stripe wordmark inside the infrastructure layer
    if (stripeSwell > 0.25) {
      const labelAlpha = clamp((stripeSwell - 0.25) / 0.75);
      ctx.globalAlpha *= labelAlpha;
      const sx = chartL + chartW * 0.72;
      const sy = baseY - tideMaxH * 0.36;
      drawStripeWordmark(ctx, sx, sy, lerp(44, 34, splitP), env, COLORS.indigo);
      if (splitP < 0.65) {
        ctx.save();
        ctx.globalAlpha *= 1 - splitP / 0.65;
        drawPill(ctx, sx, sy + 40, "EMBEDDED PAYMENT RAIL", env, {
          align: "center",
          fontSize: 14,
          padX: 12,
          padY: 5,
          bg: "#FFFFFF",
        });
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // Bottom foundation bar
  {
    const barY = baseY + 26;
    const barH = 54;
    drawCard(ctx, chartL, barY, chartW, barH, {
      radius: 14,
      fill: "#FFFFFF",
      border: dayOneGlow > 0.2 ? COLORS.indigoBorder : COLORS.border,
      borderWidth: 1.5,
      elevation: 0.45,
      accentGlow: dayOneGlow > 0.3,
    });

    // Subtle animated indigo rail pulse along the bottom bar
    const railGrad = ctx.createLinearGradient(chartL, barY, chartR, barY);
    railGrad.addColorStop(0, "rgba(91, 75, 255, 0.04)");
    railGrad.addColorStop(0.5, `rgba(91, 75, 255, ${0.14 * dayOneGlow})`);
    railGrad.addColorStop(1, "rgba(91, 75, 255, 0.04)");
    ctx.save();
    roundRectPath(ctx, chartL, barY, chartW, barH, 14);
    ctx.fillStyle = railGrad;
    ctx.fill();
    ctx.restore();

    drawStripeWordmark(ctx, chartL + 68, barY + barH / 2 - 1, 26, env, COLORS.indigo);
    ctx.font = fontSpec(600, 14, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(splitP > 0.5 ? "CORE BILLING INFRASTRUCTURE" : "DAY-ONE PAYMENT INFRASTRUCTURE", chartL + 124, barY + barH / 2 + 1);

    // Live indicator dot on right of bar
    const livePulse = 0.5 + 0.5 * Math.sin(t * 4.5);
    ctx.fillStyle = COLORS.emerald;
    ctx.beginPath();
    ctx.arc(chartR - 26, barY + barH / 2, 4.5 + livePulse * 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- 3. Small glowing startup nodes along bottom edge (sec06 handoff) + Compounding Growth Ribbons ---
  // Background satellite startup nodes that stay along the bottom edge
  const satFracs = [0.09, 0.29, 0.48, 0.67, 0.87];
  for (let i = 0; i < satFracs.length; i++) {
    const sx = chartL + satFracs[i] * chartW;
    const sy = baseY - 2;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.8 + i * 1.4);
    ctx.save();
    ctx.globalAlpha *= lerp(0.85, 0.25, prog(t, 6.0, 2.5));
    ctx.fillStyle = "rgba(91, 75, 255, 0.16)";
    ctx.beginPath();
    ctx.arc(sx, sy, 9 + pulse * 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(sx, sy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // The 4 hero compounding growth ribbons
  const globalLaunch = prog(t, 3.6, 5.2, easeOutQuart);
  const scaleSurge = prog(t, 10.1, 2.6, easeInOutCubic);

  for (let i = 0; i < COMPANIES.length; i++) {
    const co = COMPANIES[i];
    const nodeX = chartL + co.startXFrac * chartW;
    const nodeY = baseY;

    // Each ribbon extends from its bottom startup node smoothly up and right
    const coReveal = prog(t, co.revealAt - 0.55, 1.45, easeOutQuart);
    const drawU = clamp(globalLaunch * 0.42 + coReveal * 0.58, 0, 1);

    // Endpoint coordinates (right-aligned staggered peak heights — cleanly going UP & RIGHT!)
    const endXFrac = lerp(co.startXFrac + 0.10, 0.85 + i * 0.042, clamp(drawU * 1.1));
    const endX = chartL + endXFrac * chartW;
    const peakY = topY + co.endYFrac * chartH * lerp(1.12, 0.96, scaleSurge);
    const ribbonWidth = lerp(4, lerp(14, 9, splitP), clamp(coReveal * 0.6 + scaleSurge * 0.4));

    if (drawU > 0.01) {
      const steps = 42;
      const pts = [];
      for (let s = 0; s <= steps; s++) {
        const u = (s / steps) * drawU;
        const px = lerp(nodeX, endX, u);
        const py = lerp(nodeY, peakY, growthCurveY(u, co.power));
        pts.push({ x: px, y: py, u });
      }

      // Soft glowing ribbon fill underneath stroke
      ctx.save();
      ctx.strokeStyle = co.accent;
      ctx.globalAlpha *= 0.14;
      ctx.lineWidth = ribbonWidth * 2.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let s = 0; s < pts.length; s++) {
        if (s === 0) ctx.moveTo(pts[s].x, pts[s].y);
        else ctx.lineTo(pts[s].x, pts[s].y);
      }
      ctx.stroke();
      ctx.restore();

      // Main crisp vector ribbon stroke
      ctx.save();
      ctx.strokeStyle = co.accent;
      ctx.lineWidth = Math.max(3, ribbonWidth * 0.46);
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let s = 0; s < pts.length; s++) {
        if (s === 0) ctx.moveTo(pts[s].x, pts[s].y);
        else ctx.lineTo(pts[s].x, pts[s].y);
      }
      ctx.stroke();
      ctx.restore();

      // Animated transaction pulses riding upward along the curve
      const pulseCount = 3;
      for (let pIdx = 0; pIdx < pulseCount; pIdx++) {
        const pu = ((t * 0.48 + i * 0.19 + pIdx / pulseCount) % 1) * drawU;
        const px = lerp(nodeX, endX, pu);
        const py = lerp(nodeY, peakY, growthCurveY(pu, co.power));
        ctx.save();
        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = co.accent;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Floating white company badge at the curve tip (pops when spoken!)
      const badgeP = prog(t, co.revealAt, 0.55, easeOutBack);
      if (badgeP > 0.01) {
        const tip = pts[pts.length - 1];
        const bw = lerp(196, 154, splitP);
        const bh = lerp(56, 46, splitP);
        // Position cleanly to the left of tip so badges never overlap right edge or each other
        const bx = clamp(tip.x - bw - 14, chartL + 8, chartR - bw - 8);
        const by = tip.y - bh / 2;

        ctx.save();
        ctx.translate(bx + bw / 2, by + bh / 2);
        ctx.scale(badgeP, badgeP);
        ctx.translate(-(bx + bw / 2), -(by + bh / 2));

        drawCard(ctx, bx, by, bw, bh, {
          radius: 14,
          fill: "#FFFFFF",
          border: COLORS.border,
          borderWidth: 1.5,
          elevation: 0.75,
        });

        // Icon chip
        const iconR = lerp(17, 14, splitP);
        const icx = bx + lerp(28, 24, splitP);
        const icy = by + bh / 2;
        ctx.fillStyle = co.accentSoft;
        ctx.beginPath();
        ctx.arc(icx, icy, iconR, 0, Math.PI * 2);
        ctx.fill();
        drawCompanyIcon(ctx, co.icon, icx, icy, iconR * 0.62, co.accent);

        // Company name
        ctx.font = fontSpec(700, lerp(20, 17, splitP), env);
        ctx.fillStyle = COLORS.ink;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(co.name, icx + iconR + 10, icy - (splitP < 0.5 ? 6 : 0));

        if (splitP < 0.5) {
          ctx.save();
          ctx.globalAlpha *= 1 - splitP * 2;
          ctx.font = fontSpec(600, 11, env);
          ctx.fillStyle = COLORS.slateLight;
          ctx.fillText(co.category, icx + iconR + 10, icy + 12);
          ctx.restore();
        }
        ctx.restore();

        // Glowing endpoint dot
        ctx.fillStyle = co.accent;
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 6.5 * clamp(badgeP), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 2.8 * clamp(badgeP), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Bottom startup origin node (glowing from t=0!)
    const originPulse = 0.5 + 0.5 * Math.sin(t * 3.8 + i * 1.1);
    const ringR = lerp(18, 12, splitP) + originPulse * 6;
    ctx.save();
    ctx.fillStyle = `rgba(91, 75, 255, ${0.14 + 0.08 * originPulse})`;
    ctx.beginPath();
    ctx.arc(nodeX, nodeY, ringR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = co.revealAt < t ? co.accent : COLORS.indigo;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(nodeX, nodeY, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Small "DAY 1" seed chip at start before ribbons take over
    const seedAlpha = prog(t, 1.0, 0.6) * (1 - prog(t, 6.8, 0.9));
    if (seedAlpha > 0.02) {
      ctx.globalAlpha *= seedAlpha;
      drawPill(ctx, nodeX, nodeY - 34, `APP #${i + 1}`, env, {
        align: "center",
        fontSize: 13,
        padX: 10,
        padY: 4,
        bg: "#FFFFFF",
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
      });
    }
    ctx.restore();
  }

  // --- 4. Top-Left Editorial Header & Live Daily Orders Counter ---
  const headerP = prog(t, 0.4, 0.7, easeOutCubic);
  if (headerP > 0.01) {
    ctx.save();
    ctx.globalAlpha *= headerP;
    drawPill(ctx, chartL, 108, "COMPOUNDING DISTRIBUTION", env, {
      dotColor: COLORS.indigo,
      fontSize: 16,
      padX: 16,
      padY: 8,
    });
    ctx.restore();
  }

  // Daily orders counter card (appears at 10.6s "from small apps to millions of daily orders")
  const counterIn = prog(t, 10.5, 0.65, easeOutBack);
  const counterFade = 1 - splitP;
  if (counterIn > 0.01 && counterFade > 0.01) {
    const cw = 320;
    const ch = 108;
    const cx = chartL;
    const cy = 170;
    const countP = prog(t, 10.8, 2.3, easeOutQuart);
    const ordersVal = Math.pow(10, lerp(3.0, 7.0, countP)); // 1,000 -> 10,000,000

    ctx.save();
    ctx.globalAlpha *= counterFade * clamp(counterIn);
    ctx.translate(cx + cw / 2, cy + ch / 2);
    ctx.scale(lerp(0.9, 1, counterIn), lerp(0.9, 1, counterIn));
    ctx.translate(-(cx + cw / 2), -(cy + ch / 2));

    drawCard(ctx, cx, cy, cw, ch, {
      radius: 18,
      elevation: 0.85,
      border: COLORS.indigoBorder,
      accentGlow: true,
    });

    ctx.font = fontSpec(700, 13, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("DAILY TRANSACTIONS", cx + 22, cy + 18);

    ctx.font = fontSpec(800, 40, env);
    ctx.fillStyle = COLORS.ink;
    const displayStr = countP > 0.94 ? "10,000,000+" : formatInt(ordersVal);
    ctx.fillText(displayStr, cx + 22, cy + 42);
    ctx.restore();
  }

  // --- 5. SCENE 2: Right-Hand Checkout-Switch Risk & Lock-In Card (15.5s – 25.7s) ---
  const cardIn = prog(t, 15.55, 0.95, easeOutQuart);
  if (cardIn > 0.01) {
    const rx = lerp(w + 60, 895, cardIn);
    const ry = 148;
    const rw = 925;
    const rh = 778;

    const riskP = prog(t, 17.8, 0.85, easeOutCubic);
    const brokenP = prog(t, 18.55, 0.55, easeOutBack);
    const lockP = prog(t, 21.3, 0.85, easeOutBack);
    const shackleLock = prog(t, 22.8, 0.65, easeOutCubic);

    // Risk fades down once Stripe lock-in takes over
    const riskActive = clamp(riskP) * (1 - prog(t, 21.1, 0.75, easeOutCubic));

    ctx.save();
    drawCard(ctx, rx, ry, rw, rh, {
      radius: 26,
      fill: "#FFFFFF",
      border: riskActive > 0.35 ? COLORS.crimsonBorder : lockP > 0.35 ? COLORS.indigoBorder : COLORS.border,
      borderWidth: 1.75,
      elevation: 1.05,
      accentGlow: lockP > 0.35,
    });

    // Card top bar
    drawPill(
      ctx,
      rx + 36,
      ry + 48,
      lockP > 0.4 ? "BILLING SYSTEM LOCK-IN" : riskActive > 0.3 ? "PROCESSOR SWITCH RISK" : "HIGH-VOLUME CHECKOUT",
      env,
      {
        bg: riskActive > 0.3 ? COLORS.crimsonSoft : COLORS.indigoSoft,
        fg: riskActive > 0.3 ? COLORS.crimson : COLORS.indigo,
        border: riskActive > 0.3 ? COLORS.crimsonBorder : COLORS.indigoBorder,
        dotColor: riskActive > 0.3 ? COLORS.crimson : COLORS.indigo,
        fontSize: 15,
        padX: 14,
        padY: 7,
      }
    );

    // Status pill on top right
    drawPill(
      ctx,
      rx + rw - 36,
      ry + 48,
      riskActive > 0.45 ? "CHECKOUT ERROR · 502" : "99.999% UPTIME",
      env,
      {
        align: "right",
        bg: riskActive > 0.45 ? COLORS.crimsonSoft : COLORS.emeraldSoft,
        fg: riskActive > 0.45 ? COLORS.crimson : COLORS.emerald,
        border: riskActive > 0.45 ? COLORS.crimsonBorder : COLORS.emeraldBorder,
        fontSize: 14,
        padX: 14,
        padY: 7,
      }
    );

    // Subtle divider
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rx + 36, ry + 86);
    ctx.lineTo(rx + rw - 36, ry + 86);
    ctx.stroke();

    // Checkout Pipeline Diagram (3 clean horizontal nodes)
    const pipeY = ry + 245;
    const n1x = rx + 150;
    const n2x = rx + rw * 0.5;
    const n3x = rx + rw - 150;

    // Connecting rails
    ctx.save();
    ctx.strokeStyle = riskActive > 0.45 ? "rgba(225, 29, 72, 0.35)" : "rgba(91, 75, 255, 0.32)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(n1x + 76, pipeY);
    ctx.lineTo(n2x - 102, pipeY);
    ctx.moveTo(n2x + 102, pipeY);
    ctx.lineTo(n3x - 76, pipeY);
    ctx.stroke();

    // Animated packets flowing along healthy checkout rail
    if (riskActive < 0.6) {
      ctx.globalAlpha *= 1 - riskActive;
      for (let k = 0; k < 3; k++) {
        const u = (t * 0.75 + k / 3) % 1;
        const px = lerp(n1x + 80, n3x - 80, u);
        ctx.fillStyle = COLORS.indigo;
        ctx.beginPath();
        ctx.arc(px, pipeY, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Node 1: Customer Checkout
    drawCard(ctx, n1x - 76, pipeY - 46, 152, 92, { radius: 16, elevation: 0.4 });
    ctx.font = fontSpec(700, 16, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Checkout", n1x, pipeY - 8);
    ctx.font = fontSpec(500, 13, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("10M+ / day", n1x, pipeY + 16);

    // Node 2 (Center): Stripe Billing Core
    const coreW = 204;
    const coreH = 112;
    drawCard(ctx, n2x - coreW / 2, pipeY - coreH / 2, coreW, coreH, {
      radius: 20,
      fill: lockP > 0.4 ? COLORS.indigoSoft : "#FFFFFF",
      border: riskActive > 0.45 ? COLORS.crimson : COLORS.indigo,
      borderWidth: 2.2,
      elevation: 0.7,
      accentGlow: true,
    });
    drawStripeWordmark(ctx, n2x, pipeY - 12, 34, env, COLORS.indigo);
    ctx.font = fontSpec(600, 13, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "center";
    ctx.fillText("BILLING CORE", n2x, pipeY + 24);

    // Node 3: Settled Order
    drawCard(ctx, n3x - 76, pipeY - 46, 152, 92, {
      radius: 16,
      elevation: 0.4,
      border: riskActive > 0.45 ? COLORS.crimsonBorder : COLORS.emeraldBorder,
    });
    if (riskActive > 0.45) {
      drawAlertIcon(ctx, n3x, pipeY - 12, 16, COLORS.crimson);
      ctx.font = fontSpec(700, 14, env);
      ctx.fillStyle = COLORS.crimson;
      ctx.fillText("LOST SALE", n3x, pipeY + 22);
    } else {
      drawCheckmark(ctx, n3x, pipeY - 12, 16, clamp(cardIn * 1.4), { ringGlow: false });
      ctx.font = fontSpec(700, 14, env);
      ctx.fillStyle = COLORS.emerald;
      ctx.fillText("PAID", n3x, pipeY + 22);
    }

    // --- Detour / Switch Processor Risk Zone (lower half of card) ---
    const lowerY = ry + 420;
    const lowerH = 315;
    drawCard(ctx, rx + 36, lowerY, rw - 72, lowerH, {
      radius: 20,
      fill: riskActive > 0.35 ? COLORS.crimsonSoft : lockP > 0.35 ? COLORS.indigoSoft : COLORS.bgSubtle,
      border: riskActive > 0.35 ? COLORS.crimsonBorder : lockP > 0.35 ? COLORS.indigoBorder : COLORS.border,
      borderWidth: 1.5,
      elevation: 0,
    });

    // State A: Crimson Switch-Risk Visualization (17.8s – 21.3s)
    if (riskActive > 0.02) {
      ctx.save();
      ctx.globalAlpha *= riskActive;

      // Dashed red migration attempt arrow from Stripe Core down to Risk box
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(n2x, pipeY + coreH / 2 + 8);
      ctx.lineTo(n2x, lowerY - 8);
      ctx.stroke();
      ctx.setLineDash([]);

      // Left warning block
      const warnX = rx + 110;
      const warnY = lowerY + lowerH * 0.5;
      drawAlertIcon(ctx, warnX, warnY, 34 * clamp(brokenP), COLORS.crimson);

      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = fontSpec(800, 30, env);
      ctx.fillStyle = COLORS.ink;
      ctx.fillText("Broken Checkouts", warnX + 54, warnY - 22);

      ctx.font = fontSpec(600, 18, env);
      ctx.fillStyle = COLORS.crimson;
      ctx.fillText("Migration downtime  ·  Declined cards  ·  Lost sales", warnX + 54, warnY + 14);

      // Right mini conversion-drop sparkline card
      const spX = rx + rw - 275;
      const spY = lowerY + 48;
      const spW = 210;
      const spH = 218;
      drawCard(ctx, spX, spY, spW, spH, {
        radius: 16,
        fill: "#FFFFFF",
        border: COLORS.crimsonBorder,
        elevation: 0.45,
      });

      ctx.font = fontSpec(700, 12, env);
      ctx.fillStyle = COLORS.slate;
      ctx.textAlign = "left";
      ctx.fillText("CONVERSION", spX + 18, spY + 26);

      ctx.font = fontSpec(800, 32, env);
      ctx.fillStyle = COLORS.crimson;
      ctx.fillText("-14.2%", spX + 18, spY + 62);

      // Dropping crimson sparkline
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(spX + 20, spY + 115);
      ctx.lineTo(spX + 75, spY + 112);
      ctx.lineTo(spX + 115, spY + 145);
      ctx.lineTo(spX + 152, spY + 162);
      ctx.lineTo(spX + 188, spY + 186);
      ctx.stroke();

      ctx.restore();
    }

    // State B: Electric Indigo Padlock Lock-In Visualization (21.3s – 25.7s)
    if (lockP > 0.02) {
      ctx.save();
      ctx.globalAlpha *= clamp(lockP);

      const lx = rx + rw * 0.5;
      const ly = lowerY + lowerH * 0.44;

      // Concentric indigo lock pulse rings
      const lockRingPulse = (t * 0.9) % 1;
      ctx.strokeStyle = `rgba(91, 75, 255, ${(1 - lockRingPulse) * 0.32 * shackleLock})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(lx, ly, 58 + lockRingPulse * 48, 0, Math.PI * 2);
      ctx.stroke();

      // White circular medallion behind padlock
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(lx, ly, 56 * clamp(lockP), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawPadlockIcon(ctx, lx, ly + 4, 30 * clamp(lockP), shackleLock, COLORS.indigo);

      // Crisp label underneath padlock
      ctx.font = fontSpec(800, 28, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("High Switching Cost · Locked In", lx, lowerY + lowerH - 54);

      ctx.restore();
    }

    ctx.restore();
  }

  ctx.restore();
}
