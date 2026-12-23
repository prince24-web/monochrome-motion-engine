// Section 5 ("05 THE REVOLT") — V2 Terminal-World UI & Paper-Craft Helpers
// Uses /shared/v2_theme.js and /shared/v2_ui.js (read-only). Nothing below 44px.
import { V2, f, clamp, lerp, easeOutCubic, easeOutQuart, easeOutBack, rng } from '/shared/v2_theme.js';
import {
  getCanvas, rr, coverDraw, drawTintedLogo, drawStamp, drawTape, drawGlow,
} from '/shared/v2_ui.js';

// Look up closest preloaded clip frame (1-based frameNum)
export function getClipFrame(clip, frameNum) {
  if (!clip || !clip.list || !clip.list.length) return null;
  const idx = clamp(Math.round((frameNum - clip.start) / clip.step), 0, clip.list.length - 1);
  return clip.list[idx] || clip.list[0];
}

// Expanding radial shockwave ring on stamps and slams
export function drawImpactRing(ctx, cx, cy, age, maxR = 620, color = V2.green) {
  if (age < 0 || age > 0.55) return;
  const p = easeOutQuart(clamp(age / 0.55));
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = (1 - p) * 0.55;
  ctx.lineWidth = lerp(18, 2, p);
  ctx.beginPath();
  ctx.arc(cx, cy, lerp(60, maxR, p), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// Subtle terminal phosphor scan sweep + corner brackets (atmospheric texture, zero tiny text)
export function drawTerminalAtmosphere(ctx, W, H, t, intensity = 1) {
  ctx.save();
  // Slow vertical CRT phosphor sweep bar
  const sweepY = ((t * 170) % (H + 260)) - 130;
  const sg = ctx.createLinearGradient(0, sweepY - 90, 0, sweepY + 90);
  sg.addColorStop(0, 'rgba(124,255,107,0)');
  sg.addColorStop(0.5, `rgba(124,255,107,${0.055 * intensity})`);
  sg.addColorStop(1, 'rgba(124,255,107,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, sweepY - 90, W, 180);

  // Subtle corner viewfinder L-brackets in phosphor green
  ctx.strokeStyle = `rgba(124,255,107,${0.26 * intensity})`;
  ctx.lineWidth = 4;
  const m = 44, len = 46;
  ctx.beginPath();
  // TL
  ctx.moveTo(m, m + len); ctx.lineTo(m, m); ctx.lineTo(m + len, m);
  // TR
  ctx.moveTo(W - m - len, m); ctx.lineTo(W - m, m); ctx.lineTo(W - m, m + len);
  // BL (above chapter bar)
  ctx.moveTo(m, H - 108 - len); ctx.lineTo(m, H - 108); ctx.lineTo(m + len, H - 108);
  // BR
  ctx.moveTo(W - m - len, H - 108); ctx.lineTo(W - m, H - 108); ctx.lineTo(W - m, H - 108 - len);
  ctx.stroke();
  ctx.restore();
}

// Cached dark-terminal browser frame wrapping a cropped real screenshot (e.g., GitHub MITNC-1.0)
export function makeBrowserCard(key, img, w, h, o = {}) {
  const c = getCanvas('browser:' + key, w, h);
  const g = c.getContext('2d');
  g.clearRect(0, 0, w, h);

  const rad = o.radius ?? 26;
  const barH = o.barH ?? 76;

  g.save();
  rr(g, 0, 0, w, h, rad);
  g.clip();

  // Outer card fill
  g.fillStyle = o.bg ?? '#FFFFFF';
  g.fillRect(0, 0, w, h);

  // Screenshot inside body
  const bodyY = barH;
  const bodyH = h - barH;
  if (o.crop) {
    const cr = o.crop;
    g.drawImage(img, cr.x, cr.y, cr.w, cr.h, 0, bodyY, w, bodyH);
  } else {
    coverDraw(g, img, 0, bodyY, w, bodyH, o.fx ?? 0.5, o.fy ?? 0.5);
  }

  // Dark terminal browser top chrome
  g.fillStyle = '#111612';
  g.fillRect(0, 0, w, barH);
  g.fillStyle = 'rgba(124,255,107,0.35)';
  g.fillRect(0, barH - 3, w, 3);

  // Window traffic dots
  const dotColors = ['#E8562F', '#FFD84A', '#7CFF6B'];
  dotColors.forEach((col, i) => {
    g.fillStyle = col;
    g.beginPath();
    g.arc(38 + i * 32, barH / 2, 10, 0, Math.PI * 2);
    g.fill();
  });

  // URL pill (44px crisp readable)
  if (o.url) {
    g.fillStyle = 'rgba(124,255,107,0.12)';
    rr(g, 146, 12, w - 180, barH - 24, 14);
    g.fill();
    g.fillStyle = '#E6F5E3';
    g.font = `700 44px "Archivo", sans-serif`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(o.url, 174, barH / 2 + 2);
  }

  g.restore();

  // Crisp glowing terminal border
  g.save();
  rr(g, 2, 2, w - 4, h - 4, rad);
  g.strokeStyle = o.border ?? 'rgba(124,255,107,0.75)';
  g.lineWidth = o.borderWidth ?? 5;
  g.stroke();
  g.restore();

  return c;
}

// Handoff card from sec04: dark Claude Max subscription card stamped CANCELED in rust-red
export function drawCanceledCard(ctx, o) {
  const { cx, cy, w, h, rot = 0, claudeLogo, stampAge = 1, alpha = 1, scale = 1 } = o;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.scale(scale, scale);

  // Drop shadow
  ctx.shadowColor = 'rgba(0,0,0,0.78)';
  ctx.shadowBlur = 55;
  ctx.shadowOffsetY = 28;
  ctx.fillStyle = '#151214';
  rr(ctx, -w / 2, -h / 2, w, h, 28);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Rust-crimson border
  ctx.strokeStyle = 'rgba(232,86,47,0.75)';
  ctx.lineWidth = 4;
  rr(ctx, -w / 2, -h / 2, w, h, 28);
  ctx.stroke();

  // Real Claude logo on left
  if (claudeLogo) {
    drawTintedLogo(ctx, 'cancel-claude', claudeLogo, -w / 2 + 82, -26, 76, '#E8562F');
  }

  // Title & price (all >= 46px)
  ctx.fillStyle = V2.cream;
  ctx.font = f.heavy(54, 900);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('CLAUDE MAX', -w / 2 + 144, -36);

  ctx.fillStyle = '#A89F96';
  ctx.font = f.heavy(44, 700);
  ctx.fillText('$200 / MO', -w / 2 + 144, 34);

  // Stamp across card
  if (stampAge >= 0) {
    drawStamp(ctx, {
      text: 'CANCELED',
      cx: 48,
      cy: 8,
      size: 64,
      rot: -10,
      color: V2.rust,
      age: stampAge,
      alpha: 0.96,
    });
  }
  ctx.restore();
}

// Huge redaction row for Beat 8 (CRAWLERS / EMPLOYEES / TRAINING PIPELINES)
export function drawRedactionRow(ctx, o) {
  const { x, y, w, h, num, label, age, strikeAge } = o;
  if (age < 0) return;
  const inP = easeOutQuart(clamp(age / 0.26));
  const slideX = lerp(-240, 0, inP);

  ctx.save();
  ctx.globalAlpha = clamp(age / 0.08);
  ctx.translate(x + slideX, y);

  // Dark terminal slab
  ctx.shadowColor = 'rgba(0,0,0,0.68)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = '#0D130E';
  rr(ctx, 0, 0, w, h, 20);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Glowing border shifts from green to rust-red when struck
  const struck = strikeAge >= 0 ? clamp(strikeAge / 0.14) : 0;
  ctx.strokeStyle = struck > 0.3 ? 'rgba(232,86,47,0.88)' : 'rgba(124,255,107,0.55)';
  ctx.lineWidth = 4;
  rr(ctx, 0, 0, w, h, 20);
  ctx.stroke();

  // Index pill
  ctx.fillStyle = struck > 0.3 ? V2.rust : V2.green;
  rr(ctx, 18, 18, 96, h - 36, 12);
  ctx.fill();
  ctx.fillStyle = '#090D0A';
  ctx.font = f.heavy(48, 900);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(num, 66, h / 2 + 2);

  // Giant label (auto-fit so longer labels like TRAINING PIPELINES never touch the right BARRED stamp)
  ctx.fillStyle = struck > 0.3 ? '#C8B9B2' : V2.cream;
  let fs = 64;
  ctx.font = f.heavy(fs, 900);
  const maxLabelW = w - 415;
  const lw = ctx.measureText(label).width;
  if (lw > maxLabelW) {
    fs = Math.max(46, Math.floor(fs * (maxLabelW / lw)));
    ctx.font = f.heavy(fs, 900);
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 140, h / 2 + 2);

  // Thick animated rust-red strike-through bar
  if (strikeAge >= 0) {
    const sp = easeOutCubic(clamp(strikeAge / 0.22));
    const strikeLen = Math.min(ctx.measureText(label).width + 18, maxLabelW + 12);
    ctx.strokeStyle = V2.rust;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(134, h / 2 + 4);
    ctx.lineTo(134 + strikeLen * sp, h / 2 - 4);
    ctx.stroke();

    // Bold BARRED stamp tag on right edge
    if (strikeAge > 0.08) {
      drawStamp(ctx, {
        text: 'BARRED',
        cx: w - 135,
        cy: h / 2,
        size: 46,
        rot: -7,
        color: V2.rust,
        age: strikeAge - 0.08,
      });
    }
  }

  ctx.restore();
}

// Crisp 5-point vector star for Beat 9
export function drawStarIcon(ctx, cx, cy, r, color = V2.yellow, glow = true) {
  ctx.save();
  ctx.translate(cx, cy);
  if (glow) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 44;
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.44;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Full-bleed atmospheric cinema footage with rich grading + vignette
export function drawFootageFull(ctx, W, H, img, o = {}) {
  if (!img) return;
  const zoom = o.zoom ?? 1.05;
  const alpha = o.alpha ?? 1;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(W / 2 + (o.dx ?? 0), H / 2 + (o.dy ?? 0));
  ctx.scale(zoom, zoom);
  coverDraw(ctx, img, -W / 2, -H / 2, W, H, o.fx ?? 0.5, o.fy ?? 0.46);
  ctx.restore();

  // Atmospheric terminal/warm tint veil
  if (o.tint) {
    ctx.save();
    ctx.fillStyle = o.tint;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // Bottom readability scrim
  if (o.scrim !== false) {
    const sg = ctx.createLinearGradient(0, H * 0.32, 0, H);
    sg.addColorStop(0, 'rgba(4,10,5,0.12)');
    sg.addColorStop(0.55, 'rgba(4,10,5,0.52)');
    sg.addColorStop(1, 'rgba(4,10,5,0.92)');
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, W, H);
  }
}

// Giant graphic unplugging terminal cords + electric spark burst (Beat 16)
export function drawUnplugCables(ctx, W, H, pullP, sparkP, t) {
  const cy = H * 0.50;
  const sep = easeOutQuart(clamp(pullP)) * 680;
  const leftEnd = W / 2 - 42 - sep;
  const rightEnd = W / 2 + 42 + sep;

  ctx.save();
  // Cable wave whip as it detaches
  const whip = Math.sin(clamp(pullP) * Math.PI) * 58;

  // Left power cord (high-contrast armored terminal cable)
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.75)';
  ctx.shadowBlur = 32;
  ctx.strokeStyle = '#334638';
  ctx.lineWidth = 44;
  ctx.beginPath();
  ctx.moveTo(-80, cy + 40);
  ctx.bezierCurveTo(leftEnd * 0.35, cy - whip, leftEnd * 0.72, cy + whip * 0.7, leftEnd - 100, cy);
  ctx.stroke();

  // Subtle cable specular ridge so cord stays crisp even after power drops
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(200,235,205,0.22)';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Glowing green data stripe inside cable (dims as unplugged)
  const powerAlpha = clamp(1 - pullP * 1.4);
  if (powerAlpha > 0.01) {
    ctx.strokeStyle = `rgba(124,255,107,${0.85 * powerAlpha})`;
    ctx.lineWidth = 8;
    ctx.setLineDash([42, 34]);
    ctx.lineDashOffset = -t * 420;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Left connector plug housing
  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.fillStyle = '#252C27';
  rr(ctx, leftEnd - 155, cy - 52, 140, 104, 18);
  ctx.fill();
  ctx.strokeStyle = pullP > 0.1 ? V2.rust : V2.green;
  ctx.lineWidth = 5;
  rr(ctx, leftEnd - 155, cy - 52, 140, 104, 18);
  ctx.stroke();

  // Exposed metallic prongs on left plug
  ctx.fillStyle = '#D9D6CE';
  rr(ctx, leftEnd - 16, cy - 28, 66, 16, 4); ctx.fill();
  rr(ctx, leftEnd - 16, cy + 12, 66, 16, 4); ctx.fill();

  // Right socket cord
  ctx.strokeStyle = '#334638';
  ctx.lineWidth = 44;
  ctx.beginPath();
  ctx.moveTo(W + 80, cy - 35);
  ctx.bezierCurveTo(W - (W - rightEnd) * 0.35, cy + whip, rightEnd + (W - rightEnd) * 0.25, cy - whip * 0.6, rightEnd + 110, cy);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(200,235,205,0.22)';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Right socket housing
  ctx.fillStyle = '#252C27';
  rr(ctx, rightEnd, cy - 56, 148, 112, 18);
  ctx.fill();
  ctx.strokeStyle = pullP > 0.1 ? V2.rust : V2.green;
  ctx.lineWidth = 5;
  rr(ctx, rightEnd, cy - 56, 148, 112, 18);
  ctx.stroke();

  // Status LED on socket turns red on unplug
  ctx.fillStyle = pullP > 0.08 ? V2.rust : V2.green;
  ctx.beginPath();
  ctx.arc(rightEnd + 74, cy, 14, 0, Math.PI * 2);
  ctx.fill();

  // Electric spark bolts bursting at center as plugs snap apart
  if (sparkP > 0 && sparkP < 1) {
    const sa = 1 - sparkP;
    const r = rng(Math.floor(t * 30) * 97 + 11);
    drawGlow(ctx, W, H, W / 2, cy, 420 * (0.4 + sparkP), '232,86,47', 0.65 * sa);
    drawGlow(ctx, W, H, W / 2, cy, 240, '255,248,220', 0.7 * sa);
    ctx.strokeStyle = `rgba(255,245,215,${sa})`;
    ctx.lineWidth = 7;
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + r() * 0.4;
      const dist = lerp(40, 260, sparkP) * (0.65 + r() * 0.5);
      const midDist = dist * 0.5;
      const j = (r() - 0.5) * 65;
      ctx.beginPath();
      ctx.moveTo(W / 2, cy);
      ctx.lineTo(W / 2 + Math.cos(ang) * midDist + j, cy + Math.sin(ang) * midDist - j);
      ctx.lineTo(W / 2 + Math.cos(ang) * dist, cy + Math.sin(ang) * dist);
      ctx.stroke();
    }
  }

  ctx.restore();
}

// Warm cream paper sheet (creamMarker world) whipping across from right for sec06 handoff!
export function drawCreamPaperWipe(ctx, W, H, p, t) {
  if (p <= 0) return;
  const ep = easeOutQuart(clamp(p));
  // Leading edge sweeps from x = W + 140 down to x = -40 (full cover by p = 1, leaving live motion!)
  const leadX = lerp(W + 140, -60, ep);

  ctx.save();
  // Build torn-paper left edge polygon
  const steps = 26;
  const r = rng(50691);
  ctx.beginPath();
  ctx.moveTo(W + 120, -40);
  ctx.lineTo(leadX, -40);
  for (let i = 0; i <= steps; i++) {
    const yy = (i / steps) * (H + 80) - 40;
    const jag = (r() - 0.5) * 34;
    ctx.lineTo(leadX + jag, yy);
  }
  ctx.lineTo(W + 120, H + 40);
  ctx.closePath();

  // Deep shadow cast over the departing terminal world
  ctx.shadowColor = 'rgba(0,0,0,0.72)';
  ctx.shadowBlur = 95;
  ctx.shadowOffsetX = -32;
  ctx.fillStyle = '#EFE6D2';
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Clip inside the cream paper sheet and render exact creamMarker surface feel
  ctx.save();
  ctx.clip();

  // Warm cream base + subtle warm highlight + rust glow bottom-right (matching v2_world creamMarker!)
  ctx.fillStyle = '#EFE6D2';
  ctx.fillRect(0, 0, W, H);
  drawGlow(ctx, W, H, W * 0.3, H * 0.2, W * 0.7, '255,250,235', 0.5);
  drawGlow(ctx, W, H, W * 0.86, H * 0.85, W * 0.55, '232,86,47', 0.14);

  // Subtle hand-drawn rust-red editorial accent line already starting to sketch on the fresh sheet
  const lineP = clamp((p - 0.52) / 0.48);
  if (lineP > 0) {
    ctx.strokeStyle = V2.rust;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.globalAlpha = 0.88;
    ctx.beginPath();
    ctx.moveTo(160, H * 0.50);
    ctx.lineTo(160 + 520 * easeOutCubic(lineP), H * 0.50 - 6 * lineP);
    ctx.stroke();
  }

  // Soft edge vignette matching v2_world creamMarker (vig 0.45)
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.75);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  ctx.restore();

  // Masking tape strip on the incoming paper corner for tactile Dekosophy energy
  if (leadX > 40 && leadX < W - 40) {
    drawTape(ctx, leadX + 55, 165, 190, 56, -24);
  }
  ctx.restore();
}
