// Local UI helpers for sec01 (uses /shared/theme.js read-only)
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
    r = 18,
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
    padX = 18,
    padY = 8,
    dot = false,
    dotPulse = 1,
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
    const dx = cx - w / 2 + padX + 4;
    ctx.beginPath();
    ctx.arc(dx, cy, 4.2 * dotPulse, 0, Math.PI * 2);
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

export function drawSourceTag(ctx, text, env, W = 1920, H = 1080, alpha = 0.72) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = fontSpec(500, 16, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(text, W - 56, H - 32);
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
 * Draw a real article browser screenshot in a crisp light-mode macOS window.
 * Supports optional animated highlight rectangles specified in normalized image coords [nx, ny, nw, nh, progress].
 */
export function drawBrowserShot(ctx, img, x, y, w, h, env, opts = {}) {
  const { urlLabel = '', scrollFrac = 0, highlights = [] } = opts;
  drawCard(ctx, x, y, w, h, {
    r: 16,
    shadowBlur: 36,
    shadowY: 16,
    shadowColor: 'rgba(17, 19, 24, 0.11)',
    border: COLORS.borderStrong,
  });
  const barH = 42;
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 16);
  ctx.clip();

  // Browser chrome bar
  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(x, y, w, barH);
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(x, y + barH - 1, w, 1);

  // Window traffic lights
  ['#EF4444', '#F59E0B', '#10B981'].forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(x + 22 + i * 16, y + barH / 2, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });

  if (urlLabel) {
    const barW = Math.min(w - 116, 540);
    roundRectPath(ctx, x + 84, y + 8, barW, 26, 7);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = fontSpec(500, 13, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(urlLabel, x + 98, y + barH / 2 + 0.5);
  }

  // Content area clip
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y + barH, w, h - barH);
  ctx.clip();

  if (img && img.naturalWidth) {
    const contentH = h - barH;
    // Scale slightly wider to crop out side cream margins so text is larger and crisper
    const cropZoom = opts.cropZoom || 1.0;
    const drawW = w * cropZoom;
    const drawX = x - (drawW - w) / 2;
    const scale = drawW / img.naturalWidth;
    const scaledH = img.naturalHeight * scale;
    const maxScroll = Math.max(0, scaledH - contentH);
    const sy = maxScroll * scrollFrac;
    const drawY = y + barH - sy;

    ctx.drawImage(img, drawX, drawY, drawW, scaledH);

    // Animated highlights in image normalized coordinates
    for (const hl of highlights) {
      if (!hl || hl.p <= 0.001) continue;
      const hx = drawX + hl.nx * drawW;
      const hy = drawY + hl.ny * scaledH;
      const hw = hl.nw * drawW * hl.p;
      const hh = hl.nh * scaledH;
      ctx.save();
      ctx.fillStyle = hl.color || 'rgba(225, 29, 72, 0.20)';
      roundRectPath(ctx, hx, hy, hw, hh, 4);
      ctx.fill();
      if (hl.underline) {
        ctx.fillStyle = hl.underline;
        ctx.fillRect(hx, hy + hh - 2.5, hw, 2.5);
      }
      ctx.restore();
    }
  }
  ctx.restore();
  ctx.restore();
}

export function drawTweetCard(ctx, img, cx, cy, maxW, maxH) {
  if (!img || !img.naturalWidth) return { x: cx, y: cy, w: 0, h: 0 };
  const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const x = cx - w / 2;
  const y = cy - h / 2;

  ctx.save();
  ctx.shadowColor = 'rgba(17, 19, 24, 0.20)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 16;
  roundRectPath(ctx, x, y, w, h, 22);
  ctx.fillStyle = '#000000';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.clip();
  ctx.drawImage(img, x, y, w, h);
  ctx.restore();

  ctx.save();
  roundRectPath(ctx, x, y, w, h, 22);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  return { x, y, w, h };
}

export function drawLockIcon(ctx, cx, cy, size, color = COLORS.crimson, lockedFrac = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size / 48;
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Shackle (drops into locked position as lockedFrac goes 0 -> 1)
  const lift = (1 - lockedFrac) * 7;
  ctx.beginPath();
  ctx.arc(0, -8 - lift, 10, Math.PI, 0, false);
  ctx.lineTo(10, 0 - lift * 0.5);
  ctx.moveTo(-10, -8 - lift);
  ctx.lineTo(-10, 0);
  ctx.stroke();

  // Body
  roundRectPath(ctx, -16, -2, 32, 24, 6);
  ctx.fill();

  // Keyhole
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 8, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-1.4, 9, 2.8, 6);
  ctx.restore();
}

export function drawShieldBlockIcon(ctx, cx, cy, size, color = COLORS.crimson) {
  ctx.save();
  ctx.translate(cx, cy);
  const r = size / 2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.crimsonSoft;
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.2;
  ctx.stroke();

  // Slash / X
  const d = r * 0.44;
  ctx.beginPath();
  ctx.moveTo(-d, -d);
  ctx.lineTo(d, d);
  ctx.moveTo(d, -d);
  ctx.lineTo(-d, d);
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();
}

export function drawCubicBezierProgress(ctx, p0, p1, p2, p3, frac, steps = 40) {
  if (frac <= 0) return;
  const maxI = Math.max(1, Math.floor(steps * frac));
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  for (let i = 1; i <= maxI; i++) {
    const u = (i / steps);
    const inv = 1 - u;
    const x = inv * inv * inv * p0.x + 3 * inv * inv * u * p1.x + 3 * inv * u * u * p2.x + u * u * u * p3.x;
    const y = inv * inv * inv * p0.y + 3 * inv * inv * u * p1.y + 3 * inv * u * u * p2.y + u * u * u * p3.y;
    ctx.lineTo(x, y);
  }
  ctx.stroke();
}

export function sampleCubicBezier(p0, p1, p2, p3, u) {
  const inv = 1 - u;
  return {
    x: inv * inv * inv * p0.x + 3 * inv * inv * u * p1.x + 3 * inv * u * u * p2.x + u * u * u * p3.x,
    y: inv * inv * inv * p0.y + 3 * inv * inv * u * p1.y + 3 * inv * u * u * p2.y + u * u * u * p3.y,
  };
}
