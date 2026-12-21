// Scene 1 (0.00s - 15.25s): Stablecoin rail -> Chat prompt -> Live ChatGPT Instant Checkout demo + ACP diagram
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
  drawAIIcon,
} from "/shared/ui.js";
import {
  drawAnimatedRail,
  drawMacBrowserWindow,
  drawImageCover,
  drawShopifyIcon,
  drawEtsyIcon,
} from "../helpers.js";

export function renderScene1(ctx, t, env, state) {
  const { width: W, height: H } = env;
  const { marks, clipFrames } = state;

  // Exit transition into Scene 2 (14.85s -> 15.45s)
  const exitP = prog(t, marks.s2Start - 0.35, 0.55, easeInOutCubic);
  if (exitP >= 1) return;

  ctx.save();
  ctx.globalAlpha = 1 - exitP;
  const exitShiftX = -exitP * 90;
  ctx.translate(exitShiftX, 0);

  // ---------------------------------------------------------------
  // 1. Opening handoff from sec12 (0.00s -> 1.85s):
  // Fast electric-indigo stablecoin rail curving smoothly into a clean chat-prompt bar
  // ---------------------------------------------------------------
  const expandP = prog(t, 1.35, 0.85, easeInOutCubic); // prompt bar expands into full browser window
  const splitP = prog(t, marks.wOpenAI - 0.1, 0.85, easeInOutCubic); // browser glides left to make room for ACP diagram

  // Incoming stablecoin rail from left edge (visible at t=0, retracts as browser expands)
  const railAlpha = 1 - prog(t, 1.5, 0.55, easeOutCubic);
  if (railAlpha > 0.01) {
    drawAnimatedRail(
      ctx,
      { x: -40, y: H * 0.62 },
      { x: W * 0.18, y: H * 0.62 },
      { x: W * 0.28, y: H * 0.5 },
      { x: W * 0.5 - 240, y: H * 0.5 },
      1,
      {
        color: COLORS.indigo,
        width: 4.5,
        alpha: railAlpha * 0.9,
        packets: 3,
        t,
        packetSpeed: 0.72,
        packetRadius: 5.5,
      },
    );

    // Subtle bridge/stablecoin rail tag on the incoming line at t=0
    if (railAlpha > 0.15) {
      ctx.save();
      ctx.globalAlpha = railAlpha * 0.9;
      drawPill(ctx, 118, H * 0.62 - 48, "STABLECOIN RAIL", env, {
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 14,
        padX: 14,
        padY: 6,
        dotColor: COLORS.indigo,
      });
      ctx.restore();
    }
  }

  // Top-left section eyebrow pill ("BET #02 · AI-DRIVEN SHOPPING")
  const headerP = prog(t, marks.wSecondBet - 0.1, 0.55, easeOutCubic);
  if (headerP > 0.01) {
    ctx.save();
    ctx.globalAlpha = headerP;
    ctx.translate(0, (1 - headerP) * 14);
    drawPill(ctx, 96, 98, "BET #02  ·  AI-DRIVEN SHOPPING", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
      padX: 18,
      padY: 9,
      dotColor: COLORS.indigo,
    });
    ctx.restore();
  }

  // ---------------------------------------------------------------
  // 2. Chat prompt -> Floating macOS browser playing real ChatGPT Instant Checkout clip
  // ---------------------------------------------------------------
  // Geometry morphs smoothly from compact centered prompt pill -> centered browser -> left-docked browser
  const promptW = 680;
  const promptH = 92;
  const centerWinW = 1140;
  const centerWinH = 692;
  const dockedWinW = 1040;
  const dockedWinH = 638;

  const winW = lerp(lerp(promptW, centerWinW, expandP), dockedWinW, splitP);
  const winH = lerp(lerp(promptH, centerWinH, expandP), dockedWinH, splitP);
  const winX = lerp((W - winW) / 2, 96, splitP);
  const winY = lerp((H - winH) / 2 + 12, 188, splitP);

  if (expandP < 0.18) {
    // Pure clean chat-prompt interface at t=0..1.4s
    const pFade = 1 - expandP / 0.18;
    ctx.save();
    ctx.globalAlpha = pFade;
    drawCard(ctx, winX, winY, winW, winH, {
      radius: 46,
      fill: COLORS.card,
      border: COLORS.indigoBorder,
      borderWidth: 2,
      elevation: 1.15,
      accentGlow: true,
    });

    // AI rosette icon on left
    drawAIIcon(ctx, winX + 48, winY + winH / 2, 20, COLORS.indigo);

    // Prompt text
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 24, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Ask anything — find & buy instantly...", winX + 86, winY + winH / 2 + 1);

    // Send arrow button on right
    const btnX = winX + winW - 48;
    const btnY = winY + winH / 2;
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(btnX, btnY, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(btnX, btnY + 8);
    ctx.lineTo(btnX, btnY - 8);
    ctx.moveTo(btnX - 7, btnY - 1);
    ctx.lineTo(btnX, btnY - 8);
    ctx.lineTo(btnX + 7, btnY - 1);
    ctx.stroke();
    ctx.restore();
  }

  if (expandP > 0.04) {
    ctx.save();
    ctx.globalAlpha = clamp((expandP - 0.04) / 0.25);
    const viewport = drawMacBrowserWindow(
      ctx,
      winX,
      winY,
      winW,
      winH,
      {
        title: "ChatGPT · Instant Checkout Demo",
        url: "chatgpt.com/instant-checkout",
        radius: 20,
        elevation: 1.3,
        accentGlow: true,
        liveBadge: true,
      },
      env,
    );

    // Real 300-frame JPEG clip playback (t = 1.65s -> 11.65s at 30fps, holds final product card cleanly)
    if (clipFrames && clipFrames.length > 0) {
      const clipT = clamp((t - 1.65) / 10.0, 0, 1);
      const frameIdx = Math.min(
        clipFrames.length - 1,
        Math.floor(clipT * (clipFrames.length - 1)),
      );
      const frameImg = clipFrames[frameIdx];
      drawImageCover(
        ctx,
        frameImg,
        viewport.contentX,
        viewport.contentY,
        viewport.contentW,
        viewport.contentH,
        viewport.radius,
      );
    }

    // Floating "Instant Checkout" confirmation pill overlay inside bottom-right of browser when "buy it immediately" lands
    const buyPop = prog(t, marks.wBuy - 0.05, 0.5, easeOutBack);
    if (buyPop > 0.01) {
      const cardW = 316;
      const cardH = 84;
      const cx = viewport.contentX + viewport.contentW - cardW - 24;
      const cy = viewport.contentY + viewport.contentH - cardH - 22;

      ctx.save();
      ctx.translate(cx + cardW / 2, cy + cardH / 2);
      ctx.scale(0.86 + 0.14 * buyPop, 0.86 + 0.14 * buyPop);
      ctx.globalAlpha = clamp(buyPop);
      ctx.translate(-(cx + cardW / 2), -(cy + cardH / 2));

      drawCard(ctx, cx, cy, cardW, cardH, {
        radius: 16,
        fill: "rgba(255, 255, 255, 0.96)",
        border: COLORS.emeraldBorder,
        borderWidth: 1.8,
        elevation: 1.0,
      });

      const checkP = prog(t, marks.wBuy + 0.25, 0.55, easeOutCubic);
      drawCheckmark(ctx, cx + 40, cy + cardH / 2, 21, checkP);

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(700, 19, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Instant Checkout", cx + 74, cy + 31);

      ctx.fillStyle = COLORS.indigo;
      ctx.font = fontSpec(600, 15, env);
      ctx.fillText("Powered by Stripe · $84.00", cx + 74, cy + 56);
      ctx.restore();
    }

    // Subtle caption bar under browser window
    if (splitP > 0.2) {
      ctx.save();
      ctx.globalAlpha = splitP * 0.85;
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 17, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("OpenAI + Stripe · In-Chat Product Discovery & Instant Checkout", winX + 4, winY + winH + 18);
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------
  // 3. Right Panel: Agentic Commerce Protocol (ACP) Architecture Diagram
  // ---------------------------------------------------------------
  const acpPanelX = 1196;
  const acpPanelW = 628;

  // Co-developers badge: OpenAI × Stripe (2.48s)
  const devP = prog(t, marks.wOpenAI, 0.55, easeOutCubic);
  if (devP > 0.01) {
    ctx.save();
    ctx.globalAlpha = devP;
    ctx.translate(0, (1 - devP) * 20);

    const cardY = 188;
    const cardH = 98;
    drawCard(ctx, acpPanelX, cardY, acpPanelW, cardH, {
      radius: 20,
      fill: COLORS.card,
      border: COLORS.border,
      borderWidth: 1.5,
      elevation: 0.9,
    });

    // Left: OpenAI
    drawAIIcon(ctx, acpPanelX + 52, cardY + cardH / 2, 22, COLORS.ink);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 26, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("OpenAI", acpPanelX + 86, cardY + cardH / 2 + 1);

    // Center × connector
    ctx.fillStyle = COLORS.slateLight;
    ctx.font = fontSpec(600, 24, env);
    ctx.textAlign = "center";
    ctx.fillText("×", acpPanelX + acpPanelW / 2 - 8, cardY + cardH / 2);

    // Right: Stripe
    drawStripeWordmark(ctx, acpPanelX + acpPanelW - 148, cardY + cardH / 2, 34, env, COLORS.indigo);

    ctx.restore();
  }

  // Vertical connector from OpenAI×Stripe -> ACP Hub
  const acpHubP = prog(t, marks.wACP - 0.1, 0.6, easeOutQuart);
  if (acpHubP > 0.01) {
    drawAnimatedRail(
      ctx,
      { x: acpPanelX + acpPanelW / 2, y: 286 },
      { x: acpPanelX + acpPanelW / 2, y: 318 },
      { x: acpPanelX + acpPanelW / 2, y: 332 },
      { x: acpPanelX + acpPanelW / 2, y: 356 },
      acpHubP,
      { color: COLORS.indigo, width: 3, packets: 1, t, packetSpeed: 0.7 },
    );

    // Horizontal bridge rail linking the live ChatGPT browser window straight into ACP Hub
    const linkP = prog(t, marks.wACP + 0.25, 0.65, easeOutCubic);
    drawAnimatedRail(
      ctx,
      { x: winX + winW, y: 454 },
      { x: winX + winW + 25, y: 454 },
      { x: acpPanelX - 25, y: 454 },
      { x: acpPanelX, y: 454 },
      linkP,
      { color: COLORS.indigo, width: 3.5, packets: 2, t, packetSpeed: 0.9 },
    );

    // ACP Hub Card
    ctx.save();
    ctx.globalAlpha = acpHubP;
    ctx.translate(0, (1 - acpHubP) * 18);

    const hubY = 356;
    const hubH = 196;
    drawCard(ctx, acpPanelX, hubY, acpPanelW, hubH, {
      radius: 22,
      fill: COLORS.card,
      border: COLORS.indigo,
      borderWidth: 2,
      elevation: 1.15,
      accentGlow: true,
    });

    // Top indigo accent strip inside card
    ctx.save();
    roundRectPath(ctx, acpPanelX, hubY, acpPanelW, hubH, 22);
    ctx.clip();
    ctx.fillStyle = COLORS.indigo;
    ctx.fillRect(acpPanelX, hubY, acpPanelW, 6);
    ctx.restore();

    // Open Standard pill (lands at "open standard" 5.94s)
    const openStdP = prog(t, marks.wOpenStd - 0.1, 0.45, easeOutBack);
    if (openStdP > 0.01) {
      ctx.save();
      ctx.globalAlpha = clamp(openStdP);
      drawPill(ctx, acpPanelX + 32, hubY + 42, "OPEN STANDARD", env, {
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 14,
        padX: 14,
        padY: 6,
        dotColor: COLORS.emerald,
      });
      ctx.restore();
    }

    // Main title
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 32, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Agentic Commerce Protocol", acpPanelX + 32, hubY + 98);

    // 3 concise protocol step chips along bottom of hub
    const chips = ["1. Discover", "2. Authorize", "3. Instant Pay"];
    const chipW = 178;
    const chipY = hubY + 148;
    for (let i = 0; i < chips.length; i++) {
      const chipP = prog(t, marks.wACP + 0.4 + i * 0.22, 0.4, easeOutCubic);
      if (chipP <= 0.01) continue;
      const cx = acpPanelX + 32 + i * (chipW + 14);
      ctx.save();
      ctx.globalAlpha = chipP;
      roundRectPath(ctx, cx, chipY - 18, chipW, 36, 10);
      ctx.fillStyle = i === 2 ? COLORS.indigoSoft : COLORS.bgSubtle;
      ctx.fill();
      ctx.strokeStyle = i === 2 ? COLORS.indigoBorder : COLORS.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = i === 2 ? COLORS.indigo : COLORS.ink;
      ctx.font = fontSpec(600, 15, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(chips[i], cx + chipW / 2, chipY);
      ctx.restore();
    }

    ctx.restore();
  }

  // Merchant Destination Cards: Shopify (13.32s) & Etsy (14.47s)
  const merchY = 672;
  const merchH = 154;
  const merchW = 298;
  const shopifyX = acpPanelX;
  const etsyX = acpPanelX + merchW + 32;

  const shopRailP = prog(t, marks.wConnected - 0.1, 0.75, easeOutCubic);
  const shopCardP = prog(t, marks.wShopify - 0.12, 0.5, easeOutBack);
  const etsyRailP = prog(t, marks.wShopify + 0.3, 0.7, easeOutCubic);
  const etsyCardP = prog(t, marks.wEtsy - 0.12, 0.5, easeOutBack);

  // Branch rails from ACP Hub bottom (y=552) to Shopify & Etsy cards (y=672)
  if (shopRailP > 0.01) {
    drawAnimatedRail(
      ctx,
      { x: acpPanelX + acpPanelW * 0.36, y: 552 },
      { x: acpPanelX + acpPanelW * 0.36, y: 616 },
      { x: shopifyX + merchW / 2, y: 612 },
      { x: shopifyX + merchW / 2, y: merchY },
      shopRailP,
      { color: COLORS.emerald, width: 3.2, packets: 2, t, packetSpeed: 0.75 },
    );
  }
  if (etsyRailP > 0.01) {
    drawAnimatedRail(
      ctx,
      { x: acpPanelX + acpPanelW * 0.64, y: 552 },
      { x: acpPanelX + acpPanelW * 0.64, y: 616 },
      { x: etsyX + merchW / 2, y: 612 },
      { x: etsyX + merchW / 2, y: merchY },
      etsyRailP,
      { color: COLORS.indigo, width: 3.2, packets: 2, t, packetSpeed: 0.72 },
    );
  }

  // Shopify Card
  if (shopCardP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(shopCardP);
    ctx.translate(0, (1 - clamp(shopCardP)) * 18);
    drawCard(ctx, shopifyX, merchY, merchW, merchH, {
      radius: 20,
      fill: COLORS.card,
      border: COLORS.emeraldBorder,
      borderWidth: 1.6,
      elevation: 0.95,
    });
    drawShopifyIcon(ctx, shopifyX + 48, merchY + 56, 22);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 26, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Shopify", shopifyX + 82, merchY + 56);

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 17, env);
    ctx.fillText("Direct Merchant Checkout", shopifyX + 28, merchY + 114);
    ctx.restore();
  }

  // Etsy Card
  if (etsyCardP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(etsyCardP);
    ctx.translate(0, (1 - clamp(etsyCardP)) * 18);
    drawCard(ctx, etsyX, merchY, merchW, merchH, {
      radius: 20,
      fill: COLORS.card,
      border: COLORS.indigoBorder,
      borderWidth: 1.6,
      elevation: 0.95,
    });
    drawEtsyIcon(ctx, etsyX + 48, merchY + 56, 20);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 26, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Etsy", etsyX + 82, merchY + 56);

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 17, env);
    ctx.fillText("Direct Seller Checkout", etsyX + 28, merchY + 114);
    ctx.restore();
  }

  // Source attribution
  drawSourceTag(ctx, W, H, "Source: Fortune / OpenAI, Sept 2025", env, devP);

  ctx.restore();
}
