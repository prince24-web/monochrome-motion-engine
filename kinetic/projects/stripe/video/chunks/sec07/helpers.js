// Section 07 local helpers & crisp vector icons (Theme A Light-Mode)
import { COLORS, fontSpec } from "/shared/theme.js";
import { clamp, lerp } from "/shared/ease.js";
import { roundRectPath } from "/shared/ui.js";

// Deterministic hash [0, 1) for pure-function particle & tile jitter
export function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Smooth exponential growth curve y(u) in [0, 1] where u in [0, 1]
export function growthCurveY(u, power = 2.65) {
  const x = clamp(u, 0, 1);
  return Math.pow(x, power);
}

// Minimalist Instacart-inspired basket/leaf icon
export function drawInstacartIcon(ctx, cx, cy, r, color = COLORS.emerald) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.14);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Stylized carrot / grocery basket body
  ctx.beginPath();
  ctx.moveTo(-r * 0.72, -r * 0.15);
  ctx.lineTo(r * 0.72, -r * 0.15);
  ctx.lineTo(r * 0.52, r * 0.68);
  ctx.lineTo(-r * 0.52, r * 0.68);
  ctx.closePath();
  ctx.stroke();

  // Basket handle
  ctx.beginPath();
  ctx.moveTo(-r * 0.38, -r * 0.15);
  ctx.lineTo(-r * 0.14, -r * 0.68);
  ctx.moveTo(r * 0.38, -r * 0.15);
  ctx.lineTo(r * 0.14, -r * 0.68);
  ctx.stroke();

  // Vertical ribs
  ctx.beginPath();
  ctx.moveTo(-r * 0.2, r * 0.08);
  ctx.lineTo(-r * 0.16, r * 0.48);
  ctx.moveTo(r * 0.2, r * 0.08);
  ctx.lineTo(r * 0.16, r * 0.48);
  ctx.stroke();
  ctx.restore();
}

// Minimalist DoorDash-inspired speed wing icon
export function drawDoorDashIcon(ctx, cx, cy, r, color = COLORS.crimson) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2.2, r * 0.16);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(-r * 0.8, -r * 0.28);
  ctx.lineTo(r * 0.32, -r * 0.28);
  ctx.quadraticCurveTo(r * 0.85, -r * 0.28, r * 0.75, r * 0.18);
  ctx.quadraticCurveTo(r * 0.66, r * 0.52, r * 0.12, r * 0.52);
  ctx.lineTo(-r * 0.55, r * 0.52);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-r * 0.75, r * 0.12);
  ctx.lineTo(r * 0.18, r * 0.12);
  ctx.stroke();
  ctx.restore();
}

// Minimalist Anthropic geometric A\ mark
export function drawAnthropicIcon(ctx, cx, cy, r, color = COLORS.ink) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2.4, r * 0.16);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Left A stroke
  ctx.beginPath();
  ctx.moveTo(-r * 0.72, r * 0.62);
  ctx.lineTo(-r * 0.2, -r * 0.62);
  ctx.lineTo(r * 0.24, r * 0.62);
  ctx.moveTo(-r * 0.5, r * 0.18);
  ctx.lineTo(r * 0.06, r * 0.18);
  ctx.stroke();

  // Right diagonal slant
  ctx.beginPath();
  ctx.moveTo(r * 0.2, -r * 0.62);
  ctx.lineTo(r * 0.72, r * 0.62);
  ctx.stroke();
  ctx.restore();
}

// Crisp Padlock icon with animated shackle lock progress (0 = open, 1 = locked)
export function drawPadlockIcon(ctx, cx, cy, r, lockProg = 1, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  const p = clamp(lockProg);
  const shackleLift = lerp(r * 0.34, 0, p);

  // Shackle arc
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(3, r * 0.17);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(0, -r * 0.26 - shackleLift, r * 0.38, Math.PI, 0, false);
  ctx.lineTo(r * 0.38, -r * 0.04 - shackleLift * 0.4);
  ctx.moveTo(-r * 0.38, -r * 0.26 - shackleLift);
  ctx.lineTo(-r * 0.38, -r * 0.04);
  ctx.stroke();

  // Lock body
  roundRectPath(ctx, -r * 0.62, -r * 0.08, r * 1.24, r * 0.94, r * 0.22);
  ctx.fillStyle = color;
  ctx.fill();

  // Keyhole cutout
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(0, r * 0.3, r * 0.13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-r * 0.06, r * 0.34);
  ctx.lineTo(r * 0.06, r * 0.34);
  ctx.lineTo(r * 0.09, r * 0.58);
  ctx.lineTo(-r * 0.09, r * 0.58);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Crisp crimson broken-checkout warning badge icon
export function drawAlertIcon(ctx, cx, cy, r, color = COLORS.crimson) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = Math.max(2.5, r * 0.18);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-r * 0.34, -r * 0.34);
  ctx.lineTo(r * 0.34, r * 0.34);
  ctx.moveTo(r * 0.34, -r * 0.34);
  ctx.lineTo(-r * 0.34, r * 0.34);
  ctx.stroke();
  ctx.restore();
}

// Minimalist rotating geometric globe wireframe for multi-currency billing
export function drawGlobeWireframe(ctx, cx, cy, r, phase, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);

  // Soft indigo halo
  const grad = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 1.25);
  grad.addColorStop(0, "rgba(91, 75, 255, 0.11)");
  grad.addColorStop(1, "rgba(91, 75, 255, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.25, 0, Math.PI * 2);
  ctx.fill();

  // Outer circle
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Clip inside sphere for latitude/longitude arcs
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r - 1, 0, Math.PI * 2);
  ctx.clip();

  ctx.strokeStyle = "rgba(91, 75, 255, 0.26)";
  ctx.lineWidth = 1.4;

  // Latitudes
  for (const frac of [-0.52, 0, 0.52]) {
    const yy = frac * r;
    ctx.beginPath();
    ctx.moveTo(-r, yy);
    ctx.lineTo(r, yy);
    ctx.stroke();
  }

  // Rotating meridians
  for (let i = 0; i < 4; i++) {
    const angle = ((phase * 0.45 + i * 0.25) % 1) * Math.PI;
    const rx = Math.abs(Math.cos(angle)) * r;
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.max(2, rx), r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Orbiting active payment nodes around globe
  const nodes = [
    { a: -0.65, c: COLORS.indigo },
    { a: 0.45, c: COLORS.emerald },
    { a: 2.35, c: COLORS.indigo },
    { a: 3.65, c: COLORS.amber },
  ];
  for (let i = 0; i < nodes.length; i++) {
    const ang = nodes[i].a + phase * 0.28;
    const nx = Math.cos(ang) * r * 0.72;
    const ny = Math.sin(ang) * r * 0.58;
    ctx.fillStyle = nodes[i].c;
    ctx.beginPath();
    ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// Format large numbers cleanly with commas
export function formatInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Draw a crisp editorial label with small color indicator dot
export function drawLegendDot(ctx, x, y, color, label, env, fontSize = 16) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = fontSpec(600, fontSize, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + 13, y + 1);
  ctx.restore();
}
