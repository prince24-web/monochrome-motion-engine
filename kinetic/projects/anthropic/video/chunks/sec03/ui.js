// Local Theme A UI helpers for sec03 (avoids /shared/ui.js import mismatch while keeping /shared/ read-only)
import { COLORS, fontSpec } from '/shared/theme.js';

export const C = {
  ...COLORS,
  muted: COLORS.slate,
  shadow: 'rgba(17, 19, 24, 0.08)',
};

export function font(weight, size, env) {
  return fontSpec(weight, size, env);
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function drawPaperCanvas(ctx, W, H, panX = 0, panY = 0) {
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
  const step = 48;
  const ox = ((panX % step) + step) % step;
  const oy = ((panY % step) + step) % step;
  ctx.save();
  ctx.strokeStyle = C.gridLine;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = ox; x < W; x += step) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, H);
  }
  for (let y = oy; y < H; y += step) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
  }
  ctx.stroke();
  ctx.fillStyle = C.gridDot;
  for (let x = ox; x < W; x += step) {
    for (let y = oy; y < H; y += step) {
      ctx.fillRect(x - 1, y - 1, 2, 2);
    }
  }
  ctx.restore();
}

export function drawCard(ctx, x, y, w, h, opts = {}) {
  const {
    r = 16,
    fill = C.card,
    border = C.border,
    shadow = true,
    shadowColor = C.shadow,
    shadowBlur = 28,
    shadowY = 10,
    lineWidth = 1.5,
  } = opts;
  ctx.save();
  if (shadow) {
    ctx.shadowColor = shadowColor;
    ctx.shadowBlur = shadowBlur;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = shadowY;
  }
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPill(ctx, cx, cy, text, opts = {}, env = null) {
  const {
    bg = C.indigoSoft,
    color = C.indigo,
    border = null,
    size = 18,
    weight = 700,
    padX = 18,
    padY = 8,
    dot = false,
  } = opts;
  ctx.save();
  ctx.font = font(weight, size, env);
  const tw = ctx.measureText(text).width;
  const dotSpace = dot ? 14 : 0;
  const w = tw + padX * 2 + dotSpace;
  const h = size + padY * 2;
  roundRectPath(ctx, cx - w / 2, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = bg;
  ctx.fill();
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.25;
    ctx.stroke();
  }
  if (dot) {
    ctx.beginPath();
    ctx.arc(cx - w / 2 + padX + 4, cy, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx + dotSpace / 2, cy + 1);
  ctx.restore();
  return { w, h };
}

export function drawSourceTag(ctx, text, W = 1920, H = 1080, alpha = 0.75, env = null) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = font(500, 17, env);
  ctx.fillStyle = C.slate;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(text, W - 56, H - 34);
  ctx.restore();
}

/** Draw an official brand SVG/PNG logo cleanly fitted inside a box (aspect-preserved). */
export function drawLogo(ctx, img, cx, cy, maxW, maxH = maxW) {
  if (!img || !img.naturalWidth) return;
  const aspect = img.naturalWidth / img.naturalHeight;
  let w = maxW;
  let h = maxW / aspect;
  if (h > maxH) {
    h = maxH;
    w = maxH * aspect;
  }
  ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);
}

