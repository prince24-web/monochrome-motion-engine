// Custom vector & image helpers for sec04 (Patrick & John Collison -> /dev/payments)
import { COLORS, fontSpec } from "/shared/theme.js";
import { clamp, lerp } from "/shared/ease.js";
import { roundRectPath, drawCard, drawPill } from "/shared/ui.js";

// Draw a rounded portrait image with custom source focal crop (focalX, focalY, zoom)
export function drawPortraitFrame(ctx, img, x, y, w, h, radius, opts = {}) {
  const {
    focalX = 0.5,
    focalY = 0.35,
    zoom = 1.0,
    borderColor = COLORS.border,
    borderWidth = 2,
    fallbackInitials = "PC",
    env = null,
  } = opts;

  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.fillStyle = COLORS.bgSubtle;
  ctx.fill();
  ctx.clip();

  if (img && img.width > 0 && img.height > 0) {
    const targetAspect = w / h;
    const imgAspect = img.width / img.height;

    let sw, sh;
    if (imgAspect > targetAspect) {
      sh = img.height / zoom;
      sw = sh * targetAspect;
    } else {
      sw = img.width / zoom;
      sh = sw / targetAspect;
    }

    let sx = img.width * focalX - sw * 0.5;
    let sy = img.height * focalY - sh * 0.5;
    sx = clamp(sx, 0, Math.max(0, img.width - sw));
    sy = clamp(sy, 0, Math.max(0, img.height - sh));

    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);

    // Subtle editorial inner vignette at bottom for crispness
    const vig = ctx.createLinearGradient(x, y + h * 0.65, x, y + h);
    vig.addColorStop(0, "rgba(17, 19, 24, 0)");
    vig.addColorStop(1, "rgba(17, 19, 24, 0.22)");
    ctx.fillStyle = vig;
    ctx.fillRect(x, y, w, h);
  } else {
    // Clean editorial monogram fallback
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, COLORS.indigoSoft);
    grad.addColorStop(1, "#E2E6F5");
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = COLORS.indigo;
    ctx.font = fontSpec(800, Math.round(w * 0.34), env);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(fallbackInitials, x + w / 2, y + h / 2);
  }
  ctx.restore();

  if (borderWidth > 0) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, radius);
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = borderWidth;
    ctx.stroke();
    ctx.restore();
  }
}

// Minimalist US East Coast silhouette (stylized editorial map outline)
export function drawEastCoastOutline(ctx, cx, cy, scale, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha);
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Stylized New England + Mid-Atlantic coastline
  const pts = [
    [-190, -240], [-80, -240], [55, -212], [115, -185], [148, -142],
    [126, -104], [166, -78], [150, -52], [110, -50], [92, -22],
    [112, 8], [72, 36], [52, 74], [68, 114], [38, 162],
    [12, 210], [-36, 250], [-190, 250],
  ];

  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  ctx.fillStyle = "rgba(91, 75, 255, 0.06)";
  ctx.fill();

  // Coastline highlight stroke
  ctx.beginPath();
  ctx.moveTo(pts[1][0], pts[1][1]);
  for (let i = 2; i < pts.length - 1; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.strokeStyle = "rgba(91, 75, 255, 0.42)";
  ctx.lineWidth = 3.2 / scale;
  ctx.lineJoin = "round";
  ctx.stroke();

  // Subtle lat/lon guide lines
  ctx.strokeStyle = "rgba(17, 19, 24, 0.06)";
  ctx.lineWidth = 1.2 / scale;
  ctx.setLineDash([6 / scale, 6 / scale]);
  for (const ly of [-120, 0, 120]) {
    ctx.beginPath();
    ctx.moveTo(-190, ly);
    ctx.lineTo(185, ly);
    ctx.stroke();
  }
  ctx.restore();
}

