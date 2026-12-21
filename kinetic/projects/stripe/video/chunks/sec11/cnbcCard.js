// Floating Light-Mode CNBC John Collison Video Player Card + Tender-Offer Lead Investors
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeOutBack,
  prog,
} from "/shared/ease.js";
import {
  roundRectPath,
  drawCard,
  drawPill,
} from "/shared/ui.js";

export const CNBC_TOTAL_FRAMES = 301;
export const CNBC_STEP = 2; // Load every 2nd frame (151 frames = smooth 15fps over 10s, fast setup)

export async function preloadCnbcFrames(env) {
  const frames = [];
  const indices = [];
  for (let i = 1; i <= CNBC_TOTAL_FRAMES; i += CNBC_STEP) {
    indices.push(i);
  }

  // Load in batches of 20 so we don't saturate Chromium's per-origin socket pool
  const batchSize = 20;
  for (let b = 0; b < indices.length; b += batchSize) {
    const slice = indices.slice(b, b + batchSize);
    const loaded = await Promise.all(
      slice.map(async (idx) => {
        const path = `/assets/clips/cnbc-collison/f${String(idx).padStart(5, "0")}.jpg`;
        try {
          return await env.loadImage(path);
        } catch (_) {
          return null;
        }
      })
    );
    for (const img of loaded) {
      frames.push(img);
    }
  }
  return frames;
}

function getFrameAt(frames, clipElapsed) {
  if (!frames || frames.length === 0) return null;
  // 10.0s clip mapped across loaded frames (looping gently if elapsed > 10s)
  const norm = ((clipElapsed % 10.0) + 10.0) % 10.0;
  const idx = clamp(Math.floor((norm / 10.0) * (frames.length - 1)), 0, frames.length - 1);
  if (frames[idx]) return frames[idx];
  // Fallback to nearest non-null frame
  for (let d = 1; d < frames.length; d++) {
    if (idx - d >= 0 && frames[idx - d]) return frames[idx - d];
    if (idx + d < frames.length && frames[idx + d]) return frames[idx + d];
  }
  return null;
}

