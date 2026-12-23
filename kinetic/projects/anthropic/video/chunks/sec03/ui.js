// Section 3 ("03 THE BACKLASH") - V2 Dekosophy Investigative Cutting-Mat UI toolkit.
// Local to /chunk/ only (never edits /shared/).
import { V2, f, clamp, lerp, easeOutCubic, easeOutQuart, rng } from '/shared/v2_theme.js';
import {
  rr, getCanvas, drawWorld, drawGlow, drawGrain, drawVignette, drawTape,
} from '/shared/v2_ui.js';

export const MAT = {
  greenBase: '#123628',
  greenLit: '#1B4B38',
  greenDeep: '#091E16',
  gridFine: 'rgba(195, 238, 212, 0.085)',
  gridMajor: 'rgba(195, 238, 212, 0.17)',
  gridTick: 'rgba(218, 245, 228, 0.28)',
  railHeight: 88,
  cream: '#F4EFE6',
  cardPaper: '#F6F0E2',
  ink: '#111318',
  crimson: '#D7261E',
  rust: '#E8562F',
  emerald: '#22C55E',
  emeraldNeon: '#7CFF6B',
  yellow: '#FFD84A',
};

// Cached static green cutting-mat grid overlay (fast per-frame draw)
function getMatSurface(W, H) {
  const matH = H - MAT.railHeight;
  const key = `sec03:mat:${W}x${matH}`;
  const existing = getCanvas(key, W, matH);
  if (existing._built) return existing;
  const g = existing.getContext('2d');

  // Rich radial cutting-mat base
  const rad = g.createRadialGradient(W * 0.48, matH * 0.42, 60, W * 0.5, matH * 0.5, W * 0.72);
  rad.addColorStop(0, MAT.greenLit);
  rad.addColorStop(0.55, MAT.greenBase);
  rad.addColorStop(1, MAT.greenDeep);
  g.fillStyle = rad;
  g.fillRect(0, 0, W, matH);

  // Subtle worn cutting-mat texture scratches
  const r = rng(30303);
  g.strokeStyle = 'rgba(255,255,255,0.032)';
  g.lineWidth = 1.2;
  for (let i = 0; i < 65; i++) {
    const x = r() * W;
    const y = r() * matH;
    const len = 40 + r() * 190;
    const ang = (r() - 0.5) * 1.4;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    g.stroke();
  }

  // Fine & major metric grid
  const step = 64;
  g.lineWidth = 1;
  for (let x = 0; x <= W; x += step) {
    g.strokeStyle = x % 256 === 0 ? MAT.gridMajor : MAT.gridFine;
    g.beginPath();
    g.moveTo(x + 0.5, 0);
    g.lineTo(x + 0.5, matH);
    g.stroke();
  }
  for (let y = 0; y <= matH; y += step) {
    g.strokeStyle = y % 256 === 0 ? MAT.gridMajor : MAT.gridFine;
    g.beginPath();
    g.moveTo(0, y + 0.5);
    g.lineTo(W, y + 0.5);
    g.stroke();
  }

  // Framing border lines & tactile ruler ticks (no tiny unreadable numerals!)
  const pad = 34;
  g.strokeStyle = 'rgba(218, 245, 228, 0.30)';
  g.lineWidth = 2.5;
  g.strokeRect(pad, pad, W - pad * 2, matH - pad * 2);

  g.strokeStyle = MAT.gridTick;
  g.lineWidth = 2;
  for (let x = pad; x <= W - pad; x += 32) {
    const major = (x - pad) % 128 === 0;
    const len = major ? 18 : 9;
    g.beginPath();
    g.moveTo(x, pad);
    g.lineTo(x, pad + len);
    g.moveTo(x, matH - pad);
    g.lineTo(x, matH - pad - len);
    g.stroke();
  }
  for (let y = pad; y <= matH - pad; y += 32) {
    const major = (y - pad) % 128 === 0;
    const len = major ? 18 : 9;
    g.beginPath();
    g.moveTo(pad, y);
    g.lineTo(pad + len, y);
    g.moveTo(W - pad, y);
    g.lineTo(W - pad - len, y);
    g.stroke();
  }

  // Diagonal cutting guidelines (subtle studio drafting cue)
  g.strokeStyle = 'rgba(218, 245, 228, 0.065)';
  g.lineWidth = 2;
  g.setLineDash([14, 14]);
  g.beginPath();
  g.moveTo(pad, matH - pad);
  g.lineTo(pad + matH - pad * 2, pad);
  g.moveTo(W - pad, matH - pad);
  g.lineTo(W - pad - (matH - pad * 2), pad);
  g.stroke();
  g.setLineDash([]);

  // Bottom mat bevel shadow resting on cork desk rail
  const bev = g.createLinearGradient(0, matH - 22, 0, matH);
  bev.addColorStop(0, 'rgba(0,0,0,0)');
  bev.addColorStop(1, 'rgba(0,0,0,0.45)');
  g.fillStyle = bev;
  g.fillRect(0, matH - 22, W, 22);

  existing._built = true;
  return existing;
}

