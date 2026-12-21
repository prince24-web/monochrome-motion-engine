// Local vector graphics & UI helpers for sec12 (Theme A: Alabaster Paper & Electric Indigo)
import { COLORS, fontSpec } from "/shared/theme.js";
import { clamp, lerp } from "/shared/ease.js";
import { roundRectPath, drawCard, drawAIIcon } from "/shared/ui.js";

// Geometric Bridge icon mark (clean interlocking bridge arch)
export function drawBridgeMark(ctx, cx, cy, size, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  const r = size * 0.5;

  // Rounded badge background
  roundRectPath(ctx, -r, -r, size, size, size * 0.24);
  ctx.fillStyle = color;
  ctx.fill();

  // White geometric double-arch bridge glyph
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = Math.max(2.5, size * 0.095);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Top deck line
  ctx.beginPath();
  ctx.moveTo(-r * 0.58, -r * 0.18);
  ctx.lineTo(r * 0.58, -r * 0.18);
  ctx.stroke();

  // Main sweeping arch below deck
  ctx.beginPath();
  ctx.arc(0, r * 0.42, r * 0.52, Math.PI * 1.12, Math.PI * 1.88, false);
  ctx.stroke();

  // Vertical piers
  ctx.beginPath();
  ctx.moveTo(-r * 0.42, -r * 0.18);
  ctx.lineTo(-r * 0.42, r * 0.46);
  ctx.moveTo(r * 0.42, -r * 0.18);
  ctx.lineTo(r * 0.42, r * 0.46);
  ctx.stroke();

  ctx.restore();
}

// Crisp USD Fiat Coin / Token emblem
export function drawUsdCoin(ctx, cx, cy, radius, env) {
  ctx.save();
  ctx.translate(cx, cy);

  // Soft elevation shadow
  ctx.shadowColor = "rgba(16, 185, 129, 0.18)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;

  // Outer white rim
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();

  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // Emerald outer border
  ctx.lineWidth = Math.max(3, radius * 0.065);
  ctx.strokeStyle = COLORS.emerald;
  ctx.stroke();

  // Inner soft emerald fill
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.84, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.emeraldSoft;
  ctx.fill();

  // Inner dashed security ring
  ctx.save();
  ctx.setLineDash([4, 5]);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Bold $ symbol
  ctx.fillStyle = COLORS.emerald;
  ctx.font = fontSpec(800, Math.round(radius * 0.86), env);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("$", 0, 2);

  ctx.restore();
}

