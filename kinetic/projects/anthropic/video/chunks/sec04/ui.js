// Section 4 local UI helpers (V2 Dekosophy X-Dark world)
// Shared /shared/* files remain read-only; all sec04-specific drawing helpers live here.
import { V2, f, clamp, lerp, easeOutCubic, easeOutQuart } from '/shared/v2_theme.js';
import { rr, drawMarker } from '/shared/v2_ui.js';

export const X_BLUE = '#1D9BF0';
export const AMBER = '#FFB82E';
export const CRIMSON = '#E11D48';

export function getMemeFrame(memeFrames, frameNum) {
  if (!memeFrames || !memeFrames.list || !memeFrames.list.length) return null;
  const idx = clamp(Math.floor((frameNum - memeFrames.start) / memeFrames.step), 0, memeFrames.list.length - 1);
  return memeFrames.list[idx] || memeFrames.list[0];
}

// Exact UV projection onto a 3D-tilted makePhone / drawPhoneFrame canvas
export function phonePt(proj, uImg, vImg, img, phoneW = 760, phoneH = 1090) {
  const iw = (img && (img.naturalWidth || img.width)) || 1000;
  const ih = (img && (img.naturalHeight || img.height)) || 1000;
  const m = 22;
  const iwid = phoneW - 2 * m;
  const ihei = iwid * (ih / iw);
  const uPhone = (m + uImg * iwid) / phoneW;
  const vPhone = (164 + vImg * ihei) / phoneH;
  return proj.pt(uPhone, vPhone);
}

