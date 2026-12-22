import { COLORS, fontSpec } from '/shared/theme.js';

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
      ctx.fillRect(x - 1, y - 1, 2.2, 2.2);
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
    shadowBlur = 32,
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
    padY = 8,
    dot = false,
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

export function drawLogo(ctx, img, cx, cy, maxW, maxH = maxW) {
  if (!img || !img.naturalWidth || !img.naturalHeight) return;
  const aspect = img.naturalWidth / img.naturalHeight;
  let w = maxW;
  let h = maxW / aspect;
  if (h > maxH) {
    h = maxH;
    w = maxH * aspect;
  }
  ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);
}

export function drawBrowserShot(ctx, img, x, y, w, h, env, urlLabel = '', scrollFrac = 0) {
  drawCard(ctx, x, y, w, h, {
    r: 18,
    shadowBlur: 38,
    shadowY: 16,
    shadowColor: 'rgba(17, 19, 24, 0.11)',
    border: COLORS.borderStrong,
  });

  const barH = 44;
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 18);
  ctx.clip();

  // Browser chrome header
  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(x, y, w, barH);
  ctx.fillStyle = COLORS.border;
  ctx.fillRect(x, y + barH - 1, w, 1);

  ['#EF4444', '#F59E0B', '#10B981'].forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(x + 22 + i * 18, y + barH / 2, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });

  if (urlLabel) {
    const pillW = Math.min(w - 110, 440);
    roundRectPath(ctx, x + 86, y + 9, pillW, 26, 7);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.font = fontSpec(500, 14, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(urlLabel, x + 100, y + barH / 2 + 0.5);
  }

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

export function drawSourceTag(ctx, text, W, H, env, alpha = 0.7) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = fontSpec(500, 17, env);
  ctx.fillStyle = COLORS.slateLight;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(text, W - 56, H - 32);
  ctx.restore();
}

/** Evaluate point on cubic Bezier curve at parameter u in [0, 1]. */
export function cubicPoint(x0, y0, cx1, cy1, cx2, cy2, x1, y1, u) {
  const m = 1 - u;
  const x = m * m * m * x0 + 3 * m * m * u * cx1 + 3 * m * u * u * cx2 + u * u * u * x1;
  const y = m * m * m * y0 + 3 * m * m * u * cy1 + 3 * m * u * u * cy2 + u * u * u * y1;
  return { x, y };
}

/** Draw partial or full smooth horizontal cubic Bezier pipe between (x0,y0) and (x1,y1). */
export function drawBezierPipe(ctx, x0, y0, x1, y1, opts = {}) {
  const {
    color = COLORS.indigo,
    width = 3.5,
    progress = 1,
    dashed = false,
    alpha = 1,
    glow = false,
  } = opts;
  if (progress <= 0.001 || alpha <= 0.001) return;

  const dx = Math.abs(x1 - x0) * 0.48;
  const cx1 = x0 + dx;
  const cy1 = y0;
  const cx2 = x1 - dx;
  const cy2 = y1;

  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  if (dashed) ctx.setLineDash([8, 8]);
  if (glow) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
  }

  ctx.beginPath();
  if (progress >= 0.999) {
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x1, y1);
  } else {
    const steps = 32;
    const maxStep = Math.max(1, Math.floor(steps * progress));
    ctx.moveTo(x0, y0);
    for (let i = 1; i <= maxStep; i++) {
      const u = (i / steps) * progress / (maxStep / steps) * progress;
      const tVal = (i / maxStep) * progress;
      const p = cubicPoint(x0, y0, cx1, cy1, cx2, cy2, x1, y1, tVal);
      ctx.lineTo(p.x, p.y);
    }
  }
  ctx.stroke();
  ctx.restore();
}

export function drawPipePacket(ctx, x0, y0, x1, y1, u, color, radius = 5.5) {
  if (u < 0 || u > 1) return;
  const dx = Math.abs(x1 - x0) * 0.48;
  const p = cubicPoint(x0, y0, x0 + dx, y0, x1 - dx, y1, x1, y1, u);
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(p.x, p.y, radius * 0.45, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();
}

export function drawLockIcon(ctx, cx, cy, size, color) {
  const w = size * 0.72;
  const h = size * 0.56;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2.2, size * 0.11);
  ctx.lineCap = 'round';
  // Shackle
  ctx.beginPath();
  ctx.arc(cx, cy - h * 0.25, w * 0.3, Math.PI, 0, false);
  ctx.stroke();
  // Body
  roundRectPath(ctx, cx - w / 2, cy - h * 0.25, w, h, size * 0.12);
  ctx.fill();
  // Keyhole
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(cx, cy + h * 0.04, size * 0.075, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCheckIcon(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2.5, size * 0.14);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - size * 0.32, cy + size * 0.02);
  ctx.lineTo(cx - size * 0.06, cy + size * 0.28);
  ctx.lineTo(cx + size * 0.36, cy - size * 0.24);
  ctx.stroke();
  ctx.restore();
}

export function drawCrossIcon(ctx, cx, cy, size, color) {
  const d = size * 0.28;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2.5, size * 0.14);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - d, cy - d);
  ctx.lineTo(cx + d, cy + d);
  ctx.moveTo(cx + d, cy - d);
  ctx.lineTo(cx - d, cy + d);
  ctx.stroke();
  ctx.restore();
}
