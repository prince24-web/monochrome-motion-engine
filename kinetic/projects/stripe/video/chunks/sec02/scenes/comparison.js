// Scene 1 (0.0s -> ~15.8s): Opening handoff from sec01 -> Invisible Checkout -> PayPal vs Stripe Split-Screen
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  prog,
  easeOutCubic,
  easeOutQuart,
  easeInOutCubic,
  easeInOutQuart,
  easeOutBack,
} from "/shared/ease.js";
import {
  drawCard,
  drawPill,
  drawCheckmark,
  drawStripeWordmark,
  drawPayPalMark,
  drawBagIcon,
  roundRectPath,
} from "/shared/ui.js";

// Draw the receding $159B pillar & chart chrome from sec01's exact final frame
function drawSec01PillarExit(ctx, t, env) {
  const exitP = prog(t, 0.25, 1.05, easeInOutQuart);
  if (exitP >= 0.999) return;

  const W = env.width;
  const baseY = 890;
  const scalePerB = 540 / 160;
  const stripeCx = lerp(1410, W + 240, exitP);
  const stripeW = 290;
  const stripeH = 159 * scalePerB;
  const stripeX = stripeCx - stripeW / 2;
  const stripeY = baseY - stripeH;
  const fade = clamp(1 - exitP * 1.15);

  ctx.save();
  ctx.globalAlpha = fade;

  // Faint header & grid lines matching sec01's handoff alpha
  ctx.save();
  ctx.globalAlpha = fade * 0.55;
  drawPill(ctx, 120 - exitP * 90, 118, "FEB 2026 · TENDER OFFER", env, {
    align: "left",
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 17,
    dotColor: COLORS.indigo,
  });
  ctx.font = fontSpec(700, 38, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Valuation Comparison", 120 - exitP * 90, 178);
  ctx.restore();

  // Baseline receding right
  ctx.strokeStyle = COLORS.borderStrong;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(lerp(760, W, exitP), baseY);
  ctx.lineTo(W - 120, baseY);
  ctx.stroke();

  // Indigo $159B pillar
  ctx.save();
  ctx.shadowColor = "rgba(91, 75, 255, 0.24)";
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 14;
  const grad = ctx.createLinearGradient(stripeX, stripeY, stripeX, baseY);
  grad.addColorStop(0, "#6859FF");
  grad.addColorStop(1, COLORS.indigo);
  roundRectPath(ctx, stripeX, stripeY, stripeW, stripeH, 24);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  roundRectPath(ctx, stripeX + 10, stripeY + 10, stripeW - 20, stripeH - 20, 16);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Feb 2025 line
  const prevY = baseY - 91.5 * scalePerB;
  ctx.save();
  ctx.globalAlpha = fade * 0.72;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(stripeX + 20, prevY);
  ctx.lineTo(stripeX + stripeW - 20, prevY);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = fontSpec(600, 16, env);
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText("Feb 2025: $91.5B", stripeCx, prevY - 8);
  ctx.restore();

  drawStripeWordmark(ctx, stripeCx, stripeY + 72, 54, env, "#FFFFFF");

  ctx.font = fontSpec(800, 76, env);
  ctx.fillStyle = COLORS.indigo;
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText("$159B", stripeCx, stripeY - 22);

  drawPill(ctx, stripeCx, stripeY - 122, "PRIVATE SOFTWARE CO.", env, {
    align: "center",
    bg: "#FFFFFF",
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 16,
    dotColor: COLORS.emerald,
  });

  ctx.font = fontSpec(700, 24, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("Stripe", stripeCx, baseY + 18);

  ctx.font = fontSpec(600, 16, env);
  ctx.fillStyle = COLORS.indigo;
  ctx.fillText("Private Valuation", stripeCx, baseY + 48);

  ctx.restore();
}

// Minimalist browser top chrome inside a storefront card
function drawBrowserBar(ctx, x, y, w, urlText, env, accentDot = COLORS.slateLight) {
  ctx.save();
  roundRectPath(ctx, x, y, w, 46, 0);
  // Subtle header tint
  ctx.fillStyle = COLORS.bgSubtle;
  ctx.fillRect(x + 2, y + 2, w - 4, 44);

  // Traffic dots
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i === 0 ? "#CBD5E1" : i === 1 ? "#DCE2EB" : "#E5E9F0";
    ctx.beginPath();
    ctx.arc(x + 28 + i * 18, y + 24, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // URL pill
  const urlW = Math.min(340, w * 0.48);
  const urlX = x + (w - urlW) / 2;
  roundRectPath(ctx, urlX, y + 10, urlW, 28, 14);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Lock dot
  ctx.fillStyle = accentDot;
  ctx.beginPath();
  ctx.arc(urlX + 16, y + 24, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = fontSpec(500, 15, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(urlText, urlX + urlW / 2 + 6, y + 24);

  // Hairline bottom divider
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(x, y + 46);
  ctx.lineTo(x + w, y + 46);
  ctx.stroke();
  ctx.restore();
}

// Product cart summary rows inside a storefront card
function drawMerchantCartBody(ctx, x, y, w, env, opts = {}) {
  const { dim = 0, accent = COLORS.ink } = opts;
  ctx.save();
  if (dim > 0) ctx.globalAlpha *= 1 - dim * 0.55;

  // Storefront header
  const padX = 44;
  drawBagIcon(ctx, x + padX + 18, y + 36, 18, accent);
  ctx.font = fontSpec(700, 22, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("NORDIC STUDIO", x + padX + 48, y + 37);

  ctx.font = fontSpec(600, 16, env);
  ctx.fillStyle = COLORS.slateLight;
  ctx.textAlign = "right";
  ctx.fillText("Order #4829", x + w - padX, y + 37);

  // Subtle product box
  const boxY = y + 74;
  roundRectPath(ctx, x + padX, boxY, w - padX * 2, 114, 16);
  ctx.fillStyle = COLORS.bg;
  ctx.fill();
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Minimalist geometric lamp thumbnail
  const thumbX = x + padX + 18;
  const thumbY = boxY + 17;
  roundRectPath(ctx, thumbX, thumbY, 80, 80, 12);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = COLORS.border;
  ctx.stroke();

  // Stylized desk lamp icon inside thumbnail
  ctx.save();
  ctx.translate(thumbX + 40, thumbY + 42);
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(0, -10, 18, Math.PI, 0, false);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(0, 22);
  ctx.moveTo(-14, 22);
  ctx.lineTo(14, 22);
  ctx.stroke();
  ctx.restore();

  // Product title & price
  ctx.font = fontSpec(700, 22, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Arc Desk Lamp", thumbX + 102, boxY + 42);

  ctx.font = fontSpec(500, 17, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText("Matte Alabaster · Qty 1", thumbX + 102, boxY + 72);

  ctx.font = fontSpec(800, 26, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "right";
  ctx.fillText("$89.00", x + w - padX - 22, boxY + 57);

  // Payment input skeleton fields (Card number + Expiry/CVC)
  const fieldY = boxY + 138;
  roundRectPath(ctx, x + padX, fieldY, w - padX * 2, 54, 12);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = COLORS.borderStrong;
  ctx.lineWidth = 1.25;
  ctx.stroke();

  ctx.font = fontSpec(500, 18, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.fillText("••••  ••••  ••••  4242", x + padX + 20, fieldY + 28);

  ctx.font = fontSpec(600, 16, env);
  ctx.fillStyle = COLORS.slateLight;
  ctx.textAlign = "right";
  ctx.fillText("08 / 29   ···", x + w - padX - 20, fieldY + 28);

  ctx.restore();
}

export function renderComparisonScene(ctx, t, env, cues) {
  const W = env.width;
  const H = env.height;
  const { splitStart, wInvisible, wBright, wStripe, wHidden, wControl, scene2Start } = cues;

  // Exit transition into Scene 2 (Nasdaq-100 matrix)
  const exitToMatrix = prog(t, scene2Start, 0.72, easeInOutQuart);
  if (exitToMatrix >= 0.999) return;

  // 1. Sec01 $159B pillar receding right
  drawSec01PillarExit(ctx, t, env);

  // 2. Phase A (0.0 -> splitStart): Single checkout card centers & shows "invisible" shopper experience
  const centerP = prog(t, 0.35, 1.15, easeInOutQuart);
  const splitP = prog(t, splitStart, 0.95, easeInOutQuart);

  // Before split finishes, draw the morphing hero checkout card -> splitting into left & right
  if (splitP < 0.02) {
    // Exact sec01 card at t=0: cardX=150, cardY=400, cardW=540, cardH=300
    const cardW = lerp(540, 680, centerP);
    const cardH = lerp(300, 420, centerP);
    const cardX = lerp(150, (W - cardW) / 2, centerP);
    const cardY = lerp(400, (H - cardH) / 2 + 12, centerP);

    // Subtle hidden indigo pulse underneath when "invisible" is spoken
    const pulseReveal = prog(t, wInvisible - 0.1, 0.7, easeOutCubic);
    if (pulseReveal > 0.01) {
      ctx.save();
      const pulsePhase = (t * 0.9) % 1;
      for (let i = 0; i < 2; i++) {
        const p = (pulsePhase + i * 0.5) % 1;
        const rx = cardW * (0.48 + p * 0.22);
        const ry = cardH * (0.48 + p * 0.26);
        ctx.strokeStyle = `rgba(91, 75, 255, ${(1 - p) * 0.28 * pulseReveal})`;
        ctx.lineWidth = 2.5;
        roundRectPath(ctx, cardX + cardW / 2 - rx, cardY + cardH / 2 - ry, rx * 2, ry * 2, 34);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Floating white card
    drawCard(ctx, cardX, cardY, cardW, cardH, {
      radius: 24,
      fill: "#FFFFFF",
      border: COLORS.borderStrong,
      borderWidth: 2,
      elevation: 1.2,
    });

    // Header skeleton lines (fading smoothly into real merchant header as it centers)
    ctx.save();
    ctx.globalAlpha = clamp(1 - centerP * 1.4);
    roundRectPath(ctx, cardX + 36, cardY + 38, 150, 14, 7);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
    roundRectPath(ctx, cardX + 36, cardY + 66, 260, 12, 6);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
    ctx.restore();

    // Real shopper checkout details fade in once centered
    const detailAlpha = prog(t, 0.9, 0.7, easeOutCubic);
    if (detailAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = detailAlpha;
      drawBagIcon(ctx, cardX + 58, cardY + 58, 18, COLORS.ink);
      ctx.font = fontSpec(700, 24, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Everyday Store", cardX + 88, cardY + 58);

      ctx.font = fontSpec(700, 26, env);
      ctx.textAlign = "right";
      ctx.fillText("$89.00", cardX + cardW - 44, cardY + 58);

      // Clean card input bar
      roundRectPath(ctx, cardX + 44, cardY + 108, cardW - 88, 56, 12);
      ctx.fillStyle = COLORS.bg;
      ctx.fill();
      ctx.strokeStyle = COLORS.border;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.font = fontSpec(500, 18, env);
      ctx.fillStyle = COLORS.slate;
      ctx.textAlign = "left";
      ctx.fillText("••••  ••••  ••••  4242", cardX + 64, cardY + 137);
      ctx.restore();
    }

    // Checkout button (dashed outline -> solid ink button -> emerald paid checkmark)
    const btnX = cardX + lerp(36, 44, centerP);
    const btnY = cardY + lerp(148, 206, centerP);
    const btnW = cardW - lerp(72, 88, centerP);
    const btnH = lerp(88, 84, centerP);

    const checkP = prog(t, wInvisible + 0.45, 0.55, easeOutCubic);
    const solidP = prog(t, 1.35, 0.55, easeOutCubic);

    ctx.save();
    roundRectPath(ctx, btnX, btnY, btnW, btnH, 16);
    if (solidP > 0.5) {
      ctx.fillStyle = checkP > 0.1 ? COLORS.emerald : COLORS.ink;
      ctx.fill();
    } else {
      ctx.fillStyle = COLORS.bg;
      ctx.fill();
      ctx.strokeStyle = COLORS.indigo;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([10, 7]);
      ctx.lineDashOffset = -(30.91 + t) * 36;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    if (checkP > 0.05) {
      drawCheckmark(ctx, btnX + btnW / 2 - 64, btnY + btnH / 2, 18, checkP, {
        bg: "#FFFFFF",
        stroke: COLORS.emerald,
        ringGlow: false,
      });
      ctx.font = fontSpec(700, 24, env);
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Paid", btnX + btnW / 2 - 30, btnY + btnH / 2 + 1);
    } else {
      ctx.font = fontSpec(700, 24, env);
      ctx.fillStyle = solidP > 0.5 ? "#FFFFFF" : COLORS.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(solidP > 0.5 ? "Pay $89.00" : "Checkout", btnX + btnW / 2, btnY + btnH / 2 + 1);
    }
    ctx.restore();

    // "NO PROCESSOR LOGO" subtle pill under button on "invisible"
    if (pulseReveal > 0.01) {
      ctx.save();
      ctx.globalAlpha = pulseReveal;
      drawPill(ctx, cardX + cardW / 2, cardY + cardH - 52, "NO PROCESSOR BRANDING", env, {
        align: "center",
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 16,
        dotColor: COLORS.indigo,
      });
      ctx.restore();
    }

    return;
  }

  // 3. Phase B (splitStart -> scene2Start): SIDE-BY-SIDE PAYPAL VS STRIPE COMPARISON
  const leftW = 790;
  const rightW = 790;
  const cardH = 660;
  const cardY = 225;

  // Slide apart from center
  const leftX = lerp((W - leftW) / 2, 118, splitP) - exitToMatrix * 520;
  const rightX = lerp((W - rightW) / 2, W - 118 - rightW, splitP);

  // Subtle top comparison header
  const headerFade = clamp(splitP * 1.4) * (1 - exitToMatrix * 1.5);
  if (headerFade > 0.01) {
    ctx.save();
    ctx.globalAlpha = headerFade;

    drawPill(ctx, leftX + leftW / 2, 134, "CONSUMER BRAND · PAYPAL", env, {
      align: "center",
      bg: COLORS.amberSoft,
      fg: "#92400E",
      border: "rgba(245, 158, 11, 0.35)",
      fontSize: 17,
      dotColor: COLORS.paypalYellow,
    });

    drawPill(ctx, rightX + rightW / 2, 134, "INVISIBLE INFRASTRUCTURE · STRIPE", env, {
      align: "center",
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 17,
      dotColor: COLORS.indigo,
    });

    // Center vertical divider & VS badge
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(W / 2, 225);
    ctx.lineTo(W / 2, 885);
    ctx.stroke();
    ctx.setLineDash([]);

    drawPill(ctx, W / 2, 555, "VS", env, {
      align: "center",
      bg: "#FFFFFF",
      fg: COLORS.slate,
      border: COLORS.borderStrong,
      fontSize: 16,
      padX: 14,
      padY: 7,
    });
    ctx.restore();
  }

  // ==================== LEFT CARD: PAYPAL LOUD YELLOW BUTTON ====================
  const paypalFade = clamp(1 - exitToMatrix * 1.4);
  if (paypalFade > 0.01) {
    // PayPal bright button slams onto the page right on "bright button"
    const hijackP = prog(t, wBright - 0.15, 0.55, easeOutBack);
    const dimMerchant = prog(t, wBright, 0.45, easeOutCubic);
    const stripeFocusDim = prog(t, wStripe + 0.1, 0.6, easeOutCubic);

    ctx.save();
    ctx.globalAlpha = paypalFade * lerp(1, 0.62, stripeFocusDim);

    drawCard(ctx, leftX, cardY, leftW, cardH, {
      radius: 24,
      fill: "#FFFFFF",
      border: hijackP > 0.2 ? "rgba(245, 158, 11, 0.55)" : COLORS.borderStrong,
      borderWidth: hijackP > 0.2 ? 2.25 : 1.75,
      elevation: 1.15,
    });

    // Clip browser chrome cleanly inside top of card
    ctx.save();
    roundRectPath(ctx, leftX, cardY, leftW, cardH, 24);
    ctx.clip();
    drawBrowserBar(ctx, leftX, cardY, leftW, "nordicstudio.shop/checkout", env, COLORS.amber);
    ctx.restore();

    // Merchant cart body (dimmed slightly when PayPal hijacks visual attention)
    drawMerchantCartBody(ctx, leftX, cardY + 56, leftW, env, {
      dim: dimMerchant,
      accent: COLORS.slate,
    });

    // Standard subtle merchant button before PayPal takes over
    const btnX = leftX + 44;
    const btnY = cardY + 412;
    const btnW = leftW - 88;
    const btnH = 74;

    if (hijackP < 0.9) {
      ctx.save();
      ctx.globalAlpha *= 1 - clamp(hijackP);
      roundRectPath(ctx, btnX, btnY, btnW, btnH, 14);
      ctx.fillStyle = COLORS.bgSubtle;
      ctx.fill();
      ctx.strokeStyle = COLORS.borderStrong;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.font = fontSpec(600, 22, env);
      ctx.fillStyle = COLORS.slate;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Pay $89.00", btnX + btnW / 2, btnY + btnH / 2);
      ctx.restore();
    }

    // LOUD YELLOW PAYPAL BUTTON HIJACKING THE PAGE
    if (hijackP > 0.01) {
      const ppScale = lerp(0.55, 1.0, hijackP);
      const ppW = btnW * 1.04;
      const ppH = 112;
      const ppCx = leftX + leftW / 2;
      const ppCy = cardY + 462;

      ctx.save();
      ctx.translate(ppCx, ppCy);
      ctx.scale(ppScale, ppScale);

      // Radiating bright yellow attention ring
      const ringPhase = (t * 1.2) % 1;
      ctx.strokeStyle = `rgba(255, 196, 57, ${(1 - ringPhase) * 0.55})`;
      ctx.lineWidth = 4;
      roundRectPath(
        ctx,
        -ppW / 2 - ringPhase * 22,
        -ppH / 2 - ringPhase * 16,
        ppW + ringPhase * 44,
        ppH + ringPhase * 32,
        56 + ringPhase * 12
      );
      ctx.stroke();

      // Oversized bright yellow pill button
      ctx.shadowColor = "rgba(245, 158, 11, 0.36)";
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 10;
      roundRectPath(ctx, -ppW / 2, -ppH / 2, ppW, ppH, ppH / 2);
      ctx.fillStyle = COLORS.paypalYellow;
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "#E5A812";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // PayPal icon + bold brand wordmark (measured accurately at matching font sizes)
      ctx.font = fontSpec(800, 36, env);
      const payW = ctx.measureText("Pay").width;
      const palW = ctx.measureText("Pal").width;
      ctx.font = fontSpec(700, 23, env);
      const chkW = ctx.measureText("Checkout").width;
      const totalLockupW = 48 + 14 + payW + palW + 16 + chkW;
      const startLockX = -totalLockupW / 2;

      drawPayPalMark(ctx, startLockX + 22, 0, 44);
      ctx.font = fontSpec(800, 36, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const textX = startLockX + 58;
      ctx.fillStyle = COLORS.paypalNavy;
      ctx.fillText("Pay", textX, 1);
      ctx.fillStyle = COLORS.paypalBlue;
      ctx.fillText("Pal", textX + payW, 1);

      ctx.font = fontSpec(700, 23, env);
      ctx.fillStyle = COLORS.paypalNavy;
      ctx.fillText("Checkout", textX + payW + palW + 16, 2);
      ctx.restore();

      // Redirect micro-badge below button
      const tagP = prog(t, wBright + 0.35, 0.45, easeOutCubic);
      if (tagP > 0.01) {
        ctx.save();
        ctx.globalAlpha *= tagP;
        drawPill(ctx, leftX + leftW / 2, cardY + 592, "BRANDED REDIRECT · PAYPAL.COM ↗", env, {
          align: "center",
          bg: COLORS.crimsonSoft,
          fg: COLORS.crimson,
          border: COLORS.crimsonBorder,
          fontSize: 16,
        });
        ctx.restore();
      }
    }

    ctx.restore();
  }

  // ==================== RIGHT CARD: NATIVE MERCHANT CHECKOUT + HIDDEN STRIPE LAYER ====================
  const stripeRevealP = prog(t, wStripe - 0.1, 0.85, easeOutQuart);
  const liftX = -22 * stripeRevealP;
  const liftY = -28 * stripeRevealP;

  // During exit into Scene 2, the right card shrinks smoothly toward the Nasdaq matrix center
  const cardScaleX = lerp(1, 0.25, exitToMatrix);
  const cardScaleY = lerp(1, 0.25, exitToMatrix);
  const cardCenterX = lerp(rightX + rightW / 2, 1280, exitToMatrix);
  const cardCenterY = lerp(cardY + cardH / 2, 540, exitToMatrix);

  ctx.save();
  ctx.globalAlpha = clamp(1 - exitToMatrix * 1.15);
  ctx.translate(cardCenterX, cardCenterY);
  ctx.scale(cardScaleX, cardScaleY);
  ctx.translate(-(rightX + rightW / 2), -(cardY + cardH / 2));

  // A. HIDDEN STRIPE INFRASTRUCTURE SLAB TUCKED UNDERNEATH THE MERCHANT CARD
  if (stripeRevealP > 0.01) {
    const slabX = rightX + 18 * stripeRevealP;
    const slabY = cardY + 34 * stripeRevealP;

    ctx.save();
    ctx.globalAlpha *= stripeRevealP;

    // Subtle pulsing indigo glow halo underneath
    const pulse = 0.5 + 0.5 * Math.sin(t * 4.2);
    ctx.shadowColor = `rgba(91, 75, 255, ${0.22 + pulse * 0.14})`;
    ctx.shadowBlur = 36 + pulse * 14;
    ctx.shadowOffsetY = 14;

    // Electric indigo blueprint infrastructure slab
    const slabGrad = ctx.createLinearGradient(slabX, slabY, slabX + rightW, slabY + cardH);
    slabGrad.addColorStop(0, "#1E1B4B");
    slabGrad.addColorStop(1, "#312E81");
    roundRectPath(ctx, slabX, slabY, rightW, cardH, 24);
    ctx.fillStyle = slabGrad;
    ctx.fill();
    ctx.shadowColor = "transparent";

    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Flowing indigo data packets along bottom visible infrastructure ledge
    const ledgeY = slabY + cardH - 32;
    ctx.strokeStyle = "rgba(129, 140, 248, 0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(slabX + 40, ledgeY);
    ctx.lineTo(slabX + rightW - 40, ledgeY);
    ctx.stroke();

    for (let i = 0; i < 4; i++) {
      const px = slabX + 40 + (((t * 190 + i * 185) % (rightW - 80)));
      ctx.fillStyle = "#A5B4FC";
      ctx.beginPath();
      ctx.arc(px, ledgeY, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp "stripe" wordmark peeking along the exposed bottom-right infrastructure layer
    drawStripeWordmark(ctx, slabX + rightW - 112, ledgeY - 2, 34, env, "#FFFFFF");

    ctx.font = fontSpec(600, 15, env);
    ctx.fillStyle = "rgba(199, 210, 254, 0.9)";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("BACKGROUND PAYMENT RAIL · ACTIVE", slabX + 44, ledgeY);

    // Pulsing emerald status dot
    ctx.fillStyle = COLORS.emerald;
    ctx.beginPath();
    ctx.arc(slabX + 28, ledgeY, 5 + pulse * 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // B. NATIVE MERCHANT CHECKOUT CARD FLOATING CLEANLY ON TOP
  ctx.save();
  ctx.translate(liftX, liftY);

  // Cycle merchant's custom brand accent smoothly on "merchants kept full control of their own checkout design"
  const themePhase = prog(t, wControl - 0.15, 2.2, easeInOutCubic);
  let merchantAccent = COLORS.ink;
  let merchantLabel = "Pay $89.00";
  let swatchIdx = 0;
  if (themePhase > 0.66) {
    merchantAccent = "#0F766E"; // boutique deep teal
    swatchIdx = 2;
  } else if (themePhase > 0.32) {
    merchantAccent = "#B45309"; // warm studio amber-terracotta
    swatchIdx = 1;
  }

  drawCard(ctx, rightX, cardY, rightW, cardH, {
    radius: 24,
    fill: "#FFFFFF",
    border: stripeRevealP > 0.2 ? COLORS.indigoBorder : COLORS.borderStrong,
    borderWidth: 2,
    elevation: 1.3,
    accentGlow: stripeRevealP > 0.2,
  });

  ctx.save();
  roundRectPath(ctx, rightX, cardY, rightW, cardH, 24);
  ctx.clip();
  drawBrowserBar(ctx, rightX, cardY, rightW, "nordicstudio.shop/checkout", env, COLORS.emerald);
  ctx.restore();

  drawMerchantCartBody(ctx, rightX, cardY + 56, rightW, env, {
    dim: 0,
    accent: merchantAccent,
  });

  // Clean, cohesive native merchant pay button (zero third-party branding!)
  const rBtnX = rightX + 44;
  const rBtnY = cardY + 418;
  const rBtnW = rightW - 88;
  const rBtnH = 82;

  roundRectPath(ctx, rBtnX, rBtnY, rBtnW, rBtnH, 16);
  ctx.fillStyle = merchantAccent;
  ctx.fill();

  ctx.font = fontSpec(700, 25, env);
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(merchantLabel, rBtnX + rBtnW / 2, rBtnY + rBtnH / 2 + 1);

  // Merchant design-control swatch selector (lights up on "full control of their own checkout design")
  const swatchP = prog(t, wControl - 0.35, 0.55, easeOutCubic);
  if (swatchP > 0.01) {
    ctx.save();
    ctx.globalAlpha *= swatchP;
    const swY = cardY + 558;
    const swatches = [COLORS.ink, "#B45309", "#0F766E"];

    ctx.font = fontSpec(600, 16, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("100% NATIVE BRAND UI", rightX + 48, swY);

    for (let i = 0; i < swatches.length; i++) {
      const sx = rightX + rightW - 146 + i * 38;
      if (i === swatchIdx) {
        ctx.strokeStyle = swatches[i];
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(sx, swY, 13, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = swatches[i];
      ctx.beginPath();
      ctx.arc(sx, swY, 8.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore(); // end native card lift
  ctx.restore(); // end right card scale
}
