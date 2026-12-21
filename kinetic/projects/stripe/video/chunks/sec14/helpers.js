// Local vector icons & architectural blueprint drawing helpers for sec14
import { COLORS, fontSpec } from "/shared/theme.js";
import { clamp, lerp } from "/shared/ease.js";
import { roundRectPath } from "/shared/ui.js";

// Draw an orthogonal-with-chamfer or L-shaped circuit path from pts = [[x,y], ...]
// Supports partial draw progress p in [0, 1] and optional animated signal packets.
export function tracePolylineLength(pts) {
  let total = 0;
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = pts[i + 1][0] - pts[i][0];
    const dy = pts[i + 1][1] - pts[i][1];
    const len = Math.hypot(dx, dy);
    segs.push({ x1: pts[i][0], y1: pts[i][1], x2: pts[i + 1][0], y2: pts[i + 1][1], len, start: total });
    total += len;
  }
  return { total, segs };
}

export function samplePolyline(poly, dist) {
  const d = clamp(dist, 0, poly.total);
  for (let i = 0; i < poly.segs.length; i++) {
    const s = poly.segs[i];
    if (d <= s.start + s.len || i === poly.segs.length - 1) {
      const f = s.len > 0 ? clamp((d - s.start) / s.len) : 0;
      return {
        x: lerp(s.x1, s.x2, f),
        y: lerp(s.y1, s.y2, f),
        angle: Math.atan2(s.y2 - s.y1, s.x2 - s.x1),
      };
    }
  }
  return { x: 0, y: 0, angle: 0 };
}