// Crisp Digital Stablecoin Token emblem (geometric indigo hex-ring token)
export function drawStablecoinToken(ctx, cx, cy, radius, env, pulsePhase = 0) {
  ctx.save();
  ctx.translate(cx, cy);

  // Outer subtle indigo pulse halo
  const haloR = radius * (1.12 + 0.05 * Math.sin(pulsePhase * 3.5));
  ctx.beginPath();
  ctx.arc(0, 0, haloR, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(91, 75, 255, 0.16)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Soft elevation shadow
  ctx.shadowColor = "rgba(91, 75, 255, 0.24)";
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 8;

  // Outer indigo disc
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.indigo;
  ctx.fill();

  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // Subtle geometric hexagon facet inside
  const hexR = radius * 0.76;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    const px = Math.cos(a) * hexR;
    const py = Math.sin(a) * hexR;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Digital $ glyph
  ctx.fillStyle = "#FFFFFF";
  ctx.font = fontSpec(800, Math.round(radius * 0.82), env);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("$", 0, 2);

  ctx.restore();
}

// Cubic bezier point helper
export function cubicPoint(p0, p1, p2, p3, u) {
  const t = clamp(u, 0, 1);
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

// Draw a cubic bezier rail partially from u=0 to u=drawP, with optional traveling light pulses
export function drawBezierRail(ctx, p0, p1, p2, p3, opts = {}) {
  const {
    drawP = 1,
    color = COLORS.indigo,
    width = 4,
    glow = true,
    dashed = false,
    pulses = [], // array of normalized u positions [0..1]
    pulseColor = "#FFFFFF",
    pulseRadius = 5,
    alpha = 1,
  } = opts;

  if (drawP <= 0.001 || alpha <= 0.001) return;
  const steps = 48;
  const maxStep = Math.max(1, Math.floor(steps * clamp(drawP)));

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (glow) {
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = (i / steps) * clamp(drawP) / (maxStep / steps);
      const pt = cubicPoint(p0, p1, p2, p3, clamp(u, 0, drawP));
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.strokeStyle = "rgba(91, 75, 255, 0.16)";
    ctx.lineWidth = width + 10;
    ctx.stroke();
  }

  ctx.beginPath();
  for (let i = 0; i <= maxStep; i++) {
    const u = (i / maxStep) * clamp(drawP);
    const pt = cubicPoint(p0, p1, p2, p3, u);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  if (dashed) ctx.setLineDash([8, 8]);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.setLineDash([]);

  // Animated pulses riding the rail
  for (const pu of pulses) {
    if (pu >= 0 && pu <= drawP) {
      const pt = cubicPoint(p0, p1, p2, p3, pu);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pulseRadius * 2.1, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(91, 75, 255, 0.25)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pulseRadius, 0, Math.PI * 2);
      ctx.fillStyle = pulseColor;
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  ctx.restore();
}

// Clean shield icon
export function drawShieldIcon(ctx, cx, cy, size, color = COLORS.indigo, fill = COLORS.indigoSoft) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.lineTo(s * 0.82, -s * 0.62);
  ctx.lineTo(s * 0.82, s * 0.08);
  ctx.quadraticCurveTo(s * 0.82, s * 0.72, 0, s);
  ctx.quadraticCurveTo(-s * 0.82, s * 0.72, -s * 0.82, s * 0.08);
  ctx.lineTo(-s * 0.82, -s * 0.62);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.075);
  ctx.stroke();
  ctx.restore();
}

// Clean minimalist Visa / Mastercard network chips
export function drawCardNetworkBadge(ctx, x, y, w, h, kind, env, muted = false) {
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 12);
  ctx.fillStyle = muted ? COLORS.cardMuted : "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = muted ? COLORS.border : COLORS.borderStrong;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const cy = y + h / 2;
  if (kind === "visa") {
    ctx.fillStyle = muted ? COLORS.slate : "#1A1F71";
    ctx.font = fontSpec(800, 22, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("VISA", x + w / 2, cy + 1);
  } else {
    // Mastercard interlocking circles + label
    const cx = x + 30;
    ctx.globalAlpha = muted ? 0.55 : 0.9;
    ctx.fillStyle = "#EB001B";
    ctx.beginPath();
    ctx.arc(cx - 7, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#F79E1B";
    ctx.beginPath();
    ctx.arc(cx + 7, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = muted ? COLORS.slate : COLORS.ink;
    ctx.font = fontSpec(700, 18, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Mastercard", x + 52, cy + 1);
  }
  ctx.restore();
}

// Clean light-mode Chat-Prompt Interface card (for sec12 -> sec13 handoff)
export function drawChatPromptCard(ctx, x, y, w, h, t, env, revealP = 1) {
  if (revealP <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(revealP);

  // Main floating white chat window
  drawCard(ctx, x, y, w, h, {
    radius: 26,
    fill: "#FFFFFF",
    border: COLORS.indigoBorder,
    borderWidth: 2,
    elevation: 1.35,
    accentGlow: true,
  });

  // Top bar inside chat window
  const headerH = 62;
  ctx.save();
  roundRectPath(ctx, x, y, w, headerH, 26);
  ctx.fillStyle = COLORS.bgSubtle;
  ctx.fill();
  ctx.fillRect(x, y + headerH - 20, w, 20);
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y + headerH);
  ctx.lineTo(x + w, y + headerH);
  ctx.stroke();
  ctx.restore();

  // Window traffic dots + AI Assistant header
  const dotY = y + headerH / 2;
  const dotColors = ["#E5E7EB", "#E5E7EB", "#E5E7EB"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = dotColors[i];
    ctx.beginPath();
    ctx.arc(x + 28 + i * 18, dotY, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // AI rosette + title
  drawAIIcon(ctx, x + 108, dotY, 13, COLORS.indigo);
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(700, 18, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("AI Commerce Assistant", x + 130, dotY + 1);

  // Active indigo rail pill in top right
  ctx.fillStyle = COLORS.indigoSoft;
  roundRectPath(ctx, x + w - 168, dotY - 15, 144, 30, 15);
  ctx.fill();
  ctx.fillStyle = COLORS.indigo;
  ctx.beginPath();
  ctx.arc(x + w - 150, dotY, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = fontSpec(700, 13, env);
  ctx.textAlign = "left";
  ctx.fillText("BET 02 · NEXT", x + w - 138, dotY + 1);

  // Subtle center greeting prompt area
  const centerY = y + headerH + (h - headerH - 96) * 0.46;
  drawAIIcon(ctx, x + w / 2, centerY - 26, 22, COLORS.indigo);
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(700, 26, env);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("What would you like to buy?", x + w / 2, centerY + 20);

  // Bottom prompt input bar
  const barX = x + 32;
  const barY = y + h - 86;
  const barW = w - 64;
  const barH = 58;
  roundRectPath(ctx, barX, barY, barW, barH, 18);
  ctx.fillStyle = COLORS.bg;
  ctx.fill();
  ctx.strokeStyle = COLORS.indigo;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Prompt placeholder + blinking cursor
  ctx.fillStyle = COLORS.slate;
  ctx.font = fontSpec(500, 20, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const promptText = "Find and buy running shoes...";
  const typedLen = Math.floor(clamp((revealP - 0.35) / 0.65) * promptText.length);
  const shownText = promptText.slice(0, typedLen);
  ctx.fillStyle = typedLen > 0 ? COLORS.ink : COLORS.slateLight;
  ctx.fillText(shownText || "Message AI...", barX + 22, barY + barH / 2 + 1);

  // Blinking indigo caret
  const caretOn = Math.sin(t * 7.5) > -0.15;
  if (caretOn) {
    const tw = ctx.measureText(shownText).width;
    ctx.fillStyle = COLORS.indigo;
    ctx.fillRect(barX + 24 + tw, barY + 15, 2.5, barH - 30);
  }

  // Send button circle
  const btnX = barX + barW - 30;
  const btnY = barY + barH / 2;
  ctx.fillStyle = COLORS.indigo;
  ctx.beginPath();
  ctx.arc(btnX, btnY, 19, 0, Math.PI * 2);
  ctx.fill();

  // Upward arrow inside send button
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(btnX, btnY + 7);
  ctx.lineTo(btnX, btnY - 7);
  ctx.moveTo(btnX - 6, btnY - 1);
  ctx.lineTo(btnX, btnY - 7);
  ctx.lineTo(btnX + 6, btnY - 1);
  ctx.stroke();

  ctx.restore();
}