export function drawCnbcVideoCard(ctx, t, env, frames, opts) {
  const {
    x,
    y,
    w,
    alpha = 1,
    clipStart = 19.4,
    scale = 1,
  } = opts;
  if (alpha <= 0.01) return;

  const headerH = 54;
  const pad = 16;
  const vidW = w - pad * 2;
  const vidH = Math.round((vidW * 9) / 16);
  const h = headerH + vidH + pad + 26;

  ctx.save();
  ctx.globalAlpha = clamp(alpha);
  if (scale !== 1) {
    ctx.translate(x + w / 2, y + h / 2);
    ctx.scale(scale, scale);
    ctx.translate(-(x + w / 2), -(y + h / 2));
  }

  // Crisp light-mode floating browser/player frame
  drawCard(ctx, x, y, w, h, {
    radius: 24,
    fill: COLORS.card,
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: 1.25,
    accentGlow: true,
  });

  // Top header bar: subtle window dots + CNBC badge
  const dotY = y + headerH / 2;
  const dotColors = ["#E5E7EB", "#E5E7EB", "#E5E7EB"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = dotColors[i];
    ctx.beginPath();
    ctx.arc(x + 24 + i * 16, dotY, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pill badge: CNBC · FEB 24, 2026 · JOHN COLLISON
  drawPill(ctx, x + 78, dotY, "CNBC · FEB 24, 2026 · JOHN COLLISON", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 15,
    weight: 700,
    dotColor: COLORS.crimson,
    align: "left",
  });

  // Live pulse indicator on right
  const liveAlpha = 0.55 + 0.45 * Math.sin(t * 5);
  ctx.font = fontSpec(700, 14, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText("INTERVIEW CLIP", x + w - 22, dotY);

  // Video viewport
  const vx = x + pad;
  const vy = y + headerH;
  const clipElapsed = Math.max(0, t - clipStart);
  const img = getFrameAt(frames, clipElapsed);

  ctx.save();
  roundRectPath(ctx, vx, vy, vidW, vidH, 14);
  ctx.clip();

  if (img) {
    // Cover-fit image cleanly inside 16:9 viewport
    const ir = img.width / img.height;
    const vr = vidW / vidH;
    let dw = vidW, dh = vidH, dx = vx, dy = vy;
    if (ir > vr) {
      dw = vidH * ir;
      dx = vx - (dw - vidW) / 2;
    } else {
      dh = vidW / ir;
      dy = vy - (dh - vidH) / 2;
    }
    ctx.drawImage(img, dx, dy, dw, dh);
  } else {
    ctx.fillStyle = COLORS.ink;
    ctx.fillRect(vx, vy, vidW, vidH);
  }

  // Subtle top-right live indicator overlay inside viewport
  ctx.fillStyle = `rgba(225, 29, 72, ${0.85 * liveAlpha})`;
  ctx.beginPath();
  ctx.arc(vx + vidW - 22, vy + 22, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Hairline inner border around video viewport
  roundRectPath(ctx, vx, vy, vidW, vidH, 14);
  ctx.strokeStyle = "rgba(17, 19, 24, 0.10)";
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Clean playback scrubber track below video
  const trackY = vy + vidH + 14;
  const trackW = vidW;
  const playFrac = clamp((clipElapsed % 10.0) / 10.0, 0, 1);

  roundRectPath(ctx, vx, trackY, trackW, 5, 2.5);
  ctx.fillStyle = COLORS.bgSubtle;
  ctx.fill();

  roundRectPath(ctx, vx, trackY, Math.max(8, trackW * playFrac), 5, 2.5);
  ctx.fillStyle = COLORS.indigo;
  ctx.fill();

  ctx.restore();
  return { height: h };
}

// Lead investors strip under the CNBC video card (Thrive Capital, Coatue, Andreessen Horowitz)
export function drawInvestorBadges(ctx, t, env, x, y, w, alpha, timing) {
  if (alpha <= 0.01) return;

  const investors = [
    { name: "Thrive Capital",       short: "TC", start: timing.thriveStart },
    { name: "Coatue",               short: "CO", start: timing.coatueStart },
    { name: "Andreessen Horowitz",  short: "a16z", start: timing.a16zStart },
  ];

  const headerP = prog(t, timing.thriveStart - 0.25, 0.4, easeOutCubic);
  if (headerP <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = clamp(alpha * headerP);

  // Subtle label above cards
  ctx.font = fontSpec(700, 15, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("FEB 2026 TENDER OFFER · LEAD INVESTORS", x + 4, y);

  const gap = 16;
  const cardW = (w - gap * 2) / 3;
  const cardH = 92;
  const cardY = y + 20;

  for (let i = 0; i < investors.length; i++) {
    const inv = investors[i];
    const p = prog(t, inv.start, 0.45, easeOutBack);
    if (p <= 0.01) continue;

    const cx = x + i * (cardW + gap);
    const cy = cardY + (1 - clamp(p)) * 22;

    ctx.save();
    ctx.globalAlpha = clamp(alpha * clamp(p));
    drawCard(ctx, cx, cy, cardW, cardH, {
      radius: 18,
      fill: COLORS.card,
      border: COLORS.indigoBorder,
      borderWidth: 1.5,
      elevation: 0.75,
    });

    // Monogram chip
    const chipW = 46;
    const chipH = 34;
    roundRectPath(ctx, cx + 16, cy + 16, chipW, chipH, 10);
    ctx.fillStyle = COLORS.indigoSoft;
    ctx.fill();

    ctx.font = fontSpec(800, 15, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(inv.short, cx + 16 + chipW / 2, cy + 16 + chipH / 2 + 1);

    // Investor name (auto-fitted so Andreessen Horowitz never clips)
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    let size = 19;
    ctx.font = fontSpec(700, size, env);
    while (size > 14 && ctx.measureText(inv.name).width > cardW - 32) {
      size -= 1;
      ctx.font = fontSpec(700, size, env);
    }
    ctx.fillText(inv.name, cx + 16, cy + 68);
    ctx.restore();
  }

  ctx.restore();
}