/** Draw a real webpage / article / paper screenshot inside a crisp light-mode macOS browser frame. */
export function drawBrowserShot(ctx, img, x, y, w, h, urlLabel = '', scrollFrac = 0, env = null, overlayFn = null) {
  drawCard(ctx, x, y, w, h, { r: 16, shadowBlur: 34, shadowY: 14 });
  const barH = 40;
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 16);
  ctx.clip();

  // Browser top bar
  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(x, y, w, barH);
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(x, y + barH - 1, w, 1);

  // Traffic lights
  ['#EF4444', '#F59E0B', '#10B981'].forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(x + 20 + i * 16, y + barH / 2, 5, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });

  if (urlLabel) {
    const urlW = Math.min(w - 110, 420);
    roundRectPath(ctx, x + 84, y + 8, urlW, 24, 6);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = font(500, 13, env);
    ctx.fillStyle = C.slate;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(urlLabel, x + 96, y + barH / 2 + 0.5);
  }

  // Content image
  if (img && img.naturalWidth) {
    const contentH = h - barH;
    const scale = w / img.naturalWidth;
    const scaledH = img.naturalHeight * scale;
    const maxScroll = Math.max(0, scaledH - contentH);
    const sy = maxScroll * scrollFrac;
    const imgX = x;
    const imgY = y + barH - sy;
    ctx.drawImage(img, imgX, imgY, w, scaledH);
    if (overlayFn) {
      overlayFn({ imgX, imgY, imgW: w, imgH: scaledH, barY: y + barH });
    }
  }
  ctx.restore();
}

/** Draw a real uploaded tweet screenshot inside a crisp dark-framed card with soft elevation shadow. */
export function drawTweetCard(ctx, img, cx, cy, maxW, maxH) {
  if (!img || !img.naturalWidth) return { x: cx, y: cy, w: 0, h: 0 };
  const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const x = cx - w / 2;
  const y = cy - h / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(17, 19, 24, 0.18)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 14;
  roundRectPath(ctx, x, y, w, h, 20);
  ctx.fillStyle = '#000000';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.clip();
  ctx.drawImage(img, x, y, w, h);
  ctx.restore();

  ctx.save();
  roundRectPath(ctx, x, y, w, h, 20);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  return { x, y, w, h };
}

/** Crisp geometric padlock icon (stroke/fill vector UI symbol, not a logo). */
export function drawLockIcon(ctx, cx, cy, size, color = C.crimson, open = false) {
  const s = size;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, s * 0.11);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Shackle
  ctx.beginPath();
  if (open) {
    ctx.arc(0, -s * 0.16, s * 0.24, Math.PI, Math.PI * 1.85);
  } else {
    ctx.arc(0, -s * 0.16, s * 0.24, Math.PI, 0);
    ctx.lineTo(s * 0.24, s * 0.04);
  }
  ctx.moveTo(-s * 0.24, -s * 0.16);
  ctx.lineTo(-s * 0.24, s * 0.04);
  ctx.stroke();

  // Body
  roundRectPath(ctx, -s * 0.36, 0, s * 0.72, s * 0.52, s * 0.12);
  ctx.fill();

  // Keyhole
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, s * 0.23, s * 0.07, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-s * 0.03, s * 0.25, s * 0.06, s * 0.14);
  ctx.restore();
}

/** Crisp checkmark badge icon. */
export function drawCheckIcon(ctx, cx, cy, r, color = C.emerald) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = Math.max(2, r * 0.22);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.42, cy + r * 0.02);
  ctx.lineTo(cx - r * 0.12, cy + r * 0.34);
  ctx.lineTo(cx + r * 0.44, cy - r * 0.30);
  ctx.stroke();
  ctx.restore();
}

/** Draw an animated highlighter sweep rectangle in normalized coordinates over an image. */
export function drawHighlightSweep(ctx, rect, nx, ny, nw, nh, progress, color = 'rgba(91, 75, 255, 0.28)', borderColor = C.indigo) {
  if (progress <= 0.001) return;
  const hx = rect.imgX + nx * rect.imgW;
  const hy = rect.imgY + ny * rect.imgH;
  const hw = nw * rect.imgW * progress;
  const hh = nh * rect.imgH;
  ctx.save();
  roundRectPath(ctx, hx - 4, hy - 3, hw + 8, hh + 6, 6);
  ctx.fillStyle = color;
  ctx.fill();
  // Bottom accent underline
  ctx.fillStyle = borderColor;
  ctx.fillRect(hx - 4, hy + hh + 2, hw + 8, 3);
  ctx.restore();
}
