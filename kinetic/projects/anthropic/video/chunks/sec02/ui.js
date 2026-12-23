// sec02 local visual helpers — V2 Dekosophy Cream Paper Editorial toolkit
// Built strictly on read-only /shared/v2_theme.js and /shared/v2_ui.js
import { V2, f, clamp, lerp, easeOutCubic, easeOutBack, easeOutQuart } from '/shared/v2_theme.js';
import {
  rr, coverDraw, drawTintedLogo, drawTape, drawMarkerUnderline,
  drawMarkerCircle, drawHighlight, drawStamp, drawWord,
} from '/shared/v2_ui.js';

// Smooth frame picker for the preloaded 60 Minutes Dario Amodei interview clip
export function getDarioFrame(darioFrames, frameNum) {
  if (!darioFrames || !darioFrames.list.length) return null;
  const { start, step, list } = darioFrames;
  const idx = clamp(Math.round((frameNum - start) / step), 0, list.length - 1);
  return list[idx];
}

// Expanding circular shockwave ring on big slams and stamps
export function drawImpactRing(ctx, cx, cy, age, maxR = 640, color = V2.rust) {
  if (age < 0 || age > 0.65) return;
  const p = easeOutCubic(clamp(age / 0.55));
  const r = lerp(45, maxR, p);
  const alpha = (1 - p) * 0.55;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = lerp(20, 2, p);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// Bold vector padlock (used for seamless sec01 -> sec02 t=0 handoff)
export function drawBoldPadlock(ctx, cx, cy, size, color = '#7A7C84', alpha = 1) {
  const w = size * 0.82;
  const h = size * 0.62;
  const r = size * 0.25;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = size * 0.12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, -h * 0.36, r, Math.PI, 0, false);
  ctx.lineTo(r, -h * 0.05);
  ctx.moveTo(-r, -h * 0.36);
  ctx.lineTo(-r, -h * 0.05);
  ctx.stroke();
  ctx.fillStyle = color;
  rr(ctx, -w / 2, -h * 0.1, w, h, size * 0.12);
  ctx.fill();
  ctx.fillStyle = '#111216';
  ctx.beginPath();
  ctx.arc(0, h * 0.15, size * 0.085, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-size * 0.042, h * 0.15, size * 0.084, size * 0.19);
  ctx.restore();
}

// Subtle editorial dot/line ruling accent for cream paper spreads (NOT graph paper — warm editorial ink rule)
export function drawEditorialRule(ctx, x1, y, x2, color = 'rgba(11,11,13,0.16)', width = 3) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
  ctx.restore();
}

// Handwritten broadcast/archive tag pinned to top of real 60 Minutes video frame
export function drawBroadcastTag(ctx, cx, cy, text, rot = -1.5, age = 1) {
  if (age < 0) return;
  const sc = easeOutBack(clamp(age / 0.28));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.scale(sc, sc);
  ctx.font = f.hand(52);
  const tw = ctx.measureText(text).width;
  const padX = 36;
  const w = tw + padX * 2 + 34;
  const h = 76;

  ctx.shadowColor = 'rgba(0,0,0,0.38)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#FFFDF7';
  rr(ctx, -w / 2, -h / 2, w, h, 8);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(11,11,13,0.18)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Live rust-red dot
  ctx.fillStyle = V2.rust;
  ctx.beginPath();
  ctx.arc(-w / 2 + 34, 0, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = V2.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, -w / 2 + 60, 2);
  ctx.restore();
}

