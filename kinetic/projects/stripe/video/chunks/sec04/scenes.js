// Scene renderers for sec04 (Patrick & John Collison -> Auctomatic -> Berkeley -> /dev/payments -> Code Editor)
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutBack,
  easeOutExpo,
  prog,
} from "/shared/ease.js";
import {
  roundRectPath,
  drawCard,
  drawPill,
  drawCheckmark,
  drawPayPalMark,
  drawBankIcon,
} from "/shared/ui.js";
import {
  drawPortraitFrame,
  drawEastCoastOutline,
  drawMapPin,
  drawSuitIcon,
  drawCodeIcon,
  drawConnectorPath,
  drawTerminalWindow,
} from "./drawHelpers.js";

// ============================================================================
// SCENE 1 & 2 (0.00s – 16.50s):
// East Coast Pins -> Collison Portrait Cards (MIT & Harvard) -> Auctomatic $5M Exit & Fast Cloud Ship
// ============================================================================
export function drawFoundersAndAuctomatic(ctx, t, env, imgs) {
  const w = env.width;
  const h = env.height;
  const exitToBerkeley = prog(t, 15.85, 0.85, easeInOutCubic);
  if (exitToBerkeley >= 1) return;

  ctx.save();
  // Smooth camera glide off to the left/up as Berkeley map enters
  if (exitToBerkeley > 0) {
    ctx.translate(-exitToBerkeley * 420, -exitToBerkeley * 120);
    ctx.globalAlpha = 1 - exitToBerkeley;
  }

  // --- Opening continuity from sec03 (0.00s – 0.65s):
  // Brief retreating ghost of the stalled 30-day / $10 badge on the far left
  const sec03Exit = prog(t, 0.05, 0.65, easeOutCubic);
  if (sec03Exit < 1) {
    ctx.save();
    ctx.globalAlpha = (1 - sec03Exit) * 0.85;
    ctx.translate(-sec03Exit * 260, 0);
    drawCard(ctx, 130, 390, 340, 220, {
      radius: 18,
      fill: COLORS.card,
      border: COLORS.crimsonBorder,
      borderWidth: 1.8,
      elevation: 0.7,
    });
    drawPill(ctx, 158, 434, "30 DAYS · STALLED", env, {
      bg: COLORS.crimsonSoft,
      fg: COLORS.crimson,
      border: COLORS.crimsonBorder,
      fontSize: 15,
      weight: 700,
    });
    ctx.font = fontSpec(800, 52, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("$10.00", 158, 514);
    ctx.font = fontSpec(500, 18, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("Pending merchant approval", 158, 566);
    ctx.restore();
  }

  // --- East Coast Map Outline & Initial Pins (visible at t=0, stays softly behind cards, fades out for Auctomatic)
  const mapFadeOut = prog(t, 7.85, 0.9, easeOutCubic);
  const mapAlpha = (1 - mapFadeOut) * 0.95;
  const mapShiftX = lerp(0, -40, prog(t, 0.2, 1.2, easeOutCubic));
  if (mapAlpha > 0.01) {
    drawEastCoastOutline(ctx, w * 0.52 + mapShiftX, h * 0.52, 1.65, mapAlpha);
  }

  // Pin expansion timing: pins visible right at t=0, expand into cards starting at 0.22s
  const expandP = prog(t, 0.22, 0.95, easeOutExpo);
  // Shift cards upward into compact founder header chips when Auctomatic arrives at 7.92s
  const auctShift = prog(t, 7.90, 0.95, easeInOutCubic);

  // Pin origins (Boston/Cambridge area on the East Coast outline)
  const pPinX = w * 0.56;
  const pPinY = h * 0.44;
  const jPinX = w * 0.65;
  const jPinY = h * 0.50;

  // Draw pins before they finish expanding into cards
  if (expandP < 0.85) {
    const pinAlpha = 1 - prog(t, 0.45, 0.45, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = pinAlpha;
    drawMapPin(ctx, pPinX, pPinY, lerp(1.15, 0.7, expandP), COLORS.indigo, t * 1.4, "MIT", env);
    drawMapPin(ctx, jPinX, jPinY, lerp(1.15, 0.7, expandP), COLORS.indigo, t * 1.4 + 0.5, "HARVARD", env);
    ctx.restore();
  }

  // --- Patrick & John Portrait Cards ---
  // In Scene 1 (expandP=1, auctShift=0): large side-by-side portrait cards
  // In Scene 2 (auctShift=1): compact sleek founder chips at top-center
  const cardW = lerp(420, 340, auctShift);
  const cardH = lerp(520, 124, auctShift);
  const gap = lerp(110, 64, auctShift);

  const pTargetX = w * 0.5 - gap * 0.5 - cardW;
  const jTargetX = w * 0.5 + gap * 0.5;
  const targetY = lerp(265, 118, auctShift);

  const pX = lerp(pPinX - cardW * 0.5, pTargetX, expandP);
  const pY = lerp(pPinY - cardH * 0.5, targetY, expandP);
  const jX = lerp(jPinX - cardW * 0.5, jTargetX, expandP);
  const jY = lerp(jPinY - cardH * 0.5, targetY, expandP);

  // MIT & Harvard highlight beats
  const mitPop = prog(t, 5.72, 0.48, easeOutBack);
  const harvardPop = prog(t, 6.77, 0.48, easeOutBack);
  const mitActive = prog(t, 5.72, 0.35) * (1 - prog(t, 7.85, 0.5));
  const harvardActive = prog(t, 6.77, 0.35) * (1 - prog(t, 7.85, 0.5));

  // Subtle top eyebrow for Scene 1
  const headerA = prog(t, 0.45, 0.5) * (1 - prog(t, 7.8, 0.45));
  if (headerA > 0.01) {
    ctx.save();
    ctx.globalAlpha = headerA;
    drawPill(ctx, w * 0.5, 162, "CAMBRIDGE, MA · 2009", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 18,
      weight: 700,
      dotColor: COLORS.indigo,
      align: "center",
    });
    ctx.restore();
  }

  // Helper to draw each Collison founder card (morphing smoothly from full portrait card -> compact chip)
  const drawFounderCard = (x, y, name, uniLabel, uniColor, img, focal, activeAmt, badgePop, initials) => {
    if (expandP <= 0.04) return;
    ctx.save();
    const scale = lerp(0.18, 1.0, expandP);
    const liftY = -activeAmt * 12;
    ctx.translate(x + cardW * 0.5, y + cardH * 0.5 + liftY);
    ctx.scale(scale, scale);
    ctx.globalAlpha = clamp(expandP * 1.4);

    drawCard(ctx, -cardW * 0.5, -cardH * 0.5, cardW, cardH, {
      radius: lerp(24, 18, auctShift),
      fill: COLORS.card,
      border: activeAmt > 0.2 ? COLORS.indigo : COLORS.border,
      borderWidth: activeAmt > 0.2 ? 2.5 : 1.5,
      elevation: 1 + activeAmt * 0.45,
      accentGlow: activeAmt > 0.2,
    });

    // Portrait frame morphs from large vertical portrait to compact left avatar
    const pad = lerp(22, 16, auctShift);
    const imgW = lerp(cardW - pad * 2, 92, auctShift);
    const imgH = lerp(330, 92, auctShift);
    const imgX = -cardW * 0.5 + pad;
    const imgY = -cardH * 0.5 + pad;

    drawPortraitFrame(ctx, img, imgX, imgY, imgW, imgH, lerp(16, 14, auctShift), {
      focalX: focal.x,
      focalY: focal.y,
      zoom: focal.zoom,
      borderColor: activeAmt > 0.2 ? COLORS.indigoBorder : COLORS.border,
      borderWidth: 1.5,
      fallbackInitials: initials,
      env,
    });

    // Name text
    const nameX = lerp(-cardW * 0.5 + pad, imgX + imgW + 18, auctShift);
    const nameY = lerp(-cardH * 0.5 + pad + imgH + 38, -14, auctShift);
    ctx.font = fontSpec(800, Math.round(lerp(36, 24, auctShift)), env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(name, nameX, nameY);

    // Subtitle / University badge
    if (badgePop > 0.01) {
      ctx.save();
      const bx = lerp(-cardW * 0.5 + pad, imgX + imgW + 18, auctShift);
      const by = lerp(-cardH * 0.5 + pad + imgH + 92, 24, auctShift);
      ctx.translate(bx, by);
      const bs = lerp(0.7, 1, clamp(badgePop));
      ctx.scale(bs, bs);
      ctx.globalAlpha = clamp(badgePop);
      drawPill(ctx, 0, 0, uniLabel, env, {
        bg: uniColor.bg,
        fg: uniColor.fg,
        border: uniColor.border,
        fontSize: Math.round(lerp(22, 16, auctShift)),
        weight: 800,
        padX: lerp(18, 12, auctShift),
        padY: lerp(8, 5, auctShift),
        dotColor: uniColor.fg,
        align: "left",
      });
      ctx.restore();
    } else if (auctShift < 0.3) {
      ctx.font = fontSpec(600, 21, env);
      ctx.fillStyle = COLORS.slate;
      ctx.fillText("Co-founder", nameX, nameY + 44);
    }

    ctx.restore();
  };

  drawFounderCard(
    pX, pY,
    "Patrick Collison",
    "MIT",
    { bg: COLORS.indigoSoft, fg: COLORS.indigo, border: COLORS.indigoBorder },
    imgs.patrick,
    { x: 0.48, y: 0.35, zoom: 1.15 },
    mitActive,
    mitPop,
    "PC"
  );

  drawFounderCard(
    jX, jY,
    "John Collison",
    "HARVARD",
    { bg: COLORS.crimsonSoft, fg: COLORS.crimson, border: COLORS.crimsonBorder },
    imgs.john,
    { x: 0.785, y: 0.48, zoom: 2.95 },
    harvardActive,
    harvardPop,
    "JC"
  );

  // Brief friction badge between cards at "ran into that exact problem" (2.1s - 4.4s)
  const probIn = prog(t, 2.15, 0.38, easeOutBack);
  const probOut = prog(t, 4.10, 0.42, easeOutCubic);
  const probA = clamp(probIn) * (1 - probOut);
  if (probA > 0.01) {
    ctx.save();
    ctx.globalAlpha = probA;
    ctx.translate(w * 0.5, 495);
    const s = lerp(0.85, 1, clamp(probIn));
    ctx.scale(s, s);
    drawCard(ctx, -110, -48, 220, 96, {
      radius: 16,
      fill: COLORS.crimsonSoft,
      border: COLORS.crimson,
      borderWidth: 2,
      elevation: 0.9,
    });
    ctx.font = fontSpec(800, 22, env);
    ctx.fillStyle = COLORS.crimson;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("30-DAY WALL", 0, -10);
    ctx.font = fontSpec(600, 16, env);
    ctx.fillStyle = COLORS.ink;
    ctx.fillText("$10 blocked", 0, 18);
    ctx.restore();
  }

  // --- SCENE 2: Auctomatic $5M Exit Card & Cloud Shipping Velocity (8.20s – 16.0s) ---
  if (t >= 8.15) {
    const connP = prog(t, 8.35, 0.65, easeOutCubic);
    const cardIn = prog(t, 9.60, 0.55, easeOutBack);
    const cloudShift = prog(t, 13.45, 0.70, easeInOutCubic);

    // Connector lines from Patrick & John compact chips down to Auctomatic card
    const auctCenterX = lerp(w * 0.5, w * 0.35, cloudShift);
    const auctY = 350;
    const leftChipBotX = w * 0.5 - 64 * 0.5 - 340 * 0.5;
    const rightChipBotX = w * 0.5 + 64 * 0.5 + 340 * 0.5;
    const chipBotY = 118 + 124;

    drawConnectorPath(ctx, [
      [leftChipBotX, chipBotY],
      [leftChipBotX, chipBotY + 46],
      [auctCenterX, chipBotY + 46],
      [auctCenterX, auctY],
    ], connP, { color: COLORS.indigoBorder, width: 2.5, glow: false });

    drawConnectorPath(ctx, [
      [rightChipBotX, chipBotY],
      [rightChipBotX, chipBotY + 46],
      [auctCenterX, chipBotY + 46],
      [auctCenterX, auctY],
    ], connP, { color: COLORS.indigoBorder, width: 2.5, glow: false });

    // Auctomatic Acquisition Card
    if (cardIn > 0.01) {
      const aw = 560;
      const ah = 360;
      const ax = auctCenterX - aw * 0.5;
      const ay = auctY;

      ctx.save();
      ctx.translate(ax + aw * 0.5, ay + ah * 0.5);
      const s = lerp(0.82, 1, clamp(cardIn));
      ctx.scale(s, s);
      ctx.globalAlpha = clamp(cardIn);

      drawCard(ctx, -aw * 0.5, -ah * 0.5, aw, ah, {
        radius: 26,
        fill: COLORS.card,
        border: t >= 12.0 ? COLORS.emeraldBorder : COLORS.border,
        borderWidth: t >= 12.0 ? 2.5 : 1.5,
        elevation: 1.25,
      });

      // Top eyebrow pill
      drawPill(ctx, -aw * 0.5 + 32, -ah * 0.5 + 46, "EARLIER STARTUP · 2008", env, {
        bg: COLORS.bgSubtle,
        fg: COLORS.slate,
        border: COLORS.border,
        fontSize: 16,
        weight: 700,
      });

      // Auctomatic Title
      ctx.font = fontSpec(800, 46, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Auctomatic", -aw * 0.5 + 32, -ah * 0.5 + 112);

      // Sold badge + $5,000,000 count-up
      const saleP = prog(t, 11.95, 0.72, easeOutExpo);
      if (saleP > 0.01) {
        const badgeY = -ah * 0.5 + 178;
        roundRectPath(ctx, -aw * 0.5 + 32, badgeY, aw - 64, 142, 18);
        ctx.fillStyle = COLORS.emeraldSoft;
        ctx.fill();
        ctx.strokeStyle = COLORS.emeraldBorder;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Checkmark
        drawCheckmark(ctx, -aw * 0.5 + 88, badgeY + 71, 28, prog(t, 12.15, 0.55));

        // Animated $5M number
        const val = (saleP * 5).toFixed(saleP >= 0.99 ? 0 : 1);
        ctx.font = fontSpec(800, 62, env);
        ctx.fillStyle = COLORS.emerald;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(`$${val}M`, -aw * 0.5 + 136, badgeY + 56);

        ctx.font = fontSpec(700, 20, env);
        ctx.fillStyle = COLORS.ink;
        ctx.fillText("ACQUISITION EXIT", -aw * 0.5 + 138, badgeY + 106);
      }

      ctx.restore();
    }

    // Cloud Software Ship Speed Card (slides in on right at 13.52s)
    const cloudIn = prog(t, 13.55, 0.60, easeOutCubic);
    if (cloudIn > 0.01) {
      const cw = 480;
      const ch = 360;
      const cx = lerp(w * 0.78, w * 0.55, cloudIn);
      const cy = auctY;

      ctx.save();
      ctx.globalAlpha = cloudIn;
      drawCard(ctx, cx, cy, cw, ch, {
        radius: 26,
        fill: COLORS.card,
        border: COLORS.indigoBorder,
        borderWidth: 2,
        elevation: 1.15,
        accentGlow: true,
      });

      drawPill(ctx, cx + 32, cy + 46, "CLOUD SOFTWARE", env, {
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 16,
        weight: 700,
        dotColor: COLORS.indigo,
      });

      // Fast 3-stage pipeline: BUILD -> DEPLOY -> LIVE
      const stages = ["BUILD", "DEPLOY", "LIVE"];
      const pipeP = prog(t, 14.15, 1.35, easeOutCubic);
      const sy = cy + 148;
      for (let i = 0; i < 3; i++) {
        const sx = cx + 82 + i * 158;
        const done = pipeP >= i * 0.36;
        if (i < 2) {
          const segP = clamp((pipeP - i * 0.36) / 0.34);
          ctx.strokeStyle = COLORS.border;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(sx + 32, sy);
          ctx.lineTo(sx + 126, sy);
          ctx.stroke();

          if (segP > 0) {
            ctx.strokeStyle = COLORS.indigo;
            ctx.beginPath();
            ctx.moveTo(sx + 32, sy);
            ctx.lineTo(sx + 32 + 94 * segP, sy);
            ctx.stroke();
          }
        }

        ctx.fillStyle = done ? COLORS.indigo : COLORS.bgSubtle;
        ctx.beginPath();
        ctx.arc(sx, sy, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = done ? COLORS.indigo : COLORS.borderStrong;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.font = fontSpec(800, 18, env);
        ctx.fillStyle = done ? "#FFFFFF" : COLORS.slate;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(i + 1), sx, sy + 1);

        ctx.font = fontSpec(700, 16, env);
        ctx.fillStyle = done ? COLORS.ink : COLORS.slateLight;
        ctx.fillText(stages[i], sx, sy + 50);
      }

      // Contrast metric at bottom: SECONDS vs 30 DAYS
      const metricP = prog(t, 14.85, 0.45, easeOutCubic);
      ctx.globalAlpha = cloudIn * metricP;
      roundRectPath(ctx, cx + 32, cy + 244, cw - 64, 82, 16);
      ctx.fillStyle = COLORS.bgSubtle;
      ctx.fill();

      ctx.font = fontSpec(800, 32, env);
      ctx.fillStyle = COLORS.indigo;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("SECONDS", cx + 56, cy + 285);

      ctx.font = fontSpec(600, 22, env);
      ctx.fillStyle = COLORS.slateLight;
      ctx.textAlign = "right";
      ctx.fillText("30 DAYS", cx + cw - 56, cy + 285);
      // Crisp crimson strikethrough across "30 DAYS"
      const strikeW = ctx.measureText("30 DAYS").width;
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx + cw - 56 - strikeW - 4, cy + 285);
      ctx.lineTo(cx + cw - 56 + 4, cy + 285);
      ctx.stroke();

      ctx.restore();
    }
  }

  ctx.restore();
}

// ============================================================================
// SCENE 3 (16.10s – 27.40s):
// Berkeley Street-Walk Path (Late 2009) -> Morphs into Dark-Ink /dev/payments Terminal
// ============================================================================
export function drawBerkeleyWalk(ctx, t, env) {
  const enterP = prog(t, 16.05, 0.80, easeOutCubic);
  const fadeOut = prog(t, 26.85, 0.75, easeInOutCubic);
  if (enterP <= 0.01 || fadeOut >= 1) return;

  const w = env.width;
  const h = env.height;
  const alpha = enterP * (1 - fadeOut);

  ctx.save();
  ctx.globalAlpha = alpha;

  // Map slides slightly as camera settles on Berkeley
  const mapPanX = lerp(180, 0, enterP) - prog(t, 20.0, 1.2, easeInOutCubic) * 90;
  ctx.translate(mapPanX, 0);

  // Subtle Berkeley city blocks
  ctx.fillStyle = "rgba(226, 232, 240, 0.42)";
  ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
  ctx.lineWidth = 1.5;

  const blockCols = [160, 440, 740, 1060, 1380];
  const blockRows = [180, 420, 680];
  for (const bx of blockCols) {
    for (const by of blockRows) {
      roundRectPath(ctx, bx, by, 230, 185, 14);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Street labels
  ctx.font = fontSpec(700, 15, env);
  ctx.fillStyle = COLORS.slateLight;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("BANCROFT WAY", 175, 392);
  ctx.fillText("TELEGRAPH AVE", 755, 652);

  // Top-left Berkeley location pill
  drawPill(ctx, 160, 126, "BERKELEY, CA · LATE 2009", env, {
    bg: COLORS.card,
    fg: COLORS.ink,
    border: COLORS.borderStrong,
    fontSize: 18,
    weight: 700,
    dotColor: COLORS.indigo,
  });

  // Startup Event origin pin
  const originX = 395;
  const originY = 640;
  drawMapPin(ctx, originX, originY, prog(t, 16.4, 0.45, easeOutBack), COLORS.slate, t * 0.9, "STARTUP EVENT", env);

  // Walking path from Startup Event along Berkeley streets toward the terminal center
  const walkPath = [
    [originX, originY],
    [395, 392],
    [710, 392],
    [710, 520],
    [980, 520],
  ];
  const walkP = prog(t, 16.55, 3.35, easeInOutCubic);
  const headPt = drawConnectorPath(ctx, walkPath, walkP, {
    color: COLORS.indigo,
    width: 6,
    dash: [14, 10],
    glow: true,
  });

  // Two walking dots (Patrick & John) gliding along the Berkeley path
  if (headPt && walkP > 0.02 && t < 21.0) {
    const walkerFade = 1 - prog(t, 20.1, 0.7);
    ctx.save();
    ctx.globalAlpha = alpha * walkerFade;
    const bob = Math.sin(t * 11) * 3;
    for (const [dx, dy, tag] of [[-16, -12 + bob, "P"], [16, 12 - bob, "J"]]) {
      ctx.fillStyle = COLORS.indigo;
      ctx.beginPath();
      ctx.arc(headPt[0] + dx, headPt[1] + dy, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.font = fontSpec(800, 14, env);
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tag, headPt[0] + dx, headPt[1] + dy + 1);
    }
    ctx.restore();
  }

  ctx.restore();
}

// ============================================================================
// SCENE 4 (27.00s – 34.20s):
// Legacy Corporate Finance Officer Sales Org Chart (Left Half)
// ============================================================================
export function drawCorporateOrgChart(ctx, t, env) {
  const enterP = prog(t, 27.10, 0.72, easeOutCubic);
  const exitP = prog(t, 33.30, 0.78, easeInOutCubic);
  if (enterP <= 0.01 || exitP >= 1) return;

  ctx.save();
  const slideX = lerp(-260, 0, enterP) - exitP * 380;
  ctx.translate(slideX, 0);
  ctx.globalAlpha = enterP * (1 - exitP);

  // Container card on left half
  const ox = 100;
  const oy = 148;
  const ow = 810;
  const oh = 780;

  drawCard(ctx, ox, oy, ow, oh, {
    radius: 26,
    fill: "#F3F4F7",
    border: COLORS.borderStrong,
    borderWidth: 1.8,
    elevation: 0.7,
  });

  // Eyebrow pill
  drawPill(ctx, ox + 36, oy + 48, "LEGACY PAYMENT PROCESSORS", env, {
    bg: "#E2E8F0",
    fg: COLORS.slate,
    border: COLORS.borderStrong,
    fontSize: 16,
    weight: 800,
  });

  // Top node: CFO / Corporate Finance Officer
  const cfoX = ox + ow * 0.5;
  const cfoY = oy + 185;
  const cfoPop = prog(t, 28.60, 0.55, easeOutBack);

  // Org chart lines connecting CFO -> Middle Tier
  const midY = oy + 415;
  const midXs = [ox + 165, ox + ow * 0.5, ox + ow - 165];
  const lineP = prog(t, 28.90, 0.60, easeOutCubic);

  ctx.strokeStyle = COLORS.borderStrong;
  ctx.lineWidth = 2.5;
  if (lineP > 0.01) {
    ctx.beginPath();
    ctx.moveTo(cfoX, cfoY + 62);
    ctx.lineTo(cfoX, lerp(cfoY + 62, cfoY + 120, lineP));
    ctx.stroke();

    if (lineP > 0.35) {
      const sp = clamp((lineP - 0.35) / 0.65);
      ctx.beginPath();
      ctx.moveTo(lerp(cfoX, midXs[0], sp), cfoY + 120);
      ctx.lineTo(lerp(cfoX, midXs[2], sp), cfoY + 120);
      ctx.stroke();
      for (const mx of midXs) {
        ctx.beginPath();
        ctx.moveTo(mx, cfoY + 120);
        ctx.lineTo(mx, lerp(cfoY + 120, midY - 46, sp));
        ctx.stroke();
      }
    }
  }

  // CFO Hero Node
  ctx.save();
  ctx.translate(cfoX, cfoY);
  const cs = lerp(0.88, 1, clamp(cfoPop));
  ctx.scale(cs, cs);
  drawCard(ctx, -185, -62, 370, 124, {
    radius: 18,
    fill: "#FFFFFF",
    border: COLORS.slate,
    borderWidth: 2,
    elevation: 0.85,
  });
  drawSuitIcon(ctx, -124, 0, 56, COLORS.slate);
  ctx.font = fontSpec(800, 28, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Finance Officer", -76, -12);
  ctx.font = fontSpec(700, 16, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText("SALES TARGET · CONTRACTS", -76, 22);
  ctx.restore();

  // Middle tier nodes
  const midLabels = ["PROCUREMENT", "LEGAL", "COMPLIANCE"];
  for (let i = 0; i < 3; i++) {
    const mp = prog(t, 29.35 + i * 0.14, 0.40, easeOutCubic);
    if (mp <= 0.01) continue;
    ctx.save();
    ctx.globalAlpha = enterP * (1 - exitP) * mp;
    const mx = midXs[i];
    drawCard(ctx, mx - 106, midY - 46, 212, 92, {
      radius: 14,
      fill: "#FFFFFF",
      border: COLORS.borderStrong,
      borderWidth: 1.5,
      elevation: 0.4,
    });
    ctx.font = fontSpec(800, 19, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(midLabels[i], mx, midY);
    ctx.restore();
  }

  // Bottom-right "Programmers" as an afterthought (31.10s -> drops with dashed muted crimson tag)
  const devP = prog(t, 31.15, 0.50, easeOutCubic);
  const afterthoughtP = prog(t, 32.15, 0.45, easeOutBack);
  if (devP > 0.01) {
    const dx = ox + ow - 220;
    const dy = oy + oh - 122 + afterthoughtP * 14;

    // Faint dashed line dropping off the bottom
    ctx.save();
    ctx.globalAlpha = enterP * (1 - exitP) * devP * 0.7;
    ctx.strokeStyle = COLORS.slateLight;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(midXs[2], midY + 46);
    ctx.lineTo(midXs[2], dy - 48);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = enterP * (1 - exitP) * devP;
    roundRectPath(ctx, dx - 132, dy - 48, 264, 96, 16);
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    ctx.fill();
    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = afterthoughtP > 0.2 ? COLORS.crimson : COLORS.slateLight;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);

    drawCodeIcon(ctx, dx - 86, dy, 34, COLORS.slateLight);
    ctx.font = fontSpec(700, 22, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Programmers", dx - 54, dy - 12);

    if (afterthoughtP > 0.05) {
      ctx.font = fontSpec(800, 16, env);
      ctx.fillStyle = COLORS.crimson;
      ctx.fillText("AFTERTHOUGHT", dx - 54, dy + 18);
    }
    ctx.restore();
  }

  ctx.restore();
}

// ============================================================================
// SCENE 5 FLANKS (36.80s – 40.40s):
// PayPal & Legacy Banks looking away ("ignored") as the electric-indigo opening widens
// ============================================================================
export function drawIgnoredCompetitors(ctx, t, env) {
  const enterP = prog(t, 37.90, 0.55, easeOutCubic);
  const exitP = prog(t, 39.75, 0.75, easeInOutCubic);
  if (enterP <= 0.01 || exitP >= 1) return;

  const w = env.width;
  const alpha = enterP * (1 - exitP);

  ctx.save();
  ctx.globalAlpha = alpha;

  // Left card: PayPal (drifts further left as editor zooms forward)
  const lx = lerp(55, 98, enterP) - exitP * 260;
  const cy = 500;
  drawCard(ctx, lx, cy - 96, 276, 192, {
    radius: 22,
    fill: COLORS.card,
    border: COLORS.borderStrong,
    borderWidth: 1.8,
    elevation: 0.75,
  });
  drawPayPalMark(ctx, lx + 138, cy - 34, 54);
  ctx.font = fontSpec(800, 24, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("PayPal", lx + 138, cy + 26);
  drawPill(ctx, lx + 138, cy + 66, "← IGNORED", env, {
    bg: COLORS.bgSubtle,
    fg: COLORS.slate,
    border: COLORS.borderStrong,
    fontSize: 15,
    weight: 800,
    padX: 14,
    padY: 5,
    align: "center",
  });

  // Right card: Legacy Banks (drifts further right as editor zooms forward)
  const rx = lerp(w - 331, w - 374, enterP) + exitP * 260;
  drawCard(ctx, rx, cy - 96, 276, 192, {
    radius: 22,
    fill: COLORS.card,
    border: COLORS.borderStrong,
    borderWidth: 1.8,
    elevation: 0.75,
  });
  drawBankIcon(ctx, rx + 138, cy - 34, 54, COLORS.slate);
  ctx.font = fontSpec(800, 24, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Legacy Banks", rx + 138, cy + 26);
  drawPill(ctx, rx + 138, cy + 66, "IGNORED →", env, {
    bg: COLORS.bgSubtle,
    fg: COLORS.slate,
    border: COLORS.borderStrong,
    fontSize: 15,
    weight: 800,
    padX: 14,
    padY: 5,
    align: "center",
  });

  ctx.restore();
}

// ============================================================================
// HERO ELEMENT (19.90s – 41.20s):
// Dark-Ink `/dev/payments` Terminal -> Right Split (vs Org Chart) -> Center Surge -> Code Editor Frame (sec05 handoff)
// ============================================================================
export function drawHeroTerminal(ctx, t, env) {
  const appearP = prog(t, 19.95, 0.72, easeOutBack);
  if (appearP <= 0.01) return;

  const w = env.width;
  const h = env.height;

  // Phase interpolations for smooth continuous camera choreography:
  // 1) 20.0s–27.0s: Centered-right over Berkeley map (w=820, h=420)
  // 2) 27.1s–33.3s: Slides to right half beside Corporate Org Chart (x=960, w=860, h=520)
  // 3) 33.4s–39.2s: Surges back to center as the software engineering opening (w=1040, h=560)
  // 4) 39.2s–41.2s: Zooms forward smoothly into a crisp full Code Editor Frame (w=1340, h=740) for sec05!
  const splitP = prog(t, 27.10, 0.75, easeInOutCubic);
  const centerSurgeP = prog(t, 33.35, 0.85, easeInOutCubic);
  const editorZoomP = prog(t, 39.10, 1.95, easeInOutCubic);

  // Compute interpolated box
  let tw = lerp(840, 840, splitP);
  let th = lerp(410, 500, splitP);
  let tx = lerp(w * 0.5 - tw * 0.5 + 80, 975, splitP);
  let ty = lerp(h * 0.5 - th * 0.5, 290, splitP);

  // Apply center surge
  const surgeW = 980;
  const surgeH = 540;
  tw = lerp(tw, surgeW, centerSurgeP);
  th = lerp(th, surgeH, centerSurgeP);
  tx = lerp(tx, w * 0.5 - surgeW * 0.5, centerSurgeP);
  ty = lerp(ty, h * 0.5 - surgeH * 0.5, centerSurgeP);

  // Apply final zoom into Code Editor Frame (sec05 handoff)
  const edW = 1320;
  const edH = 740;
  tw = lerp(tw, edW, editorZoomP);
  th = lerp(th, edH, editorZoomP);
  tx = lerp(tx, w * 0.5 - edW * 0.5, editorZoomP);
  ty = lerp(ty, h * 0.5 - edH * 0.5 + 10, editorZoomP);

  // Subtle living motion even at the very last frame (41.20s)
  const floatY = Math.sin(t * 2.2) * 3.5 * (1 - editorZoomP * 0.5);

  // Typing progress for "/dev/payments" synchronized tightly to 25.50s–26.75s
  const cmd = "/dev/payments";
  const typeP = prog(t, 25.45, 1.25, (x) => x);
  const typedChars = typeP * cmd.length;
  const showStatus = prog(t, 26.75, 0.45, easeOutCubic);
  const cursorBlink = Math.sin(t * 7.5) > -0.2 ? 1 : 0;

  // Developer pill badges orbiting softly around terminal during "software engineers" (22.8s - 27.1s)
  const devBadgesIn = prog(t, 22.80, 0.50, easeOutBack) * (1 - splitP);
  if (devBadgesIn > 0.01) {
    ctx.save();
    ctx.globalAlpha = devBadgesIn;
    const pills = [
      { x: tx + 138, y: ty - 46, text: "DESIGNED FOR ENGINEERS", bg: COLORS.indigo, fg: "#FFFFFF", border: COLORS.indigo },
      { x: tx + tw - 118, y: ty - 46, text: "REST API · JSON", bg: COLORS.card, fg: COLORS.ink, border: COLORS.indigoBorder },
    ];
    for (const p of pills) {
      drawPill(ctx, p.x, p.y + floatY, p.text, env, {
        bg: p.bg,
        fg: p.fg,
        border: p.border,
        fontSize: 17,
        weight: 800,
        align: "center",
      });
    }
    ctx.restore();
  }

  // Split-screen right-side eyebrow above terminal (mirrors "LEGACY PAYMENT PROCESSORS" on left)
  const splitPillA = splitP * (1 - centerSurgeP);
  if (splitPillA > 0.01) {
    ctx.save();
    ctx.globalAlpha = splitPillA;
    drawPill(ctx, tx + 18, ty - 46 + floatY, "DEVELOPER-FIRST APPROACH", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
      weight: 800,
      dotColor: COLORS.indigo,
      align: "left",
    });
    ctx.restore();
  }

  // "SOFTWARE ENGINEERING PROBLEM" eyebrow above terminal during Scene 5 (34.4s - 39.6s)
  const engPillA = prog(t, 34.40, 0.45, easeOutCubic) * (1 - prog(t, 39.30, 0.65));
  if (engPillA > 0.01) {
    ctx.save();
    ctx.globalAlpha = engPillA;
    drawPill(ctx, w * 0.5, ty - 48 + floatY, "PAYMENTS AS SOFTWARE ENGINEERING", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 18,
      weight: 800,
      dotColor: COLORS.indigo,
      align: "center",
    });
    ctx.restore();
  }

  // Draw the dark-ink terminal / code editor frame
  ctx.save();
  ctx.translate(tx + tw * 0.5, ty + th * 0.5 + floatY);
  const s = lerp(0.55, 1.0, clamp(appearP));
  ctx.scale(s, s);
  ctx.globalAlpha = clamp(appearP * 1.4);

  drawTerminalWindow(
    ctx,
    -tw * 0.5,
    -th * 0.5,
    tw,
    th,
    {
      title: editorZoomP > 0.45 ? "payments.js — /dev/payments" : "bash — /dev/payments",
      typedChars,
      fullCommand: cmd,
      showPrompt: true,
      showStatus,
      editorMorph: editorZoomP,
      cursorBlink,
      glowStrength: 0.85 + centerSurgeP * 0.45 + editorZoomP * 0.35,
      radius: lerp(20, 22, editorZoomP),
      scaleFont: lerp(1.0, 1.12, editorZoomP),
    },
    env
  );
  ctx.restore();
}
