// sec01 local visual helpers (Dekosophy dark editorial helpers built on V2 shared toolkit)
import { V2, f, clamp, easeOutCubic } from '/shared/v2_theme.js';
import { rr, coverDraw, drawTintedLogo } from '/shared/v2_ui.js';

// Pick the smooth preloaded Opus 5.6 footage frame for a given frame index (245..450)
export function getOpusFrame(opusFrames, frameNum) {
  if (!opusFrames || !opusFrames.list.length) return null;
  const { start, step, list } = opusFrames;
  const idx = clamp(Math.round((frameNum - start) / step), 0, list.length - 1);
  return list[idx];
}

// Subtle full-bleed cinema plate behind dark worlds (muted crimson footage texture)
export function drawCinemaUnderlay(ctx, W, H, img, alpha = 0.22, zoom = 1.06) {
  if (!img) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(W / 2, H / 2);
  ctx.scale(zoom, zoom);
  coverDraw(ctx, img, -W / 2, -H / 2, W, H, 0.5, 0.5);
  ctx.restore();
}

// Heavy bold padlock vector for Beat 10 PUBLIC side (>= 120px tall, razor crisp)
export function drawBoldPadlock(ctx, cx, cy, size, color = '#9A968E', alpha = 1) {
  const w = size * 0.82;
  const h = size * 0.62;
  const r = size * 0.25;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;
  // shackle
  ctx.strokeStyle = color;
  ctx.lineWidth = size * 0.12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, -h * 0.36, r, Math.PI, 0, false);
  ctx.lineTo(r, -h * 0.05);
  ctx.moveTo(-r, -h * 0.36);
  ctx.lineTo(-r, -h * 0.05);
  ctx.stroke();
  // body
  ctx.fillStyle = color;
  rr(ctx, -w / 2, -h * 0.1, w, h, size * 0.12);
  ctx.fill();
  // keyhole cut
  ctx.fillStyle = '#111216';
  ctx.beginPath();
  ctx.arc(0, h * 0.15, size * 0.085, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-size * 0.042, h * 0.15, size * 0.084, size * 0.19);
  ctx.restore();
}

// Build a crisp model hero card (used in Beat 9: Opus 5.6 glowing vs Older Claude dimmed)
export function drawModelHeroCard(ctx, o) {
  const { cx, cy, w, h, rot = 0, opusImg, claudeLogo, title, subtitle, mode = 'opus', alpha = 1 } = o;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.rotate((rot * Math.PI) / 180);

  // deep elevation shadow + optional ember glow
  ctx.save();
  ctx.shadowColor = mode === 'opus' ? 'rgba(232,86,47,0.55)' : 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = mode === 'opus' ? 90 : 65;
  ctx.shadowOffsetY = 32;
  ctx.fillStyle = mode === 'opus' ? '#141114' : '#18191D';
  rr(ctx, -w / 2, -h / 2, w, h, 34);
  ctx.fill();
  ctx.restore();

  // clip interior
  ctx.save();
  rr(ctx, -w / 2, -h / 2, w, h, 34);
  ctx.clip();

  if (mode === 'opus') {
    ctx.fillStyle = '#0D0B0E';
    ctx.fillRect(-w / 2, -h / 2, w, h);
    if (opusImg) {
      ctx.save();
      ctx.globalAlpha = 0.72;
      coverDraw(ctx, opusImg, -w / 2, -h / 2, w, h, 0.5, 0.58);
      ctx.restore();
    }
    const grad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
    grad.addColorStop(0, 'rgba(232,86,47,0.22)');
    grad.addColorStop(0.5, 'rgba(11,11,13,0.35)');
    grad.addColorStop(1, 'rgba(11,11,13,0.90)');
    ctx.fillStyle = grad;
    ctx.fillRect(-w / 2, -h / 2, w, h);
  } else {
    ctx.fillStyle = '#1D1E22';
    ctx.fillRect(-w / 2, -h / 2, w, h);
    // subtle diagonal muted stripes for legacy/dimmed look
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 18;
    for (let x = -w; x < w * 1.5; x += 56) {
      ctx.beginPath();
      ctx.moveTo(x, -h / 2);
      ctx.lineTo(x - h, h / 2);
      ctx.stroke();
    }
  }

  // Claude real emblem
  if (claudeLogo) {
    drawTintedLogo(
      ctx,
      mode === 'opus' ? 'claude-opus-card' : 'claude-old-card',
      claudeLogo,
      -w / 2 + 95,
      -h / 2 + 95,
      86,
      mode === 'opus' ? '#E8562F' : '#6A6C73',
      mode === 'opus' ? 1 : 0.75
    );
  }

  // status pill top-right (>= 44px text!)
  const pillText = mode === 'opus' ? 'FRONTIER' : 'FALLBACK';
  ctx.font = f.heavy(44, 800);
  const pw = ctx.measureText(pillText).width + 52;
  ctx.fillStyle = mode === 'opus' ? 'rgba(232,86,47,0.24)' : 'rgba(255,255,255,0.08)';
  rr(ctx, w / 2 - pw - 42, -h / 2 + 54, pw, 72, 36);
  ctx.fill();
  ctx.fillStyle = mode === 'opus' ? V2.rust : '#9A9B9F';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(pillText, w / 2 - pw / 2 - 42, -h / 2 + 91);

  // Main title & subtitle
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = mode === 'opus' ? V2.cream : '#A2A3A8';
  ctx.font = f.heavy(92, 900);
  ctx.fillText(title, -w / 2 + 56, h / 2 - 148);

  ctx.fillStyle = mode === 'opus' ? '#F2A388' : '#77787E';
  ctx.font = f.serif(56, true);
  ctx.fillText(subtitle, -w / 2 + 58, h / 2 - 64);

  ctx.restore();

  // crisp luminous border
  ctx.strokeStyle = mode === 'opus' ? 'rgba(232,86,47,0.88)' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = mode === 'opus' ? 5 : 3;
  rr(ctx, -w / 2, -h / 2, w, h, 34);
  ctx.stroke();

  ctx.restore();
}

// Impact flash ring for big slams
export function drawImpactRing(ctx, cx, cy, age, maxR = 650, color = V2.rust) {
  if (age < 0 || age > 0.55) return;
  const p = easeOutCubic(clamp(age / 0.55));
  ctx.save();
  ctx.globalAlpha = (1 - p) * 0.52;
  ctx.strokeStyle = color;
  ctx.lineWidth = (1 - p) * 18 + 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 40 + p * maxR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
