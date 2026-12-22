import { COLORS, fontSpec } from '/shared/theme.js';
import { clamp } from '/shared/ease.js';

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
  const {
    r = 18,
    fill = COLORS.card,
    border = COLORS.border,
    shadow = true,
    shadowColor = 'rgba(17, 19, 24, 0.085)',
    shadowBlur = 28,
    shadowY = 12,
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
    size = 18,
    weight = 700,
    padX = 18,
    padY = 9,
    dot = false,
    dotColor = null,
  } = opts;

  ctx.save();
  ctx.font = fontSpec(weight, size, env);
  const tw = ctx.measureText(text).width;
  const dotSpace = dot ? 16 : 0;
  const w = tw + padX * 2 + dotSpace;
  const h = size + padY * 2;

  roundRectPath(ctx, cx - w / 2, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = bg;
  ctx.fill();
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  if (dot) {
    ctx.beginPath();
    ctx.arc(cx - w / 2 + padX + 4, cy, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = dotColor || color;
    ctx.fill();
  }
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx + dotSpace / 2, cy + 1);
  ctx.restore();
  return { w, h };
}

export function drawSourceTag(ctx, text, env, W = 1920, H = 1080, alpha = 0.72) {
  if (!text) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = fontSpec(500, 17, env);
  ctx.fillStyle = COLORS.slate;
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

/**
 * Draw a real webpage / GitHub repository screenshot inside a crisp light-mode macOS browser frame.
 * Returns layout geometry so animated highlights map cleanly onto exact screenshot coordinates.
 */
export function drawBrowserShot(ctx, img, x, y, w, h, env, opts = {}) {
  const { urlLabel = '', scrollFrac = 0, highlights = [] } = opts;
  drawCard(ctx, x, y, w, h, {
    r: 16,
    border: COLORS.borderStrong,
    shadowColor: 'rgba(17, 19, 24, 0.11)',
    shadowBlur: 34,
    shadowY: 14,
  });

  const barH = 42;
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 16);
  ctx.clip();

  // macOS top bar
  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(x, y, w, barH);
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(x, y + barH - 1, w, 1);

  ['#EF4444', '#F59E0B', '#10B981'].forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(x + 22 + i * 16, y + barH / 2, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });

  if (urlLabel) {
    const pillW = Math.min(w - 110, 440);
    roundRectPath(ctx, x + 84, y + 8, pillW, 26, 7);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.font = fontSpec(500, 14, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(urlLabel, x + 98, y + barH / 2 + 0.5);
  }

  let imgTop = y + barH;
  let scaledH = h - barH;
  if (img && img.naturalWidth) {
    const contentH = h - barH;
    const scale = w / img.naturalWidth;
    scaledH = img.naturalHeight * scale;
    const maxScroll = Math.max(0, scaledH - contentH);
    const sy = maxScroll * clamp(scrollFrac);
    imgTop = y + barH - sy;
    ctx.drawImage(img, x, imgTop, w, scaledH);

    // Optional animated highlights mapped in normalized image coordinates (0..1)
    if (highlights && highlights.length > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y + barH, w, contentH);
      ctx.clip();
      for (const hl of highlights) {
        const p = clamp(hl.progress || 0);
        if (p <= 0.005) continue;
        const hx = x + hl.rx * w;
        const hy = imgTop + hl.ry * scaledH;
        const hw = hl.rw * w * p;
        const hh = hl.rh * scaledH;

        ctx.fillStyle = hl.fill || 'rgba(225, 29, 72, 0.24)';
        roundRectPath(ctx, hx, hy, Math.max(4, hw), hh, 5);
        ctx.fill();

        if (hl.underline !== false) {
          ctx.fillStyle = hl.stroke || COLORS.crimson;
          ctx.fillRect(hx, hy + hh - 3, Math.max(4, hw), 3);
        }
      }
      ctx.restore();
    }
  }
  ctx.restore();
  return { x, y, w, h, barH, imgTop, scaledH };
}

/**
 * Draw a real uploaded tweet screenshot inside a crisp dark-framed card with soft shadow.
 */
export function drawTweetCard(ctx, img, cx, cy, maxW, maxH, opts = {}) {
  const { radius = 20, shadowAlpha = 0.2 } = opts;
  if (!img || !img.naturalWidth) return { x: cx, y: cy, w: 0, h: 0 };
  const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const x = cx - w / 2;
  const y = cy - h / 2;

  ctx.save();
  ctx.shadowColor = `rgba(17, 19, 24, ${shadowAlpha})`;
  ctx.shadowBlur = 38;
  ctx.shadowOffsetY = 16;
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.fillStyle = '#000000';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.clip();
  ctx.drawImage(img, x, y, w, h);
  ctx.restore();

  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  return { x, y, w, h };
}

export function drawTweetHighlight(ctx, rect, rx, ry, rw, rh, progress, fill, underline) {
  const p = clamp(progress);
  if (p <= 0.005 || !rect || !rect.w) return;
  const hx = rect.x + rect.w * rx;
  const hy = rect.y + rect.h * ry;
  const hw = rect.w * rw * p;
  const hh = rect.h * rh;
  ctx.save();
  roundRectPath(ctx, hx, hy, Math.max(4, hw), hh, 6);
  ctx.fillStyle = fill || 'rgba(225, 29, 72, 0.24)';
  ctx.fill();
  ctx.fillStyle = underline || COLORS.crimson;
  ctx.fillRect(hx, hy + hh - 3, Math.max(4, hw), 3);
  ctx.restore();
}

export function drawStamp(ctx, cx, cy, text, env, opts = {}) {
  const {
    color = COLORS.crimson,
    bg = 'rgba(255, 241, 242, 0.94)',
    scale = 1,
    angle = -0.08,
    size = 22,
    padX = 18,
    padY = 8,
  } = opts;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.font = fontSpec(900, size, env);
  const tw = ctx.measureText(text).width;
  const w = tw + padX * 2;
  const h = size + padY * 2;
  roundRectPath(ctx, -w / 2, -h / 2, w, h, 8);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.2;
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 1);
  ctx.restore();
}

export function drawStarIcon(ctx, cx, cy, outerR, color = COLORS.amber) {
  const innerR = outerR * 0.44;
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

export function drawCheckBadge(ctx, cx, cy, r, bg = COLORS.emeraldSoft, stroke = COLORS.emerald) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.strokeStyle = stroke;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.4, cy + r * 0.04);
  ctx.lineTo(cx - r * 0.1, cy + r * 0.34);
  ctx.lineTo(cx + r * 0.44, cy - r * 0.3);
  ctx.stroke();
  ctx.restore();
}

export function drawCrossBadge(ctx, cx, cy, r, bg = COLORS.crimsonSoft, stroke = COLORS.crimson) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.strokeStyle = stroke;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.34, cy - r * 0.34);
  ctx.lineTo(cx + r * 0.34, cy + r * 0.34);
  ctx.moveTo(cx + r * 0.34, cy - r * 0.34);
  ctx.lineTo(cx - r * 0.34, cy + r * 0.34);
  ctx.stroke();
  ctx.restore();
}