// Animated map pin with pulse ring
export function drawMapPin(ctx, x, y, scale, color, pulsePhase = 0, label = "", env = null) {
  if (scale <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Expanding pulse ring
  const p = (pulsePhase % 1 + 1) % 1;
  ctx.strokeStyle = color;
  ctx.globalAlpha = (1 - p) * 0.45;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, 12 + p * 30, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = 1;
  // Pin teardrop
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-14, -14, -18, -28, -18, -34);
  ctx.arc(0, -34, 18, Math.PI, 0, false);
  ctx.bezierCurveTo(18, -28, 14, -14, 0, 0);
  ctx.closePath();
  ctx.fill();

  // Inner white dot
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(0, -34, 7, 0, Math.PI * 2);
  ctx.fill();

  if (label && env) {
    drawPill(ctx, 0, -74, label, env, {
      bg: "#FFFFFF",
      fg: COLORS.ink,
      border: COLORS.indigoBorder,
      fontSize: 19,
      weight: 800,
      padX: 15,
      padY: 6,
      align: "center",
    });
  }
  ctx.restore();
}

// Geometric corporate suit-and-tie / briefcase icon for Finance Officer org chart
export function drawSuitIcon(ctx, cx, cy, size, color = COLORS.slate) {
  ctx.save();
  ctx.translate(cx, cy);
  const r = size * 0.5;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.075);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Head
  ctx.beginPath();
  ctx.arc(0, -r * 0.48, r * 0.30, 0, Math.PI * 2);
  ctx.stroke();

  // Shoulders / Jacket
  ctx.beginPath();
  ctx.moveTo(-r * 0.72, r * 0.68);
  ctx.quadraticCurveTo(-r * 0.72, r * 0.02, -r * 0.25, -r * 0.04);
  ctx.lineTo(0, r * 0.24);
  ctx.lineTo(r * 0.25, -r * 0.04);
  ctx.quadraticCurveTo(r * 0.72, r * 0.02, r * 0.72, r * 0.68);
  ctx.closePath();
  ctx.stroke();

  // Tie
  ctx.beginPath();
  ctx.moveTo(0, r * 0.06);
  ctx.lineTo(-r * 0.11, r * 0.46);
  ctx.lineTo(0, r * 0.62);
  ctx.lineTo(r * 0.11, r * 0.46);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Code bracket icon < /> for engineers
export function drawCodeIcon(ctx, cx, cy, size, color = COLORS.indigo) {
  ctx.save();
  ctx.translate(cx, cy);
  const r = size * 0.45;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2.2, size * 0.09);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // <
  ctx.beginPath();
  ctx.moveTo(-r * 0.38, -r * 0.55);
  ctx.lineTo(-r * 0.92, 0);
  ctx.lineTo(-r * 0.38, r * 0.55);
  ctx.stroke();

  // >
  ctx.beginPath();
  ctx.moveTo(r * 0.38, -r * 0.55);
  ctx.lineTo(r * 0.92, 0);
  ctx.lineTo(r * 0.38, r * 0.55);
  ctx.stroke();

  // /
  ctx.beginPath();
  ctx.moveTo(r * 0.16, -r * 0.62);
  ctx.lineTo(-r * 0.16, r * 0.62);
  ctx.stroke();
  ctx.restore();
}

// Draw a dashed or glowing animated connector curve between two points
export function drawConnectorPath(ctx, points, progress, opts = {}) {
  const {
    color = COLORS.indigo,
    width = 3.5,
    dash = null,
    glow = true,
  } = opts;
  const p = clamp(progress);
  if (p <= 0 || points.length < 2) return;

  // Compute segment lengths
  const segs = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1][0] - points[i][0];
    const dy = points[i + 1][1] - points[i][1];
    const len = Math.hypot(dx, dy);
    segs.push({ a: points[i], b: points[i + 1], len });
    total += len;
  }
  const target = total * p;

  ctx.save();
  if (glow) {
    ctx.shadowColor = "rgba(91, 75, 255, 0.32)";
    ctx.shadowBlur = 12;
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (dash) ctx.setLineDash(dash);

  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  let acc = 0;
  let endPt = points[0];
  for (const s of segs) {
    if (acc + s.len <= target) {
      ctx.lineTo(s.b[0], s.b[1]);
      acc += s.len;
      endPt = s.b;
    } else {
      const f = (target - acc) / Math.max(0.0001, s.len);
      endPt = [lerp(s.a[0], s.b[0], f), lerp(s.a[1], s.b[1], f)];
      ctx.lineTo(endPt[0], endPt[1]);
      break;
    }
  }
  ctx.stroke();
  ctx.restore();
  return endPt;
}

