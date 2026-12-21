// Vector & UI drawing helpers specific to sec03 ("Banking Hell — 2009")
import { COLORS, fontSpec } from "/shared/theme.js";
import { clamp, lerp, easeOutCubic, easeOutBack, easeSpring } from "/shared/ease.js";
import { roundRectPath, drawCard, drawPill, drawBankIcon } from "/shared/ui.js";

// Persistent top-right or top-bar stage tracker showing 2009 friction progress
export function drawStageHeader(ctx, w, env, opts = {}) {
  const {
    activeStage = 0, // 0: intro, 1: bank, 2: fax, 3: gateway, 4: pci, 5: 30-day
    dayCount = 1,
    alpha = 1,
    yOffset = 0,
  } = opts;
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = clamp(alpha);
  ctx.translate(0, yOffset);

  // Left: 2009 Year Badge + Section Context Pill
  drawPill(ctx, 100, 76, "2009", env, {
    bg: COLORS.indigo,
    fg: "#FFFFFF",
    border: null,
    fontSize: 20,
    weight: 800,
    padX: 18,
    padY: 9,
  });

  drawPill(ctx, 206, 76, "ONLINE PAYMENT SETUP", env, {
    bg: COLORS.card,
    fg: COLORS.slate,
    border: COLORS.border,
    fontSize: 15,
    weight: 700,
    padX: 14,
    padY: 9,
  });

  // Center: 4-step friction stepper on a clean continuous hairline track
  const steps = ["1. BANK", "2. FAX & FEES", "3. GATEWAY", "4. PCI-DSS"];
  const centers = [690, 885, 1085, 1275];

  // Continuous horizontal track behind stepper pills
  ctx.strokeStyle = COLORS.borderStrong;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centers[0], 76);
  ctx.lineTo(centers[centers.length - 1], 76);
  ctx.stroke();

  if (activeStage >= 2) {
    const progIdx = Math.min(activeStage - 1, centers.length - 1);
    ctx.strokeStyle = COLORS.crimson;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(centers[0], 76);
    ctx.lineTo(centers[progIdx], 76);
    ctx.stroke();
  }

  for (let i = 0; i < steps.length; i++) {
    const idx = i + 1;
    const sx = centers[i];
    const isActive = activeStage === idx;
    const isDone = activeStage > idx;

    drawPill(ctx, sx, 76, steps[i], env, {
      bg: isActive ? COLORS.crimsonSoft : isDone ? "#FFFFFF" : COLORS.bgSubtle,
      fg: isActive ? COLORS.crimson : isDone ? COLORS.ink : COLORS.slateLight,
      border: isActive ? COLORS.crimsonBorder : isDone ? COLORS.borderStrong : COLORS.border,
      fontSize: 14,
      weight: 700,
      padX: 13,
      padY: 7,
      align: "center",
      dotColor: isActive ? COLORS.crimson : isDone ? COLORS.slate : null,
    });
  }

  // Right: Live Day Counter pill
  const dayStr = `DAY ${String(Math.max(1, Math.min(30, Math.round(dayCount)))).padStart(2, "0")} / 30`;
  const isHigh = dayCount >= 20;
  drawPill(ctx, w - 100, 76, dayStr, env, {
    bg: isHigh ? COLORS.crimsonSoft : COLORS.card,
    fg: isHigh ? COLORS.crimson : COLORS.ink,
    border: isHigh ? COLORS.crimsonBorder : COLORS.borderStrong,
    fontSize: 17,
    weight: 800,
    padX: 16,
    padY: 9,
    align: "right",
    dotColor: isHigh ? COLORS.crimson : COLORS.amber,
  });

  ctx.restore();
}

