// Local drawing helpers for sec08 (read-only /shared/ imports)
import { COLORS, fontSpec } from "/shared/theme.js";
import { clamp, lerp, easeOutCubic } from "/shared/ease.js";
import { roundRectPath, drawCard } from "/shared/ui.js";

// Crisp geometric Visa wordmark badge
export function drawVisaMark(ctx, cx, cy, scale = 1, env) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Subtle pill container
  roundRectPath(ctx, -46, -20, 92, 40, 10);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // VISA bold italic typography in classic Visa navy
  ctx.font = `italic 900 22px "${(env && env.style && env.style.font) || "Inter"}", system-ui, sans-serif`;
  ctx.fillStyle = "#1A1F71";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("VISA", 0, 1);

  // Classic small gold accent bar top-left of V
  ctx.fillStyle = "#F7B600";
  ctx.fillRect(-31, -11, 9, 3.5);
  ctx.restore();
}

// Crisp geometric Mastercard overlapping circles badge
export function drawMastercardMark(ctx, cx, cy, scale = 1, env) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  roundRectPath(ctx, -76, -20, 152, 40, 10);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Left red circle
  ctx.fillStyle = "#EB001B";
  ctx.beginPath();
  ctx.arc(-52, 0, 11, 0, Math.PI * 2);
  ctx.fill();

  // Right amber circle
  ctx.fillStyle = "#F79E1B";
  ctx.beginPath();
  ctx.arc(-38, 0, 11, 0, Math.PI * 2);
  ctx.fill();

  // Overlap orange lens
  ctx.save();
  ctx.beginPath();
  ctx.arc(-52, 0, 11, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "#FF5F00";
  ctx.beginPath();
  ctx.arc(-38, 0, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.font = fontSpec(700, 16, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Mastercard", -21, 1);
  ctx.restore();
}

// Crisp geometric Adyen wordmark (green #0ABF53)
export function drawAdyenWordmark(ctx, cx, cy, size, env, color = "#0ABF53") {
  ctx.save();
  ctx.font = fontSpec(800, size, env);
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if ("letterSpacing" in ctx) {
    ctx.letterSpacing = `${-size * 0.03}px`;
  }
  ctx.fillText("adyen", cx, cy);
  ctx.restore();
}

// Evaluate cubic Bezier point at u in [0, 1]
export function cubicBezier(p0, p1, p2, p3, u) {
  const m = 1 - u;
  const m2 = m * m;
  const u2 = u * u;
  return {
    x: m2 * m * p0.x + 3 * m2 * u * p1.x + 3 * m * u2 * p2.x + u2 * u * p3.x,
    y: m2 * m * p0.y + 3 * m2 * u * p1.y + 3 * m * u2 * p2.y + u2 * u * p3.y,
  };
}

// Draw a partial cubic Bezier stroke from u=0 to u=progress
export function strokePartialBezier(ctx, p0, p1, p2, p3, progress, steps = 40) {
  const p = clamp(progress);
  if (p <= 0.001) return;
  const count = Math.max(2, Math.ceil(steps * p));
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  for (let i = 1; i <= count; i++) {
    const u = (i / count) * p;
    const pt = cubicBezier(p0, p1, p2, p3, u);
    ctx.lineTo(pt.x, pt.y);
  }
  ctx.stroke();
}

// Draw animated payment packets flowing along a cubic Bezier rail
export function drawBezierPackets(ctx, p0, p1, p2, p3, t, opts = {}) {
  const {
    count = 4,
    speed = 0.55,
    color = COLORS.indigo,
    radius = 5.5,
    alpha = 1,
    phaseOffset = 0,
  } = opts;
  if (alpha <= 0.01) return;

  ctx.save();
  for (let i = 0; i < count; i++) {
    const u = ((t * speed + phaseOffset + i / count) % 1 + 1) % 1;
    // Fade smoothly at endpoints
    const edgeFade = clamp(Math.min(u * 8, (1 - u) * 8));
    const pt = cubicBezier(p0, p1, p2, p3, u);

    // Subtle trail
    const ptPrev = cubicBezier(p0, p1, p2, p3, Math.max(0, u - 0.045));
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha * edgeFade * 0.35;
    ctx.lineWidth = radius * 1.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(ptPrev.x, ptPrev.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    // Glowing packet head
    ctx.globalAlpha = alpha * edgeFade;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
    ctx.fill();

    // Crisp white inner core
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, radius * 0.42, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Draw an architectural dimension bracket under or over a horizontal segment
export function drawBracket(ctx, x1, x2, y, height, color = COLORS.slate, lineWidth = 1.75) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const midX = (x1 + x2) * 0.5;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x1, y + height * 0.55);
  ctx.lineTo(x2, y + height * 0.55);
  ctx.lineTo(x2, y);
  // Small center pointer tick
  ctx.moveTo(midX, y + height * 0.55);
  ctx.lineTo(midX, y + height);
  ctx.stroke();
  ctx.restore();
}

// Draw crisp hatched pattern inside a clipped region (for illusion/deducted regions)
export function drawDiagonalHatch(ctx, x, y, w, h, color = "rgba(91, 75, 255, 0.14)", spacing = 14) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let d = -h; d < w + h; d += spacing) {
    ctx.moveTo(x + d, y + h);
    ctx.lineTo(x + d + h, y);
  }
  ctx.stroke();
  ctx.restore();
}

// Draw the isometric architectural base rail for the sec08 -> sec09 handoff
// morphP in [0, 1]: 0 = vertical/upright thin indigo sliver, 1 = isometric architectural base platform
export function drawArchitecturalBaseRail(ctx, cx, cy, morphP, t, env) {
  const p = clamp(morphP);
  const ep = easeOutCubic(p);

  ctx.save();
  ctx.translate(cx, cy);

  // Subtle ambient shadow under the base rail
  const shadowW = lerp(110, 620, ep);
  const shadowH = lerp(24, 110, ep);
  ctx.save();
  ctx.globalAlpha = lerp(0.12, 0.22, ep);
  const sGrad = ctx.createRadialGradient(0, 56, 20, 0, 56, shadowW * 0.55);
  sGrad.addColorStop(0, "rgba(91, 75, 255, 0.35)");
  sGrad.addColorStop(1, "rgba(91, 75, 255, 0)");
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(0, 58, shadowW * 0.55, shadowH * 0.55, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Architectural blueprint guide lines rising upward from the base rail (signaling sec09 blocks stacking above)
  if (ep > 0.35) {
    const gAlpha = clamp((ep - 0.35) / 0.65);
    ctx.save();
    ctx.globalAlpha = gAlpha * 0.55;
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 8]);

    // 4 vertical isometric corner guide rails rising upward
    const corners = [
      { x: 0, y: -76 },
      { x: -320, y: 12 },
      { x: 320, y: 12 },
      { x: 0, y: 98 },
    ];
    const riseH = lerp(0, 320, gAlpha);
    for (const c of corners) {
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(c.x, c.y - riseH);
      ctx.stroke();
    }

    // Ghosted upper architectural layer outline floating above (ready for sec09 Connect/Billing/Radar)
    const floatY = -140 - Math.sin(t * 2.4) * 5;
    ctx.globalAlpha = gAlpha * 0.40;
    ctx.beginPath();
    ctx.moveTo(0, floatY - 76);
    ctx.lineTo(320, floatY + 12);
    ctx.lineTo(0, floatY + 98);
    ctx.lineTo(-320, floatY + 12);
    ctx.closePath();
    ctx.stroke();

    // Second ghosted tier higher up
    const floatY2 = -255 - Math.sin(t * 2.4 + 1.1) * 5;
    ctx.globalAlpha = gAlpha * 0.24;
    ctx.beginPath();
    ctx.moveTo(0, floatY2 - 76);
    ctx.lineTo(320, floatY2 + 12);
    ctx.lineTo(0, floatY2 + 98);
    ctx.lineTo(-320, floatY2 + 12);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  // Isometric slab geometry interpolated from upright thin bar to wide architectural base slab
  // Top diamond vertices
  const topW = lerp(38, 355, ep);
  const topH = lerp(12, 98, ep);
  const slabThickness = lerp(220, 38, ep);

  // Subtle breathing float
  const bob = Math.sin(t * 2.2) * 3 * ep;
  ctx.translate(0, bob);

  // Left extruded face
  ctx.beginPath();
  ctx.moveTo(-topW, 12);
  ctx.lineTo(0, 12 + topH);
  ctx.lineTo(0, 12 + topH + slabThickness);
  ctx.lineTo(-topW, 12 + slabThickness);
  ctx.closePath();
  ctx.fillStyle = "#3D2FD9";
  ctx.fill();

  // Right extruded face
  ctx.beginPath();
  ctx.moveTo(topW, 12);
  ctx.lineTo(0, 12 + topH);
  ctx.lineTo(0, 12 + topH + slabThickness);
  ctx.lineTo(topW, 12 + slabThickness);
  ctx.closePath();
  ctx.fillStyle = "#2E21B8";
  ctx.fill();

  // Top face (electric indigo gradient)
  const topGrad = ctx.createLinearGradient(-topW, -topH, topW, topH);
  topGrad.addColorStop(0, "#6D5EFF");
  topGrad.addColorStop(1, COLORS.indigo);
  ctx.beginPath();
  ctx.moveTo(0, 12 - topH);
  ctx.lineTo(topW, 12);
  ctx.lineTo(0, 12 + topH);
  ctx.lineTo(-topW, 12);
  ctx.closePath();
  ctx.fillStyle = topGrad;
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Animated glowing payment conduit lines running across top face
  if (ep > 0.45) {
    const cAlpha = clamp((ep - 0.45) / 0.55);
    ctx.save();
    ctx.globalAlpha = cAlpha;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
    ctx.lineWidth = 2;
    for (const frac of [-0.45, 0, 0.45]) {
      const xStart = -topW * 0.72 + frac * topW * 0.35;
      const yStart = 12 - frac * topH * 0.35 - topH * 0.22;
      const xEnd = topW * 0.72 + frac * topW * 0.35;
      const yEnd = 12 - frac * topH * 0.35 + topH * 0.22;
      ctx.beginPath();
      ctx.moveTo(xStart, yStart);
      ctx.lineTo(xEnd, yEnd);
      ctx.stroke();

      // Moving light pulse along conduit
      const u = ((t * 0.75 + (frac + 0.5) * 0.7) % 1 + 1) % 1;
      const px = lerp(xStart, xEnd, u);
      const py = lerp(yStart, yEnd, u);
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Clean architectural label on top face
    ctx.fillStyle = "#FFFFFF";
    ctx.font = fontSpec(800, 24, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("STRIPE PAYMENTS RAIL", 0, 4);

    ctx.fillStyle = "rgba(255, 255, 255, 0.84)";
    ctx.font = fontSpec(600, 16, env);
    ctx.fillText("BASE LAYER · THIN NET MARGIN", 0, 32);
    ctx.restore();
  }

  ctx.restore();
}
