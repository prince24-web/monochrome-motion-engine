// Scene renderers for sec08: How the Money Actually Works (4:49–5:36)
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  easeOutBack,
  prog,
} from "/shared/ease.js";
import {
  roundRectPath,
  drawCard,
  drawPill,
  drawCheckmark,
  drawSourceTag,
  drawStripeWordmark,
  drawBankIcon,
  drawAIIcon,
} from "/shared/ui.js";
import {
  drawVisaMark,
  drawMastercardMark,
  drawAdyenWordmark,
  strokePartialBezier,
  drawBezierPackets,
  drawBracket,
  drawDiagonalHatch,
  drawArchitecturalBaseRail,
} from "./helpers.js";

// ============================================================================
// SCENES 1 & 2 (0.0s – 21.8s)
// Single $100 transaction card -> $1.9T volume stream -> horizontal $100 bar ->
// Illusion vs thin margin -> 2.9% + 30¢ ($3.20) magnified dissection ->
// Interchange peel-away (Issuing Bank + Visa & Mastercard) -> Stripe thin sliver
// ============================================================================
export function renderScene1And2(ctx, t, env, W, H, tm) {
  // Fade/handoff out into Scene 3 around t=20.8–21.8
  const exitP = prog(t, tm.s3Start - 0.35, 0.9, easeInOutCubic);
  if (exitP >= 1) return;

  // Morph progress from single $100 card (t=0..3.6) to horizontal $100 bar (t=3.85..4.9)
  const morphP = prog(t, tm.expandBar, 0.95, easeInOutCubic);

  // Volume stream header ($1.9T / YEAR) active from 0.75s to 8.8s
  const volIn = prog(t, tm.trillion, 0.55, easeOutCubic);
  const volOut = prog(t, tm.thin - 0.2, 0.55, easeInOutCubic);
  const volAlpha = volIn * (1 - volOut) * (1 - exitP);

  // Exaggerated "assumed huge slice" (t=4.5..7.3) snapping back at tm.thin (7.34s)
  const illusionIn = prog(t, tm.hugeSlice - 0.6, 0.7, easeOutCubic);
  const illusionSnap = prog(t, tm.thin, 0.65, easeOutQuart);
  const illusionAlpha = illusionIn * (1 - prog(t, tm.thin + 0.55, 0.35, easeOutCubic));

  // Standard rate 2.9% + 30c reveal
  const rateIn = prog(t, tm.standardRate, 0.55, easeOutCubic);
  const pct29In = prog(t, tm.pct29, 0.45, easeOutBack);
  const cents30In = prog(t, tm.cents30, 0.45, easeOutBack);

  // Magnified $3.20 dissection bar opens below the $100 bar (starts cleanly after 2.9% + 30c lands)
  const zoomIn = prog(t, tm.cents30 + 1.05, 0.85, easeInOutCubic);

  // Interchange peel-away (t=14.4..20.4)
  const splitIn = prog(t, tm.mostOfFee, 0.65, easeOutCubic);
  const peelP = prog(t, tm.goesStraight, 1.35, easeInOutCubic);
  const bankCardIn = prog(t, tm.customersBank - 0.25, 0.55, easeOutBack);
  const networkCardIn = prog(t, tm.visa - 0.35, 0.55, easeOutBack);
  const interchangeBadgeIn = prog(t, tm.interchange - 0.2, 0.45, easeOutCubic);

  ctx.save();

  // ---- TOP VOLUME STREAM ($1.9T / YEAR) ----
  if (volAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = volAlpha;
    const headerY = lerp(175, 140, morphP);

    // Subtle horizontal pipeline behind the badge
    const railY = headerY;
    ctx.strokeStyle = COLORS.indigoBorder;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(220, railY);
    ctx.lineTo(W - 220, railY);
    ctx.stroke();

    // Animated indigo volume packets streaming across the top rail
    const p0 = { x: 220, y: railY };
    const p1 = { x: W * 0.38, y: railY };
    const p2 = { x: W * 0.62, y: railY };
    const p3 = { x: W - 220, y: railY };
    drawBezierPackets(ctx, p0, p1, p2, p3, t, {
      count: 7,
      speed: 0.42,
      color: COLORS.indigo,
      radius: 4.5,
      alpha: volAlpha * 0.85,
    });

    // Center floating metric card for $1.9T
    const cardW = 470;
    const cardH = 84;
    drawCard(ctx, W * 0.5 - cardW * 0.5, railY - cardH * 0.5, cardW, cardH, {
      radius: 20,
      border: COLORS.indigoBorder,
      elevation: 0.85,
      accentGlow: true,
    });

    // Animated count-up 0.0 -> 1.9
    const countP = prog(t, tm.trillion, 0.85, easeOutCubic);
    const valStr = `$${(1.9 * countP).toFixed(1)}T`;
    ctx.font = fontSpec(800, 40, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(valStr, W * 0.5 - cardW * 0.5 + 28, railY + 2);

    ctx.font = fontSpec(600, 20, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("ANNUAL VOLUME THROUGH", W * 0.5 - cardW * 0.5 + 162, railY - 12);
    drawStripeWordmark(ctx, W * 0.5 - cardW * 0.5 + 200, railY + 14, 24, env, COLORS.ink);
    ctx.restore();
  }

  // ---- MAIN $100 CARD -> HORIZONTAL $100 TRANSACTION BAR ----
  // When zoomIn activates, lift the $100 bar upward to y=215 so the magnified $3.20 bar has generous room below
  const barW = lerp(520, 1480, morphP);
  const barH = lerp(310, 116, morphP);
  const barCenterY = lerp(lerp(540, 500, morphP), 230, zoomIn);
  const barX = W * 0.5 - barW * 0.5;
  const barY = barCenterY - barH * 0.5;

  // Fade out the top $100 bar during exitP (we keep Stripe's sliver visible into Scene 3)
  const mainBarAlpha = 1 - exitP;
  if (mainBarAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = mainBarAlpha;

    // Eyebrow pill above the bar once standard rate starts
    if (rateIn > 0.01) {
      ctx.save();
      ctx.globalAlpha = rateIn * mainBarAlpha;
      drawPill(ctx, barX, barY - 36, "SINGLE ONLINE CARD TRANSACTION · $100.00", env, {
        bg: COLORS.card,
        fg: COLORS.slate,
        border: COLORS.border,
        fontSize: 16,
        dotColor: COLORS.emerald,
      });
      ctx.restore();
    }

    // Outer card / bar container
    drawCard(ctx, barX, barY, barW, barH, {
      radius: lerp(26, 20, morphP),
      fill: COLORS.card,
      border: COLORS.borderStrong,
      borderWidth: 1.75,
      elevation: lerp(1.15, 0.75, morphP),
    });

    // ---- STATE A: Single Transaction Card content (fades out as morphP -> 0.5) ----
    const cardContentAlpha = clamp(1 - morphP * 2.2);
    if (cardContentAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = cardContentAlpha * mainBarAlpha;

      // Top row: Transaction pill + Emerald Paid checkmark
      drawPill(ctx, barX + 34, barY + 46, "CARD PAYMENT", env, {
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 15,
      });
      drawCheckmark(ctx, barX + barW - 52, barY + 46, 20, 1, { ringGlow: false });

      // Hero $100.00 amount
      ctx.font = fontSpec(800, 74, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("$100.00", barX + 34, barY + 148);

      // Divider hairline
      ctx.strokeStyle = COLORS.border;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(barX + 34, barY + 216);
      ctx.lineTo(barX + barW - 34, barY + 216);
      ctx.stroke();

      // Bottom metadata row
      ctx.font = fontSpec(600, 20, env);
      ctx.fillStyle = COLORS.slate;
      ctx.fillText("VISA •••• 4242", barX + 34, barY + 260);

      ctx.textAlign = "right";
      ctx.fillStyle = COLORS.emerald;
      ctx.font = fontSpec(700, 20, env);
      ctx.fillText("Authorized", barX + barW - 34, barY + 260);
      ctx.restore();
    }

    // ---- STATE B: Horizontal $100 Breakdown Bar content (fades in as morphP > 0.4) ----
    const barContentAlpha = clamp((morphP - 0.35) / 0.65);
    if (barContentAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = barContentAlpha * mainBarAlpha;

      // Clip inside bar interior
      ctx.save();
      roundRectPath(ctx, barX + 6, barY + 6, barW - 12, barH - 12, 15);
      ctx.clip();

      const innerX = barX + 6;
      const innerY = barY + 6;
      const innerW = barW - 12;
      const innerH = barH - 12;

      // True 3.2% fee slice width on the $100 bar (~47px)
      const trueFeeFrac = 0.032;
      // Illusion slice grows to 28% then snaps back to true 3.2% at tm.thin
      const activeFeeFrac = lerp(
        lerp(0.032, 0.28, illusionIn),
        trueFeeFrac,
        illusionSnap
      );
      const feeW = innerW * activeFeeFrac;
      const merchantW = innerW - feeW;

      // Merchant portion (soft alabaster/white with subtle emerald left accent)
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(innerX, innerY, merchantW, innerH);
      ctx.fillStyle = COLORS.emerald;
      ctx.fillRect(innerX, innerY, 8, innerH);

      // Right-hand fee slice
      if (illusionSnap < 0.99 && illusionIn > 0.01) {
        // Assumed "huge slice" style with diagonal hatch
        ctx.fillStyle = COLORS.indigoSoft;
        ctx.fillRect(innerX + merchantW, innerY, feeW, innerH);
        drawDiagonalHatch(ctx, innerX + merchantW, innerY, feeW, innerH, "rgba(91, 75, 255, 0.22)", 16);
      }

      // Solid electric indigo fee block
      ctx.fillStyle = COLORS.indigo;
      ctx.globalAlpha = barContentAlpha * mainBarAlpha * lerp(0.82, 1, illusionSnap);
      ctx.fillRect(innerX + merchantW, innerY, feeW, innerH);

      // Crisp vertical cut line between merchant & fee
      ctx.globalAlpha = barContentAlpha * mainBarAlpha;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(innerX + merchantW, innerY);
      ctx.lineTo(innerX + merchantW, innerY + innerH);
      ctx.stroke();

      ctx.restore(); // end clip

      // Merchant label inside the large left segment
      const merchantAmount = (100 * (1 - activeFeeFrac)).toFixed(2);
      const merchantPct = (100 * (1 - activeFeeFrac)).toFixed(1);
      ctx.font = fontSpec(700, 32, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(`$${merchantAmount}`, barX + 34, barCenterY - 12);

      ctx.font = fontSpec(600, 18, env);
      ctx.fillStyle = COLORS.slate;
      ctx.fillText(`MERCHANT KEEPS (${merchantPct}%)`, barX + 34, barCenterY + 20);

      // Illusion callout label ("ASSUMED SLICE?")
      if (illusionAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha = illusionAlpha * mainBarAlpha;
        const sliceMidX = barX + barW - (barW * activeFeeFrac) * 0.5;
        ctx.font = fontSpec(800, 26, env);
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        if (activeFeeFrac > 0.14) {
          ctx.fillText("HUGE SLICE?", sliceMidX, barCenterY);
        }
        ctx.restore();
      }

      // Thin margin / $3.20 callout pill above right end of bar
      if (illusionSnap > 0.3) {
        const tagAlpha = clamp((illusionSnap - 0.3) / 0.7) * mainBarAlpha;
        ctx.save();
        ctx.globalAlpha = tagAlpha;
        const labelText = rateIn > 0.25 ? "TOTAL FEE · $3.20 (3.2%)" : "ACTUAL FEE · 3.2%";
        drawPill(ctx, barX + barW, barY - 36, labelText, env, {
          bg: COLORS.indigoSoft,
          fg: COLORS.indigo,
          border: COLORS.indigoBorder,
          fontSize: 17,
          align: "right",
        });
        ctx.restore();
      }

      // ---- STANDARD US RATE FORMULA BADGE (2.9% + 30¢) ----
      // Appears right under the bar before magnifying, then docks cleanly beside the magnified bar
      if (pct29In > 0.01) {
        const formulaY = lerp(barY + barH + 74, 345, zoomIn);
        const formulaAlpha = pct29In * mainBarAlpha;
        ctx.save();
        ctx.globalAlpha = formulaAlpha;

        const pillCenterX = W * 0.5;
        const boxW = 540;
        const boxH = 74;
        drawCard(ctx, pillCenterX - boxW * 0.5, formulaY - boxH * 0.5, boxW, boxH, {
          radius: 18,
          fill: COLORS.card,
          border: COLORS.indigoBorder,
          elevation: 0.65,
        });

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // "2.9%"
        ctx.save();
        const s1 = lerp(0.7, 1, pct29In);
        ctx.translate(pillCenterX - 155, formulaY + 1);
        ctx.scale(s1, s1);
        ctx.font = fontSpec(800, 36, env);
        ctx.fillStyle = COLORS.indigo;
        ctx.fillText("2.9%", 0, 0);
        ctx.restore();

        // "+ 30¢"
        if (cents30In > 0.01) {
          ctx.save();
          ctx.globalAlpha = cents30In * formulaAlpha;
          const s2 = lerp(0.7, 1, cents30In);
          ctx.translate(pillCenterX - 24, formulaY + 1);
          ctx.scale(s2, s2);
          ctx.font = fontSpec(800, 36, env);
          ctx.fillStyle = COLORS.ink;
          ctx.fillText("+ 30¢", 0, 0);
          ctx.restore();

          // "= $3.20"
          ctx.save();
          ctx.globalAlpha = cents30In * formulaAlpha;
          ctx.font = fontSpec(700, 26, env);
          ctx.fillStyle = COLORS.slate;
          ctx.fillText("= $3.20 FEE", pillCenterX + 148, formulaY + 2);
          ctx.restore();
        }
        ctx.restore();
      }

      ctx.restore(); // end barContentAlpha
    }
    ctx.restore(); // end mainBarAlpha
  }

  // ---- SCENE 2: MAGNIFIED $3.20 FEE DISSECTION & INTERCHANGE PEEL-AWAY ----
  if (zoomIn > 0.01) {
    const magW = 1360;
    const magH = 138;
    const magX = W * 0.5 - magW * 0.5;
    const magY = 540;

    // Leader lines projecting from the 3.2% sliver on the $100 bar down to the magnified $3.20 bar
    const topSliverLeft = barX + barW - 6 - (barW - 12) * 0.032;
    const topSliverRight = barX + barW - 6;
    const topSliverBottom = barY + barH;

    const leaderAlpha = zoomIn * (1 - exitP) * (1 - peelP * 0.65);
    if (leaderAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = leaderAlpha;
      // Soft indigo translucent magnification trapezoid
      const trapGrad = ctx.createLinearGradient(0, topSliverBottom, 0, magY);
      trapGrad.addColorStop(0, "rgba(91, 75, 255, 0.14)");
      trapGrad.addColorStop(1, "rgba(91, 75, 255, 0.03)");
      ctx.fillStyle = trapGrad;
      ctx.beginPath();
      ctx.moveTo(topSliverLeft, topSliverBottom);
      ctx.lineTo(topSliverRight, topSliverBottom);
      ctx.lineTo(magX + magW, magY);
      ctx.lineTo(magX, magY);
      ctx.closePath();
      ctx.fill();

      // Dashed architectural leader rails
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 1.75;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.moveTo(topSliverLeft, topSliverBottom);
      ctx.lineTo(magX, magY);
      ctx.moveTo(topSliverRight, topSliverBottom);
      ctx.lineTo(magX + magW, magY);
      ctx.stroke();
      ctx.restore();
    }

    // Magnified $3.20 breakdown geometry:
    // ~75% goes to Interchange + Network fees (~$2.40 / ~2.4%), ~25% stays with Stripe (~$0.80 / ~0.8%)
    const interchangeFrac = 0.74;
    const interchangeW = magW * interchangeFrac;
    const stripeW = magW * (1 - interchangeFrac);

    // 1. INTERCHANGE + CARD NETWORK CHUNK (peels up and to the left at peelP!)
    const peelLiftX = -peelP * 62;
    const peelLiftY = -peelP * 76;
    const peelRot = -peelP * 0.032;
    const interchangeAlpha = zoomIn * (1 - exitP);

    if (interchangeAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = interchangeAlpha;
      ctx.translate(magX + interchangeW * 0.5 + peelLiftX, magY + magH * 0.5 + peelLiftY);
      ctx.rotate(peelRot);
      ctx.translate(-interchangeW * 0.5, -magH * 0.5);

      // Card container for the peeled interchange block
      drawCard(ctx, 0, 0, interchangeW - 6, magH, {
        radius: 20,
        fill: lerp(0, 1, splitIn) > 0.1 ? "#FFF5F6" : COLORS.indigo,
        border: splitIn > 0.1 ? COLORS.crimsonBorder : COLORS.indigo,
        borderWidth: 2,
        elevation: 0.7 + peelP * 0.65,
      });

      // Cross-fade from indigo to crimson-tinted interchange block on splitIn
      if (splitIn < 0.99) {
        ctx.save();
        ctx.globalAlpha = (1 - splitIn) * interchangeAlpha;
        roundRectPath(ctx, 0, 0, interchangeW - 6, magH, 20);
        ctx.fillStyle = COLORS.indigo;
        ctx.fill();
        ctx.restore();
      }

      if (splitIn > 0.15) {
        const sAlpha = clamp((splitIn - 0.15) / 0.85) * interchangeAlpha;
        ctx.save();
        ctx.globalAlpha = sAlpha;

        // Subtle vertical sub-divider: Issuing Bank (78% of interchange) | Card Networks (22% of interchange)
        const bankW = (interchangeW - 6) * 0.72;
        ctx.strokeStyle = COLORS.crimsonBorder;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(bankW, 18);
        ctx.lineTo(bankW, magH - 18);
        ctx.stroke();
        ctx.setLineDash([]);

        // Left sub-segment: Customer's Issuing Bank
        drawBankIcon(ctx, 56, magH * 0.5, 42, COLORS.crimson);
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = fontSpec(800, 28, env);
        ctx.fillStyle = COLORS.ink;
        ctx.fillText("Issuing Bank Interchange", 96, magH * 0.5 - 15);
        ctx.font = fontSpec(600, 20, env);
        ctx.fillStyle = COLORS.crimson;
        ctx.fillText("~1.8% – 2.1%+ · Customer's Bank", 96, magH * 0.5 + 19);

        // Right sub-segment: Card Networks
        ctx.font = fontSpec(800, 24, env);
        ctx.fillStyle = COLORS.ink;
        ctx.fillText("Card Networks", bankW + 24, magH * 0.5 - 15);
        ctx.font = fontSpec(600, 19, env);
        ctx.fillStyle = COLORS.slate;
        ctx.fillText("Visa · Mastercard", bankW + 24, magH * 0.5 + 18);

        ctx.restore();
      }
      ctx.restore();
    }

    // 2. FLOATING DESTINATION BADGES FOR ISSUING BANK & VISA/MASTERCARD (appear below/beside peeled chunk)
    if (bankCardIn > 0.01 && exitP < 0.99) {
      ctx.save();
      ctx.globalAlpha = bankCardIn * (1 - exitP);
      const badgeY = 776;

      // Subtle vertical dashed drop connectors from peeled interchange chunk to destination cards
      ctx.save();
      ctx.strokeStyle = COLORS.crimsonBorder;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(magX + 200, 620);
      ctx.lineTo(magX + 200, badgeY - 42);
      if (networkCardIn > 0.05) {
        ctx.moveTo(magX + 560, 610);
        ctx.lineTo(magX + 560, badgeY - 30);
      }
      ctx.stroke();
      ctx.restore();

      // Issuing Bank pill card
      const bW = 360;
      const bH = 78;
      drawCard(ctx, magX + 20, badgeY - bH * 0.5, bW, bH, {
        radius: 16,
        border: COLORS.crimsonBorder,
        elevation: 0.55,
      });
      drawBankIcon(ctx, magX + 62, badgeY, 34, COLORS.crimson);
      ctx.font = fontSpec(700, 21, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Customer's Bank", magX + 94, badgeY - 10);
      ctx.font = fontSpec(600, 16, env);
      ctx.fillStyle = COLORS.crimson;
      ctx.fillText("INTERCHANGE FEE", magX + 94, badgeY + 14);

      // Visa & Mastercard marks
      if (networkCardIn > 0.01) {
        ctx.save();
        ctx.globalAlpha = networkCardIn * (1 - exitP);
        drawVisaMark(ctx, magX + 475, badgeY, 1.15, env);
        drawMastercardMark(ctx, magX + 650, badgeY, 1.15, env);
        ctx.restore();
      }

      // Interchange total bracket label
      if (interchangeBadgeIn > 0.01) {
        ctx.save();
        ctx.globalAlpha = interchangeBadgeIn * (1 - exitP);
        drawPill(ctx, magX + 865, badgeY, "~75% OF FEE", env, {
          bg: COLORS.crimsonSoft,
          fg: COLORS.crimson,
          border: COLORS.crimsonBorder,
          fontSize: 18,
          align: "center",
        });
        ctx.restore();
      }
      ctx.restore();
    }

    // 3. STRIPE'S THIN NET TAKE-RATE SLIVER (anchored cleanly on the right, then glides to center for Scene 3!)
    const stripeX0 = magX + interchangeW + 8;
    const stripeY0 = magY;
    // During exitP, glide Stripe's sliver smoothly toward Scene 3's centered opening position
    const targetX = W * 0.5 - 210;
    const targetY = 340;
    const curX = lerp(stripeX0, targetX, exitP);
    const curY = lerp(stripeY0, targetY, exitP);
    const curW = lerp(stripeW - 8, 420, exitP);
    const curH = lerp(magH, 152, exitP);

    ctx.save();
    ctx.globalAlpha = zoomIn;
    drawCard(ctx, curX, curY, curW, curH, {
      radius: 20,
      fill: COLORS.indigo,
      border: "#4333E8",
      borderWidth: 2,
      elevation: 1.0,
      accentGlow: true,
    });

    // Subtle shimmer highlight along top edge
    ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
    roundRectPath(ctx, curX + 4, curY + 4, curW - 8, 22, 14);
    ctx.fill();

    // Label inside Stripe's sliver
    drawStripeWordmark(ctx, curX + curW * 0.5, curY + curH * 0.5 - 16, 36, env, "#FFFFFF");
    ctx.font = fontSpec(700, 19, env);
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("NET TAKE RATE · < 1%", curX + curW * 0.5, curY + curH * 0.5 + 24);
    ctx.restore();
  }

  // Subtle source tag
  drawSourceTag(ctx, W, H, "Source: Stripe Pricing (US Standard Online Card Rate)", env, rateIn * (1 - exitP));

  ctx.restore();
}

// ============================================================================
// SCENE 3 (20.8s – 36.8s)
// Small net take rate -> 80–85% of Net Revenue composition ->
// $159B Valuation monolith vs thin processing base (structural gap)
// ============================================================================
export function renderScene3(ctx, t, env, W, H, tm) {
  const enterP = prog(t, tm.s3Start, 0.75, easeOutCubic);
  if (enterP <= 0.001) return;
  const exitP = prog(t, tm.s4Start - 0.35, 0.75, easeInOutCubic);
  if (exitP >= 1) return;

  // Phase 3A: Net Take Rate + 80-85% Net Revenue (21.1s – 30.7s)
  // Phase 3B: $159B Valuation contrast (30.77s – 36.3s)
  const revCardIn = prog(t, tm.provides - 0.35, 0.75, easeOutCubic);
  const revFillP = prog(t, tm.eighty, 1.35, easeOutQuart);

  const valPhaseP = prog(t, tm.simpleProcessing, 0.85, easeInOutCubic);
  const valPillarIn = prog(t, tm.val159 - 0.55, 1.05, easeOutQuart);
  const tensionIn = prog(t, tm.val159 + 0.65, 0.55, easeOutBack);

  ctx.save();
  ctx.globalAlpha = 1 - exitP;

  // ---- TOP SECTION EYEBROW ----
  const headerText = valPhaseP > 0.5 ? "THE VALUATION PARADOX" : "STRIPE UNIT ECONOMICS";
  drawPill(ctx, 140, 118, headerText, env, {
    bg: COLORS.card,
    fg: valPhaseP > 0.5 ? COLORS.crimson : COLORS.indigo,
    border: valPhaseP > 0.5 ? COLORS.crimsonBorder : COLORS.indigoBorder,
    fontSize: 16,
    dotColor: valPhaseP > 0.5 ? COLORS.crimson : COLORS.indigo,
  });

  // ---- LEFT ANCHOR: STRIPE'S THIN NET TAKE-RATE SLIVER ----
  // Opens centered at (W*0.5 - 210, 340, 420x152) matching Scene 2's handoff,
  // glides smoothly to the left when the 80-85% Net Revenue panel enters (revCardIn),
  // then compresses vertically into a razor-thin horizontal base bar when the $159B monolith rises!
  const sliverX3A = lerp(W * 0.5 - 210, 150, revCardIn);
  const sliverY3A = lerp(340, 385, revCardIn);
  const sliverW3A = lerp(420, 355, revCardIn);
  const sliverH3A = lerp(152, 142, revCardIn);

  const sliverX = lerp(sliverX3A, 150, valPhaseP);
  const sliverY = lerp(sliverY3A, 738, valPhaseP);
  const sliverW = lerp(sliverW3A, 520, valPhaseP);
  const sliverH = lerp(sliverH3A, 74, valPhaseP);

  // Only draw after Scene 2 has handed off (to prevent double-drawing during overlap)
  if (t >= tm.s3Start + 0.52) {
    drawCard(ctx, sliverX, sliverY, sliverW, sliverH, {
      radius: lerp(20, 14, valPhaseP),
      fill: COLORS.indigo,
      border: "#4333E8",
      borderWidth: 2,
      elevation: 0.95,
      accentGlow: true,
    });

    if (valPhaseP < 0.55) {
      ctx.save();
      ctx.globalAlpha = 1 - valPhaseP * 1.8;
      drawStripeWordmark(ctx, sliverX + sliverW * 0.5, sliverY + sliverH * 0.5 - 16, 38, env, "#FFFFFF");
      ctx.font = fontSpec(700, 20, env);
      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("NET TAKE RATE · < 1%", sliverX + sliverW * 0.5, sliverY + sliverH * 0.5 + 26);
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = clamp((valPhaseP - 0.55) / 0.45);
      ctx.font = fontSpec(800, 23, env);
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("BASIC CARD PROCESSING · < 1% MARGIN", sliverX + sliverW * 0.5, sliverY + sliverH * 0.5 + 1);
      ctx.restore();
    }
  }

  // Supporting mini-stat card under the sliver during Phase 3A (travels cleanly with sliver)
  const subCardAlpha = enterP * (1 - valPhaseP);
  if (subCardAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = subCardAlpha * (1 - exitP);
    const subX = sliverX3A;
    const subY = sliverY3A + sliverH3A + 28;
    const subW = sliverW3A;
    drawCard(ctx, subX, subY, subW, 158, {
      radius: 20,
      border: COLORS.border,
      elevation: 0.6,
    });
    ctx.font = fontSpec(700, 17, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("PER $100 TRANSACTION", subX + 28, subY + 40);

    ctx.font = fontSpec(800, 44, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.fillText("~$0.70–$0.90", subX + 28, subY + 90);

    ctx.font = fontSpec(500, 17, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("After interchange & network fees", subX + 28, subY + 130);
    ctx.restore();
  }

  // ---- RIGHT PANEL (PHASE 3A): 80–85% OF NET REVENUE ----
  const revAlpha = revCardIn * (1 - valPhaseP);
  if (revAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = revAlpha * (1 - exitP);

    const cardX = 560;
    const cardY = 230;
    const cardW = 1200;
    const cardH = 540;
    const slideX = lerp(60, 0, revCardIn);
    ctx.translate(slideX, 0);

    drawCard(ctx, cardX, cardY, cardW, cardH, {
      radius: 26,
      border: COLORS.borderStrong,
      elevation: 0.9,
    });

    // Connecting flow arrow from left sliver into Net Revenue card
    ctx.strokeStyle = COLORS.indigoBorder;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(506, 459);
    ctx.lineTo(552, 459);
    ctx.stroke();

    // Header inside card
    ctx.font = fontSpec(700, 20, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("STRIPE NET REVENUE MIX", cardX + 48, cardY + 56);

    // Big hero figure: 80–85%
    const pctVal = Math.round(lerp(0, 82, revFillP));
    const displayPct = revFillP > 0.92 ? "80–85%" : `${pctVal}%`;
    ctx.font = fontSpec(800, 96, env);
    ctx.fillStyle = COLORS.ink;
    ctx.fillText(displayPct, cardX + 48, cardY + 150);

    ctx.font = fontSpec(600, 26, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.fillText("Core Payment Processing", cardX + 48, cardY + 224);

    // Crisp horizontal stacked revenue bar inside the card
    const barX = cardX + 48;
    const barY = cardY + 286;
    const barW = cardW - 96;
    const barH = 112;

    // Background track
    roundRectPath(ctx, barX, barY, barW, barH, 18);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Filled 82.5% Core Processing bar
    const fillW = Math.max(24, barW * 0.825 * revFillP);
    ctx.save();
    roundRectPath(ctx, barX, barY, barW, barH, 18);
    ctx.clip();

    const grad = ctx.createLinearGradient(barX, barY, barX + fillW, barY);
    grad.addColorStop(0, "#4B3BE8");
    grad.addColorStop(1, COLORS.indigo);
    ctx.fillStyle = grad;
    ctx.fillRect(barX, barY, fillW, barH);

    // Subtle vertical rhythm grid lines inside the bar
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1.5;
    for (let i = 1; i < 10; i++) {
      const gx = barX + (barW * i) / 10;
      ctx.beginPath();
      ctx.moveTo(gx, barY);
      ctx.lineTo(gx, barY + barH);
      ctx.stroke();
    }
    ctx.restore();

    // Inside labels
    if (revFillP > 0.4) {
      ctx.font = fontSpec(700, 24, env);
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "left";
      ctx.fillText("CORE CARD PROCESSING", barX + 28, barY + barH * 0.5);
    }

    // Remaining 15-20% slot on right
    ctx.font = fontSpec(700, 18, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "center";
    ctx.fillText("15–20%", barX + barW * 0.912, barY + barH * 0.5 - 10);
    ctx.font = fontSpec(500, 15, env);
    ctx.fillText("Software", barX + barW * 0.912, barY + barH * 0.5 + 14);

    // Bottom legend note
    drawPill(ctx, barX, cardY + 462, "THIN MARGIN × MASSIVE $1.9T SCALE", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 17,
    });

    ctx.restore();
  }

  // ---- PHASE 3B: $159B VALUATION MONOLITH VS THIN PROCESSING BASE ----
  if (valPhaseP > 0.01) {
    ctx.save();
    ctx.globalAlpha = valPhaseP * (1 - exitP);

    const floorY = 813;

    // Architectural baseline floor
    ctx.strokeStyle = COLORS.borderStrong;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(120, floorY);
    ctx.lineTo(W - 120, floorY);
    ctx.stroke();

    // Left caption above the compressed thin processing bar
    ctx.font = fontSpec(700, 22, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("COMMODITY CARD PROCESSING", 150 + 260, 700);

    // Center structural mismatch / inequality indicator ( ≠ )
    if (tensionIn > 0.01) {
      ctx.save();
      ctx.globalAlpha = tensionIn * valPhaseP * (1 - exitP);
      const midX = 910;
      const midY = 530;

      // Dashed tension arc from thin bar to giant pillar
      ctx.strokeStyle = COLORS.crimsonBorder;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(686, 775);
      ctx.quadraticCurveTo(885, 775, 910, 585);
      ctx.quadraticCurveTo(935, 380, 1145, 380);
      ctx.stroke();
      ctx.setLineDash([]);

      // Crimson circular badge with "≠"
      ctx.fillStyle = COLORS.crimsonSoft;
      ctx.beginPath();
      ctx.arc(midX, midY, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.font = fontSpec(800, 46, env);
      ctx.fillStyle = COLORS.crimson;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("≠", midX, midY + 2);

      drawPill(ctx, midX, midY + 76, "CANNOT SUPPORT ALONE", env, {
        bg: COLORS.crimsonSoft,
        fg: COLORS.crimson,
        border: COLORS.crimsonBorder,
        fontSize: 18,
        align: "center",
      });
      ctx.restore();
    }

    // Right: Monumental $159B Valuation Architectural Pillar
    const pillarW = 540;
    const maxPillarH = 590;
    const curPillarH = maxPillarH * valPillarIn;
    const pillarX = 1160;
    const pillarY = floorY - curPillarH;

    if (curPillarH > 10) {
      // Elevation shadow behind monolith
      drawCard(ctx, pillarX, pillarY, pillarW, curPillarH, {
        radius: 26,
        fill: COLORS.ink,
        border: "#2A2F3D",
        borderWidth: 2,
        elevation: 1.25,
      });

      // Electric indigo top crown bar
      ctx.save();
      roundRectPath(ctx, pillarX, pillarY, pillarW, curPillarH, 26);
      ctx.clip();
      ctx.fillStyle = COLORS.indigo;
      ctx.fillRect(pillarX, pillarY, pillarW, 14);

      // Architectural subtle horizontal floor tiers inside monolith
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1.5;
      for (let y = pillarY + 70; y < floorY; y += 64) {
        ctx.beginPath();
        ctx.moveTo(pillarX + 24, y);
        ctx.lineTo(pillarX + pillarW - 24, y);
        ctx.stroke();
      }
      ctx.restore();

      // Pillar Typography
      if (valPillarIn > 0.35) {
        const textA = clamp((valPillarIn - 0.35) / 0.65);
        ctx.save();
        ctx.globalAlpha = textA * valPhaseP * (1 - exitP);

        const countB = Math.round(lerp(0, 159, valPillarIn));
        ctx.font = fontSpec(800, 112, env);
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`$${countB}B`, pillarX + pillarW * 0.5, pillarY + 150);

        ctx.font = fontSpec(700, 22, env);
        ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
        ctx.fillText("STRIPE VALUATION (FEB 2026)", pillarX + pillarW * 0.5, pillarY + 232);

        drawPill(ctx, pillarX + pillarW * 0.5, pillarY + 305, "REQUIRES HIGH-MARGIN SOFTWARE", env, {
          bg: "rgba(91, 75, 255, 0.30)",
          fg: "#E6E3FF",
          border: "rgba(155, 145, 255, 0.55)",
          fontSize: 18,
          align: "center",
        });
        ctx.restore();
      }
    }

    ctx.restore();
  }

  // Source attribution
  const srcText =
    valPhaseP > 0.5
      ? "Source: Stripe Tender Offer Newsroom (Feb 2026)"
      : "Source: Stripe 2025 Annual Letter & Pricing";
  drawSourceTag(ctx, W, H, srcText, env, enterP * (1 - exitP));

  ctx.restore();
}

// ============================================================================
// SCENE 4 & OUTRO HANDOFF (36.0s – 46.64s)
// Enterprise pricing negotiation -> OpenAI multi-processor routing (Stripe + Adyen) ->
// Stripe's thin net-margin sliver rotates upright into the architectural base rail for sec09
// ============================================================================
export function renderScene4AndOutro(ctx, t, env, W, H, tm) {
  const enterP = prog(t, tm.s4Start, 0.7, easeOutCubic);
  if (enterP <= 0.001) return;

  // Sub-beat timings
  const negRateP = prog(t, tm.negotiate, 1.35, easeInOutCubic);
  const routerPhaseP = prog(t, tm.megaScale, 0.85, easeInOutCubic);
  const openaiIn = prog(t, tm.openai - 0.35, 0.55, easeOutBack);
  const adyenRailP = prog(t, tm.addSecond, 0.85, easeInOutCubic);
  const adyenCardIn = prog(t, tm.adyen - 0.35, 0.55, easeOutBack);
  const leverageIn = prog(t, tm.leverage - 0.25, 0.45, easeOutCubic);

  // Final handoff transition (44.85s -> 46.64s):
  // Non-Stripe routing elements glide out while Stripe's thin net-margin sliver
  // rotates/expands into the isometric architectural base rail for sec09!
  const outroP = prog(t, tm.outroStart, 1.45, easeInOutCubic);

  ctx.save();

  // ---- TOP EYEBROW ----
  const headerAlpha = enterP * (1 - outroP);
  if (headerAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = headerAlpha;
    drawPill(
      ctx,
      140,
      118,
      routerPhaseP > 0.45 ? "ENTERPRISE MULTI-PROCESSOR ROUTING" : "ENTERPRISE PRICING PRESSURE",
      env,
      {
        bg: COLORS.card,
        fg: COLORS.ink,
        border: COLORS.borderStrong,
        fontSize: 16,
        dotColor: COLORS.indigo,
      }
    );
    ctx.restore();
  }

  // ---- PHASE 4A: ENTERPRISE RATE NEGOTIATION CARD (36.35s – 40.5s, compacts/exits as router enters) ----
  const negAlpha = enterP * (1 - routerPhaseP);
  if (negAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = negAlpha;
    const shiftX = -routerPhaseP * 140;
    ctx.translate(shiftX, 0);

    const cardW = 1120;
    const cardH = 440;
    const cardX = W * 0.5 - cardW * 0.5;
    const cardY = 290;

    drawCard(ctx, cardX, cardY, cardW, cardH, {
      radius: 26,
      border: COLORS.borderStrong,
      elevation: 0.95,
    });

    ctx.font = fontSpec(700, 20, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("ENTERPRISE VOLUME NEGOTIATION", cardX + 52, cardY + 58);

    // Standard rate crossed out -> negotiated rate ratcheting down
    const rateVal = lerp(2.9, 1.65, negRateP);
    ctx.font = fontSpec(800, 80, env);
    ctx.fillStyle = negRateP > 0.2 ? COLORS.slateLight : COLORS.ink;
    const stdText = "2.9% + 30¢";
    const stdW = ctx.measureText(stdText).width;
    ctx.fillText(stdText, cardX + 52, cardY + 158);

    // Crimson strike-through line matching exact text width
    if (negRateP > 0.05) {
      const strikeW = (stdW + 16) * clamp(negRateP * 2.2);
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cardX + 44, cardY + 158);
      ctx.lineTo(cardX + 44 + strikeW, cardY + 158);
      ctx.stroke();

      // Directional arrow between standard and negotiated rate
      ctx.font = fontSpec(700, 48, env);
      ctx.fillStyle = COLORS.slateLight;
      ctx.textAlign = "center";
      ctx.fillText("→", cardX + cardW * 0.55, cardY + 158);
    }

    // Arrow + New Compressed Rate
    ctx.font = fontSpec(800, 82, env);
    ctx.fillStyle = COLORS.crimson;
    ctx.textAlign = "right";
    ctx.fillText(`~${rateVal.toFixed(2)}%`, cardX + cardW - 52, cardY + 158);

    ctx.font = fontSpec(700, 20, env);
    ctx.fillStyle = COLORS.crimson;
    ctx.fillText("CUSTOM ENTERPRISE RATE", cardX + cardW - 52, cardY + 216);

    // Compression gauge track
    const gX = cardX + 52;
    const gY = cardY + 292;
    const gW = cardW - 104;
    const gH = 66;

    roundRectPath(ctx, gX, gY, gW, gH, 16);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Shrinking Stripe margin fill inside gauge
    const marginFrac = lerp(0.58, 0.19, negRateP);
    const fillW = gW * marginFrac;
    roundRectPath(ctx, gX, gY, fillW, gH, 16);
    ctx.fillStyle = COLORS.indigo;
    ctx.fill();

    // Animated compression chevron arrows pushing left from right side
    const pushX = gX + fillW + 24;
    ctx.font = fontSpec(800, 26, env);
    ctx.fillStyle = COLORS.crimson;
    ctx.textAlign = "left";
    ctx.fillText("◀  ◀  MARGIN COMPRESSED", pushX, gY + gH * 0.5 + 1);

    ctx.restore();
  }

  // ---- PHASE 4B: OPENAI MULTI-PROCESSOR ROUTING (STRIPE + ADYEN) ----
  if (routerPhaseP > 0.01) {
    const routerAlpha = routerPhaseP * (1 - outroP);

    // Coordinates for the crisp left-to-right routing network
    const openaiX = 120;
    const openaiY = 435;
    const openaiW = 370;
    const openaiH = 210;

    const routerCx = 785;
    const routerCy = 540;

    const procX = 1210;
    const procW = 540;
    const stripeCardY = 250;
    const stripeCardH = 212;
    const adyenCardY = 618;
    const adyenCardH = 212;

    // 1. OpenAI Platform Node + Router Hub + Adyen Card (fade/glide out during outroP)
    if (routerAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = routerAlpha;

      // Incoming rail: OpenAI -> Router Hub
      const inP0 = { x: openaiX + openaiW, y: routerCy };
      const inP1 = { x: openaiX + openaiW + 80, y: routerCy };
      const inP2 = { x: routerCx - 110, y: routerCy };
      const inP3 = { x: routerCx - 74, y: routerCy };

      ctx.strokeStyle = COLORS.borderStrong;
      ctx.lineWidth = 4;
      strokePartialBezier(ctx, inP0, inP1, inP2, inP3, routerPhaseP);
      drawBezierPackets(ctx, inP0, inP1, inP2, inP3, t, {
        count: 4,
        speed: 0.72,
        color: COLORS.ink,
        radius: 5,
        alpha: routerAlpha,
      });

      // Top Branch: Router Hub -> Stripe Card
      const sP0 = { x: routerCx + 74, y: routerCy - 18 };
      const sP1 = { x: routerCx + 230, y: routerCy - 18 };
      const sP2 = { x: procX - 180, y: stripeCardY + stripeCardH * 0.5 };
      const sP3 = { x: procX, y: stripeCardY + stripeCardH * 0.5 };

      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 5;
      strokePartialBezier(ctx, sP0, sP1, sP2, sP3, routerPhaseP);
      drawBezierPackets(ctx, sP0, sP1, sP2, sP3, t, {
        count: 5,
        speed: 0.65,
        color: COLORS.indigo,
        radius: 5.5,
        alpha: routerAlpha,
      });

      // Bottom Branch: Router Hub -> Adyen Card (activates at tm.addSecond)
      if (adyenRailP > 0.01) {
        const aP0 = { x: routerCx + 74, y: routerCy + 18 };
        const aP1 = { x: routerCx + 230, y: routerCy + 18 };
        const aP2 = { x: procX - 180, y: adyenCardY + adyenCardH * 0.5 };
        const aP3 = { x: procX, y: adyenCardY + adyenCardH * 0.5 };

        ctx.strokeStyle = "rgba(10, 191, 83, 0.35)";
        ctx.lineWidth = 5;
        strokePartialBezier(ctx, aP0, aP1, aP2, aP3, adyenRailP);

        if (adyenRailP > 0.45) {
          drawBezierPackets(ctx, aP0, aP1, aP2, aP3, t, {
            count: 4,
            speed: 0.62,
            color: "#0ABF53",
            radius: 5.5,
            alpha: clamp((adyenRailP - 0.45) / 0.55) * routerAlpha,
            phaseOffset: 0.35,
          });
        }
      }

      // OpenAI Platform Card
      ctx.save();
      const oScale = lerp(0.92, 1, openaiIn);
      ctx.translate(openaiX + openaiW * 0.5, openaiY + openaiH * 0.5);
      ctx.scale(oScale, oScale);
      ctx.translate(-openaiW * 0.5, -openaiH * 0.5);

      drawCard(ctx, 0, 0, openaiW, openaiH, {
        radius: 24,
        border: COLORS.borderStrong,
        elevation: 0.95,
      });
      drawAIIcon(ctx, 56, 76, 26, COLORS.ink);
      ctx.font = fontSpec(800, 38, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("OpenAI", 98, 78);

      drawPill(ctx, 30, 140, "MEGA-SCALE CHECKOUT", env, {
        bg: COLORS.bgSubtle,
        fg: COLORS.slate,
        border: COLORS.border,
        fontSize: 15,
      });
      ctx.restore();

      // Center Smart Router Hub
      drawCard(ctx, routerCx - 76, routerCy - 66, 152, 132, {
        radius: 22,
        fill: COLORS.ink,
        border: "#2A2F3D",
        elevation: 1.0,
      });
      ctx.font = fontSpec(800, 18, env);
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("PAYMENT", routerCx, routerCy - 14);
      ctx.fillStyle = "#A59BFF";
      ctx.fillText("ROUTER", routerCx, routerCy + 14);

      // Pricing Leverage Pill below Router Hub
      if (leverageIn > 0.01) {
        ctx.save();
        ctx.globalAlpha = leverageIn * routerAlpha;
        drawPill(ctx, routerCx, routerCy + 108, "PRICING LEVERAGE", env, {
          bg: COLORS.emeraldSoft,
          fg: COLORS.emerald,
          border: COLORS.emeraldBorder,
          fontSize: 16,
          align: "center",
          dotColor: COLORS.emerald,
        });
        ctx.restore();
      }

      // Adyen Processor Card (Bottom-Right)
      if (adyenCardIn > 0.01) {
        ctx.save();
        ctx.globalAlpha = adyenCardIn * routerAlpha;
        const aScale = lerp(0.9, 1, adyenCardIn);
        ctx.translate(procX + procW * 0.5, adyenCardY + adyenCardH * 0.5);
        ctx.scale(aScale, aScale);
        ctx.translate(-procW * 0.5, -adyenCardH * 0.5);

        drawCard(ctx, 0, 0, procW, adyenCardH, {
          radius: 24,
          border: "rgba(10, 191, 83, 0.35)",
          elevation: 0.9,
        });

        drawAdyenWordmark(ctx, 112, 68, 44, env, "#0ABF53");
        drawPill(ctx, procW - 28, 68, "2ND PROCESSOR", env, {
          bg: COLORS.emeraldSoft,
          fg: "#059669",
          border: COLORS.emeraldBorder,
          fontSize: 15,
          align: "right",
        });

        // Share bar rising from 0% to 40%
        const adyenShare = Math.round(lerp(0, 40, adyenRailP));
        roundRectPath(ctx, 32, 126, procW - 64, 34, 10);
        ctx.fillStyle = COLORS.bgSubtle;
        ctx.fill();
        roundRectPath(ctx, 32, 126, Math.max(24, (procW - 64) * (adyenShare / 100)), 34, 10);
        ctx.fillStyle = "#0ABF53";
        ctx.fill();

        ctx.font = fontSpec(700, 18, env);
        ctx.fillStyle = COLORS.ink;
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillText(`${adyenShare}% traffic`, procW - 36, 143);
        ctx.restore();
      }

      // Stripe Processor Card (Top-Right)
      drawCard(ctx, procX, stripeCardY, procW, stripeCardH, {
        radius: 24,
        border: COLORS.indigoBorder,
        elevation: 0.95,
        accentGlow: true,
      });

      drawStripeWordmark(ctx, procX + 106, stripeCardY + 68, 44, env, COLORS.indigo);
      drawPill(ctx, procX + procW - 28, stripeCardY + 68, "PRIMARY RAIL", env, {
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 15,
        align: "right",
      });

      // Stripe share bar shifting from 100% down to 60% as Adyen takes 40%
      const stripeShare = Math.round(lerp(100, 60, adyenRailP));
      roundRectPath(ctx, procX + 32, stripeCardY + 126, procW - 64, 34, 10);
      ctx.fillStyle = COLORS.bgSubtle;
      ctx.fill();
      roundRectPath(
        ctx,
        procX + 32,
        stripeCardY + 126,
        (procW - 64) * (stripeShare / 100),
        34,
        10
      );
      ctx.fillStyle = COLORS.indigo;
      ctx.fill();

      ctx.font = fontSpec(700, 18, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(`${stripeShare}% traffic`, procX + procW - 36, stripeCardY + 143);

      ctx.restore();
    }

    // ---- OUTRO HANDOFF TO SEC09 (44.85s -> 46.64s) ----
    // Stripe's thin net-margin sliver detaches from the Stripe processor card,
    // glides to lower-center, and rotates/expands into the isometric architectural base rail!
    if (outroP > 0.01) {
      const startX = procX + 32 + ((procW - 64) * 0.6) * 0.5;
      const startY = stripeCardY + 143;
      const endX = W * 0.5;
      const endY = 665;

      const cx = lerp(startX, endX, easeOutCubic(outroP));
      const cy = lerp(startY, endY, easeOutCubic(outroP));

      drawArchitecturalBaseRail(ctx, cx, cy, outroP, t, env);
    }
  }

  // Source attribution
  drawSourceTag(
    ctx,
    W,
    H,
    "Source: Fortune & Stripe Pricing / Enterprise Routing",
    env,
    routerPhaseP * (1 - outroP)
  );

  ctx.restore();
}
