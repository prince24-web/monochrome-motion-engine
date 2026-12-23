// sec06/ui.js — V2 Dekosophy Cream-Paper & Red-Marker Editorial Helpers (local to sec06)
import { V2, f, clamp, easeOutCubic, rng } from '/shared/v2_theme.js';
import {
  rr,
  drawMarker,
  drawTape,
  drawTintedLogo,
  markerLinePts,
} from '/shared/v2_ui.js';

/**
 * Subtle editorial book-page framing on top of drawWorld('creamMarker'):
 * hairline ink rules, top editorial header & folio, NO graph paper!
 */
export function drawEditorialSheet(ctx, W, H, o = {}) {
  const alpha = o.alpha ?? 1;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Faint warm editorial border rule (top & subtle inner margin)
  ctx.strokeStyle = 'rgba(17, 19, 24, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(96, 108);
  ctx.lineTo(W - 96, 108);
  ctx.stroke();

  if (o.leftHeader) {
    ctx.font = f.heavy(44, 800);
    ctx.fillStyle = 'rgba(17, 19, 24, 0.42)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(o.leftHeader, 100, 92);
  }
  if (o.rightHeader) {
    ctx.font = f.serif(46, true);
    ctx.fillStyle = 'rgba(17, 19, 24, 0.46)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(o.rightHeader, W - 100, 92);
  }

  ctx.restore();
}

/**
 * Unplugged terminal cable stubs snapping out of left/right frame edges
 * during t=0..0.42s to seamlessly continue sec05's unplugged-wires cream wipe!
 */
export function drawHandoffWireExit(ctx, W, H, t) {
  if (t > 0.48) return;
  const p = easeOutCubic(clamp(t / 0.42));
  const alpha = clamp(1 - t / 0.42);
  const pull = p * 440;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Left severed plug recoiling off-screen left
  const lx = 260 - pull;
  ctx.strokeStyle = '#14161A';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(-60, H * 0.54);
  ctx.quadraticCurveTo(lx * 0.45, H * 0.58 + Math.sin(t * 26) * 28, lx, H * 0.50);
  ctx.stroke();
  ctx.fillStyle = '#252932';
  rr(ctx, lx - 10, H * 0.50 - 20, 62, 40, 8);
  ctx.fill();
  ctx.fillStyle = V2.rust;
  ctx.fillRect(lx + 50, H * 0.50 - 10, 22, 7);
  ctx.fillRect(lx + 50, H * 0.50 + 3, 22, 7);

  // Right severed plug recoiling off-screen right
  const rx = W - 260 + pull;
  ctx.strokeStyle = '#14161A';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(W + 60, H * 0.46);
  ctx.quadraticCurveTo(W - (W - rx) * 0.45, H * 0.42 - Math.sin(t * 26) * 28, rx, H * 0.50);
  ctx.stroke();
  ctx.fillStyle = '#252932';
  rr(ctx, rx - 52, H * 0.50 - 20, 62, 40, 8);
  ctx.fill();
  ctx.fillStyle = V2.green;
  ctx.fillRect(rx - 72, H * 0.50 - 10, 22, 7);
  ctx.fillRect(rx - 72, H * 0.50 + 3, 22, 7);

  ctx.restore();
}

/**
 * Draw a crisp official SVG logo in original brand color (or tinted if `color` provided),
 * optionally backed by a dark or light medallion so bright yellow (Hugging Face) always pops!
 */
