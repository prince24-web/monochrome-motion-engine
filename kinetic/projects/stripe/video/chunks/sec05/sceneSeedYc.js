// Scene 3 & 4: Y Combinator Badge, $2M Seed Cap-Table Constellation, Silicon Valley Signal & Top-Down Laptop Handoff
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInCubic,
  easeInOutCubic,
  easeOutQuart,
  easeOutBack,
  prog,
} from "/shared/ease.js";
import {
  roundRectPath,
  drawCard,
  drawPill,
  drawSourceTag,
  drawStripeWordmark,
  drawPayPalMark,
} from "/shared/ui.js";

const YC_ORANGE = "#F26522";
const YC_ORANGE_DARK = "#D95212";
const MONO = '"JetBrains Mono", "Fira Code", Consolas, monospace';

// Crisp Y Combinator orange square badge
function drawYCBadge(ctx, cx, cy, size, env, alpha = 1) {
  if (alpha <= 0.01 || size <= 1) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.shadowColor = "rgba(242, 101, 34, 0.28)";
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;

  const r = Math.min(20, size * 0.16);
  roundRectPath(ctx, cx - size * 0.5, cy - size * 0.5, size, size, r);
  ctx.fillStyle = YC_ORANGE;
  ctx.fill();

  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Crisp geometric white "Y"
  ctx.font = fontSpec(800, size * 0.62, env);
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Y", cx, cy + size * 0.03);
  ctx.restore();
}