// Draw a sleek credit card vector graphic
export function drawCreditCard(ctx, x, y, w, h, env, opts = {}) {
  const { accent = COLORS.indigo, amount = "$10.00" } = opts;
  ctx.save();
  drawCard(ctx, x, y, w, h, {
    radius: 18,
    fill: "#161925",
    border: "rgba(255,255,255,0.12)",
    borderWidth: 1.5,
    elevation: 1.1,
  });

  // Subtle diagonal sheen
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 18);
  ctx.clip();
  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  grad.addColorStop(0, "rgba(91, 75, 255, 0.34)");
  grad.addColorStop(0.55, "rgba(91, 75, 255, 0.04)");
  grad.addColorStop(1, "rgba(16, 185, 129, 0.14)");
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  ctx.restore();

  // EMV chip
  roundRectPath(ctx, x + 22, y + 26, 40, 30, 6);
  ctx.fillStyle = "#E2C07D";
  ctx.fill();
  ctx.strokeStyle = "rgba(17,19,24,0.35)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Card number dots
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = fontSpec(600, 17, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("••••  ••••  ••••  4242", x + 22, y + h * 0.62);

  // Bottom amount badge
  ctx.fillStyle = "rgba(255,255,255,0.48)";
  ctx.font = fontSpec(600, 13, env);
  ctx.fillText("CARD PAYMENT", x + 22, y + h - 22);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = fontSpec(800, 20, env);
  ctx.textAlign = "right";
  ctx.fillText(amount, x + w - 22, y + h - 22);

  // Top-right accent dot
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(x + w - 30, y + 34, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.beginPath();
  ctx.arc(x + w - 18, y + 34, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Isometric-style stacked bank application folder
export function drawFolderStack(ctx, cx, cy, count, p, env, labels = []) {
  const t = clamp(p);
  if (t <= 0) return;

  ctx.save();
  const fw = 324;
  const fh = 166;
  const stackStepY = 28;
  const stackStepX = 9;

  for (let i = 0; i < count; i++) {
    const itemP = easeOutBack(clamp((t - i * 0.14) / 0.45), 1.15);
    if (itemP <= 0.01) continue;

    const dropY = (1 - itemP) * -70;
    const fx = cx - fw / 2 + (i - (count - 1) / 2) * stackStepX;
    const fy = cy - fh / 2 - i * stackStepY + dropY;

    ctx.save();
    ctx.globalAlpha = clamp(itemP * 1.3);

    // Folder tab
    ctx.shadowColor = "rgba(17, 19, 24, 0.11)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 9;

    ctx.fillStyle = i === count - 1 ? "#FFFFFF" : i % 2 === 0 ? "#EDF1F8" : "#E4EAF4";
    ctx.strokeStyle = i === count - 1 ? COLORS.borderStrong : "#CBD5E1";
    ctx.lineWidth = 1.75;

    // Tab shape + folder body
    ctx.beginPath();
    ctx.moveTo(fx + 14, fy - 20);
    ctx.lineTo(fx + 112, fy - 20);
    ctx.lineTo(fx + 128, fy);
    ctx.lineTo(fx + fw - 14, fy);
    ctx.quadraticCurveTo(fx + fw, fy, fx + fw, fy + 14);
    ctx.lineTo(fx + fw, fy + fh - 14);
    ctx.quadraticCurveTo(fx + fw, fy + fh, fx + fw - 14, fy + fh);
    ctx.lineTo(fx + 14, fy + fh);
    ctx.quadraticCurveTo(fx, fy + fh, fx, fy + fh - 14);
    ctx.lineTo(fx, fy - 6);
    ctx.quadraticCurveTo(fx, fy - 20, fx + 14, fy - 20);
    ctx.closePath();
    ctx.fill();

    ctx.shadowColor = "transparent";
    ctx.stroke();

    // Inner document sheet peeking out
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.1;
    roundRectPath(ctx, fx + 14, fy + 14, fw - 28, fh - 28, 8);
    ctx.fill();
    ctx.stroke();

    // Label on folder (cleanly separated from bottom-right status badge)
    const lbl = labels[i] || `FORM 10${i + 1}`;
    ctx.fillStyle = i === count - 1 ? COLORS.ink : COLORS.slate;
    ctx.font = fontSpec(800, 15, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(lbl, fx + 26, fy + 38);

    // Form skeleton lines
    ctx.fillStyle = COLORS.bgSubtle;
    roundRectPath(ctx, fx + 26, fy + 60, fw - 72, 10, 5);
    ctx.fill();
    roundRectPath(ctx, fx + 26, fy + 80, fw - 110, 10, 5);
    ctx.fill();
    roundRectPath(ctx, fx + 26, fy + 100, fw - 140, 10, 5);
    ctx.fill();

    // Crimson pending badge cleanly in bottom-right of top folder (zero text overlap)
    if (i === count - 1) {
      drawPill(ctx, fx + fw - 26, fy + fh - 38, "REQUIRED", env, {
        bg: COLORS.crimsonSoft,
        fg: COLORS.crimson,
        border: COLORS.crimsonBorder,
        fontSize: 11,
        weight: 800,
        padX: 10,
        padY: 4,
        align: "right",
        dotColor: COLORS.crimson,
      });
    }

    ctx.restore();
  }
  ctx.restore();
}

// Heavy rubber stamp ("UNDERWRITING", "PENDING", "STALLED")
export function drawRubberStamp(ctx, cx, cy, text, p, env, opts = {}) {
  const t = clamp(p);
  if (t <= 0) return;
  const { color = COLORS.crimson, angle = -0.14, fontSize = 24 } = opts;

  const slam = easeOutBack(t, 1.4);
  const scale = lerp(1.9, 1.0, slam);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.globalAlpha = clamp(t * 2.5);

  ctx.font = fontSpec(900, fontSize, env);
  const tw = ctx.measureText(text).width;
  const bw = tw + 36;
  const bh = fontSize + 24;

  // Translucent stamp backdrop
  roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 10);
  ctx.fillStyle = "rgba(255, 241, 242, 0.92)";
  ctx.fill();

  // Double border stamp frame
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  roundRectPath(ctx, -bw / 2 + 5, -bh / 2 + 5, bw - 10, bh - 10, 6);
  ctx.lineWidth = 1.25;
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 1);

  ctx.restore();
}

// Chattering fax-line waveform card
export function drawFaxWaveform(ctx, x, y, w, h, time, activeP, env) {
  ctx.save();
  drawCard(ctx, x, y, w, h, {
    radius: 20,
    fill: COLORS.card,
    border: activeP > 0.1 ? COLORS.crimsonBorder : COLORS.border,
    borderWidth: 1.8,
    elevation: 1.1,
  });

  // Header bar
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(700, 18, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("FAX TRANSMISSION LINE", x + 24, y + 32);

  drawPill(ctx, x + w - 22, y + 32, activeP > 0.15 ? "9600 BPS · SENDING" : "IDLE", env, {
    bg: activeP > 0.15 ? COLORS.crimsonSoft : COLORS.bgSubtle,
    fg: activeP > 0.15 ? COLORS.crimson : COLORS.slate,
    border: activeP > 0.15 ? COLORS.crimsonBorder : COLORS.border,
    fontSize: 12,
    weight: 800,
    padX: 11,
    padY: 5,
    align: "right",
    dotColor: activeP > 0.15 ? COLORS.crimson : null,
  });

  // Waveform well
  const wx = x + 22;
  const wy = y + 60;
  const ww = w - 44;
  const wh = h - 84;
  roundRectPath(ctx, wx, wy, ww, wh, 12);
  ctx.fillStyle = "#111318";
  ctx.fill();

  // Faint oscilloscope grid
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(wx, wy + wh / 2);
  ctx.lineTo(wx + ww, wy + wh / 2);
  for (let gx = wx + 40; gx < wx + ww; gx += 40) {
    ctx.moveTo(gx, wy + 8);
    ctx.lineTo(gx, wy + wh - 8);
  }
  ctx.stroke();

  // Chattering analog carrier waveform (deterministic pseudo-fax modulation)
  ctx.save();
  roundRectPath(ctx, wx, wy, ww, wh, 12);
  ctx.clip();

  const amp = wh * 0.36 * clamp(activeP);
  const midY = wy + wh / 2;
  ctx.strokeStyle = "#FB7185";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  const samples = 90;
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const px = wx + u * ww;
    const envWin = Math.sin(u * Math.PI);
    const carrier =
      Math.sin(u * 52 + time * 26) * 0.52 +
      Math.sin(u * 118 - time * 41) * 0.28 +
      Math.cos(u * 23 + time * 14) * 0.2;
    // Burst gating like real fax handshake tones
    const burst = Math.sin(u * 14 + time * 7) > -0.35 ? 1 : 0.25;
    const py = midY + carrier * amp * envWin * burst;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Secondary indigo harmonic echo
  ctx.strokeStyle = "rgba(91, 75, 255, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const px = wx + u * ww;
    const envWin = Math.sin(u * Math.PI);
    const carrier = Math.sin(u * 38 - time * 19) * 0.65 + Math.cos(u * 77 + time * 29) * 0.35;
    const py = midY + carrier * amp * 0.55 * envWin;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}

// Contract card with animated cursive ink signature
export function drawContractCard(ctx, x, y, w, h, signP, scanP, env) {
  ctx.save();
  drawCard(ctx, x, y, w, h, {
    radius: 20,
    fill: COLORS.card,
    border: COLORS.border,
    borderWidth: 1.6,
    elevation: 1.05,
  });

  // Top document header
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(800, 19, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("MERCHANT AGREEMENT", x + 26, y + 36);

  ctx.fillStyle = COLORS.slateLight;
  ctx.font = fontSpec(600, 13, env);
  ctx.fillText("PAGE 14 OF 28 · WET SIGNATURE REQUIRED", x + 26, y + 60);

  // Skeleton paragraphs
  const lines = [0.92, 0.85, 0.96, 0.64, 0.9, 0.78];
  ctx.fillStyle = COLORS.bgSubtle;
  for (let i = 0; i < lines.length; i++) {
    const ly = y + 88 + i * 20;
    roundRectPath(ctx, x + 26, ly, (w - 52) * lines[i], 9, 4.5);
    ctx.fill();
  }

  // Signature box
  const sbx = x + 26;
  const sby = y + h - 98;
  const sbw = w - 52;
  const sbh = 68;
  roundRectPath(ctx, sbx, sby, sbw, sbh, 12);
  ctx.fillStyle = COLORS.bg;
  ctx.fill();
  ctx.strokeStyle = COLORS.borderStrong;
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Signature baseline
  ctx.strokeStyle = COLORS.borderStrong;
  ctx.beginPath();
  ctx.moveTo(sbx + 18, sby + sbh - 18);
  ctx.lineTo(sbx + sbw - 18, sby + sbh - 18);
  ctx.stroke();

  ctx.fillStyle = COLORS.slateLight;
  ctx.font = fontSpec(700, 11, env);
  ctx.fillText("X", sbx + 18, sby + sbh - 28);

  // Animated signature strokes
  if (signP > 0.01) {
    const pts = [
      [0.12, 0.66], [0.18, 0.28], [0.22, 0.70], [0.29, 0.44],
      [0.34, 0.65], [0.41, 0.36], [0.47, 0.66], [0.54, 0.48],
      [0.62, 0.62], [0.71, 0.35], [0.78, 0.60], [0.88, 0.56],
    ];
    const totalSegs = pts.length - 1;
    const drawLen = clamp(signP) * totalSegs;

    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(sbx + pts[0][0] * sbw, sby + pts[0][1] * sbh);
    for (let i = 1; i < pts.length; i++) {
      if (drawLen >= i) {
        ctx.lineTo(sbx + pts[i][0] * sbw, sby + pts[i][1] * sbh);
      } else if (drawLen > i - 1) {
        const f = drawLen - (i - 1);
        const px = lerp(pts[i - 1][0], pts[i][0], f);
        const py = lerp(pts[i - 1][1], pts[i][1], f);
        ctx.lineTo(sbx + px * sbw, sby + py * sbh);
        break;
      }
    }
    ctx.stroke();
  }

  // Fax scan beam sweeping down the contract
  if (scanP > 0.01 && scanP < 0.99) {
    const beamY = y + 20 + scanP * (h - 40);
    const beamGrad = ctx.createLinearGradient(x, beamY - 24, x, beamY + 12);
    beamGrad.addColorStop(0, "rgba(225, 29, 72, 0)");
    beamGrad.addColorStop(0.75, "rgba(225, 29, 72, 0.18)");
    beamGrad.addColorStop(1, "rgba(225, 29, 72, 0)");
    ctx.fillStyle = beamGrad;
    ctx.fillRect(x + 8, beamY - 24, w - 16, 36);

    ctx.strokeStyle = COLORS.crimson;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 12, beamY);
    ctx.lineTo(x + w - 12, beamY);
    ctx.stroke();
  }

  ctx.restore();
}

// Heavy PCI-DSS Padlock Shield Card
export function drawPCIPadlockCard(ctx, cx, cy, w, h, label, sub, lockP, env) {
  const p = clamp(lockP);
  if (p <= 0.01) return;

  const s = easeOutBack(p, 1.35);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.globalAlpha = clamp(p * 1.5);

  drawCard(ctx, -w / 2, -h / 2, w, h, {
    radius: 18,
    fill: COLORS.card,
    border: COLORS.crimsonBorder,
    borderWidth: 1.8,
    elevation: 0.95,
  });

  // Padlock icon on left
  const lx = -w / 2 + 40;
  const ly = 2;
  const shackleDrop = lerp(-8, 0, easeOutCubic(clamp((p - 0.25) / 0.5)));

  ctx.strokeStyle = COLORS.crimson;
  ctx.lineWidth = 3.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(lx, ly - 10 + shackleDrop, 10, Math.PI, 0, false);
  ctx.lineTo(lx + 10, ly - 2 + shackleDrop);
  ctx.moveTo(lx - 10, ly - 10 + shackleDrop);
  ctx.lineTo(lx - 10, ly - 2);
  ctx.stroke();

  roundRectPath(ctx, lx - 15, ly - 3, 30, 24, 6);
  ctx.fillStyle = COLORS.crimsonSoft;
  ctx.fill();
  ctx.strokeStyle = COLORS.crimson;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Keyhole dot
  ctx.fillStyle = COLORS.crimson;
  ctx.beginPath();
  ctx.arc(lx, ly + 8, 3, 0, Math.PI * 2);
  ctx.fill();

  // Labels
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(800, 17, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(label, -w / 2 + 72, -10);

  ctx.fillStyle = COLORS.slate;
  ctx.font = fontSpec(600, 13, env);
  ctx.fillText(sub, -w / 2 + 72, 13);

  ctx.restore();
}

// 30-Day Calendar Grid locking around a stalled $10.00 Invoice Badge
export function drawThirtyDayCalendar(ctx, x, y, w, h, fillDays, lockP, time, env) {
  ctx.save();
  drawCard(ctx, x, y, w, h, {
    radius: 24,
    fill: COLORS.card,
    border: lockP > 0.2 ? COLORS.crimsonBorder : COLORS.border,
    borderWidth: 2,
    elevation: 1.2,
  });

  // Calendar top header
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(800, 24, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("30-DAY ONBOARDING WAIT", x + 32, y + 40);

  drawPill(ctx, x + w - 30, y + 40, fillDays >= 29.5 ? "1 MONTH ELAPSED" : `DAY ${Math.max(1, Math.min(30, Math.ceil(fillDays)))} OF 30`, env, {
    bg: COLORS.crimsonSoft,
    fg: COLORS.crimson,
    border: COLORS.crimsonBorder,
    fontSize: 14,
    weight: 800,
    padX: 14,
    padY: 6,
    align: "right",
    dotColor: COLORS.crimson,
  });

  // 6 columns x 5 rows = 30 days
  const cols = 6;
  const rows = 5;
  const padX = 28;
  const topY = y + 78;
  const botPad = 26;
  const gap = 10;
  const cellW = (w - padX * 2 - gap * (cols - 1)) / cols;
  const cellH = (h - (topY - y) - botPad - gap * (rows - 1)) / rows;

  const dayTags = [
    "APP", "APP", "DOCS", "TAX", "WAIT", "WAIT",
    "BANK", "REV", "FAX", "SIGN", "FAX", "FEE",
    "FEE", "WAIT", "WAIT", "API", "AUTH", "KEYS",
    "TEST", "ERR", "PCI", "SAQ", "SCAN", "LOCK",
    "AUDIT", "WAIT", "WAIT", "HOLD", "HOLD", "$10?",
  ];

  for (let i = 0; i < 30; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = x + padX + col * (cellW + gap);
    const cy = topY + row * (cellH + gap);

    const dayNum = i + 1;
    const cellFill = clamp(fillDays - i, 0, 1);
    const isFilled = cellFill > 0.05;

    roundRectPath(ctx, cx, cy, cellW, cellH, 10);
    ctx.fillStyle = isFilled
      ? dayNum === 30
        ? COLORS.crimsonSoft
        : "#F9FAFC"
      : "#FFFFFF";
    ctx.fill();
    ctx.strokeStyle = isFilled
      ? dayNum === 30
        ? COLORS.crimson
        : COLORS.borderStrong
      : COLORS.border;
    ctx.lineWidth = dayNum === 30 && isFilled ? 2 : 1.2;
    ctx.stroke();

    // Day number
    ctx.fillStyle = isFilled ? COLORS.ink : COLORS.slateLight;
    ctx.font = fontSpec(700, 14, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(String(dayNum), cx + 9, cy + 7);

    // Friction tag inside filled day
    if (isFilled) {
      ctx.save();
      ctx.globalAlpha = easeOutCubic(cellFill);
      ctx.fillStyle = dayNum === 30 ? COLORS.crimson : COLORS.slate;
      ctx.font = fontSpec(700, 11, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(dayTags[i], cx + cellW / 2, cy + cellH * 0.66);

      // Crimson cross-off diagonal bar
      if (dayNum < 30) {
        ctx.strokeStyle = "rgba(225, 29, 72, 0.24)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx + 10, cy + cellH - 10);
        ctx.lineTo(cx + cellW - 10, cy + 16);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Stalled $10.00 Invoice Badge locking over the center of the calendar
  if (lockP > 0.01) {
    const lp = easeOutBack(clamp(lockP), 1.3);
    const bw = Math.min(430, w * 0.72);
    const bh = 172;
    const bx = x + w / 2;
    const by = topY + (h - (topY - y) - botPad) / 2;

    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(lp, lp);

    // Soft scrim behind badge so it pops cleanly above calendar cells
    roundRectPath(ctx, -bw / 2 - 14, -bh / 2 - 14, bw + 28, bh + 28, 26);
    ctx.fillStyle = "rgba(248, 249, 251, 0.84)";
    ctx.fill();

    drawCard(ctx, -bw / 2, -bh / 2, bw, bh, {
      radius: 20,
      fill: "#FFFFFF",
      border: COLORS.crimson,
      borderWidth: 2.5,
      elevation: 1.5,
    });

    // Crimson locking corner brackets
    const bLen = 18;
    const ox = bw / 2 + 8;
    const oy = bh / 2 + 8;
    ctx.strokeStyle = COLORS.crimson;
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      ctx.beginPath();
      ctx.moveTo(sx * ox, sy * (oy - bLen));
      ctx.lineTo(sx * ox, sy * oy);
      ctx.lineTo(sx * (ox - bLen), sy * oy);
      ctx.stroke();
    }

    // Invoice label
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(700, 14, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("INVOICE #0001 · FIRST CUSTOMER", -bw / 2 + 24, -bh / 2 + 32);

    // Big $10.00 figure
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(900, 52, env);
    ctx.fillText("$10.00", -bw / 2 + 24, 6);

    // Pulsing STALLED status pill
    const pulse = 0.72 + 0.28 * Math.sin(time * 6.5);
    drawPill(ctx, bw / 2 - 22, 6, "STALLED", env, {
      bg: COLORS.crimsonSoft,
      fg: COLORS.crimson,
      border: COLORS.crimson,
      fontSize: 15,
      weight: 800,
      padX: 14,
      padY: 8,
      align: "right",
      dotColor: `rgba(225, 29, 72, ${pulse})`,
    });

    // Bottom lock bar
    ctx.fillStyle = COLORS.crimson;
    ctx.font = fontSpec(700, 13, env);
    ctx.textAlign = "left";
    ctx.fillText("LOCKED · AWAITING BANK & PCI CLEARANCE", -bw / 2 + 24, bh / 2 - 24);

    ctx.restore();
  }

  ctx.restore();
}

// Minimal architectural US East Coast outline with MIT & Harvard university pins (for sec04 handoff)
export function drawEastCoastMap(ctx, x, y, w, h, mapP, mitP, harvardP, time, env) {
  if (mapP <= 0.01) return;
  const mp = easeOutCubic(clamp(mapP));

  ctx.save();
  ctx.globalAlpha = mp;

  drawCard(ctx, x, y, w, h, {
    radius: 24,
    fill: COLORS.card,
    border: COLORS.border,
    borderWidth: 1.8,
    elevation: 1.15,
  });

  // Subtle map graticule inside card
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 24);
  ctx.clip();

  ctx.strokeStyle = "rgba(17, 19, 24, 0.045)";
  ctx.lineWidth = 1;
  for (let gx = x + 60; gx < x + w; gx += 60) {
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + h);
    ctx.stroke();
  }
  for (let gy = y + 60; gy < y + h; gy += 60) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }

  // Stylized US East Coast landmass polygon (Maine -> MA -> NY/NJ -> Mid-Atlantic -> Carolinas -> Florida)
  // Normalized coordinates inside [x..x+w, y..y+h]
  const coastPts = [
    [0.05, 0.06], // Inland NW corner
    [0.62, 0.06], // Northern border
    [0.78, 0.14], // Maine top
    [0.84, 0.22], // Maine coast
    [0.74, 0.30], // NH / MA North Shore
    [0.76, 0.35], // Boston / Cambridge bay
    [0.81, 0.37], // Cape Cod hook
    [0.74, 0.40], // RI / CT
    [0.67, 0.44], // Long Island / NYC
    [0.64, 0.51], // NJ coast
    [0.59, 0.56], // Delaware / Chesapeake
    [0.61, 0.62], // Virginia / Outer Banks
    [0.54, 0.70], // South Carolina
    [0.48, 0.76], // Georgia
    [0.52, 0.89], // Florida East
    [0.46, 0.94], // Florida Tip
    [0.41, 0.86], // Florida Gulf
    [0.36, 0.79], // Panhandle
    [0.05, 0.80], // Inland SW
  ];

  ctx.beginPath();
  for (let i = 0; i < coastPts.length; i++) {
    const px = x + coastPts[i][0] * w;
    const py = y + coastPts[i][1] * h;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = "#EFF2F8";
  ctx.fill();

  // Crisp East Coast shoreline stroke (from Maine to Florida)
  ctx.strokeStyle = "#94A3B8";
  ctx.lineWidth = 2.6;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 2; i <= 16; i++) {
    const px = x + coastPts[i][0] * w;
    const py = y + coastPts[i][1] * h;
    if (i === 2) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Subtle state-region guide label
  ctx.fillStyle = COLORS.slateLight;
  ctx.font = fontSpec(700, 13, env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("US EAST COAST · CAMBRIDGE, MA", x + 28, y + 36);

  // Subtle Atlantic label
  ctx.fillStyle = "rgba(138, 145, 164, 0.45)";
  ctx.font = fontSpec(600, 12, env);
  ctx.textAlign = "right";
  ctx.fillText("ATLANTIC", x + w - 28, y + h - 30);

  ctx.restore();

  // University Pins: MIT & Harvard (Cambridge / Boston, MA)
  const mitX = x + w * 0.735;
  const mitY = y + h * 0.365;
  const harvardX = x + w * 0.675;
  const harvardY = y + h * 0.325;

  // Connecting micro-arc between MIT & Harvard once both drop
  if (mitP > 0.3 && harvardP > 0.3) {
    ctx.save();
    ctx.globalAlpha = clamp(Math.min(mitP, harvardP)) * 0.7;
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(harvardX, harvardY);
    ctx.lineTo(mitX, mitY);
    ctx.stroke();
    ctx.restore();
  }

  drawUniversityPin(ctx, harvardX, harvardY, "HARVARD", harvardP, time, env, {
    labelDir: "left",
  });
  drawUniversityPin(ctx, mitX, mitY, "MIT", mitP, time + 0.6, env, {
    labelDir: "right",
  });

  ctx.restore();
}

function drawUniversityPin(ctx, cx, cy, label, p, time, env, opts = {}) {
  const t = clamp(p);
  if (t <= 0.01) return;
  const { labelDir = "right" } = opts;

  const dropY = lerp(-85, 0, easeSpring(t, 5.5, 10.5));
  const alpha = clamp(t * 2.4);

  ctx.save();
  ctx.globalAlpha = alpha;

  // Expanding radar pulse ring on ground once landed
  if (t > 0.45) {
    const ringCycle = (time * 0.85) % 1;
    const ringR = 10 + ringCycle * 34;
    ctx.strokeStyle = `rgba(91, 75, 255, ${(1 - ringCycle) * 0.55})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Ground shadow ellipse
  ctx.fillStyle = "rgba(91, 75, 255, 0.22)";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 2, 10 * clamp(t), 4 * clamp(t), 0, 0, Math.PI * 2);
  ctx.fill();

  // Pin teardrop body
  const py = cy + dropY;
  ctx.save();
  ctx.translate(cx, py);
  ctx.fillStyle = COLORS.indigo;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-15, -18, -17, -34, 0, -34);
  ctx.bezierCurveTo(17, -34, 15, -18, 0, 0);
  ctx.closePath();
  ctx.fill();

  // Inner white dot
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(0, -22, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Crisp label pill beside pin
  const pillX = labelDir === "right" ? cx + 22 : cx - 22;
  drawPill(ctx, pillX, py - 22, label, env, {
    bg: "#FFFFFF",
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 18,
    weight: 800,
    padX: 15,
    padY: 7,
    align: labelDir === "right" ? "left" : "right",
    dotColor: COLORS.indigo,
  });

  ctx.restore();
}

// Helper for animated dashed routing wire with moving packet dot
export function drawRoutingWire(ctx, points, drawP, packetT, opts = {}) {
  const {
    color = COLORS.borderStrong,
    activeColor = COLORS.crimson,
    lineWidth = 3,
    dashed = false,
    showPacket = false,
  } = opts;
  if (drawP <= 0.01 || points.length < 2) return;

  // Compute segment lengths
  const segs = [];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i][0] - points[i - 1][0];
    const dy = points[i][1] - points[i - 1][1];
    const len = Math.hypot(dx, dy);
    segs.push({ x0: points[i - 1][0], y0: points[i - 1][1], x1: points[i][0], y1: points[i][1], len });
    total += len;
  }

  const targetLen = total * clamp(drawP);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (dashed) ctx.setLineDash([8, 7]);

  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  let acc = 0;
  for (const s of segs) {
    if (acc + s.len <= targetLen) {
      ctx.lineTo(s.x1, s.y1);
      acc += s.len;
    } else {
      const f = (targetLen - acc) / (s.len || 1);
      ctx.lineTo(lerp(s.x0, s.x1, f), lerp(s.y0, s.y1, f));
      break;
    }
  }
  ctx.stroke();

  if (showPacket && drawP > 0.4) {
    const pDist = ((packetT % 1) + 1) % 1 * targetLen;
    let pAcc = 0;
    let px = points[0][0];
    let py = points[0][1];
    for (const s of segs) {
      if (pAcc + s.len >= pDist) {
        const f = (pDist - pAcc) / (s.len || 1);
        px = lerp(s.x0, s.x1, f);
        py = lerp(s.y0, s.y1, f);
        break;
      }
      pAcc += s.len;
    }
    ctx.setLineDash([]);
    ctx.fillStyle = activeColor;
    ctx.beginPath();
    ctx.arc(px, py, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(px, py, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