export function drawRealLogo(ctx, key, img, cx, cy, size, o = {}) {
  if (!img) return;
  const scaleFix = o.scaleFix ?? 1;
  const drawSize = size * scaleFix;

  ctx.save();
  if (o.medallion) {
    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = o.medallionBg ?? '#14151A';
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.68, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    if (o.medallionStroke) {
      ctx.strokeStyle = o.medallionStroke;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }

  if (o.color) {
    drawTintedLogo(ctx, key, img, cx, cy, drawSize, o.color, o.alpha ?? 1);
  } else {
    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const ar = iw / ih;
    let dw = drawSize;
    let dh = drawSize;
    if (ar > 1) dh = drawSize / ar;
    else dw = drawSize * ar;
    ctx.globalAlpha = o.alpha ?? 1;
    ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  }
  ctx.restore();
}

/**
 * Animated hand-drawn red marker X cross-out (two bold slashes, stroke-by-stroke).
 */
export function drawMarkerCross(ctx, cx, cy, rx, ry, p, o = {}) {
  if (p <= 0) return;
  const p1 = clamp(p / 0.52);
  const p2 = clamp((p - 0.45) / 0.55);
  const seed = o.seed ?? 11;
  const opts = {
    color: o.color ?? V2.rust,
    w: o.w ?? 20,
    alpha: o.alpha ?? 0.96,
    shadowColor: 'rgba(0,0,0,0.26)',
  };
  if (p1 > 0) {
    const pts1 = markerLinePts(cx - rx, cy - ry, cx + rx, cy + ry, seed, 1);
    drawMarker(ctx, pts1, p1, opts);
  }
  if (p2 > 0) {
    const pts2 = markerLinePts(cx + rx, cy - ry, cx - rx, cy + ry, seed + 5, 1);
    drawMarker(ctx, pts2, p2, opts);
  }
}

/**
 * Dramatic multi-pass horizontal strike-through (inspired by book-page red-marker edit).
 */
export function drawMarkerStrike(ctx, x1, y1, x2, y2, p, o = {}) {
  if (p <= 0) return;
  const pts = markerLinePts(x1, y1, x2, y2, o.seed ?? 21, o.passes ?? 2);
  drawMarker(ctx, pts, p, {
    color: o.color ?? V2.rust,
    w: o.w ?? 24,
    alpha: o.alpha ?? 0.97,
    shadowColor: 'rgba(138,36,16,0.32)',
  });
}

/**
 * Tactile taped cream-white index card with crisp ink border, shadow, and optional masking tape.
 */
export function drawPaperCard(ctx, o) {
  const age = o.age ?? 1;
  if (age < 0) return;
  const { cx, cy, w, h } = o;
  const k = Math.max(0, 1 - age / 0.22);
  const sc = (o.scale ?? 1) * (1 + 0.16 * k * k);
  const dy = k * k * 42;

  ctx.save();
  ctx.globalAlpha = clamp(age / 0.06) * (o.alpha ?? 1);
  ctx.translate(cx, cy + dy);
  ctx.rotate(((o.rot ?? 0) * Math.PI) / 180 + k * 0.06);
  ctx.scale(sc, sc);

  ctx.shadowColor = 'rgba(20, 16, 10, 0.30)';
  ctx.shadowBlur = o.shadowBlur ?? 44;
  ctx.shadowOffsetY = o.shadowDy ?? 24;
  ctx.fillStyle = o.bg ?? '#FAF6EE';
  rr(ctx, -w / 2, -h / 2, w, h, o.radius ?? 14);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = o.border ?? 'rgba(17, 19, 24, 0.22)';
  ctx.lineWidth = o.borderWidth ?? 3;
  rr(ctx, -w / 2, -h / 2, w, h, o.radius ?? 14);
  ctx.stroke();

  if (o.content) o.content(ctx, w, h);

  if (o.tape !== false) {
    drawTape(ctx, 0, -h / 2 + 4, Math.min(w * 0.44, 210), 54, o.tapeRot ?? -2.5);
  }
  ctx.restore();
}

/**
 * Expanding shockwave ring for punchy stamps / big typography slams.
 */
export function drawImpactRing(ctx, cx, cy, age, maxR = 420, color = V2.rust) {
  if (age < 0 || age > 0.55) return;
  const p = easeOutCubic(clamp(age / 0.55));
  ctx.save();
  ctx.globalAlpha = (1 - p) * 0.55;
  ctx.strokeStyle = color;
  ctx.lineWidth = 8 * (1 - p) + 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, maxR * (0.28 + 0.72 * p), maxR * 0.44 * (0.28 + 0.72 * p), 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Subtle rising ink/ash flecks floating off "TRUST" as it evaporates.
 */
export function drawEvaporateParticles(ctx, cx, cy, w, age, seed = 77) {
  if (age <= 0) return;
  const r = rng(seed);
  ctx.save();
  for (let i = 0; i < 42; i++) {
    const bx = cx + (r() - 0.5) * w;
    const by = cy + (r() - 0.5) * 140;
    const delay = r() * 0.55;
    const speed = 75 + r() * 145;
    const drift = (r() - 0.5) * 90;
    const sz = 4 + r() * 9;
    const isRed = r() < 0.38;
    const localAge = age - delay;
    if (localAge <= 0) continue;
    const life = clamp(localAge / 1.5);
    const a = Math.sin(life * Math.PI) * 0.72;
    if (a <= 0.01) continue;
    ctx.globalAlpha = a;
    ctx.fillStyle = isRed ? V2.rust : '#1A1815';
    ctx.beginPath();
    ctx.arc(bx + drift * life, by - speed * localAge, sz * (1 - life * 0.55), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
