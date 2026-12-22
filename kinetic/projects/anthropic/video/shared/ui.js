import { C, font } from './theme.js';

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

export function drawPaperCanvas(ctx, W, H, panX = 0, panY = 0) {
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
  const step = 48;
  const ox = ((panX % step) + step) % step;
  const oy = ((panY % step) + step) % step;
  ctx.save();
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.25)';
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
  ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
  for (let x = ox; x < W; x += step) {
    for (let y = oy; y < H; y += step) {
      ctx.fillRect(x - 1, y - 1, 2, 2);
    }
  }
  ctx.restore();
}

export function drawCard(ctx, x, y, w, h, opts = {}) {
  const { r = 16, fill = C.card, border = C.border, shadow = true, shadowColor = C.shadow, shadowBlur = 28, shadowY = 10, lineWidth = 1.5 } = opts;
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

export function drawPill(ctx, cx, cy, text, opts = {}) {
  const { bg = C.indigoSoft, color = C.indigo, size = 18, weight = 700, padX = 18, padY = 8, dot = false } = opts;
  ctx.save();
  ctx.font = font(weight, size);
  const tw = ctx.measureText(text).width;
  const dotSpace = dot ? 14 : 0;
  const w = tw + padX * 2 + dotSpace;
  const h = size + padY * 2;
  roundRectPath(ctx, cx - w / 2, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = bg;
  ctx.fill();
  if (dot) {
    ctx.beginPath();
    ctx.arc(cx - w / 2 + padX + 4, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx + dotSpace / 2, cy + 1);
  ctx.restore();
}

export function drawSourceTag(ctx, text, W = 1920, H = 1080, alpha = 0.72) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = font(500, 17);
  ctx.fillStyle = C.muted;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(text, W - 56, H - 34);
  ctx.restore();
}

/** Draw an official brand SVG/PNG logo cleanly fitted inside a box (aspect-preserved). */
export function drawLogo(ctx, img, cx, cy, size) {
  if (!img || !img.naturalWidth) return;
  const aspect = img.naturalWidth / img.naturalHeight;
  let w = size, h = size;
  if (aspect > 1) h = size / aspect;
  else w = size * aspect;
  ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);
}

/** Draw a real human portrait inside a crisp circular or rounded frame with cover crop. */
export function drawPortrait(ctx, img, cx, cy, r, borderColor = C.border) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  if (img && img.naturalWidth) {
    const scale = Math.max((r * 2) / img.naturalWidth, (r * 2) / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.drawImage(img, cx - dw / 2, cy - r, dw, dh);
  } else {
    ctx.fillStyle = C.border;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

/** Draw a real webpage / article / paper screenshot inside a crisp light-mode macOS browser frame. */
export function drawBrowserShot(ctx, img, x, y, w, h, urlLabel = '', scrollFrac = 0) {
  drawCard(ctx, x, y, w, h, { r: 16, shadowBlur: 32, shadowY: 14 });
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
    roundRectPath(ctx, x + 84, y + 8, Math.min(w - 110, 420), 24, 6);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.font = font(500, 13);
    ctx.fillStyle = C.muted;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(urlLabel, x + 96, y + barH / 2);
  }
  // Content image
  if (img && img.naturalWidth) {
    const contentH = h - barH;
    const scale = w / img.naturalWidth;
    const scaledH = img.naturalHeight * scale;
    const maxScroll = Math.max(0, scaledH - contentH);
    const sy = maxScroll * scrollFrac;
    ctx.drawImage(img, x, y + barH - sy, w, scaledH);
  }
  ctx.restore();
}

/** Draw a real uploaded tweet screenshot inside a crisp dark-framed card with soft shadow. */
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