// Dark-ink Terminal / Code Editor Window (Theme A's high-contrast hero terminal)
export function drawTerminalWindow(ctx, x, y, w, h, opts = {}, env) {
  const {
    title = "bash — /dev/payments",
    typedChars = 0,
    fullCommand = "/dev/payments",
    showPrompt = true,
    showStatus = 0,
    editorMorph = 0, // 0 = terminal, 1 = clean code editor frame for sec05
    cursorBlink = 1,
    glowStrength = 1,
    radius = 20,
    scaleFont = 1,
  } = opts;

  ctx.save();
  // Elevation shadow + subtle electric indigo aura
  ctx.shadowColor = `rgba(91, 75, 255, ${0.14 * glowStrength})`;
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 18;
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.fillStyle = "#111318";
  ctx.fill();

  // Crisp indigo-tinted border
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle = editorMorph > 0.2
    ? `rgba(91, 75, 255, ${lerp(0.35, 0.72, editorMorph)})`
    : "rgba(91, 75, 255, 0.42)";
  ctx.lineWidth = lerp(2, 2.5, editorMorph);
  ctx.stroke();

  // Clip interior
  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.clip();

  // Top title bar
  const barH = Math.max(46, 54 * scaleFont);
  ctx.fillStyle = "#191D26";
  ctx.fillRect(x, y, w, barH);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y + barH);
  ctx.lineTo(x + w, y + barH);
  ctx.stroke();

  // Traffic light dots
  const dotY = y + barH * 0.5;
  const dotColors = ["#FF5F56", "#FFBD2E", "#27C93F"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = dotColors[i];
    ctx.beginPath();
    ctx.arc(x + 26 + i * 22, dotY, 6.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Title text
  ctx.font = `600 ${Math.round(18 * scaleFont)}px "Inter", system-ui, sans-serif`;
  ctx.fillStyle = "rgba(255, 255, 255, 0.62)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(title, x + w * 0.5, dotY + 1);

  // Subtle top-right active pill inside title bar
  if (editorMorph > 0.15) {
    ctx.globalAlpha = clamp((editorMorph - 0.15) / 0.5);
    drawPill(ctx, x + w - 22, dotY, "API v1", env, {
      bg: "rgba(91, 75, 255, 0.22)",
      fg: "#A5B4FC",
      border: "rgba(91, 75, 255, 0.45)",
      fontSize: Math.round(14 * scaleFont),
      weight: 700,
      padX: 12,
      padY: 4,
      align: "right",
    });
    ctx.globalAlpha = 1;
  }

  // Editor gutter (fades in smoothly during editorMorph for sec05 handoff)
  const gutterW = lerp(0, 74, editorMorph);
  if (editorMorph > 0.02) {
    ctx.save();
    ctx.globalAlpha = editorMorph;
    ctx.fillStyle = "#151820";
    ctx.fillRect(x, y + barH, gutterW, h - barH);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.07)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + gutterW, y + barH);
    ctx.lineTo(x + gutterW, y + h);
    ctx.stroke();

    // Line numbers 1..7 waiting for sec05's 7 lines of code
    ctx.font = `500 ${Math.round(22 * scaleFont)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    const lineStart = y + barH + 54;
    const lineStep = (h - barH - 96) / 7;
    for (let i = 1; i <= 7; i++) {
      const ly = lineStart + (i - 1) * Math.max(44, lineStep);
      if (ly < y + h - 24) {
        ctx.fillStyle = i === 1 ? "#818CF8" : "rgba(255, 255, 255, 0.26)";
        ctx.fillText(String(i), x + gutterW - 20, ly);
      }
    }
    ctx.restore();
  }

  // Terminal command line (fades smoothly to a subtle comment header as editorMorph -> 1)
  const contentX = x + gutterW + 34;
  const cmdY = lerp(y + barH + 64, y + barH + 54, editorMorph);

  if (showPrompt) {
    const cmdFontSize = Math.round(lerp(44, 26, editorMorph) * scaleFont);
    ctx.font = `700 ${cmdFontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    // Prompt symbol ($ -> //)
    const promptText = editorMorph > 0.55 ? "// " : "$ ";
    ctx.fillStyle = editorMorph > 0.55 ? "rgba(129, 140, 248, 0.65)" : "#10B981";
    ctx.fillText(promptText, contentX, cmdY);
    const promptW = ctx.measureText(promptText).width;

    // Typed command
    const visText = fullCommand.slice(0, Math.max(0, Math.min(fullCommand.length, Math.floor(typedChars))));
    ctx.fillStyle = editorMorph > 0.55 ? "rgba(248, 250, 252, 0.85)" : "#FFFFFF";
    ctx.fillText(visText, contentX + promptW, cmdY);
    const typedW = ctx.measureText(visText).width;

    // Blinking terminal block cursor (hides cleanly once editor caret on line 2 takes over)
    if (cursorBlink > 0.35 && editorMorph < 0.35) {
      const cursorX = contentX + promptW + typedW + 8;
      const cursorH = cmdFontSize * 1.05;
      ctx.fillStyle = COLORS.indigo;
      ctx.fillRect(cursorX, cmdY - cursorH * 0.5, Math.max(12, cmdFontSize * 0.40), cursorH);
    }
  }

  // Terminal output lines (before editor morph takes over)
  const termOutAlpha = clamp(showStatus) * (1 - clamp(editorMorph * 1.6));
  if (termOutAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = termOutAlpha;
    const outFont = Math.round(23 * scaleFont);
    ctx.font = `500 ${outFont}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#10B981";
    ctx.fillText("✓ POST /v1/charges", contentX, cmdY + 66 * scaleFont);

    ctx.fillStyle = "#93C5FD";
    ctx.fillText("  200 OK · 142ms", contentX, cmdY + 108 * scaleFont);

    ctx.fillStyle = "rgba(165, 180, 252, 0.88)";
    ctx.fillText('  { "api": "developer-first", "live": true }', contentX, cmdY + 150 * scaleFont);
    ctx.restore();
  }

  // Editor ready ghost line on line 2 when morphing into sec05 code editor
  if (editorMorph > 0.35) {
    const readyA = clamp((editorMorph - 0.35) / 0.65);
    ctx.save();
    ctx.globalAlpha = readyA;
    const lineStep = Math.max(44, (h - barH - 96) / 7);
    const line2Y = y + barH + 54 + lineStep;
    ctx.font = `500 ${Math.round(24 * scaleFont)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.fillStyle = "#818CF8";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("const ", contentX, line2Y);
    const cw = ctx.measureText("const ").width;
    ctx.fillStyle = "#E2E8F0";
    ctx.fillText("stripe", contentX + cw, line2Y);
    const sw = ctx.measureText("stripe").width;
    ctx.fillStyle = "rgba(148, 163, 184, 0.7)";
    ctx.fillText(" = ", contentX + cw + sw, line2Y);
    const eqw = ctx.measureText(" = ").width;
    if (cursorBlink > 0.35) {
      ctx.fillStyle = "#5B4BFF";
      ctx.fillRect(contentX + cw + sw + eqw + 2, line2Y - 14, 3, 28);
    }

    // Subtle active line highlight
    ctx.fillStyle = "rgba(91, 75, 255, 0.08)";
    ctx.fillRect(x + gutterW, line2Y - lineStep * 0.45, w - gutterW, lineStep * 0.9);
    ctx.restore();
  }

  ctx.restore(); // end interior clip
  ctx.restore();
}
