// Modular scene renderers for sec14 (Finale: 9:00–9:23)
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeOutQuart,
  easeInOutCubic,
  easeOutBack,
  prog,
} from "/shared/ease.js";
import {
  roundRectPath,
  drawCard,
  drawPill,
  drawCheckmark,
  drawStripeWordmark,
  drawPayPalMark,
  drawBankIcon,
  drawAIIcon,
  drawBagIcon,
} from "/shared/ui.js";
import {
  drawCircuitRail,
  drawStablecoinIcon,
  drawAgentIcon,
  drawCodeIcon,
  drawPadlockIcon,
  drawBlueprintRing,
} from "./helpers.js";

// ---------------------------------------------------------------------------
// 1. Opening radiating confirmation pulse (seamless handoff from sec13)
// ---------------------------------------------------------------------------
export function drawOpeningPulse(ctx, w, h, t) {
  if (t > 1.8) return;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const p = prog(t, 0.0, 1.45, easeOutQuart);
  const fade = 1 - prog(t, 0.45, 1.15, easeOutCubic);
  if (fade <= 0.005) return;

  ctx.save();
  // Three concentric emerald-to-indigo confirmation ripples radiating outward
  for (let i = 0; i < 3; i++) {
    const rp = clamp((t + i * 0.14) / 1.35);
    const rad = lerp(70, 560 + i * 110, easeOutCubic(rp));
    const a = (1 - rp) * 0.42 * fade;
    if (a <= 0.004) continue;
    ctx.strokeStyle = i === 0 ? COLORS.emerald : COLORS.indigo;
    ctx.globalAlpha = a;
    ctx.lineWidth = i === 0 ? 3.5 : 2;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Soft emerald ambient glow at center at t=0 fading into indigo blueprint
  const glowA = (1 - p) * 0.24;
  if (glowA > 0.004) {
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 280);
    grad.addColorStop(0, `rgba(16, 185, 129, ${glowA})`);
    grad.addColorStop(0.55, `rgba(91, 75, 255, ${glowA * 0.5})`);
    grad.addColorStop(1, "rgba(91, 75, 255, 0)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 280, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 2. Unified Four-Rail Architectural Blueprint + Central $1.9T Hub
// ---------------------------------------------------------------------------
export function drawFourRailBlueprint(ctx, w, h, t, env, timings, opts = {}) {
  const {
    overallAlpha = 1,
    railsOnlyFade = 1,
    hubAlpha = 1,
    cardsAlpha = 1,
    scale = 1,
  } = opts;

  if (overallAlpha <= 0.005) return;

  const cx = w * 0.5;
  const cy = h * 0.5;

  // Card geometry in 4 crisp symmetrical quadrants
  const cw = 370;
  const ch = 166;
  const leftX = 148;
  const rightX = w - 148 - cw;
  const topY = 186;
  const botY = h - 186 - ch;

  // Rail activation times synced to narration
  const pRail1 = prog(t, timings.tAI - 0.35, 0.85, easeOutCubic); // Software & AI
  const pRail2 = prog(t, timings.tAI + 0.55, 0.85, easeOutCubic); // Marketplaces
  const pRail3 = prog(t, timings.tStable - 0.45, 0.85, easeOutCubic); // Stablecoins
  const pRail4 = prog(t, timings.tAgents - 0.35, 0.85, easeOutCubic); // AI Shopping Agents

  // Subtle ambient blueprint rails already ghosted in at 0.4s so the architectural overview feels immediate
  const ghostP = prog(t, 0.25, 0.95, easeOutCubic);

  // Circuit paths connecting each quadrant card's inner edge to central hub ring
  const railPaths = [
    // Top-Left -> Center
    [
      [leftX + cw, topY + ch * 0.5],
      [leftX + cw + 96, topY + ch * 0.5],
      [cx - 196, cy - 72],
      [cx - 142, cy - 72],
    ],
    // Bottom-Left -> Center
    [
      [leftX + cw, botY + ch * 0.5],
      [leftX + cw + 96, botY + ch * 0.5],
      [cx - 196, cy + 72],
      [cx - 142, cy + 72],
    ],
    // Top-Right -> Center
    [
      [rightX, topY + ch * 0.5],
      [rightX - 96, topY + ch * 0.5],
      [cx + 196, cy - 72],
      [cx + 142, cy - 72],
    ],
    // Bottom-Right -> Center
    [
      [rightX, botY + ch * 0.5],
      [rightX - 96, botY + ch * 0.5],
      [cx + 196, cy + 72],
      [cx + 142, cy + 72],
    ],
  ];

  const railProgs = [pRail1, pRail2, pRail3, pRail4];

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cy);
  ctx.globalAlpha = clamp(overallAlpha);

  // Outer blueprint coordinate rings behind hub
  const ringIn = prog(t, 0.15, 0.9, easeOutCubic);
  drawBlueprintRing(ctx, cx, cy, 255, 0.24 * ringIn * railsOnlyFade, t, {
    color: COLORS.indigo,
    tickCount: 48,
    rotateSpeed: 0.035,
  });
  drawBlueprintRing(ctx, cx, cy, 315, 0.11 * ringIn * railsOnlyFade, -t, {
    color: COLORS.slate,
    tickCount: 36,
    rotateSpeed: 0.02,
    dashed: false,
  });

  // Draw four circuit rails (ghost architectural lines + active electric-indigo rails)
  for (let i = 0; i < 4; i++) {
    // Architectural hairline preview
    drawCircuitRail(ctx, railPaths[i], ghostP, {
      color: "rgba(91, 75, 255, 0.22)",
      baseColor: "rgba(17, 19, 24, 0.03)",
      lineWidth: 1.5,
      alpha: 0.75 * railsOnlyFade,
      packetCount: 0,
      showEndpoints: false,
    });

    // Active illuminated indigo rail
    const activeP = railProgs[i];
    if (activeP > 0.01) {
      drawCircuitRail(ctx, railPaths[i], activeP, {
        color: COLORS.indigo,
        baseColor: "rgba(91, 75, 255, 0.15)",
        lineWidth: 3.2,
        alpha: 0.95 * railsOnlyFade,
        t,
        packetCount: 2,
        packetSpeed: 0.36,
        packetPhase: i * 0.27,
        packetColor: COLORS.indigo,
        showEndpoints: true,
      });
    }
  }

  // Draw the 4 floating architectural module cards
  if (cardsAlpha > 0.01) {
    const modules = [
      {
        x: leftX,
        y: topY,
        p: pRail1,
        eyebrow: "RAIL 01",
        title: "Software & AI",
        sub: "OpenAI · Anthropic · SaaS",
        pill: "78% Forbes AI 50",
        pillBg: COLORS.indigoSoft,
        pillFg: COLORS.indigo,
        icon: (c, ix, iy) => drawAIIcon(c, ix, iy, 22, COLORS.indigo),
      },
      {
        x: leftX,
        y: botY,
        p: pRail2,
        eyebrow: "RAIL 02",
        title: "Marketplaces",
        sub: "Shopify · Lyft · DoorDash",
        pill: "Connect Payouts",
        pillBg: COLORS.emeraldSoft,
        pillFg: COLORS.emerald,
        icon: (c, ix, iy) => drawBagIcon(c, ix, iy, 21, COLORS.indigo),
      },
      {
        x: rightX,
        y: topY,
        p: pRail3,
        eyebrow: "RAIL 03",
        title: "Stablecoins",
        sub: "Global Instant Settlement",
        pill: "Bridge · $1.1B",
        pillBg: COLORS.indigoSoft,
        pillFg: COLORS.indigo,
        icon: (c, ix, iy) => drawStablecoinIcon(c, ix, iy, 22, COLORS.indigo),
      },
      {
        x: rightX,
        y: botY,
        p: pRail4,
        eyebrow: "RAIL 04",
        title: "AI Shopping Agents",
        sub: "In-Chat Autonomous Buy",
        pill: "ACP Protocol",
        pillBg: COLORS.emeraldSoft,
        pillFg: COLORS.emerald,
        icon: (c, ix, iy) => drawAgentIcon(c, ix, iy, 22, COLORS.indigo),
      },
    ];

    for (let i = 0; i < modules.length; i++) {
      const m = modules[i];
      if (m.p <= 0.01) continue;
      const enter = easeOutBack(clamp(m.p * 1.15), 1.1);
      const slideX = (i < 2 ? -28 : 28) * (1 - clamp(m.p));

      ctx.save();
      ctx.globalAlpha = clamp(overallAlpha * cardsAlpha * clamp(m.p * 1.6));
      ctx.translate(m.x + cw * 0.5 + slideX, m.y + ch * 0.5);
      ctx.scale(lerp(0.92, 1, enter), lerp(0.92, 1, enter));
      ctx.translate(-(m.x + cw * 0.5), -(m.y + ch * 0.5));

      drawCard(ctx, m.x, m.y, cw, ch, {
        radius: 20,
        fill: COLORS.card,
        border: m.p > 0.7 ? COLORS.indigoBorder : COLORS.border,
        borderWidth: 1.6,
        elevation: 1.05,
        accentGlow: m.p > 0.7,
      });

      // Left icon well
      const iconCx = m.x + 48;
      const iconCy = m.y + 58;
      roundRectPath(ctx, iconCx - 28, iconCy - 28, 56, 56, 14);
      ctx.fillStyle = COLORS.indigoSoft;
      ctx.fill();
      m.icon(ctx, iconCx, iconCy);

      // Eyebrow + Title + Subtitle
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = fontSpec(700, 13, env);
      ctx.fillStyle = COLORS.indigo;
      ctx.fillText(m.eyebrow, m.x + 92, m.y + 34);

      ctx.font = fontSpec(800, 26, env);
      ctx.fillStyle = COLORS.ink;
      ctx.fillText(m.title, m.x + 92, m.y + 64);

      ctx.font = fontSpec(500, 16, env);
      ctx.fillStyle = COLORS.slate;
      ctx.fillText(m.sub, m.x + 92, m.y + 94);

      // Bottom metric pill
      drawPill(ctx, m.x + 24, m.y + 134, m.pill, env, {
        bg: m.pillBg,
        fg: m.pillFg,
        border: null,
        fontSize: 15,
        weight: 700,
        padX: 13,
        padY: 6,
        dotColor: m.pillFg,
        align: "left",
      });

      ctx.restore();
    }
  }

  // Central $1.9T Architectural Hub
  if (hubAlpha > 0.01) {
    const hubEnter = prog(t, 0.12, 0.78, easeOutQuart);
    const countP = prog(t, timings.t19 - 0.15, 1.15, easeOutQuart);
    const val = lerp(0.0, 1.9, countP);
    const displayVal = countP >= 0.99 ? "$1.9T" : `$${val.toFixed(1)}T`;
    const hubR = 166;

    ctx.save();
    ctx.globalAlpha = clamp(overallAlpha * hubAlpha * hubEnter);
    ctx.translate(cx, cy);
    const s = lerp(0.86, 1, hubEnter);
    ctx.scale(s, s);

    // Soft elevated circular white hub
    ctx.shadowColor = "rgba(91, 75, 255, 0.18)";
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = COLORS.card;
    ctx.beginPath();
    ctx.arc(0, 0, hubR, 0, Math.PI * 2);
    ctx.fill();

    // Crisp double border (outer hairline + inner electric-indigo progress arc)
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, hubR, 0, Math.PI * 2);
    ctx.stroke();

    // Animated indigo progress ring around hub
    const arcProg = clamp(0.18 + countP * 0.82);
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, 0, hubR - 9, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * arcProg);
    ctx.stroke();

    // Stripe wordmark at top of hub
    drawStripeWordmark(ctx, 0, -78, 30, env, COLORS.indigo);

    // Bold $1.9T counter
    ctx.font = fontSpec(900, 74, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if ("letterSpacing" in ctx) ctx.letterSpacing = "-2px";
    ctx.fillText(displayVal, 0, 2);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

    // Subtitle label
    ctx.font = fontSpec(700, 15, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("ANNUAL PAYMENT VOLUME", 0, 56);

    // 1.6% Global GDP emerald badge
    const gdpP = prog(t, timings.t19 + 0.65, 0.55, easeOutCubic);
    if (gdpP > 0.01) {
      ctx.save();
      ctx.globalAlpha = clamp(overallAlpha * hubAlpha * gdpP);
      drawPill(ctx, 0, 98, "1.6% GLOBAL GDP", env, {
        bg: COLORS.emeraldSoft,
        fg: COLORS.emerald,
        border: COLORS.emeraldBorder,
        fontSize: 14,
        weight: 700,
        padX: 12,
        padY: 5,
        dotColor: COLORS.emerald,
        align: "center",
      });
      ctx.restore();
    }

    ctx.restore();
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 3. 16-Year Reflection: Rival Ghosts (PayPal Wallet & Bank Compliance Walls)
//    fading out cleanly on either flank while Stripe stays invisible underneath
// ---------------------------------------------------------------------------
export function drawRivalGhosts(ctx, w, h, t, env, timings) {
  const start = timings.tMost - 0.1;
  const peakEnd = timings.tCheckout + 0.55;
  const fadeEnd = timings.tYet + 0.65;
  if (t < start || t > fadeEnd + 0.2) return;

  const enterP = prog(t, start, 0.75, easeOutCubic);
  const exitP = prog(t, peakEnd, fadeEnd - peakEnd, easeInOutCubic);
  const vis = enterP * (1 - exitP);
  if (vis <= 0.005) return;

  const cy = h * 0.5;
  const drift = exitP * 44;

  ctx.save();

  // --- LEFT GHOST: PayPal Visible Consumer Wallet ---
  {
    const cw = 330;
    const ch = 224;
    const x = 148 - drift;
    const y = cy - ch * 0.5;

    ctx.save();
    ctx.globalAlpha = vis * 0.72;
    drawCard(ctx, x, y, cw, ch, {
      radius: 20,
      fill: COLORS.card,
      border: COLORS.borderStrong,
      borderWidth: 1.5,
      elevation: 0.6,
    });

    // Top tag
    drawPill(ctx, x + cw * 0.5, y + 34, "VISIBLE WALLET", env, {
      bg: COLORS.amberSoft,
      fg: "#B45309",
      border: "rgba(245, 158, 11, 0.35)",
      fontSize: 13,
      weight: 700,
      padX: 12,
      padY: 5,
      align: "center",
    });

    // Loud yellow PayPal button mockup
    const bx = x + 36;
    const by = y + 76;
    const bw = cw - 72;
    const bh = 62;
    roundRectPath(ctx, bx, by, bw, bh, 31);
    ctx.fillStyle = COLORS.paypalYellow;
    ctx.fill();

    drawPayPalMark(ctx, bx + 68, by + bh * 0.5, 28);
    ctx.font = fontSpec(800, 24, env);
    ctx.fillStyle = COLORS.paypalNavy;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("PayPal", bx + 94, by + bh * 0.5 + 1);

    // Fading caption
    ctx.font = fontSpec(600, 15, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "center";
    ctx.fillText("Branded Redirect", x + cw * 0.5, y + 174);

    // Subtle diagonal strike/fade-away veil as it recedes
    if (exitP > 0.05) {
      ctx.strokeStyle = COLORS.slateLight;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      roundRectPath(ctx, x - 6, y - 6, cw + 12, ch + 12, 24);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  // --- RIGHT GHOST: Traditional Banks Compliance Walls ---
  {
    const cw = 330;
    const ch = 224;
    const x = w - 148 - cw + drift;
    const y = cy - ch * 0.5;

    ctx.save();
    ctx.globalAlpha = vis * 0.72;
    drawCard(ctx, x, y, cw, ch, {
      radius: 20,
      fill: COLORS.card,
      border: COLORS.crimsonBorder,
      borderWidth: 1.5,
      elevation: 0.6,
    });

    // Top tag
    drawPill(ctx, x + cw * 0.5, y + 34, "COMPLIANCE WALLS", env, {
      bg: COLORS.crimsonSoft,
      fg: COLORS.crimson,
      border: COLORS.crimsonBorder,
      fontSize: 13,
      weight: 700,
      padX: 12,
      padY: 5,
      align: "center",
    });

    // Bank + compliance padlock row
    drawBankIcon(ctx, x + cw * 0.5 - 52, y + 108, 46, COLORS.slate);
    // Wall divider bar
    ctx.strokeStyle = COLORS.crimson;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + cw * 0.5, y + 80);
    ctx.lineTo(x + cw * 0.5, y + 136);
    ctx.stroke();
    drawPadlockIcon(ctx, x + cw * 0.5 + 52, y + 108, 28, COLORS.crimson);

    // Caption
    ctx.font = fontSpec(600, 15, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "center";
    ctx.fillText("Legacy Paperwork & Fees", x + cw * 0.5, y + 174);

    if (exitP > 0.05) {
      ctx.strokeStyle = COLORS.crimsonBorder;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      roundRectPath(ctx, x - 6, y - 6, cw + 12, ch + 12, 24);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 4. Three New Internet Commerce Waves (Software, Marketplace, AI Agent)
//    dropping clean traces into the centered Pay button / hidden Stripe rail
// ---------------------------------------------------------------------------
export function drawThreeWaves(ctx, w, h, t, env, timings, simplifyP = 0) {
  const start = timings.tSoftware - 0.35;
  if (t < start) return;

  const fadeOut = 1 - prog(t, timings.tSmallFee + 0.15, 1.05, easeInOutCubic);
  if (fadeOut <= 0.005) return;

  const cx = w * 0.5;
  const cy = h * 0.52;
  const cardW = 296;
  const cardH = 124;
  const gap = 46;
  const totalW = cardW * 3 + gap * 2;
  const startX = cx - totalW * 0.5;
  const topY = 176;
  const targetY = lerp(cy - 144, cy - 49, simplifyP);

  const waves = [
    {
      tStart: timings.tSoftware - 0.18,
      title: "Sell Software",
      sub: "SaaS · Usage Billing",
      tag: "SOFTWARE",
      icon: (c, ix, iy) => drawCodeIcon(c, ix, iy, 20, COLORS.indigo),
    },
    {
      tStart: timings.tMarketplace - 0.2,
      title: "Run a Marketplace",
      sub: "Multi-Party Splits",
      tag: "CONNECT",
      icon: (c, ix, iy) => drawBagIcon(c, ix, iy, 19, COLORS.indigo),
    },
    {
      tStart: timings.tAIBuy - 0.2,
      title: "AI Buys a Product",
      sub: "Agentic Checkout",
      tag: "ACP",
      icon: (c, ix, iy) => drawAgentIcon(c, ix, iy, 20, COLORS.indigo),
    },
  ];

  ctx.save();
  for (let i = 0; i < waves.length; i++) {
    const wv = waves[i];
    const p = prog(t, wv.tStart, 0.58, easeOutBack);
    const pLine = prog(t, wv.tStart + 0.18, 0.55, easeOutCubic);
    if (p <= 0.01) continue;

    const x = startX + i * (cardW + gap);
    const cardCx = x + cardW * 0.5;
    const cardBot = topY + cardH;
    const dropY = lerp(-24, 0, clamp(p));

    // Orthogonal circuit trace dropping into central payment hub
    const destX = cx + (i - 1) * 90;
    const midY = cardBot + 62;
    const trace = [
      [cardCx, cardBot],
      [cardCx, midY],
      [destX, midY],
      [destX, targetY],
    ];

    drawCircuitRail(ctx, trace, pLine, {
      color: COLORS.indigo,
      baseColor: "rgba(91, 75, 255, 0.12)",
      lineWidth: 2.8,
      alpha: 0.9 * fadeOut,
      t,
      packetCount: 2,
      packetSpeed: 0.55,
      packetPhase: i * 0.33,
      showEndpoints: true,
    });

    // Crisp white floating card
    ctx.save();
    ctx.globalAlpha = clamp(p * 1.4) * fadeOut;
    ctx.translate(0, dropY);
    drawCard(ctx, x, topY, cardW, cardH, {
      radius: 18,
      fill: COLORS.card,
      border: COLORS.indigoBorder,
      borderWidth: 1.5,
      elevation: 1,
      accentGlow: true,
    });

    // Icon badge
    roundRectPath(ctx, x + 20, topY + 24, 48, 48, 12);
    ctx.fillStyle = COLORS.indigoSoft;
    ctx.fill();
    wv.icon(ctx, x + 44, topY + 48);

    // Text
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = fontSpec(800, 21, env);
    ctx.fillStyle = COLORS.ink;
    ctx.fillText(wv.title, x + 82, topY + 40);

    ctx.font = fontSpec(500, 15, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText(wv.sub, x + 82, topY + 66);

    // Bottom pill tag
    drawPill(ctx, x + 82, topY + 98, wv.tag, env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: null,
      fontSize: 12,
      weight: 700,
      padX: 10,
      padY: 4,
      align: "left",
    });

    ctx.restore();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 5. Hero Closing Visual: Minimalist Crisp White Unbranded "Pay" Button
//    with hidden electric-indigo Stripe rail underneath -> quiet fee capture
//    -> serene emerald confirmation glow
// ---------------------------------------------------------------------------
export function drawHeroPayButton(ctx, w, h, t, env, timings) {
  const enterStart = timings.tMost - 0.15;
  if (t < enterStart) return;

  const enterP = prog(t, enterStart, 0.85, easeOutQuart);
  const cx = w * 0.5;
  const cy = h * 0.52;

  // Transition from full unbranded checkout card (Beat 3) -> pure minimalist "Pay" button (Finale)
  const simplifyP = prog(t, timings.tStripeEnd - 0.25, 1.25, easeInOutCubic);

  // Subtle button press & emerald confirmation on "transaction." (~21.70s)
  const pressP = prog(t, timings.tTrans - 0.12, 0.24, easeOutCubic);
  const releaseP = prog(t, timings.tTrans + 0.12, 0.36, easeOutBack);
  const confirmP = prog(t, timings.tTrans + 0.08, 0.72, easeOutCubic);
  const pressScale = 1 - 0.045 * pressP * (1 - releaseP);

  // Hidden underneath Stripe rail visibility: peeks during Beat 3 & 4, flashes fee pulse at 20.7–21.4s, then tucks cleanly behind the Pay button
  const railShowP = prog(t, timings.tNotice - 0.15, 0.7, easeOutCubic);
  const railHideP = prog(t, timings.tTrans - 0.35, 0.72, easeInOutCubic);
  const underRailAlpha = railShowP * (1 - railHideP);

  // Small fee pulse indicator on "taking a small fee"
  const feeIn = prog(t, timings.tSmallFee - 0.12, 0.35, easeOutCubic);
  const feeOut = prog(t, timings.tTrans - 0.15, 0.45, easeOutCubic);
  const feeAlpha = feeIn * (1 - feeOut);

  ctx.save();

  // 5A. Subtle emerald confirmation halo behind the button in final resolve
  if (confirmP > 0.01) {
    const breathe = 1 + Math.sin(t * 2.6) * 0.045;
    const haloR = lerp(120, 290, confirmP) * breathe;
    const grad = ctx.createRadialGradient(cx, cy, 30, cx, cy, haloR);
    grad.addColorStop(0, `rgba(16, 185, 129, ${0.22 * confirmP})`);
    grad.addColorStop(0.55, `rgba(16, 185, 129, ${0.08 * confirmP})`);
    grad.addColorStop(1, "rgba(16, 185, 129, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
    ctx.fill();

    // One delicate expanding confirmation ripple
    const ripP = prog(t, timings.tTrans + 0.08, 1.25, easeOutQuart);
    if (ripP > 0 && ripP < 0.99) {
      ctx.strokeStyle = COLORS.emerald;
      ctx.globalAlpha = (1 - ripP) * 0.42;
      ctx.lineWidth = 2.5;
      const rw = lerp(340, 520, ripP);
      const rh = lerp(104, 240, ripP);
      roundRectPath(ctx, cx - rw * 0.5, cy - rh * 0.5, rw, rh, rh * 0.5);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  // 5B. Hidden Stripe infrastructure slab peeking beneath the checkout / button
  if (underRailAlpha > 0.01) {
    const slabW = lerp(420, 344, simplifyP);
    const slabH = 70;
    const tuckUp = lerp(0, -34, railHideP);
    const slabY = cy + lerp(98, 56, simplifyP) + tuckUp;

    ctx.save();
    ctx.globalAlpha = clamp(enterP * underRailAlpha);

    // Subtle indigo glow under-slab
    drawCard(ctx, cx - slabW * 0.5, slabY, slabW, slabH, {
      radius: 18,
      fill: COLORS.indigoSoft,
      border: COLORS.indigoBorder,
      borderWidth: 1.5,
      elevation: 0.7,
      accentGlow: true,
    });

    // Stripe wordmark + clean label with generous padding
    drawStripeWordmark(ctx, cx - 84, slabY + slabH * 0.5, 25, env, COLORS.indigo);

    // Divider dot
    ctx.fillStyle = COLORS.indigoBorder;
    ctx.beginPath();
    ctx.arc(cx - 24, slabY + slabH * 0.5, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = fontSpec(700, 14, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(feeAlpha > 0.15 ? "2.9% + 30¢ FEE" : "INVISIBLE LAYER", cx - 10, slabY + slabH * 0.5 + 1);

    // Quiet fee sliver shimmer along bottom edge of slab
    if (feeAlpha > 0.01) {
      const barX = cx - slabW * 0.5 + 24;
      const barW = slabW - 48;
      const barY = slabY + slabH - 10;
      roundRectPath(ctx, barX, barY, barW, 4, 2);
      ctx.fillStyle = "rgba(91, 75, 255, 0.16)";
      ctx.fill();

      // Tiny fee sliver glowing at the right edge
      const sliverW = Math.max(20, barW * 0.09);
      roundRectPath(ctx, barX + barW - sliverW, barY, sliverW, 4, 2);
      ctx.fillStyle = COLORS.indigo;
      ctx.fill();
    }

    ctx.restore();
  }

  // 5C. Surrounding unbranded checkout card chrome (fades cleanly away into pure Pay button)
  const chromeAlpha = enterP * (1 - simplifyP);
  if (chromeAlpha > 0.01) {
    const cardW = 460;
    const cardH = 264;
    const cardX = cx - cardW * 0.5;
    const cardY = cy - cardH * 0.5 - 12;

    ctx.save();
    ctx.globalAlpha = clamp(chromeAlpha);
    ctx.translate(cx, cy);
    const s = lerp(0.92, 1, enterP);
    ctx.scale(s, s);
    ctx.translate(-cx, -cy);

    drawCard(ctx, cardX, cardY, cardW, cardH, {
      radius: 24,
      fill: COLORS.card,
      border: COLORS.border,
      borderWidth: 1.5,
      elevation: 1.25,
    });

    // Clean unbranded checkout header (no processor logo anywhere)
    ctx.font = fontSpec(700, 14, env);
    ctx.fillStyle = COLORS.slateLight;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("CHECKOUT", cardX + 32, cardY + 38);

    // Unbranded lock dot
    drawPill(ctx, cardX + cardW - 32, cardY + 38, "UNBRANDED", env, {
      bg: COLORS.bgSubtle,
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 12,
      weight: 700,
      padX: 10,
      padY: 4,
      align: "right",
    });

    // Hairline divider
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cardX + 32, cardY + 66);
    ctx.lineTo(cardX + cardW - 32, cardY + 66);
    ctx.stroke();

    // Minimalist order line
    ctx.font = fontSpec(600, 18, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "left";
    ctx.fillText("Order Total", cardX + 32, cardY + 102);

    ctx.font = fontSpec(800, 24, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "right";
    ctx.fillText("$49.00", cardX + cardW - 32, cardY + 102);

    ctx.restore();
  }

  // 5D. THE HERO MINIMALIST CRISP WHITE UNBRANDED "Pay" BUTTON
  // Morphs seamlessly from the checkout card's Pay button into the iconic centered finale button
  {
    const btnW = lerp(396, 344, simplifyP);
    const btnH = lerp(66, 98, simplifyP);
    const btnY = lerp(cy + 42, cy - btnH * 0.5, simplifyP);
    const btnX = cx - btnW * 0.5;
    const btnR = lerp(16, 49, simplifyP);

    ctx.save();
    ctx.globalAlpha = clamp(enterP);
    ctx.translate(cx, btnY + btnH * 0.5);
    const s = lerp(0.92, 1, enterP) * pressScale;
    ctx.scale(s, s);
    ctx.translate(-cx, -(btnY + btnH * 0.5));

    // Crisp white floating button with subtle emerald border & soft elevation glow upon confirm
    const borderColor = confirmP > 0.15 ? COLORS.emeraldBorder : COLORS.borderStrong;
    ctx.save();
    ctx.shadowColor =
      confirmP > 0.15
        ? `rgba(16, 185, 129, ${lerp(0.1, 0.24, confirmP)})`
        : "rgba(17, 19, 24, 0.11)";
    ctx.shadowBlur = lerp(24, 38, simplifyP);
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = lerp(8, 14, simplifyP);

    roundRectPath(ctx, btnX, btnY, btnW, btnH, btnR);
    ctx.fillStyle = COLORS.card;
    ctx.fill();

    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = lerp(1.6, 2.2, confirmP);
    ctx.stroke();
    ctx.restore();

    // Button typography: crisp "Pay" centered (shifts gently left as emerald checkmark blooms)
    const textShiftX = lerp(0, -24, confirmP);
    ctx.font = fontSpec(700, lerp(22, 34, simplifyP), env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if ("letterSpacing" in ctx) ctx.letterSpacing = "-0.5px";
    ctx.fillText("Pay", cx + textShiftX, btnY + btnH * 0.5 + 1);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

    // Quiet emerald confirmation checkmark beside "Pay"
    if (confirmP > 0.02) {
      drawCheckmark(ctx, cx + 44, btnY + btnH * 0.5, 18, confirmP, {
        bg: COLORS.emerald,
        stroke: "#FFFFFF",
        ringGlow: true,
      });
    }

    ctx.restore();
  }

  ctx.restore();
}
