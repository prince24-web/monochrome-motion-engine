// Shared Light-Mode BetterWay Canvas UI & Vector Primitives
import { COLORS, fontSpec } from "./theme.js";
import { clamp } from "./ease.js";

export function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

// Alabaster paper background with subtle architectural dot grid + faint hairlines
export function drawPaperCanvas(ctx, w, h, opts = {}) {
  const { ox = 0, oy = 0, spacing = 48, showCrosshairs = true } = opts;

  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle top-center ambient light gradient so paper feels tactile
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.35, 80, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.75)");
  grad.addColorStop(1, "rgba(232, 236, 244, 0.32)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Faint architectural grid lines every 3rd step
  const major = spacing * 3;
  const startX = ((ox % major) + major) % major;
  const startY = ((oy % major) + major) % major;

  ctx.save();
  ctx.strokeStyle = COLORS.gridLine;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = startX; x < w; x += major) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = startY; y < h; y += major) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();

  // Subtle dot matrix
  const dotX = ((ox % spacing) + spacing) % spacing;
  const dotY = ((oy % spacing) + spacing) % spacing;
  ctx.fillStyle = COLORS.gridDot;
  for (let x = dotX; x < w; x += spacing) {
    for (let y = dotY; y < h; y += spacing) {
      ctx.fillRect(x - 1, y - 1, 2, 2);
    }
  }

  // Minimal corner architectural crosshairs
  if (showCrosshairs) {
    ctx.strokeStyle = "rgba(17, 19, 24, 0.14)";
    ctx.lineWidth = 1.25;
    const pts = [
      [72, 64],
      [w - 72, 64],
      [72, h - 64],
      [w - 72, h - 64],
    ];
    for (const [cx, cy] of pts) {
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy);
      ctx.lineTo(cx + 7, cy);
      ctx.moveTo(cx, cy - 7);
      ctx.lineTo(cx, cy + 7);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// Crisp floating white UI card with soft elevation shadow and hairline border
export function drawCard(ctx, x, y, w, h, opts = {}) {
  const {
    radius = 22,
    fill = COLORS.card,
    border = COLORS.border,
    borderWidth = 1.5,
    elevation = 1,
    accentGlow = false,
  } = opts;

  ctx.save();
  // Soft elevation shadow
  if (elevation > 0) {
    ctx.shadowColor = accentGlow ? "rgba(91, 75, 255, 0.16)" : "rgba(17, 19, 24, 0.085)";
    ctx.shadowBlur = 28 * elevation;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 12 * elevation;
  }

  roundRectPath(ctx, x, y, w, h, radius);
  ctx.fillStyle = fill;
  ctx.fill();

  // Crisp hairline border without shadow bleed
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  if (borderWidth > 0) {
    ctx.strokeStyle = border;
    ctx.lineWidth = borderWidth;
    ctx.stroke();
  }
  ctx.restore();
}

// Pill badge (uppercase editorial eyebrow / status chip)
export function drawPill(ctx, x, y, text, env, opts = {}) {
  const {
    bg = COLORS.indigoSoft,
    fg = COLORS.indigo,
    border = COLORS.indigoBorder,
    fontSize = 18,
    weight = 700,
    padX = 16,
    padY = 8,
    dotColor = null,
    align = "left", // "left" | "center" | "right"
  } = opts;

  ctx.save();
  ctx.font = fontSpec(weight, fontSize, env);
  const metrics = ctx.measureText(text);
  const dotSpace = dotColor ? 16 : 0;
  const pw = metrics.width + padX * 2 + dotSpace;
  const ph = fontSize + padY * 2;

  let px = x;
  if (align === "center") px = x - pw / 2;
  else if (align === "right") px = x - pw;
  const py = y - ph / 2;

  roundRectPath(ctx, px, py, pw, ph, ph / 2);
  ctx.fillStyle = bg;
  ctx.fill();
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.25;
    ctx.stroke();
  }

  if (dotColor) {
    ctx.fillStyle = dotColor;
    ctx.beginPath();
    ctx.arc(px + padX + 4, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = fg;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText(text, px + padX + dotSpace, y + 1);
  ctx.restore();

  return { width: pw, height: ph };
}

// Animated emerald payment confirmation checkmark
export function drawCheckmark(ctx, cx, cy, r, p, opts = {}) {
  const { bg = COLORS.emerald, stroke = "#FFFFFF", ringGlow = true } = opts;
  const t = clamp(p);
  if (t <= 0) return;

  ctx.save();
  const circleScale = clamp(t / 0.45);
  const checkProg = clamp((t - 0.35) / 0.65);

  if (ringGlow && t < 0.95) {
    const rippleR = r * (1 + t * 0.85);
    ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - t) * 0.45})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, rippleR, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, r * circleScale, 0, Math.PI * 2);
  ctx.fill();

  if (checkProg > 0) {
    const x1 = cx - r * 0.36;
    const y1 = cy + r * 0.02;
    const x2 = cx - r * 0.08;
    const y2 = cy + r * 0.30;
    const x3 = cx + r * 0.40;
    const y3 = cy - r * 0.26;

    ctx.strokeStyle = stroke;
    ctx.lineWidth = Math.max(2.5, r * 0.16);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    if (checkProg < 0.42) {
      const f = checkProg / 0.42;
      ctx.lineTo(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f);
    } else {
      const f = (checkProg - 0.42) / 0.58;
      ctx.lineTo(x2, y2);
      ctx.lineTo(x2 + (x3 - x2) * f, y2 + (y3 - y2) * f);
    }
    ctx.stroke();
  }
  ctx.restore();
}