// Draws the full-bleed corkboard + dark-green cutting-mat world, with cork desk rail at bottom
// so drawChapterBar(..., { dark: true }) stays crisp and razor-sharp.
export function drawCuttingMatWorld(ctx, W, H, t, opts = {}) {
  // 1. Corkboard substrate (visible cleanly on the bottom drafting rail)
  drawWorld(ctx, W, H, 'corkboard', t, { vig: 0.25, grain: 0.04 });

  // Light warm kraft/cork lift along the bottom rail for guaranteed dark-ink chapter bar contrast
  const matH = H - MAT.railHeight;
  ctx.save();
  const railGrad = ctx.createLinearGradient(0, matH, 0, H);
  railGrad.addColorStop(0, 'rgba(235, 219, 190, 0.72)');
  railGrad.addColorStop(1, 'rgba(218, 196, 160, 0.84)');
  ctx.fillStyle = railGrad;
  ctx.fillRect(0, matH, W, MAT.railHeight);

  // Subtle brass bevel line between cutting mat and cork desk edge
  ctx.fillStyle = 'rgba(12, 24, 18, 0.85)';
  ctx.fillRect(0, matH, W, 4);
  ctx.fillStyle = 'rgba(255, 245, 225, 0.35)';
  ctx.fillRect(0, matH + 4, W, 2);

  // 2. Dark-green self-healing cutting mat
  const mat = getMatSurface(W, H);
  ctx.drawImage(mat, 0, 0);

  // 3. Ambient editorial spotlight + crimson tension leak (subtle pulse)
  const gx = (opts.gx ?? 0.5) * W + Math.sin(t * 0.45) * 60;
  const gy = (opts.gy ?? 0.38) * matH + Math.cos(t * 0.35) * 30;
  drawGlow(ctx, W, matH, gx, gy, W * 0.65, '245,255,240', opts.lamp ?? 0.09);

  if ((opts.redGlow ?? 0.14) > 0) {
    drawGlow(ctx, W, matH, W * (opts.rgx ?? 0.82), matH * (opts.rgy ?? 0.22), W * 0.52, '232,86,47', opts.redGlow ?? 0.14);
  }

  // 4. Vignette & subtle film grain over cutting mat area only
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, matH);
  ctx.clip();
  drawVignette(ctx, W, matH, opts.vig ?? 0.54);
  drawGrain(ctx, W, matH, t, opts.grain ?? 0.09);
  ctx.restore();

  ctx.restore();
}

// Draws a crisp aspect-correct real image/SVG logo (original colors if tint=null, or solid tint)
export function drawLogoClean(ctx, key, img, cx, cy, maxW, maxH, tint = null, alpha = 1) {
  if (!img) return;
  const nw = img.naturalWidth || img.width || 1;
  const nh = img.naturalHeight || img.height || 1;
  const scale = Math.min(maxW / nw, maxH / nh);
  const dw = Math.max(2, Math.round(nw * scale));
  const dh = Math.max(2, Math.round(nh * scale));

  ctx.save();
  ctx.globalAlpha = alpha;
  if (!tint) {
    ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  } else {
    const c = getCanvas(`sec03:logo:${key}:${dw}x${dh}:${tint}`, dw, dh);
    const g = c.getContext('2d');
    g.clearRect(0, 0, dw, dh);
    g.drawImage(img, 0, 0, dw, dh);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = tint;
    g.fillRect(0, 0, dw, dh);
    g.globalCompositeOperation = 'source-over';
    ctx.drawImage(c, cx - dw / 2, cy - dh / 2);
  }
  ctx.restore();
}

