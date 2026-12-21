// Scene renderers for sec09: Stripe's High-Margin Software Layer -> $1B Run Rate -> 2021 Valuation Chart Handoff
import { COLORS, SAFE, fontSpec } from "/shared/theme.js";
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
  drawAIIcon,
  drawCarIcon,
  drawBagIcon,
} from "/shared/ui.js";
import {
  drawSoftwareStack,
  drawFlowWire,
  drawSplitIcon,
  drawMeterIcon,
  drawShieldIcon,
  drawTaxIcon,
  drawInvoiceIcon,
  drawLockIcon,
} from "./iso.js";

/**
 * Scene 1 (0.00s - 5.75s):
 * Base payment rail locked at bottom-center; 3 crisp white isometric software blocks drop onto it
 * while a Margin Thickness Bracket on the right shows thin card margin expanding into high-margin software.
 */
export function renderStackIntro(ctx, env, t, w, h, cues) {
  const { tConnectDrop, tBillingDrop, tRadarDrop, tStackDock } = cues;

  // Smoothly shift from dead-center (t=0, handoff from sec08) slightly left as margin card enters, then dock left
  const shiftLeftP = prog(t, 0.55, 0.9, easeInOutCubic);
  const dockP = prog(t, tStackDock, 0.8, easeInOutCubic);
  const cx = lerp(lerp(w * 0.5, w * 0.42, shiftLeftP), 345, dockP);
  const baseY = lerp(790, 800, dockP);
  const scale = lerp(1.12, 0.86, dockP);

  const connectDrop = prog(t, tConnectDrop, 0.72, easeOutBack);
  const billingDrop = prog(t, tBillingDrop, 0.72, easeOutBack);
  const radarDrop = prog(t, tRadarDrop, 0.72, easeOutBack);

  // Fade out Scene 1 annotations as stack docks left
  const introUiAlpha = 1 - prog(t, tStackDock - 0.1, 0.45, easeOutCubic);
  const marginCardIn = prog(t, 0.45, 0.65, easeOutCubic);

  // Top-left editorial eyebrow
  if (introUiAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = introUiAlpha;
    drawPill(ctx, SAFE.x, 96, "THE SOFTWARE LAYER", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
      dotColor: COLORS.indigo,
    });
    ctx.font = fontSpec(800, 44, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Stacking High-Margin Software", SAFE.x, 134);
    ctx.restore();
  }

  // Draw the isometric software stack
  const positions = drawSoftwareStack(ctx, env, t, {
    cx,
    baseY,
    scale,
    connectDrop: clamp(connectDrop, 0, 1.05),
    billingDrop: clamp(billingDrop, 0, 1.05),
    radarDrop: clamp(radarDrop, 0, 1.05),
    activeLayer: dockP > 0.5 ? 1 : -1,
    showLabels: true,
    alpha: 1,
  });

  // Right-side Margin Comparison Bracket (visible during Scene 1, fades in cleanly after t=0.45s)
  if (introUiAlpha * marginCardIn > 0.01) {
    const bx = 1235;
    ctx.save();
    ctx.globalAlpha = introUiAlpha * marginCardIn;

    // Base thin-margin callout (always visible from t=0)
    drawCard(ctx, bx, 728, 520, 118, {
      radius: 18,
      fill: COLORS.card,
      border: COLORS.border,
      elevation: 0.7,
    });
    drawPill(ctx, bx + 26, 764, "BASE LAYER · PAYMENTS", env, {
      bg: COLORS.cardMuted,
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 13,
      padX: 12,
      padY: 5,
    });
    ctx.font = fontSpec(700, 24, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Thin Net Take Rate", bx + 26, 810);

    // Thin margin bar
    roundRectPath(ctx, bx + 336, 796, 152, 22, 11);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
    roundRectPath(ctx, bx + 336, 796, 36, 22, 11);
    ctx.fillStyle = COLORS.slateLight;
    ctx.fill();

    // High-margin software bracket rises as layers drop
    const stackHeightP = clamp((connectDrop + billingDrop + radarDrop) / 3);
    if (stackHeightP > 0.05) {
      const cardH = lerp(120, 345, easeOutCubic(stackHeightP));
      const cardY = 698 - cardH;

      drawCard(ctx, bx, cardY, 520, cardH, {
        radius: 22,
        fill: COLORS.card,
        border: COLORS.indigoBorder,
        borderWidth: 1.8,
        elevation: 1.1,
        accentGlow: true,
      });

      drawPill(ctx, bx + 26, cardY + 38, "SOFTWARE MARGIN MULTIPLIER", env, {
        bg: COLORS.emeraldSoft,
        fg: COLORS.emerald,
        border: COLORS.emeraldBorder,
        fontSize: 13,
        padX: 12,
        padY: 5,
        dotColor: COLORS.emerald,
      });

      ctx.font = fontSpec(800, 30, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("High-Profit Software", bx + 26, cardY + 68);

      // 3 live status rows inside card
      const rows = [
        { label: "Stripe Connect", metric: "Account + Transfer Fees", p: connectDrop, color: COLORS.indigo },
        { label: "Stripe Billing", metric: "+0.7% Recurring / AI Usage", p: billingDrop, color: COLORS.emerald },
        { label: "Stripe Radar", metric: "Per-Txn ML Fraud Shield", p: radarDrop, color: COLORS.indigo },
      ];

      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        const rp = clamp(r.p);
        if (rp <= 0.05) continue;
        const ry = cardY + 126 + i * 66;
        if (ry + 48 > cardY + cardH) continue;

        ctx.save();
        ctx.globalAlpha = introUiAlpha * rp;
        roundRectPath(ctx, bx + 24, ry, 472, 54, 14);
        ctx.fillStyle = COLORS.bg;
        ctx.fill();
        ctx.strokeStyle = COLORS.border;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(bx + 44, ry + 27, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = fontSpec(700, 18, env);
        ctx.fillStyle = COLORS.ink;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(r.label, bx + 60, ry + 27);

        ctx.font = fontSpec(600, 15, env);
        ctx.fillStyle = COLORS.emerald;
        ctx.textAlign = "right";
        ctx.fillText(r.metric, bx + 480, ry + 27);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  return positions;
}

/**
 * Persistent left-docked stack + right-stage container for Scenes 2, 3, and 4 (5.75s - 29.35s).
 */
export function renderProductDeepDives(ctx, env, t, w, h, cues) {
  const {
    tConnectStart,
    tShopify,
    tLyft,
    tOnboard,
    tSplit,
    tConnectFees,
    tBillingStart,
    tSubscriptions,
    tUsageAI,
    tFraction,
    tRadarStart,
    tBillions,
    tBlockFraud,
    tTax,
    tInvoicing,
    tRunRateStart,
  } = cues;

  // Determine active layer (1 = Connect, 2 = Billing, 3 = Radar)
  let activeLayer = 1;
  if (t >= tRadarStart - 0.15) activeLayer = 3;
  else if (t >= tBillingStart - 0.15) activeLayer = 2;

  const stageIn = prog(t, tConnectStart + 0.15, 0.55, easeOutCubic);
  const stageOut = prog(t, tRunRateStart - 0.35, 0.45, easeInOutCubic);
  const stageAlpha = stageIn * (1 - stageOut);

  // Extras cap (Tax & Invoicing) snaps onto the isometric stack at tTax
  const extrasDrop = prog(t, tTax, 0.65, easeOutBack);

  // Left-docked isometric stack
  const stackX = lerp(345, 420, stageOut);
  const stackScale = lerp(0.86, 0.96, stageOut);
  const stackPositions = drawSoftwareStack(ctx, env, t, {
    cx: stackX,
    baseY: 800,
    scale: stackScale,
    connectDrop: 1,
    billingDrop: 1,
    radarDrop: 1,
    extrasDrop: clamp(extrasDrop, 0, 1.05),
    activeLayer: stageOut > 0.5 ? -1 : activeLayer,
    showLabels: true,
    alpha: 1,
  });

  if (stageAlpha <= 0.01) return;

  // Stage panel geometry on the right
  const sx = 680;
  const sy = 104;
  const sw = 1140;
  const sh = 860;

  // Connecting wire from active isometric layer to the stage card
  const activePos = stackPositions[activeLayer] || [345, 560];
  const wireStart = [activePos[0] + 185 * stackScale, activePos[1]];
  const wireEnd = [sx, activePos[1]];
  drawFlowWire(
    ctx,
    wireStart,
    [lerp(wireStart[0], wireEnd[0], 0.45), wireStart[1]],
    [lerp(wireStart[0], wireEnd[0], 0.55), wireEnd[1]],
    wireEnd,
    {
      color: activeLayer === 2 ? COLORS.emerald : COLORS.indigo,
      width: 2.5,
      progress: stageIn,
      packetCount: 2,
      t,
      speed: 0.75,
      alpha: stageAlpha * 0.85,
    }
  );

  // Outer Stage Card
  ctx.save();
  ctx.globalAlpha = stageAlpha;
  const slideX = (1 - stageIn) * 48 - stageOut * 40;
  ctx.translate(slideX, 0);

  drawCard(ctx, sx, sy, sw, sh, {
    radius: 28,
    fill: COLORS.card,
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: 1.15,
  });

  // Subtle internal panel cross-fades between Connect, Billing, Radar
  const connectA = 1 - prog(t, tBillingStart - 0.15, 0.38, easeOutCubic);
  const billingA =
    prog(t, tBillingStart - 0.05, 0.42, easeOutCubic) *
    (1 - prog(t, tRadarStart - 0.15, 0.38, easeOutCubic));
  const radarA = prog(t, tRadarStart - 0.05, 0.42, easeOutCubic);

  // --- SUB-SCENE 2: STRIPE CONNECT ---
  if (connectA > 0.01) {
    ctx.save();
    ctx.globalAlpha = stageAlpha * connectA;
    renderConnectPanel(ctx, env, t, sx, sy, sw, sh, {
      tShopify,
      tLyft,
      tOnboard,
      tSplit,
      tConnectFees,
    });
    ctx.restore();
  }

  // --- SUB-SCENE 3: STRIPE BILLING ---
  if (billingA > 0.01) {
    ctx.save();
    ctx.globalAlpha = stageAlpha * billingA;
    renderBillingPanel(ctx, env, t, sx, sy, sw, sh, {
      tBillingStart,
      tSubscriptions,
      tUsageAI,
      tFraction,
    });
    ctx.restore();
  }

  // --- SUB-SCENE 4: STRIPE RADAR + TAX & INVOICING ---
  if (radarA > 0.01) {
    ctx.save();
    ctx.globalAlpha = stageAlpha * radarA;
    renderRadarPanel(ctx, env, t, sx, sy, sw, sh, {
      tRadarStart,
      tBillions,
      tBlockFraud,
      tTax,
      tInvoicing,
    });
    ctx.restore();
  }

  ctx.restore();

  // Source attribution for s7
  drawSourceTag(ctx, w, h, "Source: Stripe Pricing & Product Suite (2026)", env, stageAlpha);
}

/**
 * Inside Stage Card: Stripe Connect marketplace split-payout diagram
 */
function renderConnectPanel(ctx, env, t, sx, sy, sw, sh, cues) {
  const { tShopify, tLyft, tOnboard, tSplit, tConnectFees } = cues;

  // Header
  drawPill(ctx, sx + 44, sy + 52, "LAYER 01 · STRIPE CONNECT", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 15,
    dotColor: COLORS.indigo,
  });
  ctx.font = fontSpec(800, 36, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("Automated Marketplace Payout Splitting", sx + 44, sy + 82);

  // Subtle architectural divider
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(sx + 44, sy + 140);
  ctx.lineTo(sx + sw - 44, sy + 140);
  ctx.stroke();

  const shopP = prog(t, tShopify - 0.15, 0.5, easeOutBack);
  const lyftP = prog(t, tLyft - 0.15, 0.5, easeOutBack);
  const onboardP = prog(t, tOnboard - 0.1, 0.55, easeOutCubic);
  const splitP = prog(t, tSplit - 0.1, 0.65, easeOutCubic);
  const feeP = prog(t, tConnectFees - 0.1, 0.55, easeOutBack);

  // Left Column: Marketplace Platform Cards (Shopify & Lyft)
  const platX = sx + 48;
  const platW = 264;
  const platH = 152;
  const shopY = sy + 196;
  const lyftY = sy + 392;

  // Shopify card
  if (shopP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(shopP);
    const dy = (1 - clamp(shopP)) * 22;
    drawCard(ctx, platX, shopY + dy, platW, platH, {
      radius: 20,
      fill: COLORS.bg,
      border: COLORS.emeraldBorder,
      borderWidth: 1.6,
      elevation: 0.6,
    });
    drawBagIcon(ctx, platX + 44, shopY + dy + 48, 22, COLORS.emerald);
    ctx.font = fontSpec(800, 24, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Shopify", platX + 78, shopY + dy + 44);
    ctx.font = fontSpec(500, 14, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("E-commerce Store", platX + 78, shopY + dy + 68);

    drawPill(ctx, platX + 24, shopY + dy + 116, "$120.00 Order", env, {
      bg: COLORS.card,
      fg: COLORS.ink,
      border: COLORS.border,
      fontSize: 15,
      weight: 700,
    });
    ctx.restore();
  }

  // Lyft card
  if (lyftP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(lyftP);
    const dy = (1 - clamp(lyftP)) * 22;
    drawCard(ctx, platX, lyftY + dy, platW, platH, {
      radius: 20,
      fill: COLORS.bg,
      border: "rgba(225, 29, 72, 0.28)",
      borderWidth: 1.6,
      elevation: 0.6,
    });
    drawCarIcon(ctx, platX + 44, lyftY + dy + 48, 22, COLORS.crimson);
    ctx.font = fontSpec(800, 24, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Lyft", platX + 78, lyftY + dy + 44);
    ctx.font = fontSpec(500, 14, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("Ride-Share Dispatch", platX + 78, lyftY + dy + 68);

    drawPill(ctx, platX + 24, lyftY + dy + 116, "$28.50 Ride", env, {
      bg: COLORS.card,
      fg: COLORS.ink,
      border: COLORS.border,
      fontSize: 15,
      weight: 700,
    });
    ctx.restore();
  }

  // Center Hub: Stripe Connect Split Router
  const hubCx = sx + 545;
  const hubCy = sy + 370;
  const hubR = 86;

  // Wires from Shopify & Lyft into Hub
  drawFlowWire(
    ctx,
    [platX + platW, shopY + platH * 0.5],
    [platX + platW + 70, shopY + platH * 0.5],
    [hubCx - hubR - 55, hubCy - 22],
    [hubCx - hubR, hubCy - 18],
    { color: COLORS.indigo, width: 2.8, progress: clamp(shopP), packetCount: 2, t, speed: 0.55 }
  );
  drawFlowWire(
    ctx,
    [platX + platW, lyftY + platH * 0.5],
    [platX + platW + 70, lyftY + platH * 0.5],
    [hubCx - hubR - 55, hubCy + 22],
    [hubCx - hubR, hubCy + 18],
    { color: COLORS.indigo, width: 2.8, progress: clamp(lyftP), packetCount: 2, t, speed: 0.55 }
  );

  // Hub node
  ctx.save();
  // Pulsing outer ring
  const pulse = (Math.sin(t * 4.2) + 1) * 0.5;
  ctx.strokeStyle = `rgba(91, 75, 255, ${0.14 + 0.16 * pulse})`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(hubCx, hubCy, hubR + 14 + pulse * 6, 0, Math.PI * 2);
  ctx.stroke();

  drawCard(ctx, hubCx - hubR, hubCy - hubR, hubR * 2, hubR * 2, {
    radius: hubR,
    fill: COLORS.indigo,
    border: "rgba(255,255,255,0.4)",
    borderWidth: 2,
    elevation: 1.2,
    accentGlow: true,
  });
  drawSplitIcon(ctx, hubCx, hubCy - 18, 26, "#FFFFFF");
  ctx.font = fontSpec(800, 17, env);
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("CONNECT", hubCx, hubCy + 20);
  ctx.font = fontSpec(600, 12, env);
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.fillText("AUTO-SPLIT", hubCx, hubCy + 40);
  ctx.restore();

  // Right Column: Destination Payout Cards (Sellers, Platform Cut, Stripe Fee)
  const destX = sx + 784;
  const destW = 308;
  const destH = 114;
  const dests = [
    {
      y: sy + 180,
      title: "Seller / Driver",
      badge: "KYC Onboarded",
      pct: "82%",
      color: COLORS.emerald,
      soft: COLORS.emeraldSoft,
      border: COLORS.emeraldBorder,
      showCheck: true,
    },
    {
      y: sy + 320,
      title: "Platform Take",
      badge: "Marketplace Cut",
      pct: "15%",
      color: COLORS.indigo,
      soft: COLORS.indigoSoft,
      border: COLORS.indigoBorder,
      showCheck: true,
    },
    {
      y: sy + 460,
      title: "Stripe Connect Fee",
      badge: "Active Acct + Transfer",
      pct: "+Fee",
      color: COLORS.emerald,
      soft: COLORS.emeraldSoft,
      border: COLORS.emerald,
      showCheck: false,
      highlight: feeP,
    },
  ];

  for (let i = 0; i < dests.length; i++) {
    const d = dests[i];
    const dp = prog(t, tOnboard - 0.1 + i * 0.25, 0.5, easeOutCubic);
    if (dp <= 0.01) continue;

    // Split wire from Hub to destination
    drawFlowWire(
      ctx,
      [hubCx + hubR, hubCy + (i - 1) * 20],
      [hubCx + hubR + 75, hubCy + (i - 1) * 20],
      [destX - 75, d.y + destH * 0.5],
      [destX, d.y + destH * 0.5],
      {
        color: i === 2 ? COLORS.emerald : COLORS.indigo,
        width: i === 2 ? 3.2 : 2.4,
        progress: clamp(splitP),
        packetCount: 2,
        t: t + i * 0.2,
        speed: 0.62,
      }
    );

    ctx.save();
    ctx.globalAlpha = clamp(dp);
    const isHl = d.highlight && d.highlight > 0.2;
    drawCard(ctx, destX, d.y, destW, destH, {
      radius: 18,
      fill: isHl ? COLORS.emeraldSoft : COLORS.bg,
      border: isHl ? COLORS.emerald : d.border,
      borderWidth: isHl ? 2.2 : 1.4,
      elevation: isHl ? 1 : 0.4,
    });

    ctx.font = fontSpec(700, 19, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(d.title, destX + 20, d.y + 22);

    ctx.font = fontSpec(500, 14, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText(d.badge, destX + 20, d.y + 50);

    // Right percentage / fee pill
    drawPill(ctx, destX + destW - 18, d.y + 38, d.pct, env, {
      bg: COLORS.card,
      fg: d.color,
      border: d.border,
      fontSize: 16,
      weight: 800,
      padX: 12,
      padY: 5,
      align: "right",
    });

    if (d.showCheck && onboardP > 0.3) {
      drawCheckmark(ctx, destX + 34, d.y + 88, 11, prog(t, tOnboard + 0.35 + i * 0.2, 0.45), {
        ringGlow: false,
      });
      ctx.font = fontSpec(600, 13, env);
      ctx.fillStyle = COLORS.emerald;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Verified Payout Account", destX + 54, d.y + 88);
    } else if (i === 2) {
      ctx.font = fontSpec(700, 13, env);
      ctx.fillStyle = COLORS.emerald;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("HIGH-MARGIN RECURRING FEE", destX + 20, d.y + 88);
    }
    ctx.restore();
  }

  // Bottom Fee Callout Strip (appears at tConnectFees)
  if (feeP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(feeP);
    const barY = sy + 642 + (1 - clamp(feeP)) * 18;
    drawCard(ctx, sx + 48, barY, sw - 96, 152, {
      radius: 20,
      fill: COLORS.bg,
      border: COLORS.emeraldBorder,
      borderWidth: 1.6,
      elevation: 0.4,
    });

    drawPill(ctx, sx + 78, barY + 42, "CONNECT REVENUE DRIVERS", env, {
      bg: COLORS.emeraldSoft,
      fg: COLORS.emerald,
      border: COLORS.emeraldBorder,
      fontSize: 13,
      dotColor: COLORS.emerald,
    });

    const metrics = [
      { label: "Active Seller Accounts", val: "$2 / mo per account", x: sx + 78 },
      { label: "Automated Payouts", val: "+0.25% + 25¢ / transfer", x: sx + 430 },
      { label: "Net Margin Profile", val: "Software-Grade Profit", x: sx + 778 },
    ];
    for (const m of metrics) {
      ctx.font = fontSpec(500, 15, env);
      ctx.fillStyle = COLORS.slate;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(m.label, m.x, barY + 72);

      ctx.font = fontSpec(800, 22, env);
      ctx.fillStyle = COLORS.ink;
      ctx.fillText(m.val, m.x, barY + 98);
    }
    ctx.restore();
  }
}

/**
 * Inside Stage Card: Stripe Billing subscriptions + AI usage-based metering
 */
function renderBillingPanel(ctx, env, t, sx, sy, sw, sh, cues) {
  const { tBillingStart, tSubscriptions, tUsageAI, tFraction } = cues;

  drawPill(ctx, sx + 44, sy + 52, "LAYER 02 · STRIPE BILLING", env, {
    bg: COLORS.emeraldSoft,
    fg: COLORS.emerald,
    border: COLORS.emeraldBorder,
    fontSize: 15,
    dotColor: COLORS.emerald,
  });
  ctx.font = fontSpec(800, 36, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("Subscriptions & Usage-Based AI Metering", sx + 44, sy + 82);

  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(sx + 44, sy + 140);
  ctx.lineTo(sx + sw - 44, sy + 140);
  ctx.stroke();

  const subP = prog(t, tSubscriptions - 0.25, 0.55, easeOutBack);
  const aiP = prog(t, tUsageAI - 0.2, 0.55, easeOutBack);
  const fracP = prog(t, tFraction - 0.15, 0.55, easeOutCubic);

  // Two crisp side-by-side white sub-cards
  const colW = 496;
  const colH = 446;
  const colY = sy + 174;
  const leftX = sx + 48;
  const rightX = sx + 592;

  // Left Sub-Card: Recurring SaaS Subscriptions
  ctx.save();
  ctx.globalAlpha = clamp(subP);
  drawCard(ctx, leftX, colY + (1 - clamp(subP)) * 20, colW, colH, {
    radius: 22,
    fill: COLORS.bg,
    border: COLORS.border,
    elevation: 0.4,
  });

  drawPill(ctx, leftX + 26, colY + 38, "SAAS SUBSCRIPTIONS", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 13,
  });

  // Animated recurring billing cycle ring
  const ringCx = leftX + colW - 72;
  const ringCy = colY + 72;
  const cycleAngle = ((t - tBillingStart) * 1.4) % (Math.PI * 2);
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, 30, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = COLORS.indigo;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, 30, -Math.PI / 2, -Math.PI / 2 + cycleAngle);
  ctx.stroke();

  ctx.font = fontSpec(700, 11, env);
  ctx.fillStyle = COLORS.indigo;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("AUTO", ringCx, ringCy);

  // Subscription tier rows
  const tiers = [
    { name: "Pro Seat · Monthly", price: "$20 / mo", status: "Renewed", active: true },
    { name: "Team Workspace", price: "$99 / mo", status: "Active", active: true },
    { name: "Enterprise Annual", price: "$2,400 / yr", status: "Scheduled", active: false },
  ];
  for (let i = 0; i < tiers.length; i++) {
    const tr = tiers[i];
    const ry = colY + 132 + i * 96;
    drawCard(ctx, leftX + 24, ry, colW - 48, 78, {
      radius: 16,
      fill: COLORS.card,
      border: tr.active ? COLORS.indigoBorder : COLORS.border,
      elevation: 0.3,
    });
    drawCheckmark(ctx, leftX + 54, ry + 39, 13, clamp((t - tSubscriptions - i * 0.25) * 1.8), {
      bg: tr.active ? COLORS.emerald : COLORS.slateLight,
      ringGlow: false,
    });
    ctx.font = fontSpec(700, 18, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(tr.name, leftX + 80, ry + 30);
    ctx.font = fontSpec(500, 14, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText(tr.status, leftX + 80, ry + 54);

    ctx.font = fontSpec(800, 20, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "right";
    ctx.fillText(tr.price, leftX + colW - 44, ry + 39);
  }
  ctx.restore();

  // Right Sub-Card: Usage-Based AI Pricing
  if (aiP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(aiP);
    drawCard(ctx, rightX, colY + (1 - clamp(aiP)) * 20, colW, colH, {
      radius: 22,
      fill: COLORS.bg,
      border: COLORS.emeraldBorder,
      borderWidth: 1.6,
      elevation: 0.6,
    });

    drawAIIcon(ctx, rightX + 46, colY + 46, 20, COLORS.ink);
    drawPill(ctx, rightX + 78, colY + 46, "AI USAGE-BASED METERING", env, {
      bg: COLORS.emeraldSoft,
      fg: COLORS.emerald,
      border: COLORS.emeraldBorder,
      fontSize: 13,
      dotColor: COLORS.emerald,
    });

    // Live token counter
    const aiElapsed = Math.max(0, t - tUsageAI);
    const tokensM = 1.2 + aiElapsed * 0.42;
    const meteredCost = (tokensM * 18.5).toFixed(2);

    ctx.font = fontSpec(800, 42, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`${tokensM.toFixed(2)}M tokens`, rightX + 26, colY + 90);

    ctx.font = fontSpec(700, 20, env);
    ctx.fillStyle = COLORS.emerald;
    ctx.fillText(`Live Bill: $${meteredCost}`, rightX + 26, colY + 144);

    // Live animated usage bar chart (12 bars)
    const chartX = rightX + 28;
    const chartY = colY + 206;
    const chartW = colW - 56;
    const chartH = 198;
    drawCard(ctx, chartX, chartY, chartW, chartH, {
      radius: 16,
      fill: COLORS.card,
      border: COLORS.border,
      elevation: 0.2,
    });

    const bars = 12;
    const gap = 10;
    const bw = (chartW - 44 - gap * (bars - 1)) / bars;
    for (let i = 0; i < bars; i++) {
      const wave = 0.32 + 0.52 * ((Math.sin(i * 0.72 + t * 2.6) + 1) * 0.5) * (0.5 + 0.5 * (i / bars));
      const bh = clamp(wave, 0.18, 0.92) * (chartH - 54);
      const bx = chartX + 22 + i * (bw + gap);
      const by = chartY + chartH - 22 - bh;
      roundRectPath(ctx, bx, by, bw, bh, 6);
      ctx.fillStyle = i >= bars - 3 ? COLORS.emerald : COLORS.indigo;
      ctx.globalAlpha = clamp(aiP) * (i >= bars - 3 ? 0.95 : 0.72);
      ctx.fill();
    }
    ctx.restore();
  }

  // Bottom Strip: Extra Fraction of a Percent Software Fee
  if (fracP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(fracP);
    const barY = sy + 648 + (1 - clamp(fracP)) * 18;
    drawCard(ctx, sx + 48, barY, sw - 96, 152, {
      radius: 20,
      fill: COLORS.indigoSoft,
      border: COLORS.indigoBorder,
      borderWidth: 1.8,
      elevation: 0.5,
    });

    ctx.font = fontSpec(600, 17, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("ON TOP OF BASE CARD PROCESSING:", sx + 82, barY + 46);

    ctx.font = fontSpec(800, 34, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.fillText("+0.7% Billing Software Fee", sx + 82, barY + 96);

    drawPill(ctx, sx + sw - 82, barY + 76, "PURE SOFTWARE MARGIN ↑", env, {
      bg: COLORS.emerald,
      fg: "#FFFFFF",
      border: null,
      fontSize: 16,
      weight: 800,
      padX: 20,
      padY: 10,
      align: "right",
    });
    ctx.restore();
  }
}

/**
 * Inside Stage Card: Stripe Radar real-time ML fraud scanner + Tax & Invoicing companion cards
 */
function renderRadarPanel(ctx, env, t, sx, sy, sw, sh, cues) {
  const { tRadarStart, tBillions, tBlockFraud, tTax, tInvoicing } = cues;

  drawPill(ctx, sx + 44, sy + 52, "LAYER 03 · STRIPE RADAR", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 15,
    dotColor: COLORS.indigo,
  });
  ctx.font = fontSpec(800, 36, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("Real-Time ML Fraud Detection + Finance Tools", sx + 44, sy + 82);

  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(sx + 44, sy + 140);
  ctx.lineTo(sx + sw - 44, sy + 140);
  ctx.stroke();

  // Radar Scanner Area (top half of stage)
  const scanX = sx + 48;
  const scanY = sy + 168;
  const scanW = sw - 96;
  const scanH = 398;

  drawCard(ctx, scanX, scanY, scanW, scanH, {
    radius: 22,
    fill: COLORS.bg,
    border: COLORS.border,
    elevation: 0.35,
  });

  // Left: Concentric Radar Dial (positioned cleanly above the 1B+ transactions pill)
  const radCx = scanX + 206;
  const radCy = scanY + scanH * 0.44;
  const radR = 122;

  // Concentric rings
  for (const frac of [0.34, 0.66, 1.0]) {
    ctx.strokeStyle = "rgba(91, 75, 255, 0.18)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(radCx, radCy, radR * frac, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Crosshair lines
  ctx.strokeStyle = "rgba(91, 75, 255, 0.1)";
  ctx.beginPath();
  ctx.moveTo(radCx - radR, radCy);
  ctx.lineTo(radCx + radR, radCy);
  ctx.moveTo(radCx, radCy - radR);
  ctx.lineTo(radCx, radCy + radR);
  ctx.stroke();

  // Rotating sweep wedge
  const sweepAngle = (t - tRadarStart) * 2.4;
  ctx.save();
  ctx.translate(radCx, radCy);
  ctx.rotate(sweepAngle);
  const wedgeGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, radR);
  wedgeGrad.addColorStop(0, "rgba(91, 75, 255, 0.34)");
  wedgeGrad.addColorStop(1, "rgba(91, 75, 255, 0.04)");
  ctx.fillStyle = wedgeGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, radR, -0.55, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = COLORS.indigo;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(radR, 0);
  ctx.stroke();
  ctx.restore();

  // Center shield badge
  drawCard(ctx, radCx - 30, radCy - 30, 60, 60, {
    radius: 30,
    fill: COLORS.card,
    border: COLORS.indigoBorder,
    borderWidth: 2,
    elevation: 0.7,
  });
  drawShieldIcon(ctx, radCx, radCy, 18, COLORS.indigo);

  // "Trained on Billions of Transactions" badge
  const bilP = prog(t, tBillions - 0.3, 0.5, easeOutCubic);
  if (bilP > 0.01) {
    ctx.save();
    ctx.globalAlpha = bilP;
    drawPill(ctx, radCx, scanY + scanH - 28, "TRAINED ON 1B+ TRANSACTIONS", env, {
      bg: COLORS.card,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 12,
      weight: 800,
      align: "center",
    });
    ctx.restore();
  }

  // Right side of Radar card: Live Transaction Stream (2 approved + 1 blocked crimson fraud card)
  const listX = scanX + 412;
  const listW = scanW - 446;
  const fraudP = prog(t, tBlockFraud - 0.25, 0.55, easeOutBack);

  const txns = [
    {
      id: "TXN #84920",
      desc: "SaaS Renewal · $49.00",
      score: "Risk 3",
      status: "APPROVED",
      fraud: false,
      enter: tRadarStart + 0.3,
    },
    {
      id: "TXN #84921",
      desc: "Stolen Card · $1,840.00",
      score: "Risk 96",
      status: "BLOCKED",
      fraud: true,
      enter: tBlockFraud - 0.35,
    },
    {
      id: "TXN #84922",
      desc: "API Top-Up · $120.00",
      score: "Risk 7",
      status: "APPROVED",
      fraud: false,
      enter: tRadarStart + 0.85,
    },
  ];

  for (let i = 0; i < txns.length; i++) {
    const tx = txns[i];
    const tp = prog(t, tx.enter, 0.45, easeOutCubic);
    if (tp <= 0.01) continue;
    const ty = scanY + 34 + i * 116;

    // Slight recoil shake when fraud is blocked
    const shakeX = tx.fraud && fraudP > 0.1 && fraudP < 0.9
      ? Math.sin((t - tBlockFraud) * 45) * 6 * (1 - fraudP)
      : 0;

    ctx.save();
    ctx.globalAlpha = clamp(tp);
    drawCard(ctx, listX + shakeX, ty, listW, 94, {
      radius: 16,
      fill: tx.fraud ? COLORS.crimsonSoft : COLORS.card,
      border: tx.fraud ? COLORS.crimson : COLORS.border,
      borderWidth: tx.fraud ? 2 : 1.4,
      elevation: tx.fraud ? 0.8 : 0.3,
    });

    ctx.font = fontSpec(700, 14, env);
    ctx.fillStyle = tx.fraud ? COLORS.crimson : COLORS.slate;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`${tx.id}  ·  ${tx.score}`, listX + shakeX + 22, ty + 20);

    ctx.font = fontSpec(700, 21, env);
    ctx.fillStyle = COLORS.ink;
    ctx.fillText(tx.desc, listX + shakeX + 22, ty + 46);

    drawPill(ctx, listX + shakeX + listW - 20, ty + 47, tx.status, env, {
      bg: tx.fraud ? COLORS.crimson : COLORS.emeraldSoft,
      fg: tx.fraud ? "#FFFFFF" : COLORS.emerald,
      border: tx.fraud ? null : COLORS.emeraldBorder,
      fontSize: 14,
      weight: 800,
      padX: 16,
      padY: 7,
      align: "right",
    });
    ctx.restore();
  }

  // Bottom Row: Companion Tools — Stripe Tax & Stripe Invoicing
  const taxP = prog(t, tTax - 0.15, 0.5, easeOutBack);
  const invP = prog(t, tInvoicing - 0.15, 0.5, easeOutBack);
  const botY = sy + 596;
  const botW = (scanW - 24) / 2;
  const botH = 204;

  if (taxP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(taxP);
    const dy = (1 - clamp(taxP)) * 24;
    drawCard(ctx, scanX, botY + dy, botW, botH, {
      radius: 20,
      fill: COLORS.bg,
      border: COLORS.emeraldBorder,
      borderWidth: 1.6,
      elevation: 0.5,
    });
    drawCard(ctx, scanX + 24, botY + dy + 28, 52, 52, {
      radius: 14,
      fill: COLORS.emeraldSoft,
      border: COLORS.emeraldBorder,
      elevation: 0,
    });
    drawTaxIcon(ctx, scanX + 50, botY + dy + 54, 18, COLORS.emerald);

    ctx.font = fontSpec(800, 24, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Stripe Tax", scanX + 94, botY + dy + 32);
    ctx.font = fontSpec(500, 16, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("Automated Sales Tax & VAT", scanX + 94, botY + dy + 64);

    drawPill(ctx, scanX + 24, botY + dy + 148, "100+ Countries · Auto-Filing", env, {
      bg: COLORS.card,
      fg: COLORS.emerald,
      border: COLORS.emeraldBorder,
      fontSize: 14,
      weight: 700,
    });
    ctx.restore();
  }

  if (invP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(invP);
    const dy = (1 - clamp(invP)) * 24;
    const invX = scanX + botW + 24;
    drawCard(ctx, invX, botY + dy, botW, botH, {
      radius: 20,
      fill: COLORS.bg,
      border: COLORS.indigoBorder,
      borderWidth: 1.6,
      elevation: 0.5,
    });
    drawCard(ctx, invX + 24, botY + dy + 28, 52, 52, {
      radius: 14,
      fill: COLORS.indigoSoft,
      border: COLORS.indigoBorder,
      elevation: 0,
    });
    drawInvoiceIcon(ctx, invX + 50, botY + dy + 54, 18, COLORS.indigo);

    ctx.font = fontSpec(800, 24, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Stripe Invoicing", invX + 94, botY + dy + 32);
    ctx.font = fontSpec(500, 16, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("Hosted B2B Billing & Reconciliation", invX + 94, botY + dy + 64);

    drawPill(ctx, invX + 24, botY + dy + 148, "Smart Reminders · Auto-Reconcile", env, {
      bg: COLORS.card,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 14,
      weight: 700,
    });
    ctx.restore();
  }
}

/**
 * Scene 5 (29.35s - 37.15s):
 * The full software stack feeds into a bold $1B annual run-rate counter + rising emerald/indigo ARR curve.
 */
export function renderRunRateScene(ctx, env, t, w, h, cues) {
  const { tRunRateStart, tSuite, tOneBillion, tEntryPoint } = cues;

  const enterP = prog(t, tRunRateStart, 0.7, easeOutCubic);
  const exitP = prog(t, tEntryPoint - 0.25, 0.55, easeInOutCubic);
  const alpha = enterP * (1 - exitP);
  if (alpha <= 0.01) return;

  // Left: Full 4-tier isometric stack feeding value rightward
  const stackX = lerp(420, 390, enterP) - exitP * 120;
  drawSoftwareStack(ctx, env, t, {
    cx: stackX,
    baseY: 800,
    scale: 0.96,
    connectDrop: 1,
    billingDrop: 1,
    radarDrop: 1,
    extrasDrop: 1,
    activeLayer: -1,
    showLabels: true,
    alpha,
  });

  // Value flow wires converging from all 3 software layers into the $1B card
  const cardX = 760 + (1 - enterP) * 50 - exitP * 60;
  const cardY = 128;
  const cardW = 1040;
  const cardH = 824;

  for (let i = 0; i < 3; i++) {
    const startY = 800 - 112 * 0.96 * (i + 1);
    drawFlowWire(
      ctx,
      [stackX + 195, startY],
      [stackX + 285, startY],
      [cardX - 85, cardY + 340 + (i - 1) * 60],
      [cardX, cardY + 340 + (i - 1) * 60],
      {
        color: i === 1 ? COLORS.emerald : COLORS.indigo,
        width: 2.8,
        progress: enterP,
        packetCount: 3,
        t: t + i * 0.22,
        speed: 0.65,
        alpha: alpha * 0.85,
      }
    );
  }

  // Hero $1B Annual Run-Rate Card
  ctx.save();
  ctx.globalAlpha = alpha;
  drawCard(ctx, cardX, cardY, cardW, cardH, {
    radius: 30,
    fill: COLORS.card,
    border: COLORS.indigoBorder,
    borderWidth: 2,
    elevation: 1.35,
    accentGlow: true,
  });

  drawPill(ctx, cardX + 52, cardY + 58, "REVENUE & FINANCE SOFTWARE SUITE", env, {
    bg: COLORS.emeraldSoft,
    fg: COLORS.emerald,
    border: COLORS.emeraldBorder,
    fontSize: 15,
    dotColor: COLORS.emerald,
  });

  // Suite component pills
  const tags = ["Connect", "Billing", "Radar", "Tax", "Invoicing"];
  let tx = cardX + 52;
  for (let i = 0; i < tags.length; i++) {
    const tp = prog(t, tSuite - 0.6 + i * 0.12, 0.35, easeOutCubic);
    ctx.save();
    ctx.globalAlpha = alpha * tp;
    const m = drawPill(ctx, tx, cardY + 114, tags[i], env, {
      bg: COLORS.bg,
      fg: COLORS.ink,
      border: COLORS.borderStrong,
      fontSize: 15,
      weight: 700,
      padX: 16,
      padY: 7,
    });
    tx += m.width + 12;
    ctx.restore();
  }

  // Hero Counter climbing from $0M to $1.0B right on tOneBillion
  const countP = prog(t, tRunRateStart + 0.8, Math.max(2.2, tOneBillion - tRunRateStart - 0.55), easeOutQuart);
  const valBillions = countP * 1.0;
  const displayStr = valBillions >= 0.995
    ? "$1.0B"
    : `$${Math.round(valBillions * 1000)}M`;

  // Celebration pulse when reaching $1.0B
  const peakP = prog(t, tOneBillion - 0.15, 0.65, easeOutCubic);
  const scalePop = 1 + Math.sin(peakP * Math.PI) * 0.045;

  ctx.save();
  ctx.translate(cardX + 52, cardY + 252);
  ctx.scale(scalePop, scalePop);
  ctx.font = fontSpec(800, 138, env);
  ctx.fillStyle = valBillions >= 0.995 ? COLORS.indigo : COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(displayStr, 0, 0);
  ctx.restore();

  ctx.font = fontSpec(700, 26, env);
  ctx.fillStyle = COLORS.emerald;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("ANNUAL RUN RATE  ·  HIGH-MARGIN SOFTWARE", cardX + 54, cardY + 334);

  // Rising Run-Rate Curve Box inside bottom half of card
  const gx = cardX + 52;
  const gy = cardY + 412;
  const gw = cardW - 104;
  const gh = 356;

  drawCard(ctx, gx, gy, gw, gh, {
    radius: 22,
    fill: COLORS.bg,
    border: COLORS.border,
    elevation: 0.2,
  });

  // Subtle horizontal grid lines
  const yLabels = ["$1.0B", "$750M", "$500M", "$250M", "$0"];
  for (let i = 0; i < yLabels.length; i++) {
    const ly = gy + 44 + i * ((gh - 88) / 4);
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx + 86, ly);
    ctx.lineTo(gx + gw - 34, ly);
    ctx.stroke();

    ctx.font = fontSpec(600, 13, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(yLabels[i], gx + 74, ly);
  }

  // Smooth exponential growth curve drawing up to countP
  const curveLeft = gx + 96;
  const curveRight = gx + gw - 46;
  const curveBottom = gy + gh - 44;
  const curveTop = gy + 44;

  const curvePts = [];
  const samples = 48;
  const maxS = Math.max(2, Math.floor(samples * clamp(countP)));
  for (let i = 0; i <= maxS; i++) {
    const u = i / samples;
    const px = lerp(curveLeft, curveRight, u);
    const yNorm = Math.pow(u, 1.85);
    const py = lerp(curveBottom, curveTop, yNorm);
    curvePts.push([px, py]);
  }

  if (curvePts.length >= 2) {
    // Gradient fill under curve
    const areaGrad = ctx.createLinearGradient(0, curveTop, 0, curveBottom);
    areaGrad.addColorStop(0, "rgba(16, 185, 129, 0.26)");
    areaGrad.addColorStop(1, "rgba(91, 75, 255, 0.02)");

    ctx.beginPath();
    ctx.moveTo(curvePts[0][0], curveBottom);
    for (const [px, py] of curvePts) ctx.lineTo(px, py);
    ctx.lineTo(curvePts[curvePts.length - 1][0], curveBottom);
    ctx.closePath();
    ctx.fillStyle = areaGrad;
    ctx.fill();

    // Curve stroke
    const strokeGrad = ctx.createLinearGradient(curveLeft, 0, curveRight, 0);
    strokeGrad.addColorStop(0, COLORS.indigo);
    strokeGrad.addColorStop(1, COLORS.emerald);

    ctx.beginPath();
    ctx.moveTo(curvePts[0][0], curvePts[0][1]);
    for (let i = 1; i < curvePts.length; i++) ctx.lineTo(curvePts[i][0], curvePts[i][1]);
    ctx.strokeStyle = strokeGrad;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    // Glowing live tip dot
    const [tipX, tipY] = curvePts[curvePts.length - 1];
    ctx.fillStyle = "rgba(16, 185, 129, 0.25)";
    ctx.beginPath();
    ctx.arc(tipX, tipY, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = COLORS.emerald;
    ctx.beginPath();
    ctx.arc(tipX, tipY, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(tipX, tipY, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  drawSourceTag(ctx, w, h, "Source: Stripe 2025 Annual Letter", env, alpha);
}

/**
 * Scene 6 (37.15s - 48.78s):
 * Part A (37.15s - 44.80s): Payments as Entry Point -> High-Margin Software Lock-In diagram.
 * Part B (44.80s - 48.78s): Smooth expansion into full-screen 2021 Valuation Chart handoff for sec10.
 */
export function renderLockInAndHandoff(ctx, env, t, w, h, cues) {
  const { tEntryPoint, tAdopts, tExtraTool, tHarderReplace, tChartHandoff } = cues;

  const lockEnter = prog(t, tEntryPoint - 0.1, 0.65, easeOutCubic);
  const handoffP = prog(t, tChartHandoff, 1.35, easeInOutCubic);
  const lockAlpha = lockEnter * (1 - prog(t, tChartHandoff - 0.1, 0.75, easeOutCubic));

  // --- PART A: ENTRY POINT & LOCK-IN DIAGRAM ---
  if (lockAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = lockAlpha;
    const shiftX = -handoffP * 140;
    ctx.translate(shiftX, 0);

    // Header
    drawPill(ctx, SAFE.x, 96, "THE LOCK-IN FLYWHEEL", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 15,
      dotColor: COLORS.indigo,
    });
    ctx.font = fontSpec(800, 44, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Payments Is the Entry Point", SAFE.x, 134);

    // Top-right compact $1B ARR badge carried from Scene 5
    drawCard(ctx, w - 390, 82, 290, 86, {
      radius: 18,
      fill: COLORS.card,
      border: COLORS.emeraldBorder,
      elevation: 0.6,
    });
    ctx.font = fontSpec(800, 30, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("$1.0B", w - 364, 114);
    ctx.font = fontSpec(600, 14, env);
    ctx.fillStyle = COLORS.emerald;
    ctx.fillText("SOFTWARE RUN RATE", w - 364, 146);

    // Left: Entry Gate Card (Card Processing)
    const gateX = 110;
    const gateY = 356;
    const gateW = 350;
    const gateH = 380;

    drawCard(ctx, gateX, gateY, gateW, gateH, {
      radius: 26,
      fill: COLORS.card,
      border: COLORS.borderStrong,
      borderWidth: 1.6,
      elevation: 0.9,
    });
    drawPill(ctx, gateX + 28, gateY + 42, "STEP 01 · ENTRY POINT", env, {
      bg: COLORS.cardMuted,
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 13,
    });
    ctx.font = fontSpec(800, 30, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Card Processing", gateX + 28, gateY + 76);

    ctx.font = fontSpec(500, 18, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("Easy 7-line integration", gateX + 28, gateY + 120);

    // Mini Stripe card graphic inside entry box
    drawCard(ctx, gateX + 28, gateY + 178, gateW - 56, 118, {
      radius: 18,
      fill: COLORS.indigo,
      border: null,
      elevation: 0.7,
    });
    drawStripeWordmark(ctx, gateX + gateW * 0.5, gateY + 224, 34, env, "#FFFFFF");
    ctx.font = fontSpec(600, 14, env);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("2.9% + 30¢ · LOW MARGIN HOOK", gateX + gateW * 0.5, gateY + 266);

    drawPill(ctx, gateX + gateW * 0.5, gateY + 338, "Business Adopted ✓", env, {
      bg: COLORS.emeraldSoft,
      fg: COLORS.emerald,
      border: COLORS.emeraldBorder,
      fontSize: 14,
      align: "center",
    });

    // Flow arrow from Entry Gate to Merchant Core Hub
    const adoptP = prog(t, tAdopts - 0.4, 0.75, easeOutCubic);
    const hubCx = 1090;
    const hubCy = 546;
    drawFlowWire(
      ctx,
      [gateX + gateW, gateY + gateH * 0.5],
      [gateX + gateW + 120, gateY + gateH * 0.5],
      [hubCx - 240, hubCy],
      [hubCx - 110, hubCy],
      {
        color: COLORS.indigo,
        width: 4,
        progress: adoptP,
        packetCount: 3,
        t,
        speed: 0.65,
      }
    );

    // Center-Right: Merchant Core surrounded by orbiting/locking Software Modules
    const lockP = prog(t, tExtraTool + 1.1, 0.8, easeOutBack);
    const ringR = 232;

    // Outer Switching-Cost Lock Ring
    ctx.save();
    ctx.strokeStyle = lockP > 0.1
      ? `rgba(91, 75, 255, ${0.22 + 0.55 * clamp(lockP)})`
      : "rgba(17, 19, 24, 0.1)";
    ctx.lineWidth = lockP > 0.1 ? 4.5 : 2;
    ctx.setLineDash(lockP > 0.4 ? [] : [8, 8]);
    ctx.beginPath();
    ctx.arc(hubCx, hubCy, ringR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Central Merchant Core Card
    drawCard(ctx, hubCx - 102, hubCy - 72, 204, 144, {
      radius: 24,
      fill: COLORS.card,
      border: COLORS.indigo,
      borderWidth: 2.2,
      elevation: 1.2,
      accentGlow: true,
    });
    ctx.font = fontSpec(800, 24, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("MERCHANT", hubCx, hubCy - 18);
    ctx.font = fontSpec(600, 15, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.fillText("Locked Into Stack", hubCx, hubCy + 14);
    if (lockP > 0.15) {
      drawLockIcon(ctx, hubCx, hubCy + 46, 15, COLORS.indigo);
    }

    // 5 Orbiting Software Modules snapping into the lock ring (leaving a clean channel on the left at 180° for the entry wire)
    const modules = [
      { name: "Billing", sub: "+High Margin", angle: -Math.PI * 0.52, color: COLORS.emerald, delay: 0.0 },
      { name: "Radar", sub: "ML Fraud", angle: -Math.PI * 0.14, color: COLORS.indigo, delay: 0.22 },
      { name: "Tax", sub: "Compliance", angle: Math.PI * 0.22, color: COLORS.emerald, delay: 0.44 },
      { name: "Invoicing", sub: "B2B Ledger", angle: Math.PI * 0.56, color: COLORS.indigo, delay: 0.66 },
      { name: "Connect", sub: "Payouts", angle: Math.PI * 0.84, color: COLORS.indigo, delay: 0.88 },
    ];

    for (const mod of modules) {
      const mp = prog(t, tExtraTool - 0.4 + mod.delay * 0.65, 0.55, easeOutBack);
      if (mp <= 0.01) continue;
      const dist = lerp(ringR + 75, ringR, clamp(mp));
      const mx = hubCx + Math.cos(mod.angle) * dist;
      const my = hubCy + Math.sin(mod.angle) * dist;

      // Radial tether line
      ctx.save();
      ctx.globalAlpha = clamp(mp) * 0.6;
      ctx.strokeStyle = mod.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hubCx + Math.cos(mod.angle) * 96, hubCy + Math.sin(mod.angle) * 76);
      ctx.lineTo(mx, my);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = clamp(mp);
      const mw = 176;
      const mh = 72;
      drawCard(ctx, mx - mw / 2, my - mh / 2, mw, mh, {
        radius: 16,
        fill: COLORS.card,
        border: mod.color,
        borderWidth: 1.6,
        elevation: 0.7,
      });
      ctx.font = fontSpec(800, 18, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(mod.name, mx, my - 10);
      ctx.font = fontSpec(600, 13, env);
      ctx.fillStyle = mod.color;
      ctx.fillText(mod.sub, mx, my + 14);
      ctx.restore();
    }

    // Right-side Switching Cost & Margin Meter
    const meterX = 1495;
    const meterY = 278;
    const meterW = 325;
    const meterH = 520;
    drawCard(ctx, meterX, meterY, meterW, meterH, {
      radius: 24,
      fill: COLORS.card,
      border: COLORS.border,
      elevation: 0.85,
    });
    drawPill(ctx, meterX + 26, meterY + 42, "COMPOUNDING MOAT", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 13,
    });

    const mProg = prog(t, tExtraTool - 0.3, 2.8, easeOutCubic);
    const bars = [
      { label: "Software Margin", val: lerp(18, 92, mProg), color: COLORS.emerald },
      { label: "Switching Cost", val: lerp(15, 96, clamp(mProg * 1.1)), color: COLORS.indigo },
      { label: "Customer Retention", val: lerp(42, 98, mProg), color: COLORS.indigo },
    ];
    for (let i = 0; i < bars.length; i++) {
      const b = bars[i];
      const by = meterY + 106 + i * 124;
      ctx.font = fontSpec(700, 18, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(b.label, meterX + 26, by);

      ctx.font = fontSpec(800, 18, env);
      ctx.fillStyle = b.color;
      ctx.textAlign = "right";
      ctx.fillText(`${Math.round(b.val)}%`, meterX + meterW - 26, by);

      roundRectPath(ctx, meterX + 26, by + 36, meterW - 52, 22, 11);
      ctx.fillStyle = COLORS.bgSubtle;
      ctx.fill();

      roundRectPath(ctx, meterX + 26, by + 36, (meterW - 52) * (b.val / 100), 22, 11);
      ctx.fillStyle = b.color;
      ctx.fill();
    }

    ctx.restore();
  }

  // --- PART B: HANDOFF TO SEC10 — FULL-SCREEN VALUATION CHART STARTING IN 2021 ---
  if (handoffP > 0.01) {
    renderValuationChartHandoff(ctx, env, t, w, h, handoffP, tChartHandoff);
  }
}

/**
 * Full-screen light-mode Valuation Chart opening in 2021, with live rising indigo curve
 * actively ascending into March 2021 for a seamless handoff into sec10.
 */
function renderValuationChartHandoff(ctx, env, t, w, h, handoffP, tStart) {
  ctx.save();
  ctx.globalAlpha = clamp(handoffP * 1.25);

  const slideY = (1 - handoffP) * 32;
  ctx.translate(0, slideY);

  // Header
  drawPill(ctx, SAFE.x, 96, "VALUATION TRAJECTORY · 2021", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 15,
    dotColor: COLORS.indigo,
  });
  ctx.font = fontSpec(800, 44, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("Stripe Valuation Chart", SAFE.x, 134);

  // Main Full-Screen Chart Card
  const cx = 100;
  const cy = 206;
  const cw = w - 200;
  const ch = 774;

  drawCard(ctx, cx, cy, cw, ch, {
    radius: 28,
    fill: COLORS.card,
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: 1.1,
  });

  // Plot region inside chart card
  const px0 = cx + 128;
  const px1 = cx + cw - 72;
  const py0 = cy + 68;
  const py1 = cy + ch - 92;
  const pw = px1 - px0;
  const ph = py1 - py0;

  // Horizontal valuation gridlines ($0B .. $100B)
  const yTicks = [
    { val: 100, label: "$100B" },
    { val: 75, label: "$75B" },
    { val: 50, label: "$50B" },
    { val: 25, label: "$25B" },
    { val: 0, label: "$0B" },
  ];
  for (const yt of yTicks) {
    const y = lerp(py1, py0, yt.val / 100);
    ctx.strokeStyle = yt.val === 0 ? COLORS.borderStrong : COLORS.border;
    ctx.lineWidth = yt.val === 0 ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(px0, y);
    ctx.lineTo(px1, y);
    ctx.stroke();

    ctx.font = fontSpec(600, 16, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(yt.label, px0 - 22, y);
  }

  // Vertical year ticks (2020, 2021, 2022, 2023)
  const xTicks = [
    { frac: 0.0, label: "2020" },
    { frac: 0.30, label: "2021" },
    { frac: 0.64, label: "2022" },
    { frac: 0.96, label: "2023" },
  ];
  for (const xt of xTicks) {
    const x = lerp(px0, px1, xt.frac);
    ctx.strokeStyle = xt.label === "2021" ? COLORS.indigoBorder : COLORS.gridLine;
    ctx.lineWidth = xt.label === "2021" ? 1.8 : 1;
    ctx.setLineDash(xt.label === "2021" ? [6, 6] : []);
    ctx.beginPath();
    ctx.moveTo(x, py0);
    ctx.lineTo(x, py1);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = fontSpec(xt.label === "2021" ? 800 : 600, 17, env);
    ctx.fillStyle = xt.label === "2021" ? COLORS.indigo : COLORS.slate;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(xt.label, x, py1 + 22);
  }

  // Curve drawing briskly from 2020 ($36B) rightward & surging up into 2021 ($88B -> $94B)
  // Stays in active upward motion right through t = 48.78s so sec10 can surge seamlessly to $95B!
  const curveP = prog(t, tStart + 0.3, 2.7, easeOutCubic);
  const maxFrac = lerp(0.02, 0.315, curveP);

  const pts = [];
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const xFrac = u * maxFrac;
    const px = lerp(px0, px1, xFrac);
    // Valuation climbs from $36B at 2020 (xFrac=0) steeply toward $92B at 2021 (xFrac=0.315)
    const norm = xFrac / 0.315;
    const valB = 36 + 56 * Math.pow(norm, 1.55);
    const py = lerp(py1, py0, valB / 100);
    pts.push([px, py, valB]);
  }

  if (pts.length >= 2) {
    // Soft indigo area fill under curve
    const grad = ctx.createLinearGradient(0, py0, 0, py1);
    grad.addColorStop(0, "rgba(91, 75, 255, 0.22)");
    grad.addColorStop(1, "rgba(91, 75, 255, 0.01)");
    ctx.beginPath();
    ctx.moveTo(pts[0][0], py1);
    for (const [px, py] of pts) ctx.lineTo(px, py);
    ctx.lineTo(pts[pts.length - 1][0], py1);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Crisp electric indigo curve stroke
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 5.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    // Live pulsing head node
    const [hx, hy, hVal] = pts[pts.length - 1];
    const pulse = (Math.sin(t * 6.5) + 1) * 0.5;
    ctx.fillStyle = `rgba(91, 75, 255, ${0.18 + 0.16 * pulse})`;
    ctx.beginPath();
    ctx.arc(hx, hy, 18 + pulse * 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(hx, hy, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(hx, hy, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Floating live valuation callout pill beside the surging tip
    if (curveP > 0.35) {
      const labelA = prog(t, tStart + 1.4, 0.55, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = clamp(handoffP * 1.25) * labelA;
      drawPill(ctx, hx + 22, hy - 14, `2021 · $${Math.round(hVal)}B ↑`, env, {
        bg: COLORS.indigo,
        fg: "#FFFFFF",
        border: null,
        fontSize: 18,
        weight: 800,
        padX: 18,
        padY: 9,
      });
      ctx.restore();
    }
  }

  ctx.restore();
}