// Subtle bottom source attribution
export function drawSourceTag(ctx, w, h, text, env, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha) * 0.78;
  ctx.font = fontSpec(500, 18, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "right";
  ctx.textBaseline = "bottom";
  ctx.fillText(text, w - 100, h - 46);
  ctx.restore();
}

// Measure & fit text to never overflow maxWidth
export function setFittedFont(ctx, text, maxWidth, weight, maxSize, minSize, env) {
  let size = maxSize;
  ctx.font = fontSpec(weight, size, env);
  while (size > minSize && ctx.measureText(text).width > maxWidth) {
    size -= 2;
    ctx.font = fontSpec(weight, size, env);
  }
  return size;
}

// Crisp geometric Stripe wordmark (vector-sharp at any scale)
export function drawStripeWordmark(ctx, cx, cy, size, env, color = COLORS.indigo) {
  ctx.save();
  ctx.font = fontSpec(800, size, env);
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // Slight optical tracking via letterSpacing if supported
  if ("letterSpacing" in ctx) {
    ctx.letterSpacing = `${-size * 0.045}px`;
  }
  ctx.fillText("stripe", cx, cy);
  ctx.restore();
}

// Crisp geometric PayPal double-P icon mark
export function drawPayPalMark(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size / 40;
  ctx.scale(s, s);

  // Back P (deep navy)
  ctx.fillStyle = COLORS.paypalNavy;
  ctx.beginPath();
  ctx.moveTo(-10, -16);
  ctx.lineTo(3, -16);
  ctx.quadraticCurveTo(13, -16, 11, -5);
  ctx.quadraticCurveTo(9, 4, -1, 4);
  ctx.lineTo(-6, 4);
  ctx.lineTo(-9, 16);
  ctx.lineTo(-16, 16);
  ctx.closePath();
  ctx.fill();

  // Front P (bright PayPal blue, slightly offset)
  ctx.fillStyle = COLORS.paypalBlue;
  ctx.beginPath();
  ctx.moveTo(-3, -9);
  ctx.lineTo(8, -9);
  ctx.quadraticCurveTo(17, -9, 15, 1);
  ctx.quadraticCurveTo(13, 9, 4, 9);
  ctx.lineTo(-1, 9);
  ctx.lineTo(-4, 19);
  ctx.lineTo(-10, 19);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Minimalist classical bank icon
export function drawBankIcon(ctx, cx, cy, size, color = COLORS.slate) {
  ctx.save();
  ctx.translate(cx, cy);
  const r = size * 0.5;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(1.8, size * 0.075);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Pediment triangle
  ctx.beginPath();
  ctx.moveTo(-r * 0.92, -r * 0.25);
  ctx.lineTo(0, -r * 0.88);
  ctx.lineTo(r * 0.92, -r * 0.25);
  ctx.closePath();
  ctx.stroke();

  // 3 Columns
  for (const dx of [-0.52, 0, 0.52]) {
    ctx.beginPath();
    ctx.moveTo(r * dx, -r * 0.12);
    ctx.lineTo(r * dx, r * 0.52);
    ctx.stroke();
  }

  // Base plinth
  ctx.beginPath();
  ctx.moveTo(-r * 0.95, r * 0.68);
  ctx.lineTo(r * 0.95, r * 0.68);
  ctx.stroke();
  ctx.restore();
}

// Minimalist ChatGPT / AI geometric rosette icon
export function drawAIIcon(ctx, cx, cy, r, color = COLORS.ink) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.14);
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.36, r * 0.26, r * 0.44, 0.28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// Minimalist Ride-Share car icon
export function drawCarIcon(ctx, cx, cy, r, color = COLORS.ink) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.13);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Car body
  ctx.beginPath();
  ctx.moveTo(-r * 0.85, r * 0.22);
  ctx.lineTo(-r * 0.72, -r * 0.12);
  ctx.lineTo(-r * 0.42, -r * 0.52);
  ctx.lineTo(r * 0.38, -r * 0.52);
  ctx.lineTo(r * 0.68, -r * 0.12);
  ctx.lineTo(r * 0.85, r * 0.22);
  ctx.lineTo(r * 0.85, r * 0.42);
  ctx.lineTo(-r * 0.85, r * 0.42);
  ctx.closePath();
  ctx.stroke();

  // Wheels
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(-r * 0.46, r * 0.45, r * 0.17, 0, Math.PI * 2);
  ctx.arc(r * 0.46, r * 0.45, r * 0.17, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Minimalist Shopping Bag icon
export function drawBagIcon(ctx, cx, cy, r, color = COLORS.ink) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.13);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Bag body
  roundRectPath(ctx, -r * 0.68, -r * 0.28, r * 1.36, r * 1.05, r * 0.18);
  ctx.stroke();

  // Handle arc
  ctx.beginPath();
  ctx.arc(0, -r * 0.28, r * 0.34, Math.PI, 0, false);
  ctx.stroke();
  ctx.restore();
}