// Tactile glossy investigative push-pin / thumbtack
export function drawThumbtack(ctx, x, y, color = '#D7261E', size = 20, age = 1) {
  if (age < 0) return;
  const k = Math.max(0, 1 - age / 0.16);
  const sc = 1 + 0.55 * k * k;
  ctx.save();
  ctx.globalAlpha = clamp(age / 0.05);
  ctx.translate(x, y);
  ctx.scale(sc, sc);

  // Cast needle shadow on mat/paper
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(size * 0.35, size * 0.55, size * 0.95, size * 0.72, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Outer rim
  ctx.fillStyle = '#2A0806';
  ctx.beginPath();
  ctx.arc(0, 0, size, 0, Math.PI * 2);
  ctx.fill();

  // Colored cap body
  const grad = ctx.createRadialGradient(-size * 0.3, -size * 0.3, size * 0.1, 0, 0, size * 0.95);
  grad.addColorStop(0, '#FF8A7A');
  grad.addColorStop(0.32, color);
  grad.addColorStop(1, '#6E0D09');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.9, 0, Math.PI * 2);
  ctx.fill();

  // Inner dimple
  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.52, 0, Math.PI * 2);
  ctx.stroke();

  // Glossy top-left specular highlight
  ctx.fillStyle = 'rgba(255,255,255,0.58)';
  ctx.beginPath();
  ctx.ellipse(-size * 0.32, -size * 0.34, size * 0.28, size * 0.16, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Taut catenary red yarn/string connecting two thumbtacks on the cutting mat
export function drawRedString(ctx, x1, y1, x2, y2, progress = 1, o = {}) {
  const p = clamp(progress);
  if (p <= 0) return;
  const sag = o.sag ?? 42;
  const color = o.color ?? '#E22B22';
  const width = o.width ?? 6.5;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag;
  const steps = 42;
  const maxI = Math.max(1, Math.floor(steps * easeOutCubic(p)));

  const ptAt = (u) => {
    const a = (1 - u) * (1 - u);
    const b = 2 * (1 - u) * u;
    const c = u * u;
    return { x: a * x1 + b * mx + c * x2, y: a * y1 + b * my + c * y2 };
  };

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft shadow on cutting mat
  ctx.strokeStyle = 'rgba(0,0,0,0.48)';
  ctx.lineWidth = width + 3;
  ctx.beginPath();
  const s0 = ptAt(0);
  ctx.moveTo(s0.x + 5, s0.y + 12);
  for (let i = 1; i <= maxI; i++) {
    const pt = ptAt(i / steps);
    ctx.lineTo(pt.x + 5, pt.y + 12);
  }
  ctx.stroke();

  // Main yarn strand
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(s0.x, s0.y);
  for (let i = 1; i <= maxI; i++) {
    const pt = ptAt(i / steps);
    ctx.lineTo(pt.x, pt.y);
  }
  ctx.stroke();

  // Highlighted twisted thread sheen
  ctx.strokeStyle = 'rgba(255, 195, 185, 0.45)';
  ctx.lineWidth = width * 0.35;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.moveTo(s0.x, s0.y - 1.5);
  for (let i = 1; i <= maxI; i++) {
    const pt = ptAt(i / steps);
    ctx.lineTo(pt.x, pt.y - 1.5);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();
}

// Physical archival evidence card pinned with thumbtack or tape
export function drawPinnedCard(ctx, o, drawInner) {
  const age = o.age ?? 1;
  if (age < 0) return;
  const { cx, cy, w, h } = o;
  const k = Math.max(0, 1 - age / 0.20);
  const sc = 1 + (o.slam ?? 0.36) * k * k;
  const rot = ((o.rot ?? 0) * Math.PI) / 180 + k * (o.rotKick ?? 0.14);

  ctx.save();
  ctx.globalAlpha = clamp(age / 0.05) * (o.alpha ?? 1);
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.scale(sc, sc);

  // Deep tactile paper shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.68)';
  ctx.shadowBlur = o.shadowBlur ?? 52;
  ctx.shadowOffsetY = o.shadowDy ?? 28;
  ctx.fillStyle = o.bg ?? MAT.cardPaper;
  rr(ctx, -w / 2, -h / 2, w, h, o.radius ?? 14);
  ctx.fill();
  ctx.restore();

  // Crisp subtle paper border
  ctx.strokeStyle = o.border ?? 'rgba(17,19,24,0.14)';
  ctx.lineWidth = o.borderWidth ?? 3;
  rr(ctx, -w / 2, -h / 2, w, h, o.radius ?? 14);
  ctx.stroke();

  // Optional top accent header stripe
  if (o.stripeColor) {
    ctx.save();
    rr(ctx, -w / 2, -h / 2, w, h, o.radius ?? 14);
    ctx.clip();
    ctx.fillStyle = o.stripeColor;
    ctx.fillRect(-w / 2, -h / 2, w, o.stripeH ?? 16);
    ctx.restore();
  }

  // Custom interior content
  if (drawInner) {
    ctx.save();
    drawInner(ctx, w, h);
    ctx.restore();
  }

  // Optional masking tape strips
  if (o.tape === 'top') {
    drawTape(ctx, 0, -h / 2 + 4, Math.min(240, w * 0.42), 56, -2);
  } else if (o.tape === 'corners') {
    drawTape(ctx, -w / 2 + 48, -h / 2 + 12, 165, 50, -32);
    drawTape(ctx, w / 2 - 48, h / 2 - 12, 165, 50, -32);
  }

  // Optional red/green thumbtack at top
  if (o.pin) {
    const pinCol = typeof o.pin === 'string' ? o.pin : '#D7261E';
    drawThumbtack(ctx, o.pinX ?? 0, -h / 2 + (o.pinY ?? 22), pinCol, o.pinSize ?? 20, age - 0.04);
  }

  ctx.restore();
}

// Aggressive animated crimson marker slash (for crossing out or slicing the ladder)
export function drawMarkerSlash(ctx, x1, y1, x2, y2, progress, o = {}) {
  const p = clamp(progress);
  if (p <= 0) return;
  const ep = easeOutQuart(p);
  const w = o.w ?? 26;
  const color = o.color ?? '#D7261E';
  const curX = lerp(x1, x2, ep);
  const curY = lerp(y1, y2, ep);
  const midX = (x1 + curX) / 2 + (o.bendX ?? 0);
  const midY = (y1 + curY) / 2 + (o.bendY ?? -18);

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Dark ink drop shadow
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = w + 10;
  ctx.beginPath();
  ctx.moveTo(x1 + 5, y1 + 8);
  ctx.quadraticCurveTo(midX + 5, midY + 8, curX + 5, curY + 8);
  ctx.stroke();

  // Main marker bleed stroke
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, midY, curX, curY);
  ctx.stroke();

  // Bright dry-brush core highlight
  ctx.strokeStyle = 'rgba(255, 145, 125, 0.55)';
  ctx.lineWidth = w * 0.34;
  ctx.beginPath();
  ctx.moveTo(x1, y1 - 2);
  ctx.quadraticCurveTo(midX, midY - 2, curX, curY - 2);
  ctx.stroke();

  ctx.restore();
}

// Draw Clem Delangue live video frame cropped cleanly to CENTER panel inside a taped Polaroid/monitor
export function drawClemPolaroid(ctx, frameImg, hfLogo, o = {}) {
  const age = o.age ?? 1;
  if (age < 0 || !frameImg) return;
  const w = o.w ?? 640;
  const photoH = Math.round(w * 0.94);
  const bottomPad = o.bottomPad ?? 126;
  const margin = Math.round(w * 0.048);
  const h = photoH + margin + bottomPad;

  const k = Math.max(0, 1 - age / 0.22);
  const sc = 1 + (o.slam ?? 0.34) * k * k;
  const rot = ((o.rot ?? -2.2) * Math.PI) / 180 + k * 0.14;

  ctx.save();
  ctx.globalAlpha = clamp(age / 0.06);
  ctx.translate(o.cx, o.cy);
  ctx.rotate(rot);
  ctx.scale(sc, sc);

  // Heavy Polaroid paper frame
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.75)';
  ctx.shadowBlur = 75;
  ctx.shadowOffsetY = 38;
  ctx.fillStyle = '#F6F1E4';
  rr(ctx, -w / 2, -h / 2, w, h, 8);
  ctx.fill();
  ctx.restore();

  // Video aperture clipped cleanly to Clem Delangue's CENTER livestream panel
  const pw = w - margin * 2;
  const px = -w / 2 + margin;
  const py = -h / 2 + margin;
  const iw = frameImg.naturalWidth || frameImg.width;
  const ih = frameImg.naturalHeight || frameImg.height;
  // Center panel crop (excludes left/right hosts, red dividers, top bar, and lower-third banner)
  const sx = iw * 0.342;
  const sy = ih * 0.052;
  const sw = iw * 0.316;
  const sh = ih * 0.654;

  ctx.save();
  ctx.beginPath();
  ctx.rect(px, py, pw, photoH);
  ctx.clip();
  // Aspect-cover the cropped center panel into (px, py, pw, photoH)
  const zoom = o.videoZoom ?? 1.05;
  const s = Math.max(pw / sw, photoH / sh) * zoom;
  const dw = sw * s;
  const dh = sh * s;
  const dx = px + (pw - dw) * 0.5;
  const dy = py + (photoH - dh) * 0.32;
  ctx.drawImage(frameImg, sx, sy, sw, sh, dx, dy, dw, dh);

  // Subtle documentary contrast vignette inside video frame
  const vg = ctx.createLinearGradient(0, py, 0, py + photoH);
  vg.addColorStop(0, 'rgba(0,0,0,0.08)');
  vg.addColorStop(0.78, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.34)');
  ctx.fillStyle = vg;
  ctx.fillRect(px, py, pw, photoH);

  // Subtle REC / LIVE indicator dot on top-left corner of monitor window
  ctx.fillStyle = 'rgba(11,11,13,0.72)';
  rr(ctx, px + 18, py + 18, 134, 48, 8);
  ctx.fill();
  const blink = 0.55 + 0.45 * Math.sin((o.t ?? 0) * 8);
  ctx.fillStyle = `rgba(232, 50, 40, ${blink})`;
  ctx.beginPath();
  ctx.arc(px + 42, py + 42, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F4EFE6';
  ctx.font = f.heavy(28, 800);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('LIVE', px + 62, py + 43);
  ctx.restore();

  // Handwritten Polaroid tag at bottom (>=44px!)
  ctx.fillStyle = '#181511';
  ctx.font = f.hand(o.labelSize ?? 52);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(o.label ?? 'Clem Delangue · Hugging Face CEO', 0, h / 2 - bottomPad * 0.48);

  // Masking tape strips holding the frame
  drawTape(ctx, -w * 0.28, -h / 2 + 8, 190, 56, -14);
  drawTape(ctx, w * 0.28, -h / 2 + 8, 190, 56, 12);

  // Real Hugging Face SVG logo badge pinned on top-right corner
  if (hfLogo) {
    const bx = w / 2 - 22;
    const by = -h / 2 + 40;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(bx, by, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawLogoClean(ctx, 'hf-badge', hfLogo, bx, by, 76, 76, null);
    drawThumbtack(ctx, bx, by - 46, '#D7261E', 16, age);
  }

  ctx.restore();
}

export function getClemFrame(clemFrames, localT, fps = 12) {
  if (!clemFrames || !clemFrames.list || !clemFrames.list.length) return null;
  const idx = Math.floor(Math.max(0, localT) * fps) % clemFrames.list.length;
  return clemFrames.list[idx];
}

// Helper for crisp rounded tag badges (>=44px text!)
export function drawPillTag(ctx, text, cx, cy, o = {}) {
  const size = Math.max(44, o.size ?? 46);
  const padX = o.padX ?? 34;
  const padY = o.padY ?? 18;
  ctx.save();
  ctx.font = f.heavy(size, o.weight ?? 800);
  const tw = ctx.measureText(text).width;
  const w = tw + padX * 2;
  const h = size + padY * 2;
  ctx.translate(cx, cy);
  if (o.rot) ctx.rotate((o.rot * Math.PI) / 180);
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = o.bg ?? '#111318';
  rr(ctx, -w / 2, -h / 2, w, h, o.radius ?? 14);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  if (o.border) {
    ctx.strokeStyle = o.border;
    ctx.lineWidth = 4;
    rr(ctx, -w / 2, -h / 2, w, h, o.radius ?? 14);
    ctx.stroke();
  }
  ctx.fillStyle = o.color ?? V2.cream;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 2);
  ctx.restore();
}
