// Isometric software stack & custom vector primitives for sec09
import { COLORS, fontSpec } from "/shared/theme.js";
import { clamp, lerp, easeOutCubic } from "/shared/ease.js";
import { roundRectPath, drawPill } from "/shared/ui.js";

/**
 * Draw a crisp light-mode isometric 3D slab (diamond top face + extruded left/right thickness walls).
 * Designed to match Theme A's alabaster paper + crisp white card + hairline border aesthetic.
 */
export function drawIsoSlab(ctx, cx, cy, rx, ry, depth, opts = {}) {
  const {
    topFill = COLORS.card,
    leftFill = "#E6E9F2",
    rightFill = "#D5DAE8",
    border = COLORS.borderStrong,
    topBorder = border,
    glow = null,
    highlight = 0, // 0..1 active accent highlight
    accentColor = COLORS.indigo,
    alpha = 1,
    shadow = true,
  } = opts;

  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = clamp(alpha);

  // Soft cast shadow directly beneath slab
  if (shadow) {
    ctx.save();
    ctx.fillStyle = highlight > 0.1
      ? `rgba(91, 75, 255, ${0.14 * (0.4 + 0.6 * highlight)})`
      : "rgba(17, 19, 24, 0.075)";
    ctx.beginPath();
    ctx.ellipse(cx, cy + depth + ry * 0.16, rx * 0.94, ry * 0.88, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Vertices of top diamond
  const top = [cx, cy - ry];
  const right = [cx + rx, cy];
  const bottom = [cx, cy + ry];
  const left = [cx - rx, cy];

  // Bottom vertices (extruded down by depth)
  const rightB = [cx + rx, cy + depth];
  const bottomB = [cx, cy + ry + depth];
  const leftB = [cx - rx, cy + depth];

  // Optional outer glow on active layer
  if (glow && highlight > 0.05) {
    ctx.save();
    ctx.shadowColor = glow;
    ctx.shadowBlur = 28 * highlight;
    ctx.beginPath();
    ctx.moveTo(top[0], top[1]);
    ctx.lineTo(right[0], right[1]);
    ctx.lineTo(bottom[0], bottom[1]);
    ctx.lineTo(left[0], left[1]);
    ctx.closePath();
    ctx.fillStyle = topFill;
    ctx.fill();
    ctx.restore();
  }

  // Left extruded wall
  ctx.beginPath();
  ctx.moveTo(left[0], left[1]);
  ctx.lineTo(bottom[0], bottom[1]);
  ctx.lineTo(bottomB[0], bottomB[1]);
  ctx.lineTo(leftB[0], leftB[1]);
  ctx.closePath();
  ctx.fillStyle = leftFill;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.25;
  ctx.lineJoin = "round";
  ctx.stroke();

  // Right extruded wall
  ctx.beginPath();
  ctx.moveTo(bottom[0], bottom[1]);
  ctx.lineTo(right[0], right[1]);
  ctx.lineTo(rightB[0], rightB[1]);
  ctx.lineTo(bottomB[0], bottomB[1]);
  ctx.closePath();
  ctx.fillStyle = rightFill;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.25;
  ctx.lineJoin = "round";
  ctx.stroke();

  // Top face
  ctx.beginPath();
  ctx.moveTo(top[0], top[1]);
  ctx.lineTo(right[0], right[1]);
  ctx.lineTo(bottom[0], bottom[1]);
  ctx.lineTo(left[0], left[1]);
  ctx.closePath();
  ctx.fillStyle = topFill;
  ctx.fill();

  // Subtle top highlight wash when active
  if (highlight > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(alpha) * highlight * 0.1;
    ctx.fillStyle = accentColor;
    ctx.fill();
    ctx.restore();
  }

  ctx.strokeStyle = highlight > 0.3 ? accentColor : topBorder;
  ctx.lineWidth = highlight > 0.3 ? 2.2 : 1.4;
  ctx.lineJoin = "round";
  ctx.stroke();

  ctx.restore();
}

/**
 * Draw animated payment packets running along the front edge of the base payment rail.
 */
export function drawBaseRailPackets(ctx, cx, cy, rx, ry, depth, t, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha);

  // Subtle glowing rail track along front-left and front-right edges
  const midY = cy + depth * 0.5;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.32)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - rx * 0.85, midY + ry * 0.15);
  ctx.lineTo(cx, midY + ry);
  ctx.lineTo(cx + rx * 0.85, midY + ry * 0.15);
  ctx.stroke();

  // 4 moving bright packets
  for (let i = 0; i < 4; i++) {
    const u = (t * 0.45 + i * 0.25) % 1;
    let px, py;
    if (u < 0.5) {
      const f = u / 0.5;
      px = lerp(cx - rx * 0.82, cx, f);
      py = lerp(midY + ry * 0.18, midY + ry, f);
    } else {
      const f = (u - 0.5) / 0.5;
      px = lerp(cx, cx + rx * 0.82, f);
      py = lerp(midY + ry, midY + ry * 0.18, f);
    }
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(px, py, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(16, 185, 129, 0.55)";
    ctx.beginPath();
    ctx.arc(px, py, 6.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draw vertical data conduit pins rising from the base rail through the software layers.
 */
export function drawConduitPins(ctx, cx, baseY, topY, rx, t, alpha = 1) {
  if (alpha <= 0.01 || topY >= baseY) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha);

  const offsets = [-rx * 0.42, 0, rx * 0.42];
  for (let i = 0; i < offsets.length; i++) {
    const px = cx + offsets[i];
    ctx.strokeStyle = "rgba(91, 75, 255, 0.24)";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(px, baseY);
    ctx.lineTo(px, topY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Rising energy dot
    const u = (t * 0.7 + i * 0.33) % 1;
    const py = lerp(baseY, topY, u);
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Evaluate a cubic Bezier point at u in [0..1].
 */
export function cubicPoint(p0, p1, p2, p3, u) {
  const m = 1 - u;
  const x =
    m * m * m * p0[0] +
    3 * m * m * u * p1[0] +
    3 * m * u * u * p2[0] +
    u * u * u * p3[0];
  const y =
    m * m * m * p0[1] +
    3 * m * m * u * p1[1] +
    3 * m * u * u * p2[1] +
    u * u * u * p3[1];
  return [x, y];
}

/**
 * Draw a clean cubic Bezier connector wire with animated traveling packets.
 */
export function drawFlowWire(ctx, p0, p1, p2, p3, opts = {}) {
  const {
    color = COLORS.indigo,
    width = 2.5,
    progress = 1,
    packetCount = 2,
    t = 0,
    speed = 0.42,
    alpha = 1,
    dashed = false,
  } = opts;

  if (alpha <= 0.01 || progress <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = clamp(alpha);

  // Sample path up to progress
  const steps = 36;
  const maxStep = Math.max(2, Math.floor(steps * clamp(progress)));
  ctx.beginPath();
  for (let i = 0; i <= maxStep; i++) {
    const u = (i / steps);
    const [x, y] = cubicPoint(p0, p1, p2, p3, u);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  if (dashed) ctx.setLineDash([6, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Animated packets traveling along wire
  if (progress > 0.7 && packetCount > 0) {
    for (let i = 0; i < packetCount; i++) {
      const u = (t * speed + i / packetCount) % 1;
      if (u > progress) continue;
      const [px, py] = cubicPoint(p0, p1, p2, p3, u);

      ctx.fillStyle = color;
      ctx.globalAlpha = clamp(alpha) * 0.25;
      ctx.beginPath();
      ctx.arc(px, py, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = clamp(alpha);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(px, py, 1.7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

// --- Custom Crisp Vector Icons ---

export function drawSplitIcon(ctx, cx, cy, r, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.14);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(-r * 0.75, 0);
  ctx.lineTo(-r * 0.1, 0);
  ctx.moveTo(-r * 0.1, 0);
  ctx.quadraticCurveTo(r * 0.2, 0, r * 0.65, -r * 0.52);
  ctx.moveTo(-r * 0.1, 0);
  ctx.quadraticCurveTo(r * 0.2, 0, r * 0.65, r * 0.52);
  ctx.stroke();

  for (const dy of [-0.52, 0.52]) {
    ctx.beginPath();
    ctx.arc(r * 0.68, r * dy, r * 0.17, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawMeterIcon(ctx, cx, cy, r, color = COLORS.emerald) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.14);
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.arc(0, r * 0.15, r * 0.72, Math.PI * 1.12, Math.PI * 1.88, false);
  ctx.stroke();

  // Needle
  ctx.beginPath();
  ctx.moveTo(0, r * 0.2);
  ctx.lineTo(r * 0.42, -r * 0.34);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, r * 0.2, r * 0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawShieldIcon(ctx, cx, cy, r, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.14);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(0, -r * 0.8);
  ctx.lineTo(r * 0.68, -r * 0.46);
  ctx.lineTo(r * 0.68, r * 0.05);
  ctx.quadraticCurveTo(r * 0.65, r * 0.58, 0, r * 0.86);
  ctx.quadraticCurveTo(-r * 0.65, r * 0.58, -r * 0.68, r * 0.05);
  ctx.lineTo(-r * 0.68, -r * 0.46);
  ctx.closePath();
  ctx.stroke();

  // Inner check
  ctx.beginPath();
  ctx.moveTo(-r * 0.26, r * 0.02);
  ctx.lineTo(-r * 0.05, r * 0.24);
  ctx.lineTo(r * 0.32, -r * 0.2);
  ctx.stroke();
  ctx.restore();
}

export function drawTaxIcon(ctx, cx, cy, r, color = COLORS.slate) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.8, r * 0.14);
  ctx.lineCap = "round";

  // Percent symbol
  ctx.beginPath();
  ctx.moveTo(-r * 0.48, r * 0.52);
  ctx.lineTo(r * 0.48, -r * 0.52);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(-r * 0.36, -r * 0.34, r * 0.2, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(r * 0.36, r * 0.34, r * 0.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawInvoiceIcon(ctx, cx, cy, r, color = COLORS.slate) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.8, r * 0.13);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  roundRectPath(ctx, -r * 0.58, -r * 0.72, r * 1.16, r * 1.44, r * 0.18);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-r * 0.3, -r * 0.26);
  ctx.lineTo(r * 0.3, -r * 0.26);
  ctx.moveTo(-r * 0.3, r * 0.06);
  ctx.lineTo(r * 0.3, r * 0.06);
  ctx.moveTo(-r * 0.3, r * 0.38);
  ctx.lineTo(r * 0.1, r * 0.38);
  ctx.stroke();
  ctx.restore();
}

export function drawLockIcon(ctx, cx, cy, r, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, r * 0.14);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Shackle
  ctx.beginPath();
  ctx.arc(0, -r * 0.22, r * 0.36, Math.PI, 0, false);
  ctx.stroke();

  // Body
  roundRectPath(ctx, -r * 0.56, -r * 0.2, r * 1.12, r * 0.88, r * 0.18);
  ctx.stroke();

  // Keyhole dot
  ctx.beginPath();
  ctx.arc(0, r * 0.22, r * 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draw the complete architectural isometric stack (Base Rail + 3 Software Layers + optional Tax/Invoicing cap).
 * Used both hero-centered in Scene 1, docked left in Scenes 2-4, and hero-left in Scene 5.
 */
export function drawSoftwareStack(ctx, env, t, opts = {}) {
  const {
    cx = 960,
    baseY = 760,
    scale = 1,
    connectDrop = 0, // 0..1
    billingDrop = 0,
    radarDrop = 0,
    extrasDrop = 0, // Tax & Invoicing cap
    activeLayer = -1, // -1 none, 0 base, 1 connect, 2 billing, 3 radar
    showLabels = true,
    alpha = 1,
  } = opts;

  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = clamp(alpha);

  const rx = 232 * scale;
  const ry = 84 * scale;
  const baseDepth = 28 * scale;
  const layerDepth = 22 * scale;
  const gap = 112 * scale;

  // Base Payment Rail (electric indigo foundation)
  drawIsoSlab(ctx, cx, baseY, rx, ry, baseDepth, {
    topFill: "#4F40F5",
    leftFill: "#3B2ED4",
    rightFill: "#2F23B8",
    border: "rgba(255,255,255,0.28)",
    topBorder: "rgba(255,255,255,0.45)",
    glow: "rgba(91, 75, 255, 0.35)",
    highlight: activeLayer === 0 ? 1 : 0.35,
    accentColor: COLORS.indigo,
    alpha,
  });
  drawBaseRailPackets(ctx, cx, baseY, rx, ry, baseDepth, t, alpha);

  // Label on base rail top face
  ctx.save();
  ctx.font = fontSpec(800, Math.round(18 * scale), env);
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("STRIPE PAYMENTS RAIL", cx, baseY - 2 * scale);
  ctx.restore();

  // Conduit pins rising from base rail when layers are present
  const highestVisible =
    radarDrop > 0.1 ? 3 : billingDrop > 0.1 ? 2 : connectDrop > 0.1 ? 1 : 0;
  if (highestVisible > 0) {
    drawConduitPins(
      ctx,
      cx,
      baseY - ry * 0.25,
      baseY - gap * highestVisible,
      rx,
      t,
      alpha * clamp(connectDrop * 1.4)
    );
  }

  const layers = [
    {
      idx: 1,
      name: "STRIPE CONNECT",
      sub: "Marketplace Payouts",
      drop: connectDrop,
      accent: COLORS.indigo,
      badgeBg: COLORS.indigoSoft,
      icon: "split",
    },
    {
      idx: 2,
      name: "STRIPE BILLING",
      sub: "Subscriptions & AI Usage",
      drop: billingDrop,
      accent: COLORS.emerald,
      badgeBg: COLORS.emeraldSoft,
      icon: "meter",
    },
    {
      idx: 3,
      name: "STRIPE RADAR",
      sub: "ML Fraud Shield",
      drop: radarDrop,
      accent: COLORS.indigo,
      badgeBg: COLORS.indigoSoft,
      icon: "shield",
    },
  ];

  const layerPositions = { base: [cx, baseY] };

  for (const L of layers) {
    if (L.drop <= 0.01) continue;
    const isActive = activeLayer === L.idx;
    const targetY = baseY - gap * L.idx;
    const dropOffset = (1 - L.drop) * 190 * scale;
    const activePullX = isActive ? 18 * scale : 0;
    const ly = targetY - dropOffset;
    const lx = cx + activePullX;
    const la = clamp(L.drop * 1.6) * alpha;

    layerPositions[L.idx] = [lx, ly];

    drawIsoSlab(ctx, lx, ly, rx * 0.96, ry * 0.94, layerDepth, {
      topFill: COLORS.card,
      leftFill: isActive ? "#EEF0FF" : "#ECEFF5",
      rightFill: isActive ? "#DFE3FF" : "#DDE2EC",
      border: isActive ? L.accent : COLORS.borderStrong,
      topBorder: isActive ? L.accent : "#CBD5E1",
      glow: isActive ? "rgba(91, 75, 255, 0.28)" : null,
      highlight: isActive ? 1 : 0,
      accentColor: L.accent,
      alpha: la,
    });

    // Draw clean badge & label centered on the slab face
    ctx.save();
    ctx.globalAlpha = la;
    const iconR = 14 * scale;
    const textOffset = 14 * scale;

    if (L.icon === "split") drawSplitIcon(ctx, lx - 96 * scale, ly, iconR, L.accent);
    else if (L.icon === "meter") drawMeterIcon(ctx, lx - 96 * scale, ly, iconR, L.accent);
    else if (L.icon === "shield") drawShieldIcon(ctx, lx - 96 * scale, ly, iconR, L.accent);

    ctx.font = fontSpec(800, Math.round(17 * scale), env);
    ctx.fillStyle = isActive ? L.accent : COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(L.name, lx - 70 * scale, ly - 5 * scale);

    if (showLabels) {
      ctx.font = fontSpec(500, Math.round(13 * scale), env);
      ctx.fillStyle = COLORS.slate;
      ctx.fillText(L.sub, lx - 70 * scale, ly + textOffset);
    }
    ctx.restore();
  }

  // Optional Tax & Invoicing twin micro-chips hovering above Radar
  if (extrasDrop > 0.02) {
    const eAlpha = clamp(extrasDrop * 1.4) * alpha;
    const capY = baseY - gap * 3.82 - (1 - extrasDrop) * 70 * scale;
    ctx.save();
    ctx.globalAlpha = eAlpha;
    drawPill(ctx, cx - 72 * scale, capY, "TAX", env, {
      bg: COLORS.card,
      fg: COLORS.ink,
      border: COLORS.borderStrong,
      fontSize: Math.max(12, Math.round(14 * scale)),
      padX: 14 * scale,
      padY: 6 * scale,
      dotColor: COLORS.emerald,
      align: "center",
    });
    drawPill(ctx, cx + 68 * scale, capY, "INVOICING", env, {
      bg: COLORS.card,
      fg: COLORS.ink,
      border: COLORS.borderStrong,
      fontSize: Math.max(12, Math.round(14 * scale)),
      padX: 14 * scale,
      padY: 6 * scale,
      dotColor: COLORS.indigo,
      align: "center",
    });
    ctx.restore();
  }

  ctx.restore();
  return layerPositions;
}