// Sequoia redwood chevron geometric mark
function drawSequoiaMark(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size * 0.5;
  ctx.fillStyle = "#059669";
  for (let i = 0; i < 3; i++) {
    const yOff = -s * 0.55 + i * s * 0.42;
    const w = s * (0.45 + i * 0.22);
    ctx.beginPath();
    ctx.moveTo(0, yOff - s * 0.28);
    ctx.lineTo(w, yOff + s * 0.14);
    ctx.lineTo(0, yOff + s * 0.02);
    ctx.lineTo(-w, yOff + s * 0.14);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// Investor constellation card
function drawInvestorNode(ctx, x, y, w, h, inv, p, signalBoost, env) {
  if (p <= 0.01) return;
  ctx.save();
  const sc = lerp(0.82, 1, p);
  ctx.globalAlpha = clamp(p * 1.4, 0, 1);
  ctx.translate(x + w * 0.5, y + h * 0.5);
  ctx.scale(sc, sc);
  ctx.translate(-(x + w * 0.5), -(y + h * 0.5));

  const isHighlighted = inv.isPayPal && signalBoost > 0.1;
  drawCard(ctx, x, y, w, h, {
    radius: 20,
    fill: COLORS.card,
    border: isHighlighted ? COLORS.indigo : COLORS.border,
    borderWidth: isHighlighted ? 2.5 : 1.5,
    elevation: isHighlighted ? 1.35 : 0.95,
    accentGlow: isHighlighted,
  });

  // Emblem circle on left
  const badgeX = x + 52;
  const badgeY = y + h * 0.5;
  ctx.fillStyle = inv.badgeBg;
  ctx.beginPath();
  ctx.arc(badgeX, badgeY, 30, 0, Math.PI * 2);
  ctx.fill();

  if (inv.kind === "sequoia") {
    drawSequoiaMark(ctx, badgeX, badgeY, 38);
  } else if (inv.kind === "a16z") {
    ctx.font = fontSpec(800, 19, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("a16z", badgeX, badgeY + 1);
  } else {
    // PayPal co-founder monogram + subtle PayPal mark on top-right
    ctx.font = fontSpec(800, 22, env);
    ctx.fillStyle = COLORS.paypalNavy;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(inv.initials, badgeX, badgeY + 1);
  }

  // Name & role
  ctx.font = fontSpec(700, 25, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(inv.name, x + 98, y + h * 0.5 - 15);

  ctx.font = fontSpec(600, 16, env);
  ctx.fillStyle = inv.isPayPal ? COLORS.paypalBlue : COLORS.slate;
  ctx.fillText(inv.role, x + 98, y + h * 0.5 + 17);

  // PayPal double-P emblem badge on right of Thiel & Musk cards
  if (inv.isPayPal) {
    drawPayPalMark(ctx, x + w - 40, y + h * 0.5, 32);
  }

  ctx.restore();
}

export function renderSeedAndHandoff(ctx, t, env, W, H, T) {
  if (t < T.ycPitch - 0.1) return;

  // Phase timings
  const ycIn = prog(t, T.ycPitch, 0.7, easeOutBack);
  const seedIn = prog(t, T.seed2011, 0.85, easeOutCubic);
  const signalIn = prog(t, T.paypalSignal, 0.85, easeOutCubic);
  const waveIn = prog(t, T.firstWave, 0.8, easeInOutCubic);
  const laptopTransition = prog(t, T.laptopMorph, 1.05, easeInOutCubic);

  // ---- SCENE 3: YC + $2M SEED CONSTELLATION (24.5s -> 42.5s) ----
  const constAlpha = 1 - waveIn;

  if (constAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = constAlpha;

    const hubX = W * 0.5;
    const hubY = 540;

    // Silicon Valley radar signal ripples radiating from center (39.5s -> 42.5s)
    if (signalIn > 0.01) {
      ctx.save();
      for (let r = 0; r < 4; r++) {
        const waveCycle = ((t - T.paypalSignal) * 0.48 + r * 0.25) % 1;
        const rad = lerp(120, 860, easeOutCubic(waveCycle));
        const a = (1 - waveCycle) * 0.28 * signalIn;
        ctx.strokeStyle = `rgba(91, 75, 255, ${a})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(hubX, hubY, rad, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Perimeter Silicon Valley startup dots lighting up
      const svDots = [
        [200, 210], [1720, 210], [160, 540], [1760, 540],
        [240, 890], [1680, 890], [640, 150], [1280, 150],
      ];
      for (let i = 0; i < svDots.length; i++) {
        const [dx, dy] = svDots[i];
        const dotP = prog(t, T.siliconValley + i * 0.07, 0.45, easeOutBack);
        if (dotP <= 0) continue;
        ctx.fillStyle = COLORS.indigoSoft;
        ctx.beginPath();
        ctx.arc(dx, dy, 18 * dotP, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = COLORS.indigo;
        ctx.beginPath();
        ctx.arc(dx, dy, 6 * dotP, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 4 Investor Constellation Nodes
    const investors = [
      {
        name: "Sequoia Capital",
        role: "VENTURE CAPITAL",
        kind: "sequoia",
        badgeBg: COLORS.emeraldSoft,
        x: 155,
        y: 235,
        tAt: T.sequoia,
        isPayPal: false,
      },
      {
        name: "Andreessen Horowitz",
        role: "VENTURE CAPITAL",
        kind: "a16z",
        badgeBg: COLORS.bgSubtle,
        x: 1325,
        y: 235,
        tAt: T.a16z,
        isPayPal: false,
      },
      {
        name: "Peter Thiel",
        role: "PAYPAL CO-FOUNDER",
        kind: "paypal",
        initials: "PT",
        badgeBg: "#EFF6FF",
        x: 155,
        y: 695,
        tAt: T.peterThiel,
        isPayPal: true,
      },
      {
        name: "Elon Musk",
        role: "PAYPAL CO-FOUNDER",
        kind: "paypal",
        initials: "EM",
        badgeBg: "#EFF6FF",
        x: 1325,
        y: 695,
        tAt: T.elonMusk,
        isPayPal: true,
      },
    ];

    const nodeW = 440;
    const nodeH = 128;

    // Draw constellation connector beams from investors to $2M Hub
    for (let i = 0; i < investors.length; i++) {
      const inv = investors[i];
      const p = prog(t, inv.tAt, 0.55, easeOutCubic);
      if (p <= 0.01) continue;

      const sx = inv.x + (inv.x < hubX ? nodeW : 0);
      const sy = inv.y + nodeH * 0.5;
      const ex = hubX + (inv.x < hubX ? -180 : 180);
      const ey = hubY + (inv.y < hubY ? -44 : 44);
      const cpx = (sx + ex) * 0.5;
      const cpy = sy;

      ctx.save();
      ctx.strokeStyle = inv.isPayPal && signalIn > 0.1 ? COLORS.indigo : COLORS.indigoBorder;
      ctx.lineWidth = inv.isPayPal && signalIn > 0.1 ? 3.5 : 2.2;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(cpx, cpy, lerp(sx, ex, p), lerp(sy, ey, p));
      ctx.stroke();

      // Animated energy dot traveling into hub
      const travel = ((t * 0.7 + i * 0.25) % 1);
      const mt = 1 - travel;
      const bx = mt * mt * sx + 2 * mt * travel * cpx + travel * travel * ex;
      const by = mt * mt * sy + 2 * mt * travel * cpy + travel * travel * ey;
      ctx.fillStyle = inv.isPayPal ? COLORS.indigo : COLORS.emerald;
      ctx.beginPath();
      ctx.arc(bx, by, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawInvestorNode(ctx, inv.x, inv.y, nodeW, nodeH, inv, p, signalIn, env);
    }

    // Center $2M Seed Hub Card (expands on "early 2011 ... two million dollar seed round")
    if (seedIn > 0.01) {
      const hw = 370;
      const hh = 230;
      const sc = lerp(0.84, 1, seedIn);
      ctx.save();
      ctx.globalAlpha = constAlpha * seedIn;
      ctx.translate(hubX, hubY);
      ctx.scale(sc, sc);
      ctx.translate(-hubX, -hubY);

      drawCard(ctx, hubX - hw * 0.5, hubY - hh * 0.5, hw, hh, {
        radius: 28,
        fill: COLORS.card,
        border: COLORS.indigoBorder,
        borderWidth: 2.2,
        elevation: 1.35,
        accentGlow: true,
      });

      drawPill(ctx, hubX, hubY - 72, "EARLY 2011  ·  SEED ROUND", env, {
        align: "center",
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 15,
        padX: 14,
        padY: 5,
      });

      // Rolling $2.0M counter
      const countP = prog(t, T.twoMillion, 0.9, easeOutQuart);
      const val = lerp(0.1, 2.0, countP);
      const displayVal = countP >= 0.98 ? "$2M" : `$${val.toFixed(1)}M`;
      ctx.font = fontSpec(800, 84, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(displayVal, hubX, hubY + 12);

      drawStripeWordmark(ctx, hubX, hubY + 78, 30, env, COLORS.indigo);
      ctx.restore();
    }

    // Silicon Valley Signal Pill at bottom
    const sigPillP = prog(t, T.siliconValley - 0.4, 0.5, easeOutCubic);
    if (sigPillP > 0.01) {
      ctx.save();
      ctx.globalAlpha = constAlpha * sigPillP;
      drawPill(ctx, hubX, 920, "CLEAR SIGNAL TO SILICON VALLEY", env, {
        align: "center",
        bg: COLORS.indigo,
        fg: "#FFFFFF",
        border: null,
        fontSize: 19,
        padX: 24,
        padY: 11,
        dotColor: COLORS.emerald,
      });
      ctx.restore();
    }

    // Subtle Wikipedia source attribution for seed funding
    drawSourceTag(ctx, W, H, "Source: Wikipedia · Stripe History & Funding", env, seedIn * constAlpha);

    ctx.restore();
  }

  // ---- SCENE 4A: FIRST WAVE (PAYPAL) -> DEVELOPER-FIRST LAYER (42.5s -> 48.8s) ----
  const eraAlpha = waveIn * (1 - prog(t, T.laptopMorph, 0.55, easeInCubic));
  if (eraAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = eraAlpha;

    // Left card: First Wave (PayPal)
    const leftX = 160;
    const leftY = 350;
    const cardW = 480;
    const cardH = 350;

    drawCard(ctx, leftX, leftY, cardW, cardH, {
      radius: 24,
      fill: COLORS.card,
      border: COLORS.border,
      elevation: 0.9,
    });

    drawPill(ctx, leftX + cardW * 0.5, leftY + 56, "FIRST WAVE  ·  1998", env, {
      align: "center",
      bg: COLORS.bgSubtle,
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 16,
      padX: 16,
      padY: 6,
    });

    drawPayPalMark(ctx, leftX + cardW * 0.5, leftY + 168, 86);

    ctx.font = fontSpec(700, 30, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Consumer Checkout", leftX + cardW * 0.5, leftY + 278);

    // Bridging Arc -> Right Card: Developer-First Layer (Stripe)
    // Start building smoothly by 44.8s so frame 45.5s is richly composed, then fully illuminates on "developer-first"
    const devP = prog(t, T.firstWave + 1.8, 0.9, easeOutCubic);
    const devLit = prog(t, T.devFirst - 0.25, 0.55, easeOutCubic);
    if (devP > 0.01) {
      const arcStartX = leftX + cardW + 24;
      const arcEndX = 815;
      const arcY = 525;

      ctx.strokeStyle = COLORS.indigo;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(arcStartX, arcY);
      ctx.lineTo(lerp(arcStartX, arcEndX, devP), arcY);
      ctx.stroke();

      // Arrowhead
      if (devP > 0.8) {
        ctx.fillStyle = COLORS.indigo;
        ctx.beginPath();
        ctx.moveTo(arcEndX + 12, arcY);
        ctx.lineTo(arcEndX - 8, arcY - 11);
        ctx.lineTo(arcEndX - 8, arcY + 11);
        ctx.closePath();
        ctx.fill();
      }

      // Developer-First Stripe Card
      const midX = 840;
      const midY = 320;
      const midW = 540;
      const midH = 410;
      ctx.save();
      ctx.globalAlpha = eraAlpha * devP;
      drawCard(ctx, midX, midY, midW, midH, {
        radius: 26,
        fill: devLit > 0.35 ? COLORS.indigo : COLORS.card,
        border: devLit > 0.35 ? "#7C6FFF" : COLORS.indigoBorder,
        borderWidth: 2,
        elevation: lerp(1.0, 1.45, devLit),
        accentGlow: true,
      });

      const onDark = devLit > 0.35;
      drawPill(ctx, midX + midW * 0.5, midY + 58, "DEVELOPER-FIRST LAYER", env, {
        align: "center",
        bg: onDark ? "rgba(255, 255, 255, 0.16)" : COLORS.indigoSoft,
        fg: onDark ? "#FFFFFF" : COLORS.indigo,
        border: onDark ? "rgba(255, 255, 255, 0.32)" : COLORS.indigoBorder,
        fontSize: 16,
        padX: 16,
        padY: 6,
      });

      drawStripeWordmark(ctx, midX + midW * 0.5, midY + 184, 76, env, onDark ? "#FFFFFF" : COLORS.indigo);

      ctx.font = `600 22px ${MONO}`;
      ctx.fillStyle = onDark ? "rgba(255, 255, 255, 0.88)" : COLORS.slate;
      ctx.textAlign = "center";
      ctx.fillText("</ API  ·  7 LINES >", midX + midW * 0.5, midY + 290);

      // Next-gen startup rays fanning out on the right
      const nextGenP = prog(t, T.firstWave + 2.5, 0.85, easeOutCubic);
      if (nextGenP > 0.01) {
        const rayStartX = midX + midW + 16;
        const rayEndX = 1690;
        const targets = [290, 410, 525, 640, 760];
        for (let i = 0; i < targets.length; i++) {
          const ty = targets[i];
          ctx.strokeStyle = COLORS.indigoBorder;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(rayStartX, 525);
          ctx.quadraticCurveTo(rayStartX + 120, ty, lerp(rayStartX, rayEndX, nextGenP), lerp(525, ty, nextGenP));
          ctx.stroke();

          if (nextGenP > 0.65) {
            const dotP = clamp((nextGenP - 0.65) / 0.35);
            roundRectPath(ctx, rayEndX - 18, ty - 22, 130, 44, 12);
            ctx.fillStyle = COLORS.card;
            ctx.fill();
            ctx.strokeStyle = COLORS.indigoBorder;
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.fillStyle = COLORS.indigo;
            ctx.beginPath();
            ctx.arc(rayEndX + 6, ty, 6 * dotP, 0, Math.PI * 2);
            ctx.fill();

            ctx.font = fontSpec(700, 15, env);
            ctx.fillStyle = COLORS.ink;
            ctx.textAlign = "left";
            ctx.fillText(`APP 0${i + 1}`, rayEndX + 24, ty + 1);
          }
        }
      }
      ctx.restore();
    }

    ctx.restore();
  }

  // ---- YC ORANGE SQUARE BADGE -> EXPANDS INTO TOP-DOWN DESK VIEW OF LAPTOP OPENING ----
  // Position choreography for the YC square:
  // 25.9s -> 27.6s: Hero center-stage (960, 500, size 190)
  // 27.6s -> 42.5s: Glides smoothly to top-center anchor above $2M hub (960, 178, size 96)
  // 42.5s -> 48.2s: Stays anchored top-left-center (960, 148, size 84)
  // 48.2s -> 51.36s: Expands into the top-down desk mat frame as the minimalist laptop opens!
  const ycAnchorP = prog(t, T.seed2011 - 0.2, 0.75, easeInOutCubic);

  let ycX = W * 0.5;
  let ycY = lerp(500, 182, ycAnchorP);
  let ycSize = lerp(196, 96, ycAnchorP) * ycIn;

  if (waveIn > 0 && laptopTransition === 0) {
    ycY = lerp(182, 145, waveIn);
    ycSize = lerp(96, 82, waveIn);
  }

  // Draw YC badge before it morphs into the top-down desk frame
  if (laptopTransition < 0.98) {
    const morphW = lerp(ycSize, 1380, laptopTransition);
    const morphH = lerp(ycSize, 880, laptopTransition);
    const curY = lerp(ycY, H * 0.5, laptopTransition);

    ctx.save();
    // Smoothly blend from solid YC orange badge to crisp warm-accented top-down desk surface
    ctx.shadowColor = `rgba(242, 101, 34, ${lerp(0.28, 0.1, laptopTransition)})`;
    ctx.shadowBlur = lerp(28, 40, laptopTransition);
    ctx.shadowOffsetY = lerp(12, 16, laptopTransition);

    const rad = lerp(Math.min(20, ycSize * 0.16), 34, laptopTransition);
    roundRectPath(ctx, ycX - morphW * 0.5, curY - morphH * 0.5, morphW, morphH, rad);
    ctx.fillStyle = YC_ORANGE;
    ctx.fill();

    // Inner alabaster desk mat fading in as the orange square expands (leaves a crisp YC orange border rim!)
    if (laptopTransition > 0.15) {
      const matP = clamp((laptopTransition - 0.15) / 0.85);
      const pad = lerp(0, 18, matP);
      ctx.shadowColor = "transparent";
      roundRectPath(
        ctx,
        ycX - morphW * 0.5 + pad,
        curY - morphH * 0.5 + pad,
        morphW - pad * 2,
        morphH - pad * 2,
        Math.max(12, rad - 8)
      );
      ctx.fillStyle = `rgba(248, 249, 251, ${matP * 0.97})`;
      ctx.fill();
    }

    // White "Y" monogram fades out cleanly as desk expands
    const yTextAlpha = 1 - clamp(laptopTransition * 2.4, 0, 1);
    if (yTextAlpha > 0.01) {
      ctx.shadowColor = "transparent";
      ctx.globalAlpha = yTextAlpha;
      ctx.font = fontSpec(800, ycSize * 0.62, env);
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Y", ycX, curY + ycSize * 0.03);

      // "Y COMBINATOR" label underneath during initial hero beat (26.0s -> 27.6s)
      const ycLabelAlpha = prog(t, T.ycPitch + 0.2, 0.4, easeOutCubic) * (1 - ycAnchorP);
      if (ycLabelAlpha > 0.01) {
        ctx.globalAlpha = ycLabelAlpha;
        ctx.font = fontSpec(800, 36, env);
        ctx.fillStyle = COLORS.ink;
        ctx.fillText("Y Combinator", ycX, curY + ycSize * 0.5 + 48);
      }
    }
    ctx.restore();
  } else {
    // Fully expanded crisp top-down desk mat with YC orange accent border
    ctx.save();
    ctx.shadowColor = "rgba(17, 19, 24, 0.09)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 16;
    roundRectPath(ctx, W * 0.5 - 690, H * 0.5 - 440, 1380, 880, 34);
    ctx.fillStyle = YC_ORANGE;
    ctx.fill();

    ctx.shadowColor = "transparent";
    roundRectPath(ctx, W * 0.5 - 672, H * 0.5 - 422, 1344, 844, 24);
    ctx.fillStyle = "#F8F9FB";
    ctx.fill();
    ctx.restore();
  }

  // ---- TOP-DOWN MINIMALIST LAPTOP OPENING ON DESK (48.9s -> 51.36s, handoff to sec06) ----
  const laptopIn = prog(t, T.laptopMorph + 0.45, 0.85, easeOutQuart);
  const lidOpen = prog(t, T.laptopMorph + 1.05, 1.35, easeOutCubic);

  if (laptopIn > 0.01) {
    ctx.save();
    ctx.globalAlpha = laptopIn;

    const deskCx = W * 0.5;
    const deckW = 680;
    const deckH = 340;
    const deckX = deskCx - deckW * 0.5;
    // Slides slightly down as lid opens upward so whole laptop stays visually centered
    const deckY = lerp(H * 0.5 - deckH * 0.5, 535, lidOpen);

    // Subtle YC corner sticker on desk top-left
    drawYCBadge(ctx, W * 0.5 - 595, H * 0.5 - 350, 56, env, laptopIn);

    // Subtle coffee mug ring / minimalist desk detail on top-right
    ctx.save();
    ctx.strokeStyle = "rgba(17, 19, 24, 0.08)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(W * 0.5 + 560, H * 0.5 - 310, 44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(W * 0.5 + 560, H * 0.5 - 310, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = COLORS.border;
    ctx.stroke();
    ctx.restore();

    // 1. Laptop Lid / Screen unfolding upward from hinge (y = deckY)
    const maxScreenH = 365;
    const screenH = lerp(18, maxScreenH, lidOpen);
    const screenY = deckY - screenH + 4;

    ctx.save();
    ctx.shadowColor = "rgba(17, 19, 24, 0.14)";
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 10;

    // Aluminum lid shell
    roundRectPath(ctx, deckX, screenY, deckW, screenH, 22);
    ctx.fillStyle = "#E5E7EB";
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dark bezel & glowing light-mode screen inside lid
    if (screenH > 40) {
      const bezel = 14;
      roundRectPath(ctx, deckX + bezel, screenY + bezel, deckW - bezel * 2, screenH - bezel * 2, 12);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Screen content fades in smoothly as lid opens
      const scrAlpha = clamp((lidOpen - 0.35) / 0.65);
      if (scrAlpha > 0.01) {
        ctx.save();
        roundRectPath(ctx, deckX + bezel, screenY + bezel, deckW - bezel * 2, screenH - bezel * 2, 12);
        ctx.clip();
        ctx.globalAlpha = laptopIn * scrAlpha;

        // Clean Stripe setup screen ready for sec06 "Collison installation"
        drawStripeWordmark(ctx, deskCx, screenY + screenH * 0.36, 52, env, COLORS.indigo);

        // Clean terminal prompt pill on laptop screen
        const promptY = screenY + screenH * 0.66;
        roundRectPath(ctx, deskCx - 210, promptY - 26, 420, 52, 12);
        ctx.fillStyle = COLORS.bgSubtle;
        ctx.fill();
        ctx.strokeStyle = COLORS.border;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.font = `600 19px ${MONO}`;
        ctx.fillStyle = COLORS.ink;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("$ stripe install --live", deskCx - 184, promptY + 1);

        // Live blinking indigo cursor (keeps final frame alive!)
        const blink = 0.5 + 0.5 * Math.sin(t * 7.5);
        ctx.fillStyle = `rgba(91, 75, 255, ${blink})`;
        ctx.fillRect(deskCx + 104, promptY - 12, 10, 24);
        ctx.restore();
      }
    }
    ctx.restore();

    // 2. Laptop Base / Keyboard Deck (top-down minimalist aluminum)
    ctx.save();
    ctx.shadowColor = "rgba(17, 19, 24, 0.14)";
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 14;
    roundRectPath(ctx, deckX, deckY, deckW, deckH, 22);
    ctx.fillStyle = "#F1F3F7";
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Hinge bar
    ctx.fillStyle = "#1E293B";
    roundRectPath(ctx, deckX + 70, deckY - 3, deckW - 140, 10, 4);
    ctx.fill();

    // Minimalist keycap grid (5 rows x 13 cols)
    const kbX = deckX + 46;
    const kbY = deckY + 26;
    const kbW = deckW - 92;
    const kbH = 172;
    roundRectPath(ctx, kbX - 8, kbY - 8, kbW + 16, kbH + 16, 10);
    ctx.fillStyle = "#E2E8F0";
    ctx.fill();

    const cols = 13;
    const rows = 5;
    const gap = 6;
    const keyW = (kbW - gap * (cols - 1)) / cols;
    const keyH = (kbH - gap * (rows - 1)) / rows;
    ctx.fillStyle = "#FFFFFF";
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Spacebar in bottom row
        if (r === 4 && c >= 4 && c <= 8) {
          if (c === 4) {
            roundRectPath(ctx, kbX + c * (keyW + gap), kbY + r * (keyH + gap), keyW * 5 + gap * 4, keyH, 5);
            ctx.fill();
          }
          continue;
        }
        roundRectPath(ctx, kbX + c * (keyW + gap), kbY + r * (keyH + gap), keyW, keyH, 5);
        ctx.fill();
      }
    }

    // Minimalist glass trackpad
    roundRectPath(ctx, deskCx - 105, deckY + 220, 210, 96, 12);
    ctx.fillStyle = "#E8ECF2";
    ctx.fill();
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.restore();
    ctx.restore();
  }
}