// Tactile illustrated GPU / Compute Chip block (used in Beat 9: SAME HARDWARE -> 10x STRONGER)
export function drawHardwareChipCard(ctx, cx, cy, w, h, rot = -2.2, age = 1) {
  if (age < 0) return;
  const p = easeOutQuart(clamp(age / 0.4));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.scale(lerp(0.88, 1, p), lerp(0.88, 1, p));
  ctx.globalAlpha = clamp(age / 0.12);

  // Paper-craft card shadow & body
  ctx.shadowColor = 'rgba(11,11,13,0.34)';
  ctx.shadowBlur = 55;
  ctx.shadowOffsetY = 28;
  ctx.fillStyle = '#17171B';
  rr(ctx, -w / 2, -h / 2, w, h, 26);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(244,239,230,0.22)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Bold GPU die & pins vector inside upper portion
  const dieY = -58;
  const dieS = 186;
  ctx.fillStyle = '#2B2B33';
  ctx.strokeStyle = V2.cream;
  ctx.lineWidth = 6;
  // pins
  const pinCount = 5;
  for (let i = 0; i < pinCount; i++) {
    const off = -dieS * 0.36 + (i / (pinCount - 1)) * (dieS * 0.72);
    // top/bottom
    ctx.fillStyle = '#9C968B';
    ctx.fillRect(off - 6, dieY - dieS / 2 - 26, 12, 26);
    ctx.fillRect(off - 6, dieY + dieS / 2, 12, 26);
    // left/right
    ctx.fillRect(-dieS / 2 - 26, dieY + off - 6, 26, 12);
    ctx.fillRect(dieS / 2, dieY + off - 6, 26, 12);
  }
  ctx.fillStyle = '#222228';
  rr(ctx, -dieS / 2, dieY - dieS / 2, dieS, dieS, 20);
  ctx.fill();
  ctx.stroke();

  // Inner glowing silicon square
  ctx.fillStyle = 'rgba(232,86,47,0.18)';
  ctx.strokeStyle = V2.rust;
  ctx.lineWidth = 5;
  rr(ctx, -64, dieY - 64, 128, 128, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = V2.cream;
  ctx.font = f.heavy(48, 900);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GPU', 0, dieY + 2);

  // Big label below die (>= 54px)
  ctx.fillStyle = V2.cream;
  ctx.font = f.heavy(58, 900);
  ctx.fillText('SAME', 0, 118);
  ctx.fillStyle = '#C6BFB2';
  ctx.font = f.heavy(52, 800);
  ctx.fillText('HARDWARE', 0, 178);

  // Tape at top
  drawTape(ctx, 0, -h / 2 + 4, 200, 56, 3);
  ctx.restore();
}

// Huge $200/MO CLAUDE MAX subscription receipt card — closing handoff to sec03 corkboard!
export function drawClaudeMaxBillCard(ctx, o) {
  const {
    cx, cy, w = 1040, h = 680, rot = -2.2,
    claudeLogo, anthropicLogo,
    greenRowP = 1, redRowP = 1, stampAge = -1, age = 1,
  } = o;
  if (age < 0) return;

  const sc = lerp(0.92, 1, easeOutQuart(clamp(age / 0.38)));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.scale(sc, sc);
  ctx.globalAlpha = clamp(age / 0.12);

  // Heavy physical card drop shadow
  ctx.shadowColor = 'rgba(11,11,13,0.42)';
  ctx.shadowBlur = 78;
  ctx.shadowOffsetY = 38;
  ctx.fillStyle = '#FCF9F2';
  rr(ctx, -w / 2, -h / 2, w, h, 24);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Subtle card border + top accent bar
  ctx.strokeStyle = 'rgba(11,11,13,0.16)';
  ctx.lineWidth = 4;
  rr(ctx, -w / 2, -h / 2, w, h, 24);
  ctx.stroke();

  ctx.save();
  rr(ctx, -w / 2, -h / 2, w, h, 24);
  ctx.clip();
  ctx.fillStyle = V2.ink;
  ctx.fillRect(-w / 2, -h / 2, w, 148);
  ctx.restore();

  // Header inside dark bar: real Claude + Anthropic logos + CLAUDE MAX title
  if (claudeLogo) {
    drawTintedLogo(ctx, 'bill-claude', claudeLogo, -w / 2 + 88, -h / 2 + 74, 82, V2.rust);
  }
  ctx.fillStyle = V2.cream;
  ctx.font = f.heavy(66, 900);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('CLAUDE MAX', -w / 2 + 150, -h / 2 + 76);

  if (anthropicLogo) {
    drawTintedLogo(ctx, 'bill-anth', anthropicLogo, w / 2 - 120, -h / 2 + 74, 62, '#A8A298');
  }

  // GIANT $200 / MO hero price
  ctx.fillStyle = V2.ink;
  ctx.font = f.heavy(168, 900);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('$200', -w / 2 + 62, -h / 2 + 276);

  ctx.fillStyle = '#6E6960';
  ctx.font = f.serif(92, true);
  ctx.fillText('/ month', -w / 2 + 485, -h / 2 + 286);

  // Editorial dashed receipt divider
  ctx.save();
  ctx.strokeStyle = 'rgba(11,11,13,0.18)';
  ctx.lineWidth = 4;
  ctx.setLineDash([14, 12]);
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 54, -h / 2 + 382);
  ctx.lineTo(w / 2 - 54, -h / 2 + 382);
  ctx.stroke();
  ctx.restore();

  // Row 1: EVERYDAY CODING — ALLOWED (crisp green pill)
  if (greenRowP > 0) {
    ctx.save();
    ctx.globalAlpha = clamp(greenRowP * 2);
    const ry = -h / 2 + 462;
    ctx.fillStyle = 'rgba(22, 163, 74, 0.14)';
    rr(ctx, -w / 2 + 54, ry - 48, w - 108, 96, 16);
    ctx.fill();
    ctx.strokeStyle = '#15803D';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Checkmark circle
    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.arc(-w / 2 + 106, ry, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FCF9F2';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 94, ry + 1);
    ctx.lineTo(-w / 2 + 103, ry + 11);
    ctx.lineTo(-w / 2 + 120, ry - 10);
    ctx.stroke();

    ctx.fillStyle = '#14532D';
    ctx.font = f.heavy(50, 800);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('EVERYDAY CODING', -w / 2 + 154, ry + 2);

    ctx.fillStyle = '#15803D';
    ctx.font = f.heavy(46, 900);
    ctx.textAlign = 'right';
    ctx.fillText('ALLOWED', w / 2 - 84, ry + 2);
    ctx.restore();
  }

  // Row 2: AI TRAINING RESEARCH — BLOCKED / LOCKED (rust-red pill)
  if (redRowP > 0) {
    ctx.save();
    ctx.globalAlpha = clamp(redRowP * 2);
    const ry = -h / 2 + 586;
    ctx.fillStyle = 'rgba(232, 86, 47, 0.14)';
    rr(ctx, -w / 2 + 54, ry - 48, w - 108, 96, 16);
    ctx.fill();
    ctx.strokeStyle = V2.rust;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // X circle
    ctx.fillStyle = V2.rust;
    ctx.beginPath();
    ctx.arc(-w / 2 + 106, ry, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FCF9F2';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 95, ry - 11);
    ctx.lineTo(-w / 2 + 117, ry + 11);
    ctx.moveTo(-w / 2 + 117, ry - 11);
    ctx.lineTo(-w / 2 + 95, ry + 11);
    ctx.stroke();

    ctx.fillStyle = V2.ink;
    ctx.font = f.heavy(44, 800);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('AI TRAINING RUNS', -w / 2 + 154, ry + 2);

    ctx.fillStyle = V2.rust;
    ctx.font = f.heavy(44, 900);
    ctx.textAlign = 'right';
    ctx.fillText('BLOCKED', w / 2 - 84, ry + 2);
    ctx.restore();
  }

  // Masking tape strips holding the receipt card (ready to pin to sec03's corkboard!)
  drawTape(ctx, -w / 2 + 110, -h / 2 + 4, 210, 58, -14);
  drawTape(ctx, w / 2 - 110, -h / 2 + 4, 210, 58, 16);

  // MASSIVE rust-red LOCKED rubber stamp slamming onto the lower-right AI Training zone
  // leaving $200/month AND green EVERYDAY CODING 100% crisp and readable!
  if (stampAge >= 0) {
    drawImpactRing(ctx, 185, 198, stampAge, 680, V2.rust);
    drawStamp(ctx, {
      text: 'LOCKED',
      cx: 185,
      cy: 198,
      size: 138,
      rot: -8,
      color: V2.rust,
      age: stampAge,
    });
  }

  ctx.restore();
}

export {
  drawMarkerUnderline,
  drawMarkerCircle,
  drawHighlight,
  drawStamp,
  drawWord,
};
