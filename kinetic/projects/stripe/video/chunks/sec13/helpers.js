// Local vector & UI helpers for sec13 (read-only /shared/ respected)
import { COLORS, fontSpec } from "/shared/theme.js";
import { clamp, lerp } from "/shared/ease.js";
import { roundRectPath, drawCard } from "/shared/ui.js";

// Draw an animated quadratic/cubic Bezier rail with optional traveling electric-indigo packets
export function drawAnimatedRail(ctx, p0, p1, p2, p3, progress, opts = {}) {
  const {
    color = COLORS.indigo,
    width = 3,
    dash = null,
    alpha = 1,
    packets = 0,
    t = 0,
    packetSpeed = 0.55,
    packetRadius = 4.5,
    glow = true,
  } = opts;

  const p = clamp(progress);
  if (p <= 0.001 || alpha <= 0.001) return;

  const steps = 40;
  const maxStep = Math.max(1, Math.floor(steps * p));

  const ptAt = (u) => {
    const m = 1 - u;
    const x =
      m * m * m * p0.x +
      3 * m * m * u * p1.x +
      3 * m * u * u * p2.x +
      u * u * u * p3.x;
    const y =
      m * m * m * p0.y +
      3 * m * m * u * p1.y +
      3 * m * u * u * p2.y +
      u * u * u * p3.y;
    return { x, y };
  };

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (dash) ctx.setLineDash(dash);

  ctx.beginPath();
  const s0 = ptAt(0);
  ctx.moveTo(s0.x, s0.y);
  for (let i = 1; i <= maxStep; i++) {
    const u = (i / steps) * p;
    const pt = ptAt(u);
    ctx.lineTo(pt.x, pt.y);
  }
  const endPt = ptAt(p);
  ctx.lineTo(endPt.x, endPt.y);
  ctx.stroke();

  if (packets > 0 && p > 0.2) {
    ctx.setLineDash([]);
    for (let k = 0; k < packets; k++) {
      const phase = ((t * packetSpeed + k / packets) % 1 + 1) % 1;
      if (phase > p) continue;
      const pt = ptAt(phase);
      if (glow) {
        ctx.fillStyle = "rgba(91, 75, 255, 0.22)";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, packetRadius * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, packetRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, packetRadius * 0.42, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// Crisp light-mode macOS browser window frame
export function drawMacBrowserWindow(ctx, x, y, w, h, opts = {}, env) {
  const {
    title = "ChatGPT · Instant Checkout Demo",
    url = "chatgpt.com/instant-checkout",
    radius = 20,
    elevation = 1.25,
    accentGlow = true,
    liveBadge = true,
  } = opts;

  const chromeH = 52;
  drawCard(ctx, x, y, w, h, {
    radius,
    fill: COLORS.card,
    border: COLORS.borderStrong,
    borderWidth: 1.5,
    elevation,
    accentGlow,
  });

  ctx.save();
  // Clip top chrome bar to window shape
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.clip();

  // Top chrome bar background
  ctx.fillStyle = "#F7F8FA";
  ctx.fillRect(x, y, w, chromeH);

  // Bottom border of chrome bar
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(x, y + chromeH);
  ctx.lineTo(x + w, y + chromeH);
  ctx.stroke();

  // Traffic lights
  const dots = ["#FF5F56", "#FFBD2E", "#27C93F"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = dots[i];
    ctx.beginPath();
    ctx.arc(x + 24 + i * 20, y + chromeH / 2, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Centered URL pill
  const pillW = Math.min(360, w * 0.42);
  const pillH = 30;
  const pillX = x + (w - pillW) / 2;
  const pillY = y + (chromeH - pillH) / 2;
  roundRectPath(ctx, pillX, pillY, pillW, pillH, 9);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Small lock dot + URL text
  ctx.fillStyle = COLORS.emerald;
  ctx.beginPath();
  ctx.arc(pillX + 16, y + chromeH / 2, 3.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLORS.slate;
  ctx.font = fontSpec(500, 14, env);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(url, pillX + pillW / 2 + 6, y + chromeH / 2 + 0.5);

  // Right title / live badge
  if (liveBadge && w > 540) {
    ctx.fillStyle = COLORS.indigo;
    ctx.font = fontSpec(700, 13, env);
    ctx.textAlign = "right";
    ctx.fillText(title, x + w - 20, y + chromeH / 2 + 0.5);
  }
  ctx.restore();

  return {
    contentX: x,
    contentY: y + chromeH,
    contentW: w,
    contentH: h - chromeH,
    radius,
  };
}

// Draw image with cover fit inside rounded bottom viewport
export function drawImageCover(ctx, img, x, y, w, h, bottomRadius = 20) {
  if (!img || !img.width || !img.height) return;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h - bottomRadius);
  ctx.arcTo(x + w, y + h, x + w - bottomRadius, y + h, bottomRadius);
  ctx.lineTo(x + bottomRadius, y + h);
  ctx.arcTo(x, y + h, x, y + h - bottomRadius, bottomRadius);
  ctx.closePath();
  ctx.clip();

  const imgAspect = img.width / img.height;
  const boxAspect = w / h;
  let dw = w;
  let dh = h;
  let dx = x;
  let dy = y;
  if (imgAspect > boxAspect) {
    dh = h;
    dw = h * imgAspect;
    dx = x - (dw - w) / 2;
  } else {
    dw = w;
    dh = w / imgAspect;
    dy = y - (dh - h) / 2;
  }
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

// Minimalist Shopify shopping bag mark (emerald)
export function drawShopifyIcon(ctx, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);
  // Bag body
  ctx.fillStyle = "#10B981";
  ctx.beginPath();
  ctx.moveTo(-r * 0.62, -r * 0.42);
  ctx.lineTo(r * 0.62, -r * 0.42);
  ctx.lineTo(r * 0.78, r * 0.78);
  ctx.lineTo(-r * 0.78, r * 0.78);
  ctx.closePath();
  ctx.fill();

  // Handle
  ctx.strokeStyle = "#059669";
  ctx.lineWidth = Math.max(2.2, r * 0.14);
  ctx.beginPath();
  ctx.arc(0, -r * 0.42, r * 0.34, Math.PI, 0, false);
  ctx.stroke();

  // Crisp white "S"
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 ${Math.round(r * 0.95)}px "Inter", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("S", 0, r * 0.22);
  ctx.restore();
}

// Minimalist Etsy badge mark (warm terracotta-orange)
export function drawEtsyIcon(ctx, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);
  roundRectPath(ctx, -r * 0.85, -r * 0.85, r * 1.7, r * 1.7, r * 0.38);
  ctx.fillStyle = "#F1641E";
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 ${Math.round(r * 1.15)}px Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("E", 0, r * 0.05);
  ctx.restore();
}

// Minimalist Amazon smile-arrow mark
export function drawAmazonMark(ctx, cx, cy, size, env) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(800, size, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("amazon", 0, -2);
  const w = ctx.measureText("amazon").width;

  // Smile curve
  ctx.strokeStyle = "#F59E0B";
  ctx.lineWidth = Math.max(2.4, size * 0.11);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(w * 0.12, size * 0.42);
  ctx.quadraticCurveTo(w * 0.52, size * 0.72, w * 0.86, size * 0.38);
  ctx.stroke();

  // Arrowhead tip
  ctx.beginPath();
  ctx.moveTo(w * 0.78, size * 0.34);
  ctx.lineTo(w * 0.88, size * 0.37);
  ctx.lineTo(w * 0.83, size * 0.49);
  ctx.stroke();
  ctx.restore();
}

// Minimalist Google 4-color wordmark
export function drawGoogleMark(ctx, cx, cy, size, env) {
  ctx.save();
  ctx.translate(cx, cy);
  const letters = [
    ["G", "#4285F4"],
    ["o", "#EA4335"],
    ["o", "#FBBC05"],
    ["g", "#4285F4"],
    ["l", "#34A853"],
    ["e", "#EA4335"],
  ];
  ctx.font = fontSpec(700, size, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  let ox = 0;
  for (const [ch, col] of letters) {
    ctx.fillStyle = col;
    ctx.fillText(ch, ox, 0);
    ox += ctx.measureText(ch).width;
  }
  ctx.restore();
}

// Minimalist magnifying glass icon
export function drawSearchIcon(ctx, cx, cy, r, color = COLORS.slate) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.22);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(-r * 0.14, -r * 0.14, r * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(r * 0.32, r * 0.32);
  ctx.lineTo(r * 0.82, r * 0.82);
  ctx.stroke();
  ctx.restore();
}

// Minimalist Claude starburst icon
export function drawSparkStarIcon(ctx, cx, cy, r, color = "#D97757") {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2.2, r * 0.16);
  ctx.lineCap = "round";
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const len = i % 2 === 0 ? r * 0.88 : r * 0.62;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
    ctx.stroke();
  }
  ctx.restore();
}

// Minimalist generic AI agent constellation icon
export function drawAgentNodesIcon(ctx, cx, cy, r, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.8, r * 0.13);
  const pts = [
    { x: 0, y: -r * 0.68 },
    { x: -r * 0.64, y: r * 0.48 },
    { x: r * 0.64, y: r * 0.48 },
  ];
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  ctx.lineTo(pts[1].x, pts[1].y);
  ctx.lineTo(pts[2].x, pts[2].y);
  ctx.closePath();
  ctx.stroke();

  for (const p of pts) {
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(p.x, p.y, r * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, r * 0.06, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Minimalist padlock icon
export function drawPadlockIcon(ctx, cx, cy, r, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.16);
  ctx.lineCap = "round";
  // Shackle
  ctx.beginPath();
  ctx.arc(0, -r * 0.22, r * 0.42, Math.PI, 0, false);
  ctx.stroke();
  // Body
  roundRectPath(ctx, -r * 0.64, -r * 0.2, r * 1.28, r * 0.96, r * 0.22);
  ctx.fill();
  // Keyhole
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(0, r * 0.24, r * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Concentric radiating pulse rings (for checkout confirmation & rail overview)
export function drawPulseRings(ctx, cx, cy, baseR, maxR, t, colorRgb = "91, 75, 255", count = 3) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const phase = ((t * 0.45 + i / count) % 1 + 1) % 1;
    const r = lerp(baseR, maxR, phase);
    const alpha = Math.sin(phase * Math.PI) * 0.28;
    ctx.strokeStyle = `rgba(${colorRgb}, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 2.2 * (1 - phase * 0.5);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
