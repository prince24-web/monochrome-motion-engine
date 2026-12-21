// Section 6 local vector & UI drawing helpers (Theme A: Light-Mode Alabaster & Electric Indigo)
import { COLORS, fontSpec } from "/shared/theme.js";
import { clamp, lerp, easeOutCubic, easeOutBack, easeInOutCubic, prog } from "/shared/ease.js";
import { roundRectPath, drawCard, drawPill, drawCheckmark, setFittedFont } from "/shared/ui.js";

// Iconic Y Combinator orange square badge
export function drawYCBadge(ctx, cx, cy, size, env, opts = {}) {
  const { radius = size * 0.16, shadow = true } = opts;
  ctx.save();
  if (shadow) {
    ctx.shadowColor = "rgba(255, 102, 0, 0.26)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
  }
  roundRectPath(ctx, cx - size / 2, cy - size / 2, size, size, radius);
  ctx.fillStyle = "#FF6600";
  ctx.fill();
  ctx.shadowColor = "transparent";

  ctx.fillStyle = "#FFFFFF";
  ctx.font = fontSpec(800, size * 0.62, env);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Y", cx, cy + size * 0.03);
  ctx.restore();
}

// Founder / Collison circular avatar chip
export function drawPersonBadge(ctx, cx, cy, r, initials, label, env, opts = {}) {
  const { bg = COLORS.indigo, ring = COLORS.indigoBorder, labelColor = COLORS.ink } = opts;
  ctx.save();
  // Outer ring
  ctx.beginPath();
  ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.card;
  ctx.fill();
  ctx.strokeStyle = ring;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Circle fill
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = bg;
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = fontSpec(800, r * 0.78, env);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(initials, cx, cy + 1);

  if (label) {
    ctx.fillStyle = labelColor;
    ctx.font = fontSpec(700, 22, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(label, cx, cy + r + 14);
  }
  ctx.restore();
}

// Top-down minimalist aluminum laptop with live dark-ink terminal screen
// openAmount: 0..1 (1 = fully open top-down view)
// installProg: 0..1 (0 = idle prompt, 0..0.65 = typing, 0.65..1 = progress bar + installed)
export function drawTopDownLaptop(ctx, cx, cy, scale, env, opts = {}) {
  const {
    angle = 0,
    installProg = 0,
    installed = false,
    haloAlpha = 0,
    cursorBlink = 0,
    badgeText = null,
  } = opts;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  const w = 460;
  const screenH = 264;
  const baseH = 216;
  const gap = 8;
  const topY = -(screenH + baseH + gap) / 2;
  const baseY = topY + screenH + gap;

  // Optional electric-indigo halo when Stripe is installed
  if (haloAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = haloAlpha;
    const g = ctx.createRadialGradient(0, 0, 80, 0, 0, 340);
    g.addColorStop(0, "rgba(91, 75, 255, 0.24)");
    g.addColorStop(0.6, "rgba(91, 75, 255, 0.08)");
    g.addColorStop(1, "rgba(91, 75, 255, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 340, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Soft desk drop shadow under whole laptop
  ctx.save();
  ctx.shadowColor = "rgba(17, 19, 24, 0.14)";
  ctx.shadowBlur = 36;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 18;
  roundRectPath(ctx, -w / 2, topY, w, screenH + baseH + gap, 22);
  ctx.fillStyle = "#DDE2EC";
  ctx.fill();
  ctx.restore();

  // --- UPPER LID / SCREEN ---
  roundRectPath(ctx, -w / 2, topY, w, screenH, 18);
  const lidGrad = ctx.createLinearGradient(-w / 2, topY, w / 2, topY + screenH);
  lidGrad.addColorStop(0, "#E5E9F0");
  lidGrad.addColorStop(0.5, "#F3F5F9");
  lidGrad.addColorStop(1, "#D8DEE9");
  ctx.fillStyle = lidGrad;
  ctx.fill();
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Dark-ink screen bezel + terminal glass
  const pad = 12;
  const sx = -w / 2 + pad;
  const sy = topY + pad;
  const sw = w - pad * 2;
  const sh = screenH - pad * 2;
  roundRectPath(ctx, sx, sy, sw, sh, 11);
  ctx.fillStyle = "#111318";
  ctx.fill();

  // Terminal window traffic dots
  const dotY = sy + 18;
  const dotColors = ["#FF5F56", "#FFBD2E", "#27C93F"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = dotColors[i];
    ctx.beginPath();
    ctx.arc(sx + 20 + i * 16, dotY, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#6B7280";
  ctx.font = fontSpec(600, 12, env);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("founder-mbp — zsh", 0, dotY);

  // Hairline header divider
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(sx + 10, sy + 34);
  ctx.lineTo(sx + sw - 10, sy + 34);
  ctx.stroke();

  // Terminal content
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  const tx = sx + 22;
  const ty = sy + 48;

  const cmdFull = "$ npm install stripe --save";
  const typedLen = installProg <= 0
    ? 2
    : Math.floor(clamp(installProg / 0.42) * cmdFull.length);
  const cmdShown = installProg <= 0 ? "$ _" : cmdFull.slice(0, Math.max(2, typedLen));

  ctx.font = `600 18px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  ctx.fillStyle = "#A5B4FC";
  ctx.fillText(cmdShown, tx, ty);

  // Blinking cursor during typing or idle
  if (installProg < 0.45 && Math.sin(cursorBlink * 8) > -0.1) {
    const cw = ctx.measureText(cmdShown).width;
    ctx.fillStyle = COLORS.indigo;
    ctx.fillRect(tx + cw + 4, ty + 2, 10, 19);
  }

  // Progress bar & API line
  if (installProg > 0.42) {
    const barP = clamp((installProg - 0.42) / 0.36);
    const barY = ty + 38;
    const barW = sw - 44;
    roundRectPath(ctx, tx, barY, barW, 10, 5);
    ctx.fillStyle = "rgba(255,255,255,0.10)";
    ctx.fill();

    roundRectPath(ctx, tx, barY, Math.max(10, barW * barP), 10, 5);
    ctx.fillStyle = barP >= 0.99 ? COLORS.emerald : COLORS.indigo;
    ctx.fill();

    ctx.font = `500 15px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.fillStyle = "#9CA3AF";
    ctx.fillText(`Installing stripe@live  ${Math.round(barP * 100)}%`, tx, barY + 20);
  }

  if (installProg > 0.78) {
    const liveP = clamp((installProg - 0.78) / 0.22);
    ctx.save();
    ctx.globalAlpha = liveP;
    ctx.font = `600 16px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.fillStyle = "#34D399";
    ctx.fillText("✓ stripe.charges.create() ready", tx, ty + 96);

    // Mini LIVE pill inside terminal
    roundRectPath(ctx, tx, ty + 128, 134, 28, 14);
    ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
    ctx.fill();
    ctx.strokeStyle = "rgba(16, 185, 129, 0.5)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = "#34D399";
    ctx.font = fontSpec(700, 13, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("LIVE PAYMENTS", tx + 67, ty + 142);
    ctx.restore();
  }
  ctx.restore();

  // --- HINGE ---
  roundRectPath(ctx, -w * 0.34, topY + screenH + 1, w * 0.68, gap - 2, 3);
  ctx.fillStyle = "#94A3B8";
  ctx.fill();

  // --- LOWER CHASSIS / KEYBOARD DECK ---
  roundRectPath(ctx, -w / 2, baseY, w, baseH, 18);
  const deckGrad = ctx.createLinearGradient(-w / 2, baseY, w / 2, baseY + baseH);
  deckGrad.addColorStop(0, "#E9EDF4");
  deckGrad.addColorStop(0.5, "#F6F8FB");
  deckGrad.addColorStop(1, "#DCE2EC");
  ctx.fillStyle = deckGrad;
  ctx.fill();
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Keyboard recess
  const kbW = w - 72;
  const kbH = 104;
  const kbX = -kbW / 2;
  const kbY = baseY + 18;
  roundRectPath(ctx, kbX, kbY, kbW, kbH, 8);
  ctx.fillStyle = "#D5DCE6";
  ctx.fill();

  // Clean minimalist key rows
  const rows = 4;
  const cols = 12;
  const keyGap = 4;
  const kw = (kbW - keyGap * (cols + 1)) / cols;
  const kh = (kbH - keyGap * (rows + 1)) / rows;
  ctx.fillStyle = "#262B36";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Spacebar on bottom row middle
      if (r === 3 && c >= 4 && c <= 7) {
        if (c === 4) {
          roundRectPath(ctx, kbX + keyGap + c * (kw + keyGap), kbY + keyGap + r * (kh + keyGap), kw * 4 + keyGap * 3, kh, 3);
          ctx.fill();
        }
        continue;
      }
      // Subtle active indigo key flash during typing
      const isTyping = installProg > 0.02 && installProg < 0.44;
      const activeKey = isTyping && ((Math.floor(cursorBlink * 18) + r * 5 + c * 3) % 17 === 0);
      ctx.fillStyle = activeKey ? COLORS.indigo : "#262B36";
      roundRectPath(ctx, kbX + keyGap + c * (kw + keyGap), kbY + keyGap + r * (kh + keyGap), kw, kh, 3);
      ctx.fill();
    }
  }

  // Trackpad
  const tpW = 132;
  const tpH = 66;
  roundRectPath(ctx, -tpW / 2, baseY + kbH + 30, tpW, tpH, 10);
  ctx.fillStyle = "#E2E8F0";
  ctx.fill();
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Installed emerald check badge on top-right corner of laptop
  if (installed) {
    drawCheckmark(ctx, w / 2 - 6, topY + 6, 26, 1, { ringGlow: false });
  }

  if (badgeText) {
    drawPill(ctx, 0, baseY + baseH + 38, badgeText, env, {
      bg: installed ? COLORS.emeraldSoft : COLORS.indigoSoft,
      fg: installed ? COLORS.emerald : COLORS.indigo,
      border: installed ? COLORS.emeraldBorder : COLORS.indigoBorder,
      fontSize: 20,
      padX: 18,
      padY: 9,
      align: "center",
    });
  }

  ctx.restore();
}

// Crisp real article card with smooth vertical scroll and animated highlight sweep
// img: HTMLImageElement for /assets/article-paulgraham-com-eac3af.png (2560x1800)
export function drawArticleCard(ctx, img, x, y, w, h, env, opts = {}) {
  const {
    scrollY = 100,       // source image top Y
    highlightProg = 0,   // 0..1 highlight sweep
    highlightBox = { x: 218, y: 1320, w: 253, h: 32 },
    urlText = "paulgraham.com/ds.html",
    sourceCropX = 164,
    sourceCropW = 975,
  } = opts;

  ctx.save();
  // Floating browser card shell
  drawCard(ctx, x, y, w, h, {
    radius: 22,
    fill: "#FFFFFF",
    border: COLORS.borderStrong,
    borderWidth: 1.5,
    elevation: 1.4,
    accentGlow: highlightProg > 0.1,
  });

  const barH = 52;
  // Browser top bar
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 22);
  ctx.clip();

  ctx.fillStyle = "#F4F6FA";
  ctx.fillRect(x, y, w, barH);
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y + barH);
  ctx.lineTo(x + w, y + barH);
  ctx.stroke();

  // Window dots
  const dots = ["#EF4444", "#F59E0B", "#10B981"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = dots[i];
    ctx.beginPath();
    ctx.arc(x + 26 + i * 20, y + barH / 2, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // URL pill
  const urlW = Math.min(420, w - 180);
  roundRectPath(ctx, x + (w - urlW) / 2, y + 10, urlW, 32, 16);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = COLORS.slate;
  ctx.font = fontSpec(600, 16, env);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(urlText, x + w / 2, y + barH / 2 + 1);

  // Content viewport
  const vx = x;
  const vy = y + barH;
  const vw = w;
  const vh = h - barH;

  ctx.save();
  ctx.beginPath();
  ctx.rect(vx, vy, vw, vh);
  ctx.clip();

  if (img && img.width > 0) {
    const scale = vw / sourceCropW;
    const sourceCropH = vh / scale;
    const clampedSY = clamp(scrollY, 0, Math.max(0, img.height - sourceCropH));

    ctx.drawImage(
      img,
      sourceCropX,
      clampedSY,
      sourceCropW,
      sourceCropH,
      vx,
      vy,
      vw,
      vh
    );

    // Animated electric-indigo + warm amber highlight on exact bbox
    if (highlightProg > 0.005) {
      const hx = vx + (highlightBox.x - sourceCropX) * scale - 6;
      const hy = vy + (highlightBox.y - clampedSY) * scale - 4;
      const hw = highlightBox.w * scale + 12;
      const hh = highlightBox.h * scale + 8;

      const sweepW = hw * easeOutCubic(highlightProg);

      // Soft amber/indigo highlighter fill (multiply-like translucent tint)
      ctx.save();
      roundRectPath(ctx, hx, hy, sweepW, hh, 6);
      ctx.fillStyle = "rgba(91, 75, 255, 0.22)";
      ctx.fill();

      // Crisp bottom accent underline
      ctx.fillStyle = COLORS.indigo;
      ctx.fillRect(hx, hy + hh - 3.5, sweepW, 3.5);

      // Subtle glowing box outline when complete
      if (highlightProg > 0.65) {
        const bp = clamp((highlightProg - 0.65) / 0.35);
        ctx.strokeStyle = `rgba(91, 75, 255, ${0.65 * bp})`;
        ctx.lineWidth = 2;
        roundRectPath(ctx, hx - 2, hy - 2, hw + 4, hh + 4, 8);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

// Curved animated dashed / solid motion arrow
export function drawCurvedArrow(ctx, x1, y1, cx, cy, x2, y2, p, opts = {}) {
  const {
    color = COLORS.indigo,
    width = 3.5,
    dashed = false,
    headSize = 11,
  } = opts;
  const t = clamp(p);
  if (t <= 0.01) return;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  if (dashed) ctx.setLineDash([9, 8]);

  const steps = 28;
  const maxStep = Math.max(1, Math.floor(steps * t));
  ctx.beginPath();
  for (let i = 0; i <= maxStep; i++) {
    const u = (i / steps) * (t / (maxStep / steps));
    const uu = clamp(u, 0, t);
    const px = (1 - uu) * (1 - uu) * x1 + 2 * (1 - uu) * uu * cx + uu * uu * x2;
    const py = (1 - uu) * (1 - uu) * y1 + 2 * (1 - uu) * uu * cy + uu * uu * y2;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Arrowhead at tip
  const tipX = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
  const tipY = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
  const dxdt = 2 * (1 - t) * (cx - x1) + 2 * t * (x2 - cx);
  const dydt = 2 * (1 - t) * (cy - y1) + 2 * t * (y2 - cy);
  const ang = Math.atan2(dydt, dxdt);

  ctx.setLineDash([]);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(tipX - headSize * Math.cos(ang - 0.45), tipY - headSize * Math.sin(ang - 0.45));
  ctx.lineTo(tipX - headSize * Math.cos(ang + 0.45), tipY - headSize * Math.sin(ang + 0.45));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Crisp glowing electric-indigo startup node (used in lock-in & bottom-edge handoff to sec07)
export function drawStartupNode(ctx, x, y, r, opts = {}) {
  const {
    glow = 1,
    pulse = 0,
    wispHeight = 0,
    label = null,
    env = null,
    alpha = 1,
  } = opts;
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = clamp(alpha);

  // Upward launch-vector wisp (signals readiness to surge upward in sec07)
  if (wispHeight > 2) {
    const wg = ctx.createLinearGradient(x, y, x, y - wispHeight);
    wg.addColorStop(0, "rgba(91, 75, 255, 0.55)");
    wg.addColorStop(1, "rgba(91, 75, 255, 0)");
    ctx.strokeStyle = wg;
    ctx.lineWidth = Math.max(1.8, r * 0.24);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y - r * 0.6);
    ctx.lineTo(x, y - wispHeight);
    ctx.stroke();
  }

  // Soft electric-indigo halo
  const haloR = r * (2.6 + pulse * 0.55);
  const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, haloR);
  g.addColorStop(0, `rgba(91, 75, 255, ${0.34 * glow})`);
  g.addColorStop(0.55, `rgba(91, 75, 255, ${0.12 * glow})`);
  g.addColorStop(1, "rgba(91, 75, 255, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, haloR, 0, Math.PI * 2);
  ctx.fill();

  // Outer indigo ring
  ctx.fillStyle = COLORS.indigo;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  // Crisp luminous white core
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(x, y, r * 0.44, 0, Math.PI * 2);
  ctx.fill();

  if (label && env) {
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 15, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(label, x, y + r + 8);
  }
  ctx.restore();
}

// Minimalist giant retail store building icon (for Legacy Processors comparison)
export function drawRetailBuilding(ctx, x, y, w, h, color = COLORS.bankSlate) {
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 8);
  ctx.fillStyle = COLORS.bankSlateFill;
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Architectural window grid
  const cols = 4;
  const rows = Math.max(2, Math.floor((h - 32) / 22));
  const ww = (w - 28 - (cols - 1) * 8) / cols;
  const wh = 10;
  ctx.fillStyle = "rgba(148, 163, 184, 0.55)";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.fillRect(x + 14 + c * (ww + 8), y + 14 + r * 20, ww, wh);
    }
  }
  ctx.restore();
}

// Simple briefcase icon for legacy sales team
export function drawBriefcaseIcon(ctx, cx, cy, size, color = COLORS.slate) {
  ctx.save();
  ctx.translate(cx, cy);
  const w = size;
  const h = size * 0.72;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = "round";
  roundRectPath(ctx, -w / 2, -h / 2 + 2, w, h, 4);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.stroke();

  // Handle
  ctx.beginPath();
  ctx.moveTo(-w * 0.22, -h / 2 + 2);
  ctx.lineTo(-w * 0.22, -h / 2 - 4);
  ctx.lineTo(w * 0.22, -h / 2 - 4);
  ctx.lineTo(w * 0.22, -h / 2 + 2);
  ctx.stroke();

  // Clasp line
  ctx.beginPath();
  ctx.moveTo(-w / 2, 0);
  ctx.lineTo(w / 2, 0);
  ctx.stroke();
  ctx.restore();
}

// Helper for crisp code icon (Coding Tutorials)
export function drawCodeIcon(ctx, cx, cy, size, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const r = size * 0.44;
  // <
  ctx.beginPath();
  ctx.moveTo(-r * 0.42, -r * 0.55);
  ctx.lineTo(-r, 0);
  ctx.lineTo(-r * 0.42, r * 0.55);
  ctx.stroke();
  // >
  ctx.beginPath();
  ctx.moveTo(r * 0.42, -r * 0.55);
  ctx.lineTo(r, 0);
  ctx.lineTo(r * 0.42, r * 0.55);
  ctx.stroke();
  // /
  ctx.beginPath();
  ctx.moveTo(r * 0.16, -r * 0.65);
  ctx.lineTo(-r * 0.16, r * 0.65);
  ctx.stroke();
  ctx.restore();
}

// Helper for Hackathon lightning / terminal icon
export function drawHackathonIcon(ctx, cx, cy, size, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  const r = size * 0.48;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(r * 0.12, -r);
  ctx.lineTo(-r * 0.62, r * 0.12);
  ctx.lineTo(-r * 0.04, r * 0.12);
  ctx.lineTo(-r * 0.18, r);
  ctx.lineTo(r * 0.62, -r * 0.14);
  ctx.lineTo(r * 0.04, -r * 0.14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