// Punchy shockwave ring for slams, stamps, and viral numbers
export function drawImpactRing(ctx, cx, cy, age, maxR = 520, color = V2.rust) {
  if (age < 0 || age > 0.65) return;
  const p = clamp(age / 0.65);
  const r = lerp(60, maxR, easeOutQuart(p));
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = (1 - p) * 0.65;
  ctx.lineWidth = lerp(18, 2, p);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// Sleek dark editorial pill/badge (always >= 44px text)
export function drawDarkBadge(ctx, cx, cy, w, h, o = {}) {
  const age = o.age ?? 1;
  if (age < 0) return;
  const p = easeOutCubic(clamp(age / 0.28));
  ctx.save();
  ctx.translate(cx, cy);
  if (o.rot) ctx.rotate((o.rot * Math.PI) / 180);
  const sc = lerp(0.86, 1, p);
  ctx.scale(sc, sc);
  ctx.globalAlpha = p * (o.alpha ?? 1);
  ctx.shadowColor = 'rgba(0,0,0,0.75)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = o.bg ?? 'rgba(14,16,20,0.92)';
  rr(ctx, -w / 2, -h / 2, w, h, o.radius ?? 22);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = o.border ?? 'rgba(244,239,230,0.22)';
  ctx.lineWidth = o.borderWidth ?? 3;
  ctx.stroke();
  ctx.restore();
}

// Editorial caution stripe bar for Beat 2
export function drawHazardBar(ctx, cx, cy, w, h, rotDeg, progress = 1, color = V2.rust) {
  if (progress <= 0) return;
  const p = easeOutQuart(clamp(progress));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((rotDeg * Math.PI) / 180);
  const cw = w * p;
  ctx.beginPath();
  ctx.rect(-w / 2, -h / 2, cw, h);
  ctx.clip();
  ctx.fillStyle = '#111216';
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = color;
  const step = 64;
  for (let x = -w / 2 - h; x < w / 2 + h; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, -h / 2);
    ctx.lineTo(x + step * 0.48, -h / 2);
    ctx.lineTo(x + step * 0.48 - h * 0.7, h / 2);
    ctx.lineTo(x - h * 0.7, h / 2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(244,239,230,0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(-w / 2, -h / 2, cw, h);
  ctx.restore();
}

// Hand-drawn bold marker X-slash (for blocked tags & "NO SUBMIT")
export function drawMarkerX(ctx, cx, cy, rx, ry, p, o = {}) {
  if (p <= 0) return;
  const p1 = clamp(p * 2);
  const p2 = clamp((p - 0.45) * 2);
  const s1 = [
    { x: cx - rx, y: cy - ry },
    { x: cx - rx * 0.25, y: cy - ry * 0.2 + 6 },
    { x: cx + rx * 0.35, y: cy + ry * 0.32 - 4 },
    { x: cx + rx, y: cy + ry },
  ];
  const s2 = [
    { x: cx + rx, y: cy - ry * 0.92 },
    { x: cx + rx * 0.2, y: cy - ry * 0.15 - 5 },
    { x: cx - rx * 0.3, y: cy + ry * 0.28 + 5 },
    { x: cx - rx, y: cy + ry * 0.96 },
  ];
  drawMarker(ctx, s1, p1, { color: o.color ?? CRIMSON, w: o.w ?? 20 });
  if (p2 > 0) drawMarker(ctx, s2, p2, { color: o.color ?? CRIMSON, w: o.w ?? 20 });
}

// Pulsing amber/red emergency siren light sweep for the Cat-Siren Meme
export function drawSirenBeacon(ctx, W, H, t, intensity = 1) {
  if (intensity <= 0) return;
  const pulse = 0.55 + 0.45 * Math.sin(t * 11.5);
  const sweepX = W * (0.45 + 0.32 * Math.sin(t * 4.8));
  const sweepY = H * (0.36 + 0.12 * Math.cos(t * 4.8));

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  // Primary amber beacon glow
  const g1 = ctx.createRadialGradient(sweepX, sweepY, 20, sweepX, sweepY, W * 0.62);
  g1.addColorStop(0, `rgba(255,194,40,${0.42 * pulse * intensity})`);
  g1.addColorStop(0.4, `rgba(232,86,47,${0.22 * pulse * intensity})`);
  g1.addColorStop(1, 'rgba(232,86,47,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  // Rotating diagonal light beam
  const ang = t * 3.4;
  ctx.translate(W * 0.42, H * 0.34);
  ctx.rotate(ang);
  const beam = ctx.createLinearGradient(0, 0, W * 0.85, 0);
  beam.addColorStop(0, `rgba(255,212,74,${0.32 * intensity})`);
  beam.addColorStop(0.55, `rgba(255,140,30,${0.10 * intensity})`);
  beam.addColorStop(1, 'rgba(255,140,30,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W * 0.85, -240);
  ctx.lineTo(W * 0.85, 240);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Terminal green (#7CFF6B) scanline + phosphor grid sweeping up from bottom for sec05 handoff
export function drawTerminalSweep(ctx, W, H, p, t) {
  if (p <= 0) return;
  const ep = easeOutCubic(clamp(p));
  const lineY = lerp(H + 30, H * 0.10, ep);

  ctx.save();
  // Dark terminal tint below the rising scanline
  const tintH = H - lineY;
  if (tintH > 0) {
    const bgGrad = ctx.createLinearGradient(0, lineY, 0, H);
    bgGrad.addColorStop(0, `rgba(124,255,107,${0.22 * ep})`);
    bgGrad.addColorStop(0.18, `rgba(4,14,6,${0.62 * ep})`);
    bgGrad.addColorStop(1, `rgba(4,10,5,${0.86 * ep})`);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, lineY, W, tintH);

    // Crisp horizontal CRT scanlines in the swept terminal zone
    ctx.fillStyle = `rgba(124,255,107,${0.085 * ep})`;
    for (let y = Math.floor(lineY / 6) * 6; y < H; y += 6) {
      ctx.fillRect(0, y, W, 2);
    }

    // Subtle terminal prompt cursor anchored cleanly above the chapter bar (clear of stamps)
    if (ep > 0.30) {
      const blink = Math.floor(t * 7) % 2 === 0;
      ctx.font = f.heavy(48, 800);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = V2.green;
      ctx.shadowColor = V2.green;
      ctx.shadowBlur = 24;
      ctx.globalAlpha = clamp((ep - 0.30) / 0.35);
      ctx.fillText(`> #DECLAUDE --INIT${blink ? '_' : ''}`, 104, H - 134);
    }
  }

  // Bright leading phosphor scanline beam
  ctx.globalCompositeOperation = 'screen';
  const beam = ctx.createLinearGradient(0, lineY - 70, 0, lineY + 70);
  beam.addColorStop(0, 'rgba(124,255,107,0)');
  beam.addColorStop(0.45, `rgba(124,255,107,${0.65 * ep})`);
  beam.addColorStop(0.5, `rgba(220,255,210,${0.95 * ep})`);
  beam.addColorStop(0.55, `rgba(124,255,107,${0.65 * ep})`);
  beam.addColorStop(1, 'rgba(124,255,107,0)');
  ctx.fillStyle = beam;
  ctx.fillRect(0, lineY - 70, W, 140);

  ctx.fillStyle = '#DCFFD2';
  ctx.fillRect(0, lineY - 3, W, 6);
  ctx.restore();
}