export function drawCircuitRail(ctx, pts, p, opts = {}) {
  const {
    color = COLORS.indigo,
    baseColor = "rgba(91, 75, 255, 0.14)",
    lineWidth = 3,
    alpha = 1,
    t = 0,
    packetCount = 2,
    packetSpeed = 0.34,
    packetPhase = 0,
    packetColor = COLORS.indigo,
    showEndpoints = true,
  } = opts;

  if (alpha <= 0.005 || p <= 0.001) return;
  const poly = tracePolylineLength(pts);
  const drawDist = poly.total * clamp(p);

  ctx.save();
  ctx.globalAlpha = clamp(alpha);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Faint blueprint under-track
  ctx.strokeStyle = baseColor;
  ctx.lineWidth = lineWidth + 4;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  let rem = drawDist;
  for (const s of poly.segs) {
    if (rem <= 0) break;
    if (rem >= s.len) {
      ctx.lineTo(s.x2, s.y2);
      rem -= s.len;
    } else {
      const f = rem / s.len;
      ctx.lineTo(lerp(s.x1, s.x2, f), lerp(s.y1, s.y2, f));
      rem = 0;
    }
  }
  ctx.stroke();

  // Crisp active rail stroke
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();

  // Endpoint terminal dots
  if (showEndpoints) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(pts[0][0], pts[0][1], 4.5, 0, Math.PI * 2);
    ctx.fill();
    if (p > 0.96) {
      const last = pts[pts.length - 1];
      ctx.beginPath();
      ctx.arc(last[0], last[1], 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Flowing data packets along the drawn portion
  if (packetCount > 0 && p > 0.35) {
    for (let i = 0; i < packetCount; i++) {
      const u = ((t * packetSpeed + packetPhase + i / packetCount) % 1 + 1) % 1;
      const d = u * drawDist;
      const pos = samplePolyline(poly, d);
      const tailPos = samplePolyline(poly, Math.max(0, d - 28));

      // Glowing packet trail
      const grad = ctx.createLinearGradient(tailPos.x, tailPos.y, pos.x, pos.y);
      grad.addColorStop(0, "rgba(91, 75, 255, 0)");
      grad.addColorStop(1, packetColor);
      ctx.strokeStyle = grad;
      ctx.lineWidth = lineWidth + 2.5;
      ctx.beginPath();
      ctx.moveTo(tailPos.x, tailPos.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();

      // Bright head node
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = packetColor;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  ctx.restore();
}

// Geometric Stablecoin / Bridge dual-token icon
export function drawStablecoinIcon(ctx, cx, cy, r, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.13);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Outer coin ring
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.84, 0, Math.PI * 2);
  ctx.stroke();

  // Inner dashed ring
  ctx.save();
  ctx.setLineDash([r * 0.22, r * 0.18]);
  ctx.lineWidth = Math.max(1.4, r * 0.08);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.58, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Crisp '$' center glyph
  ctx.fillStyle = color;
  ctx.font = `800 ${Math.round(r * 0.85)}px "Inter", system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("$", 0, 1);
  ctx.restore();
}

// Geometric AI Agent / Spark-to-Cart icon
export function drawAgentIcon(ctx, cx, cy, r, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.13);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Rounded agent head/terminal
  roundRectPath(ctx, -r * 0.72, -r * 0.55, r * 1.44, r * 1.1, r * 0.34);
  ctx.stroke();

  // Antenna spark
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.55);
  ctx.lineTo(0, -r * 0.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -r * 0.9, r * 0.11, 0, Math.PI * 2);
  ctx.fill();

  // Two active optical eyes
  ctx.beginPath();
  ctx.arc(-r * 0.28, -r * 0.05, r * 0.11, 0, Math.PI * 2);
  ctx.arc(r * 0.28, -r * 0.05, r * 0.11, 0, Math.PI * 2);
  ctx.fill();

  // Subtle status bar
  ctx.beginPath();
  ctx.moveTo(-r * 0.25, r * 0.26);
  ctx.lineTo(r * 0.25, r * 0.26);
  ctx.stroke();
  ctx.restore();
}

// Minimalist Code / Software brackets icon
export function drawCodeIcon(ctx, cx, cy, r, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2.2, r * 0.14);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Left <
  ctx.beginPath();
  ctx.moveTo(-r * 0.32, -r * 0.44);
  ctx.lineTo(-r * 0.74, 0);
  ctx.lineTo(-r * 0.32, r * 0.44);
  ctx.stroke();

  // Right >
  ctx.beginPath();
  ctx.moveTo(r * 0.32, -r * 0.44);
  ctx.lineTo(r * 0.74, 0);
  ctx.lineTo(r * 0.32, r * 0.44);
  ctx.stroke();

  // Slash /
  ctx.beginPath();
  ctx.moveTo(r * 0.12, -r * 0.52);
  ctx.lineTo(-r * 0.12, r * 0.52);
  ctx.stroke();
  ctx.restore();
}

// Minimalist Padlock icon (for Bank compliance wall)
export function drawPadlockIcon(ctx, cx, cy, r, color = COLORS.crimson) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(1.8, r * 0.14);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Shackle
  ctx.beginPath();
  ctx.arc(0, -r * 0.22, r * 0.36, Math.PI, 0, false);
  ctx.stroke();

  // Lock body
  roundRectPath(ctx, -r * 0.56, -r * 0.18, r * 1.12, r * 0.88, r * 0.2);
  ctx.stroke();

  // Keyhole dot
  ctx.beginPath();
  ctx.arc(0, r * 0.22, r * 0.11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Architectural compass / radial blueprint ring
export function drawBlueprintRing(ctx, cx, cy, radius, alpha, t, opts = {}) {
  if (alpha <= 0.005) return;
  const {
    color = COLORS.indigo,
    tickCount = 48,
    rotateSpeed = 0.04,
    dashed = true,
  } = opts;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * rotateSpeed);
  ctx.globalAlpha = clamp(alpha);

  ctx.strokeStyle = color;
  ctx.lineWidth = 1.25;
  if (dashed) ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Precision blueprint ticks
  for (let i = 0; i < tickCount; i++) {
    const a = (i / tickCount) * Math.PI * 2;
    const major = i % 6 === 0;
    const r1 = radius - (major ? 8 : 4);
    const r2 = radius + (major ? 4 : 0);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
    ctx.stroke();
  }
  ctx.restore();
}

// Subtle editorial eyebrow / section marker
export function drawSectionLabel(ctx, cx, y, text, env, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha);
  ctx.font = fontSpec(700, 16, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if ("letterSpacing" in ctx) ctx.letterSpacing = "3px";
  ctx.fillText(text, cx, y);
  ctx.restore();
}
