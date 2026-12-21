// Scene 1 (0.0s -> ~13.6s): Three everyday checkout cards peel back to reveal Stripe's hidden payment layer
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  prog,
  easeOutCubic,
  easeOutQuart,
  easeInOutCubic,
  easeOutBack,
  easeInOutQuart,
} from "/shared/ease.js";
import {
  drawCard,
  drawPill,
  drawCheckmark,
  roundRectPath,
  drawStripeWordmark,
  drawAIIcon,
  drawCarIcon,
  drawBagIcon,
} from "/shared/ui.js";

function drawCheckoutCard(ctx, cx, cy, w, h, spec, state, env) {
  const { enterP, checkP, peelP, scanP } = state;
  if (enterP <= 0.001) return;

  ctx.save();
  ctx.translate(cx, cy);

  // Subtle peel-back elevation and tilt
  const liftY = lerp(64, 0, enterP) - peelP * 205;
  const scale = lerp(0.88, 1, enterP) * lerp(1, 0.78, peelP);
  const rot = spec.peelRot * peelP;
  const shiftX = spec.peelDx * peelP;

  ctx.translate(shiftX, liftY);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.globalAlpha = clamp(enterP * 1.35) * lerp(1, 0.92, peelP);

  const x = -w / 2;
  const y = -h / 2;

  // Main floating white card
  drawCard(ctx, x, y, w, h, {
    radius: 24,
    elevation: 1 + peelP * 0.55,
    border: checkP > 0.15 ? "rgba(16, 185, 129, 0.38)" : COLORS.border,
    borderWidth: 1.75,
  });

  // Top browser/app header strip
  ctx.save();
  roundRectPath(ctx, x, y, w, 58, 24);
  ctx.fillStyle = COLORS.cardMuted;
  ctx.fill();
  ctx.fillRect(x, y + 34, w, 24);
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y + 58);
  ctx.lineTo(x + w, y + 58);
  ctx.stroke();

  // Window dots
  const dotColors = ["#E5E7EB", "#E5E7EB", "#E5E7EB"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = dotColors[i];
    ctx.beginPath();
    ctx.arc(x + 26 + i * 16, y + 29, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle domain / checkout label in header
  ctx.font = fontSpec(600, 16, env);
  ctx.fillStyle = COLORS.slateLight;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText(spec.domain, x + w - 24, y + 29);
  ctx.restore();

  // Brand icon badge + merchant title
  const iconCx = x + 52;
  const iconCy = y + 112;
  roundRectPath(ctx, iconCx - 26, iconCy - 26, 52, 52, 14);
  ctx.fillStyle = spec.iconBg;
  ctx.fill();
  if (spec.kind === "ai") drawAIIcon(ctx, iconCx, iconCy, 17, spec.iconFg);
  else if (spec.kind === "ride") drawCarIcon(ctx, iconCx, iconCy, 18, spec.iconFg);
  else drawBagIcon(ctx, iconCx, iconCy, 17, spec.iconFg);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = fontSpec(700, 26, env);
  ctx.fillStyle = COLORS.ink;
  ctx.fillText(spec.title, x + 94, y + 108);

  ctx.font = fontSpec(500, 18, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText(spec.subtitle, x + 94, y + 134);

  // Subtle divider
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 28, y + 162);
  ctx.lineTo(x + w - 28, y + 162);
  ctx.stroke();

  // Line item / card visual detail
  ctx.font = fontSpec(500, 18, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText(spec.itemLabel, x + 28, y + 202);

  ctx.font = fontSpec(700, 34, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "right";
  ctx.fillText(spec.price, x + w - 28, y + 206);

  // Masked card row
  roundRectPath(ctx, x + 28, y + 228, w - 56, 48, 12);
  ctx.fillStyle = COLORS.bgSubtle;
  ctx.fill();
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Mini card chip icon
  roundRectPath(ctx, x + 44, y + 242, 28, 20, 4);
  ctx.fillStyle = COLORS.ink;
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(x + 48, y + 249, 10, 4);

  ctx.font = fontSpec(600, 17, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("••••  ••••  4242", x + 84, y + 253);

  // Checkout button -> transforms into emerald Paid confirmation
  const btnX = x + 28;
  const btnY = y + 296;
  const btnW = w - 56;
  const btnH = 62;

  const isPaid = checkP > 0.05;
  const btnFill = isPaid ? COLORS.emeraldSoft : COLORS.ink;
  const btnBorder = isPaid ? COLORS.emeraldBorder : COLORS.ink;

  roundRectPath(ctx, btnX, btnY, btnW, btnH, 14);
  ctx.fillStyle = btnFill;
  ctx.fill();
  ctx.strokeStyle = btnBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  if (!isPaid) {
    ctx.font = fontSpec(700, 20, env);
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`Pay ${spec.price}`, btnX + btnW / 2, btnY + btnH / 2 + 1);
  } else {
    drawCheckmark(ctx, btnX + btnW / 2 - 42, btnY + btnH / 2, 16, checkP, {
      bg: COLORS.emerald,
      ringGlow: true,
    });
    ctx.font = fontSpec(700, 20, env);
    ctx.fillStyle = COLORS.emerald;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.globalAlpha *= clamp((checkP - 0.1) / 0.45);
    ctx.fillText("Paid", btnX + btnW / 2 - 14, btnY + btnH / 2 + 1);
  }

  // Subtle scan sweep when narration says "whose name never appeared on the checkout screen"
  if (scanP > 0 && scanP < 1) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 24);
    ctx.clip();
    const scanY = y + scanP * h;
    const sg = ctx.createLinearGradient(0, scanY - 46, 0, scanY + 12);
    sg.addColorStop(0, "rgba(91, 75, 255, 0)");
    sg.addColorStop(0.75, "rgba(91, 75, 255, 0.14)");
    sg.addColorStop(1, "rgba(91, 75, 255, 0.35)");
    ctx.fillStyle = sg;
    ctx.fillRect(x, scanY - 46, w, 58);

    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, scanY);
    ctx.lineTo(x + w, scanY);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

export function renderCheckoutsScene(ctx, t, env, cues) {
  const W = env.width;
  const H = env.height;

  const {
    wChatGPT,
    wRide,
    wOnline,
    wMoney,
    wNever,
    wCheckout,
    wStripe,
    scene2Start,
  } = cues;

  // Exit transition into Scene 2 (Volume ring)
  const exitP = prog(t, scene2Start, 0.85, easeInOutCubic);

  // Card arrival timings (strictly synced to narration; frame 0 already alive with card 1 entering)
  const c1Enter = prog(t, -0.22, 0.85, easeOutBack);
  const c1Check = prog(t, wChatGPT + 0.45, 0.65, easeOutCubic);

  const c2Enter = prog(t, wRide - 0.45, 0.72, easeOutBack);
  const c2Check = prog(t, wRide + 0.38, 0.62, easeOutCubic);

  const c3Enter = prog(t, wOnline - 0.55, 0.72, easeOutBack);
  const c3Check = prog(t, wOnline + 0.38, 0.62, easeOutCubic);

  // Payment packets flowing from cards downward into hidden layer
  const flowP = prog(t, wMoney - 0.1, 1.35, easeOutCubic);

  // Subtle scan sweep across cards ("whose name never appeared")
  const scanP = prog(t, wNever - 0.15, 1.35, easeInOutCubic);

  // Peel back cards upward to expose the hidden Stripe layer underneath
  const peelP = prog(t, wCheckout - 0.35, 1.35, easeInOutQuart);

  // Stripe brand lock-in ("That company is Stripe")
  const stripeP = prog(t, wStripe - 0.12, 0.75, easeOutBack);
  const rippleP = prog(t, wStripe - 0.05, 1.45, easeOutQuart);

  const cards = [
    {
      cx: W * 0.215,
      cy: H * 0.51,
      title: "ChatGPT Plus",
      subtitle: "Monthly subscription",
      domain: "checkout.openai.com",
      itemLabel: "Plus Plan",
      price: "$20.00",
      kind: "ai",
      iconBg: "#111318",
      iconFg: "#FFFFFF",
      enterP: c1Enter,
      checkP: c1Check,
      peelRot: -0.055,
      peelDx: -36,
    },
    {
      cx: W * 0.5,
      cy: H * 0.51,
      title: "City Ride",
      subtitle: "Airport → Downtown",
      domain: "pay.rideshare.app",
      itemLabel: "Trip Fare",
      price: "$18.40",
      kind: "ride",
      iconBg: COLORS.indigoSoft,
      iconFg: COLORS.indigo,
      enterP: c2Enter,
      checkP: c2Check,
      peelRot: 0,
      peelDx: 0,
    },
    {
      cx: W * 0.785,
      cy: H * 0.51,
      title: "Atelier Goods",
      subtitle: "Order #8492",
      domain: "shop.atelier.co",
      itemLabel: "2 Items",
      price: "$64.00",
      kind: "bag",
      iconBg: COLORS.emeraldSoft,
      iconFg: COLORS.emerald,
      enterP: c3Enter,
      checkP: c3Check,
      peelRot: 0.055,
      peelDx: 36,
    },
  ];

  // 1. HIDDEN PAYMENT LAYER UNDERNEATH (revealed cleanly as cards peel up)
  const hubCx = W * 0.5;
  const hubCy = H * 0.67;
  const layerAlpha = clamp(flowP * 0.45 + peelP * 0.75) * (1 - exitP);

  if (layerAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = layerAlpha;

    // Architectural payment rail slab
    const slabW = 1120;
    const slabH = 270;
    const slabX = hubCx - slabW / 2;
    const slabY = hubCy - slabH / 2 + lerp(40, 0, peelP);

    drawCard(ctx, slabX, slabY, slabW, slabH, {
      radius: 28,
      fill: "#FFFFFF",
      border: stripeP > 0.1 ? COLORS.indigoBorder : COLORS.borderStrong,
      borderWidth: 2,
      elevation: 1.2,
      accentGlow: stripeP > 0.1,
    });

    // Subtle indigo grid inside the hidden payment layer
    ctx.save();
    roundRectPath(ctx, slabX, slabY, slabW, slabH, 28);
    ctx.clip();
    ctx.strokeStyle = "rgba(91, 75, 255, 0.075)";
    ctx.lineWidth = 1;
    for (let gx = slabX + 40; gx < slabX + slabW; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, slabY);
      ctx.lineTo(gx, slabY + slabH);
      ctx.stroke();
    }
    for (let gy = slabY + 40; gy < slabY + slabH; gy += 40) {
      ctx.beginPath();
      ctx.moveTo(slabX, gy);
      ctx.lineTo(slabX + slabW, gy);
      ctx.stroke();
    }
    ctx.restore();

    // Subtle layer eyebrow label
    drawPill(ctx, hubCx, slabY + 42, stripeP > 0.15 ? "PAYMENT INFRASTRUCTURE" : "HIDDEN PAYMENT LAYER", env, {
      align: "center",
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 15,
      dotColor: COLORS.indigo,
    });

    // Connecting payment rails from each of the 3 checkout cards into the central hub
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const startX = c.cx + c.peelDx * peelP;
      const startY = c.cy + 150 - peelP * 205;
      const endX = hubCx + (i - 1) * 240;
      const endY = slabY + 12;

      ctx.save();
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 7]);
      ctx.lineDashOffset = -t * 48;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      const midY = lerp(startY, endY, 0.55);
      ctx.bezierCurveTo(startX, midY, endX, midY, endX, endY);
      ctx.stroke();
      ctx.restore();

      // Animated electric-indigo payment packets moving along the curve
      if (flowP > 0.05) {
        for (let k = 0; k < 2; k++) {
          const u = ((t * 0.95 + i * 0.27 + k * 0.5) % 1);
          const inv = 1 - u;
          const midY = lerp(startY, endY, 0.55);
          // Cubic bezier point
          const px =
            inv * inv * inv * startX +
            3 * inv * inv * u * startX +
            3 * inv * u * u * endX +
            u * u * u * endX;
          const py =
            inv * inv * inv * startY +
            3 * inv * inv * u * midY +
            3 * inv * u * u * midY +
            u * u * u * endY;

          ctx.save();
          ctx.fillStyle = COLORS.indigo;
          ctx.shadowColor = COLORS.indigo;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // Before "Stripe" is named: enigmatic pulsing nodes; after: bold Stripe wordmark lock-in
    if (stripeP < 0.95) {
      ctx.save();
      ctx.globalAlpha = (1 - stripeP) * layerAlpha;
      const nodeOffsets = [-240, -120, 0, 120, 240];
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hubCx - 240, slabY + 150);
      ctx.lineTo(hubCx + 240, slabY + 150);
      ctx.stroke();

      for (let i = 0; i < nodeOffsets.length; i++) {
        const nx = hubCx + nodeOffsets[i];
        const ny = slabY + 150;
        const pulse = 1 + 0.16 * Math.sin(t * 5 + i * 0.9);
        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = COLORS.indigo;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(nx, ny, 14 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = COLORS.indigo;
        ctx.beginPath();
        ctx.arc(nx, ny, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Stripe Wordmark Reveal ("That company is Stripe")
    if (stripeP > 0.01) {
      ctx.save();
      const sy = slabY + 154;
      ctx.translate(hubCx, sy);
      const sc = lerp(0.72, 1, stripeP) * lerp(1, 0.85, exitP);
      ctx.scale(sc, sc);
      ctx.globalAlpha = clamp(stripeP * 1.4) * (1 - exitP);

      // Radiating pulse ring that seeds Scene 2's GDP ring
      if (rippleP > 0 && rippleP < 1) {
        ctx.strokeStyle = `rgba(91, 75, 255, ${(1 - rippleP) * 0.5})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 70 + rippleP * 260, 0, Math.PI * 2);
        ctx.stroke();
      }

      drawStripeWordmark(ctx, 0, 0, 108, env, COLORS.indigo);
      ctx.restore();
    }

    ctx.restore();
  }

  // 2. THREE FLOATING CHECKOUT CARDS (fade & lift out cleanly during Scene 2 exit)
  ctx.save();
  ctx.globalAlpha = 1 - exitP;
  if (exitP > 0) {
    ctx.translate(0, -exitP * 90);
  }
  const cardW = 456;
  const cardH = 386;
  for (const c of cards) {
    drawCheckoutCard(
      ctx,
      c.cx,
      c.cy,
      cardW,
      cardH,
      c,
      {
        enterP: c.enterP,
        checkP: c.checkP,
        peelP,
        scanP,
      },
      env
    );
  }
  ctx.restore();

  // Subtle opening eyebrow at top ("EVERYDAY CHECKOUT" -> visible from t=0, fades before peel)
  const eyebrowAlpha = prog(t, -0.25, 0.45, easeOutCubic) * (1 - prog(t, wCheckout - 0.4, 0.5, easeOutCubic));
  if (eyebrowAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = eyebrowAlpha;
    drawPill(ctx, W * 0.5, 118, "EVERYDAY CHECKOUT", env, {
      align: "center",
      bg: "#FFFFFF",
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 17,
      dotColor: COLORS.emerald,
    });
    ctx.restore();
  }
}
