import { COLORS, fontSpec } from '/shared/theme.js';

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
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, W, H);
  const step = 48;
  const ox = ((panX % step) + step) % step;
  const oy = ((panY % step) + step) % step;
  ctx.save();
  ctx.strokeStyle = COLORS.gridLine;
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
  ctx.fillStyle = COLORS.gridDot;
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
    fill = COLORS.card,
    border = COLORS.border,
    shadow = true,
    shadowColor = 'rgba(17, 19, 24, 0.08)',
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

export function drawPill(ctx, cx, cy, text, env, opts = {}) {
  const {
    bg = COLORS.indigoSoft,
    color = COLORS.indigo,
    border = null,
    size = 17,
    weight = 700,
    padX = 16,
    padY = 7,
    dot = false,
  } = opts;
  ctx.save();
  ctx.font = fontSpec(weight, size, env);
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
    ctx.arc(cx - w / 2 + padX + 4, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx + dotSpace / 2, cy + 0.5);
  ctx.restore();
  return { w, h };
}

export function drawSourceTag(ctx, text, env, W = 1920, H = 1080, alpha = 0.72) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = fontSpec(500, 16, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(text, W - 54, H - 32);
  ctx.restore();
}

export function drawLogo(ctx, img, cx, cy, size) {
  if (!img || !img.naturalWidth) return;
  const aspect = img.naturalWidth / img.naturalHeight;
  let w = size;
  let h = size;
  if (aspect > 1) h = size / aspect;
  else w = size * aspect;
  ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);
}

export function drawPortrait(ctx, img, cx, cy, r, borderColor = COLORS.border) {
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
    ctx.fillStyle = COLORS.border;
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

export function drawTweetCard(ctx, img, cx, cy, maxW, maxH, opts = {}) {
  if (!img || !img.naturalWidth) return { x: cx, y: cy, w: 0, h: 0 };
  const { radius = 20, borderColor = 'rgba(255,255,255,0.16)', shadowAlpha = 0.18 } = opts;
  const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const x = cx - w / 2;
  const y = cy - h / 2;
  ctx.save();
  ctx.shadowColor = `rgba(17, 19, 24, ${shadowAlpha})`;
  ctx.shadowBlur = 36;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 14;
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.fillStyle = '#000000';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.clip();
  ctx.drawImage(img, x, y, w, h);
  ctx.restore();
  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  return { x, y, w, h };
}

/** Draw an animated translucent highlight box over a normalized region of a tweet card. */
export function drawTweetHighlight(ctx, rect, nx, ny, nw, nh, progress, color = 'rgba(225, 29, 72, 0.28)', border = 'rgba(225, 29, 72, 0.72)') {
  if (progress <= 0.005 || !rect || rect.w <= 0) return;
  const x = rect.x + rect.w * nx;
  const y = rect.y + rect.h * ny;
  const w = rect.w * nw * progress;
  const h = rect.h * nh;
  ctx.save();
  roundRectPath(ctx, x, y, Math.max(4, w), h, 6);
  ctx.fillStyle = color;
  ctx.fill();
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.restore();
}

/** Draw a crisp rubber-stamp badge with slight rotation and punchy entry. */
export function drawStamp(ctx, cx, cy, text, env, opts = {}) {
  const {
    color = COLORS.crimson,
    bg = 'rgba(255, 241, 242, 0.94)',
    angle = -0.09,
    scale = 1,
    size = 20,
    padX = 18,
    padY = 8,
  } = opts;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.font = fontSpec(800, size, env);
  const tw = ctx.measureText(text).width;
  const w = tw + padX * 2;
  const h = size + padY * 2;
  roundRectPath(ctx, -w / 2, -h / 2, w, h, 8);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 1);
  ctx.restore();
}
