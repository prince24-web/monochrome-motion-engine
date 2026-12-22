import { COLORS, fontSpec } from '/shared/theme.js';
import { clamp } from '/shared/ease.js';

export const C = {
  ...COLORS,
  muted: COLORS.slate,
  shadow: 'rgba(17, 19, 24, 0.08)',
  shadowStrong: 'rgba(17, 19, 24, 0.14)',
  claudeCoral: '#D97757',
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
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.28)';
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
  ctx.fillStyle = 'rgba(148, 163, 184, 0.36)';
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

export function drawPill(ctx, cx, cy, text, opts = {}) {
  const {
    bg = C.indigoSoft,
    color = C.indigo,
    border = null,
    size = 16,
    weight = 700,
    padX = 16,
    padY = 7,
    dot = false,
    env = null,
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

export function drawSourceTag(ctx, text, W = 1920, H = 1080, alpha = 0.72, env = null) {
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.font = font(500, 16, env);
  ctx.fillStyle = C.slate;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(text, W - 56, H - 30);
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
    ctx.drawImage(img, cx - dw / 2, cy - r - dh * 0.04, dw, dh);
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

/**
 * Draw a real webpage screenshot inside a crisp light-mode macOS browser frame.
 * Supports normalized source crop { sx, sy, sw, sh } and animated highlights in content-relative coords.
 */
export function drawBrowserShot(ctx, img, x, y, w, h, opts = {}) {
  const {
    urlLabel = '',
    crop = null, // { sx, sy, sw, sh } in 0..1 of natural image
    highlights = [], // [{ x, y, w, h, p, color }] in 0..1 of displayed content area
    borderColor = C.border,
    shadowBlur = 32,
    env = null,
  } = opts;

  drawCard(ctx, x, y, w, h, {
    r: 16,
    border: borderColor,
    shadowBlur,
    shadowY: 14,
  });

  const barH = 38;
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 16);
  ctx.clip();

  // Top browser chrome
  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(x, y, w, barH);
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(x, y + barH - 1, w, 1);

  const dots = ['#EF4444', '#F59E0B', '#10B981'];
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x + 20 + i * 16, y + barH / 2, 5, 0, Math.PI * 2);
    ctx.fillStyle = dots[i];
    ctx.fill();
  }

  if (urlLabel) {
    const pillW = Math.min(w - 110, 460);
    roundRectPath(ctx, x + 82, y + 7, pillW, 24, 6);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = font(500, 12.5, env);
    ctx.fillStyle = C.slate;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(urlLabel, x + 94, y + barH / 2 + 0.5);
  }

  const contentX = x;
  const contentY = y + barH;
  const contentW = w;
  const contentH = h - barH;

  // Paper backdrop behind image
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(contentX, contentY, contentW, contentH);

  if (img && img.naturalWidth) {
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const sx = crop ? crop.sx * iw : 0;
    const sy = crop ? crop.sy * ih : 0;
    const sw = crop ? crop.sw * iw : iw;
    const sh = crop ? crop.sh * ih : ih;

    // Fit width cleanly while maintaining aspect ratio (or cover)
    const scale = contentW / sw;
    const drawH = sh * scale;
    const drawY = contentY;
    ctx.drawImage(img, sx, sy, sw, sh, contentX, drawY, contentW, drawH);

    // Animated translucent highlight bars
    for (const hl of highlights) {
      const p = clamp(hl.p ?? 1, 0, 1);
      if (p <= 0.001) continue;
      const hx = contentX + hl.x * contentW;
      const hy = contentY + hl.y * drawH;
      const hw = hl.w * contentW * p;
      const hh = hl.h * drawH;
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      roundRectPath(ctx, hx, hy, hw, hh, 4);
      ctx.fillStyle = hl.color || 'rgba(250, 204, 21, 0.45)';
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();
}

export function drawLockIcon(ctx, cx, cy, size, color = C.crimson, locked = true) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size / 24;
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Shackle
  ctx.beginPath();
  if (locked) {
    ctx.arc(0, -4, 5.5, Math.PI, 0, false);
    ctx.lineTo(5.5, 1);
    ctx.moveTo(-5.5, -4);
    ctx.lineTo(-5.5, 1);
  } else {
    ctx.arc(-2, -6, 5.5, Math.PI, -0.15, false);
    ctx.moveTo(-7.5, -6);
    ctx.lineTo(-7.5, 1);
  }
  ctx.stroke();

  // Body
  roundRectPath(ctx, -8.5, 0.5, 17, 12.5, 3.5);
  ctx.fill();

  // Keyhole
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 6.2, 2.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-0.9, 6.8, 1.8, 3.2);
  ctx.restore();
}

export function drawCheckIcon(ctx, cx, cy, size, color = C.emerald) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.5, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = Math.max(2.2, size * 0.12);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-size * 0.2, 0);
  ctx.lineTo(-size * 0.04, size * 0.16);
  ctx.lineTo(size * 0.22, -size * 0.16);
  ctx.stroke();
  ctx.restore();
}

export function drawChipIcon(ctx, cx, cy, size, fill = '#F1F5F9', stroke = '#94A3B8', core = '#5B4BFF') {
  ctx.save();
  ctx.translate(cx, cy);
  const half = size * 0.5;
  const pinLen = size * 0.16;

  // Pins
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    const off = i * (size * 0.24);
    ctx.beginPath();
    ctx.moveTo(off, -half - pinLen);
    ctx.lineTo(off, -half);
    ctx.moveTo(off, half);
    ctx.lineTo(off, half + pinLen);
    ctx.moveTo(-half - pinLen, off);
    ctx.lineTo(-half, off);
    ctx.moveTo(half, off);
    ctx.lineTo(half + pinLen, off);
    ctx.stroke();
  }

  // Body
  roundRectPath(ctx, -half, -half, size, size, size * 0.18);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Inner die
  const inner = size * 0.44;
  roundRectPath(ctx, -inner / 2, -inner / 2, inner, inner, size * 0.08);
  ctx.fillStyle = core;
  ctx.fill();
  ctx.restore();
}
