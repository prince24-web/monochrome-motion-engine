// Scene 3 (~20.8s -> 30.91s): $159B Valuation Pillar towering over PayPal & Traditional Banks + Handoff to sec02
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
  drawSourceTag,
  drawStripeWordmark,
  drawPayPalMark,
  drawBankIcon,
  roundRectPath,
} from "/shared/ui.js";

export function renderValuationScene(ctx, t, env, cues) {
  const W = env.width;
  const H = env.height;
  const { scene3Start, w159, wPrivate, wPayPal, wBanks } = cues;

  const enterP = prog(t, scene3Start, 0.72, easeOutQuart);
  if (enterP <= 0.001) return;

  // Pillar animations synced to narration:
  // First rises to Feb 2025 $91.5B baseline right as Feb 2026 scene opens (no empty chart!),
  // then rockets upward to $159B right on "valued them at 159 billion dollars"
  const baseBarP = prog(t, scene3Start + 0.25, 0.78, easeOutQuart);
  const surgeP = prog(t, w159 - 0.45, 0.95, easeOutQuart);
  const stripeValB = lerp(0, 91.5, baseBarP) + lerp(0, 159 - 91.5, surgeP);
  const privateBadgeP = prog(t, wPrivate - 0.15, 0.55, easeOutBack);

  const paypalBarP = prog(t, wPayPal - 0.35, 0.62, easeOutQuart);
  const banksBarP = prog(t, wBanks - 0.95, 0.58, easeOutQuart);
  const banksBar2P = prog(t, wBanks - 0.80, 0.58, easeOutQuart);

  // Handoff to sec02 (final ~0.95s): clean checkout button outline slides in from the left
  // while Stripe's $159B pillar stays anchored right-of-center!
  const handoffP = prog(t, 29.98, 1.05, easeInOutQuart);

  ctx.save();
  ctx.globalAlpha = enterP;

  // Chart baseline geometry (sits cleanly inside 1920x1080 safe area)
  const baseY = 890;
  const maxBarH = 540; // corresponds to $160B scale
  const scalePerB = maxBarH / 160;

  // Top header row (shifts subtly as handoff begins)
  ctx.save();
  ctx.globalAlpha = enterP * lerp(1, 0.55, handoffP);
  drawPill(ctx, 120, 118, "FEB 2026 · TENDER OFFER", env, {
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
  ctx.fillText("Valuation Comparison", 120, 178);
  ctx.restore();

  // Subtle horizontal reference grid lines ($50B, $100B, $150B)
  const gridLeft = 120;
  const gridRight = W - 120;
  ctx.save();
  ctx.globalAlpha = enterP * lerp(1, 0.45, handoffP);
  for (const val of [50, 100, 150]) {
    const gy = baseY - val * scalePerB;
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.moveTo(gridLeft, gy);
    ctx.lineTo(gridRight, gy);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.font = fontSpec(600, 17, env);
    ctx.fillStyle = COLORS.slateLight;
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(`$${val}B`, gridLeft, gy - 8);
  }
  ctx.restore();

  // Solid baseline
  ctx.save();
  ctx.strokeStyle = COLORS.borderStrong;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(lerp(gridLeft, 760, handoffP), baseY);
  ctx.lineTo(gridRight, baseY);
  ctx.stroke();
  ctx.restore();

  // 1. COMPARISON BARS ON THE LEFT (PayPal + Traditional Banks) — recede cleanly during handoff
  const compFade = clamp(1 - handoffP * 1.65);
  const compShiftX = -handoffP * 120;

  if (compFade > 0.02) {
    ctx.save();
    ctx.globalAlpha = compFade;
    ctx.translate(compShiftX, 0);

    const comps = [
      {
        label: "PayPal",
        sub: "Public Fintech",
        valB: 75,
        x: 360,
        w: 196,
        p: paypalBarP,
        kind: "paypal",
        fill: "#EEF4FB",
        border: "rgba(0, 121, 193, 0.35)",
        accent: COLORS.paypalNavy,
      },
      {
        label: "PNC Bank",
        sub: "Traditional Bank",
        valB: 78,
        x: 630,
        w: 186,
        p: banksBarP,
        kind: "bank",
        fill: "#F1F5F9",
        border: COLORS.borderStrong,
        accent: COLORS.slate,
      },
      {
        label: "U.S. Bank",
        sub: "Traditional Bank",
        valB: 74,
        x: 880,
        w: 186,
        p: banksBar2P,
        kind: "bank",
        fill: "#F1F5F9",
        border: COLORS.borderStrong,
        accent: COLORS.slate,
      },
    ];

    for (const bar of comps) {
      if (bar.p <= 0.005) continue;
      const bh = bar.valB * scalePerB * bar.p;
      const bx = bar.x - bar.w / 2;
      const by = baseY - bh;

      // Soft bar card
      ctx.save();
      roundRectPath(ctx, bx, by, bar.w, bh, 18);
      ctx.fillStyle = bar.fill;
      ctx.fill();
      ctx.strokeStyle = bar.border;
      ctx.lineWidth = 1.75;
      ctx.stroke();
      ctx.restore();

      // Value label above bar
      ctx.save();
      ctx.globalAlpha *= clamp((bar.p - 0.15) / 0.5);
      ctx.font = fontSpec(700, 32, env);
      ctx.fillStyle = bar.accent;
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(`~$${Math.round(bar.valB * bar.p)}B`, bar.x, by - 16);

      // Brand icon inside top of bar
      if (bh > 90) {
        if (bar.kind === "paypal") {
          drawPayPalMark(ctx, bar.x, by + 50, 42);
        } else {
          drawBankIcon(ctx, bar.x, by + 50, 38, COLORS.slate);
        }
      }

      // X-axis label below baseline
      ctx.font = fontSpec(700, 22, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(bar.label, bar.x, baseY + 18);

      ctx.font = fontSpec(500, 16, env);
      ctx.fillStyle = COLORS.slateLight;
      ctx.fillText(bar.sub, bar.x, baseY + 48);
      ctx.restore();
    }

    ctx.restore();
  }

  // 2. STRIPE $159B TOWERING PILLAR (settled right-of-center)
  const stripeCx = lerp(1360, 1410, handoffP);
  const stripeW = 290;
  const stripeH = stripeValB * scalePerB;
  const stripeX = stripeCx - stripeW / 2;
  const stripeY = baseY - stripeH;

  if (stripeValB > 1) {
    // Dashed dominance leader line extending left from top of Stripe pillar when PayPal appears
    if (paypalBarP > 0.25) {
      ctx.save();
      ctx.globalAlpha = clamp((paypalBarP - 0.25) / 0.5) * compFade;
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(260, stripeY + 2);
      ctx.lineTo(stripeX - 10, stripeY + 2);
      ctx.stroke();
      ctx.restore();
    }

    // Main towering electric-indigo pillar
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

    // Subtle vertical light highlight inside pillar
    ctx.save();
    roundRectPath(ctx, stripeX + 10, stripeY + 10, stripeW - 20, Math.max(0, stripeH - 20), 16);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Prior valuation marker ($91.5B Feb 2025) subtly inscribed on the pillar once it surges above
    const prevY = baseY - 91.5 * scalePerB;
    if (stripeY < prevY - 40) {
      ctx.save();
      ctx.globalAlpha = clamp((prevY - stripeY - 40) / 80) * 0.72;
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
    }

    // Crisp white Stripe wordmark inside upper pillar
    if (stripeH > 150) {
      drawStripeWordmark(ctx, stripeCx, stripeY + 72, 54, env, "#FFFFFF");
    }

    // Hero valuation figure crowning the pillar ($91.5B -> surges to $159B)
    const displayStr = surgeP < 0.05 ? `$${stripeValB.toFixed(1)}B` : `$${Math.round(stripeValB)}B`;
    ctx.save();
    ctx.font = fontSpec(800, lerp(62, 76, surgeP), env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(displayStr, stripeCx, stripeY - 22);

    // Date tag above $91.5B before the surge, replaced by PRIVATE SOFTWARE CO. after
    if (surgeP < 0.25) {
      ctx.globalAlpha = clamp(baseBarP) * (1 - surgeP * 4);
      drawPill(ctx, stripeCx, stripeY - 104, "FEB 2025 BASELINE", env, {
        align: "center",
        bg: "#FFFFFF",
        fg: COLORS.slate,
        border: COLORS.border,
        fontSize: 15,
      });
    } else if (privateBadgeP > 0.01) {
      ctx.globalAlpha = clamp(privateBadgeP);
      drawPill(ctx, stripeCx, stripeY - 122, "PRIVATE SOFTWARE CO.", env, {
        align: "center",
        bg: "#FFFFFF",
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 16,
        dotColor: COLORS.emerald,
      });
    }
    ctx.restore();

    // Bottom label under pillar
    ctx.font = fontSpec(700, 24, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText("Stripe", stripeCx, baseY + 18);

    ctx.font = fontSpec(600, 16, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.fillText("Private Valuation", stripeCx, baseY + 48);
  }

  // 3. HANDOFF TO SEC02: Clean checkout button outline sliding in from the left
  if (handoffP > 0.005) {
    const cardW = 540;
    const cardH = 300;
    const cardX = lerp(-cardW - 40, 150, handoffP);
    const cardY = H * 0.5 - cardH / 2 + 10;

    ctx.save();
    ctx.globalAlpha = clamp(handoffP * 1.35);

    // Minimalist white checkout card outline
    drawCard(ctx, cardX, cardY, cardW, cardH, {
      radius: 24,
      fill: "#FFFFFF",
      border: COLORS.borderStrong,
      borderWidth: 2,
      elevation: 1.1,
    });

    // Minimal header skeleton lines
    roundRectPath(ctx, cardX + 36, cardY + 38, 150, 14, 7);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();

    roundRectPath(ctx, cardX + 36, cardY + 66, 260, 12, 6);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();

    // Clean checkout button outline (dashed/crisp outline ready for sec02's split-screen PayPal vs Stripe contrast)
    const btnX = cardX + 36;
    const btnY = cardY + 148;
    const btnW = cardW - 72;
    const btnH = 88;

    roundRectPath(ctx, btnX, btnY, btnW, btnH, 16);
    ctx.fillStyle = COLORS.bg;
    ctx.fill();
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 7]);
    ctx.lineDashOffset = -t * 36;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = fontSpec(700, 24, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Checkout", btnX + btnW / 2, btnY + btnH / 2 + 1);

    ctx.restore();
  }

  // Source attribution
  drawSourceTag(ctx, W, H, "Source: Stripe Newsroom, Feb 2026", env, enterP);

  ctx.restore();
}
