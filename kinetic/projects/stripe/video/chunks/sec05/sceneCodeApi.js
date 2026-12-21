// Scene 1 & 2: Clean API, Instant Onboarding, 7 Lines of Code & Collapsing Banking Complexity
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
  drawCheckmark,
  drawStripeWordmark,
  drawBankIcon,
} from "/shared/ui.js";

const MONO = '"JetBrains Mono", "Fira Code", "Cascadia Code", Consolas, monospace';

// 7 crisp syntax-highlighted Stripe API lines
const CODE_LINES = [
  [
    { t: "const ", c: "#5B4BFF" },
    { t: "stripe", c: "#111318" },
    { t: " = ", c: "#5A6072" },
    { t: "Stripe", c: "#0284C7" },
    { t: "(", c: "#5A6072" },
    { t: "'pk_live_9xK2m'", c: "#059669" },
    { t: ");", c: "#5A6072" },
  ],
  [
    { t: "const ", c: "#5B4BFF" },
    { t: "charge", c: "#111318" },
    { t: " = ", c: "#5A6072" },
    { t: "await ", c: "#5B4BFF" },
    { t: "stripe.charges.", c: "#111318" },
    { t: "create", c: "#0284C7" },
    { t: "({", c: "#5A6072" },
  ],
  [
    { t: "  amount", c: "#111318" },
    { t: ": ", c: "#5A6072" },
    { t: "2000", c: "#D97706" },
    { t: ",", c: "#5A6072" },
  ],
  [
    { t: "  currency", c: "#111318" },
    { t: ": ", c: "#5A6072" },
    { t: "'usd'", c: "#059669" },
    { t: ",", c: "#5A6072" },
  ],
  [
    { t: "  source", c: "#111318" },
    { t: ": ", c: "#5A6072" },
    { t: "token.id", c: "#0284C7" },
    { t: ",", c: "#5A6072" },
  ],
  [
    { t: "  description", c: "#111318" },
    { t: ": ", c: "#5A6072" },
    { t: "'Pro Plan'", c: "#059669" },
  ],
  [{ t: "});", c: "#5A6072" }],
];

function drawSyntaxLine(ctx, tokens, x, y, fontSize, charLimit) {
  ctx.save();
  ctx.font = `500 ${fontSize}px ${MONO}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  let curX = x;
  let remaining = charLimit;
  for (const tok of tokens) {
    if (remaining <= 0) break;
    const slice = tok.t.slice(0, remaining);
    remaining -= slice.length;
    ctx.fillStyle = tok.c;
    ctx.fillText(slice, curX, y);
    curX += ctx.measureText(slice).width;
  }
  ctx.restore();
  return curX;
}

function totalChars(tokens) {
  return tokens.reduce((acc, s) => acc + s.t.length, 0);
}

// Shield icon for compliance
function drawShieldIcon(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.translate(cx, cy);
  const r = size * 0.5;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.085);
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.9);
  ctx.lineTo(r * 0.78, -r * 0.55);
  ctx.lineTo(r * 0.78, r * 0.08);
  ctx.quadraticCurveTo(r * 0.78, r * 0.68, 0, r * 0.95);
  ctx.quadraticCurveTo(-r * 0.78, r * 0.68, -r * 0.78, r * 0.08);
  ctx.lineTo(-r * 0.78, -r * 0.55);
  ctx.closePath();
  ctx.stroke();

  // Inner lock keyhole / check dot
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, -r * 0.05, r * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, r * 0.05);
  ctx.lineTo(0, r * 0.36);
  ctx.stroke();
  ctx.restore();
}

// Card routing network icon
function drawCardRouteIcon(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.translate(cx, cy);
  const r = size * 0.5;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.085);
  roundRectPath(ctx, -r * 0.92, -r * 0.62, r * 1.84, r * 1.24, r * 0.22);
  ctx.stroke();
  // Stripe band
  ctx.beginPath();
  ctx.moveTo(-r * 0.92, -r * 0.18);
  ctx.lineTo(r * 0.92, -r * 0.18);
  ctx.stroke();
  // Chip
  ctx.fillStyle = color;
  roundRectPath(ctx, -r * 0.62, r * 0.08, r * 0.36, r * 0.24, r * 0.06);
  ctx.fill();
  ctx.restore();
}

export function renderCodeAndCollapse(ctx, t, env, W, H, T) {
  // Clean exit on "That pitch got them into..." (24.65s -> 25.4s) well before YC badge pops at 26.03s
  const exitP = prog(t, 24.65, 0.72, easeInCubic);
  if (exitP >= 1) return;

  ctx.save();
  if (exitP > 0) {
    ctx.globalAlpha = 1 - exitP;
    const sc = lerp(1, 0.92, exitP);
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(sc, sc);
    ctx.translate(-W * 0.5, -H * 0.5);
  }

  // Phase progressions
  // Phase 1A (0.0 -> 2.6): Crisp Code Editor centered (handoff from sec04 terminal)
  // Phase 1B (2.6 -> 10.4): Editor shifts left into App <-> Stripe API bridge + Instant Onboarding drawer
  // Phase 2A (10.4 -> 16.4): Editor expands left for 7 lines of code + Live Website Checkout right
  // Phase 2B (16.4 -> 24.4): Top collapses to clean interface bar; below, tangled banking/compliance/routing wires collapse into single Stripe layer

  const bridgeIn = prog(t, 2.55, 0.75, easeInOutCubic);
  const bridgeOut = prog(t, 10.35, 0.65, easeInOutCubic);
  const bridgeAmt = bridgeIn * (1 - bridgeOut);

  const onboardIn = prog(t, 7.15, 0.65, easeOutCubic);
  const onboardAmt = onboardIn * (1 - bridgeOut);

  const sevenIn = prog(t, 10.45, 0.65, easeInOutCubic);
  const collapseLift = prog(t, 16.45, 0.75, easeInOutCubic);

  // ---- CODE EDITOR CARD GEOMETRY ----
  // Starts centered (x: 410, y: 200, w: 1100, h: 640) at t=0
  // During bridgeAmt: shifts left & smaller (x: 100, y: 175, w: 720, h: 430)
  // During sevenIn (before collapseLift): expands hero left (x: 105, y: 185, w: 925, h: 685)
  // During collapseLift: compresses into sleek top interface bar (x: 260, y: 96, w: 1400, h: 148)
  let edX = lerp(410, 100, bridgeIn);
  let edY = lerp(200, 175, bridgeIn);
  let edW = lerp(1100, 720, bridgeIn);
  let edH = lerp(640, 430, bridgeIn);

  if (sevenIn > 0) {
    edX = lerp(edX, 105, sevenIn);
    edY = lerp(edY, 185, sevenIn);
    edW = lerp(edW, 925, sevenIn);
    edH = lerp(edH, 685, sevenIn);
  }
  if (collapseLift > 0) {
    edX = lerp(edX, 260, collapseLift);
    edY = lerp(edY, 96, collapseLift);
    edW = lerp(edW, 1400, collapseLift);
    edH = lerp(edH, 148, collapseLift);
  }

  // Draw the Code Editor Card
  drawCard(ctx, edX, edY, edW, edH, {
    radius: lerp(22, 18, collapseLift),
    fill: COLORS.card,
    border: collapseLift > 0.5 ? COLORS.indigoBorder : COLORS.border,
    borderWidth: lerp(1.5, 2, collapseLift),
    elevation: lerp(1.15, 0.85, collapseLift),
    accentGlow: collapseLift > 0.3,
  });

  // Editor Top Header Bar
  const headerH = lerp(58, 48, collapseLift);
  ctx.save();
  roundRectPath(ctx, edX, edY, edW, edH, lerp(22, 18, collapseLift));
  ctx.clip();

  ctx.fillStyle = "#F8F9FC";
  ctx.fillRect(edX, edY, edW, headerH);
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(edX, edY + headerH);
  ctx.lineTo(edX + edW, edY + headerH);
  ctx.stroke();

  // macOS window dots
  const dotY = edY + headerH * 0.5;
  const dotColors = ["#FF5F56", "#FFBD2E", "#27C93F"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = dotColors[i];
    ctx.beginPath();
    ctx.arc(edX + 28 + i * 20, dotY, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // File tab label
  ctx.font = fontSpec(600, 18, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const tabLabel = collapseLift > 0.5 ? "SIMPLE INTERFACE  ·  checkout.js" : "checkout.js  ·  /dev/payments → stripe";
  ctx.fillText(tabLabel, edX + 106, dotY + 1);

  // Right status pill inside header
  if (collapseLift < 0.8) {
    drawPill(ctx, edX + edW - 22, dotY, sevenIn > 0.4 ? "7 LINES" : "STRIPE API", env, {
      align: "right",
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 15,
      padX: 12,
      padY: 5,
      dotColor: COLORS.indigo,
    });
  } else {
    drawPill(ctx, edX + edW - 22, dotY, "ONE SIMPLE INTERFACE", env, {
      align: "right",
      bg: COLORS.emeraldSoft,
      fg: COLORS.emerald,
      border: COLORS.emeraldBorder,
      fontSize: 15,
      padX: 14,
      padY: 5,
      dotColor: COLORS.emerald,
    });
  }

  // ---- CODE LINES INSIDE EDITOR ----
  const codeAlpha = 1 - prog(t, 16.5, 0.45, easeOutCubic);
  if (codeAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = codeAlpha;
    const fontSize = lerp(24, 18.5, bridgeAmt) * lerp(1, 1.04, sevenIn);
    const lineH = lerp(66, 48, bridgeAmt) * lerp(1, 1.16, sevenIn);
    const startY = edY + headerH + lerp(60, 40, bridgeAmt);
    const gutterX = edX + 42;
    const codeX = edX + 82;

    // Subtle gutter divider line
    ctx.strokeStyle = "rgba(17, 19, 24, 0.06)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(edX + 66, edY + headerH);
    ctx.lineTo(edX + 66, edY + edH - 38);
    ctx.stroke();

    // Subtle bottom IDE status bar
    ctx.fillStyle = "#F8F9FC";
    ctx.fillRect(edX, edY + edH - 38, edW, 38);
    ctx.strokeStyle = COLORS.border;
    ctx.beginPath();
    ctx.moveTo(edX, edY + edH - 38);
    ctx.lineTo(edX + edW, edY + edH - 38);
    ctx.stroke();
    ctx.font = `500 14px ${MONO}`;
    ctx.fillStyle = COLORS.slateLight;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("JavaScript  ·  UTF-8  ·  Stripe API v1", edX + 24, edY + edH - 19);
    ctx.textAlign = "right";
    ctx.fillStyle = COLORS.emerald;
    ctx.fillText("● READY", edX + edW - 24, edY + edH - 19);

    // Determine how many lines/characters are typed at time t
    // At t=0, line 1 is already partially typed (seamless from sec04), lines 1-2 finish by 2.4s
    // At 11.4s..13.4s ("paste seven lines of code"), all 7 lines snap cleanly into place!
    for (let i = 0; i < CODE_LINES.length; i++) {
      const tokens = CODE_LINES[i];
      const maxC = totalChars(tokens);
      let lineP = 0;
      if (i === 0) {
        lineP = clamp(0.45 + t * 0.55, 0, 1);
      } else if (i === 1) {
        lineP = prog(t, 0.75, 1.35, easeOutCubic);
      } else {
        // Lines 3..7 appear rapidly as "paste seven lines of code" hits (11.5s -> 13.0s)
        const lineStart = 11.45 + (i - 2) * 0.24;
        lineP = prog(t, lineStart, 0.38, easeOutCubic);
      }

      const ly = startY + i * lineH;
      if (ly > edY + edH - 52) continue;

      // Active highlight row during 7-lines beat
      const isHighlighted = sevenIn > 0.5 && lineP > 0.05 && t < 16.5;
      if (isHighlighted && i >= 2) {
        const flashP = prog(t, 11.45 + (i - 2) * 0.24, 0.55, easeOutCubic);
        ctx.fillStyle = `rgba(91, 75, 255, ${(1 - flashP) * 0.12 + 0.025})`;
        ctx.fillRect(edX + 12, ly - lineH * 0.44, edW - 24, lineH * 0.88);
      }

      // Line number
      ctx.font = `600 ${Math.round(fontSize * 0.78)}px ${MONO}`;
      ctx.fillStyle = lineP > 0 ? (sevenIn > 0.5 ? COLORS.indigo : COLORS.slateLight) : "rgba(138, 145, 164, 0.42)";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(String(i + 1), gutterX + 12, ly);

      // Subtle ghosted code skeleton for untyped lines 3..7 at t=0 so editor feels structured
      if (lineP <= 0 && t < 11.45) {
        const ghostW = Math.min(edW - 140, maxC * fontSize * 0.56);
        roundRectPath(ctx, codeX, ly - 5, ghostW, 10, 5);
        ctx.fillStyle = "rgba(17, 19, 24, 0.045)";
        ctx.fill();
      }

      // Code text
      if (lineP > 0) {
        const chars = Math.ceil(maxC * lineP);
        const endX = drawSyntaxLine(ctx, tokens, codeX, ly, Math.round(fontSize), chars);

        // Blinking cursor on active typing line
        const isTypingThis =
          (i === 0 && t < 1.05) ||
          (i === 1 && t >= 1.05 && t < 11.45) ||
          (i === 6 && lineP >= 1 && t >= 12.7);
        if (isTypingThis && Math.floor(t * 2.4) % 2 === 0) {
          ctx.fillStyle = COLORS.indigo;
          ctx.fillRect(endX + 4, ly - fontSize * 0.52, 3, fontSize * 1.04);
        }
      }
    }
    ctx.restore();
  }

  // Compact single-line summary inside collapsed top interface bar (Scene 2B)
  const barSummaryAlpha = prog(t, 16.8, 0.45, easeOutCubic);
  if (barSummaryAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = barSummaryAlpha;
    const midY = edY + headerH + (edH - headerH) * 0.5;
    drawSyntaxLine(
      ctx,
      [
        { t: "await ", c: "#5B4BFF" },
        { t: "stripe.charges.", c: "#111318" },
        { t: "create", c: "#0284C7" },
        { t: "({ ", c: "#5A6072" },
        { t: "amount: ", c: "#111318" },
        { t: "2000", c: "#D97706" },
        { t: ", currency: ", c: "#111318" },
        { t: "'usd'", c: "#059669" },
        { t: ", source: ", c: "#111318" },
        { t: "token.id", c: "#0284C7" },
        { t: " });", c: "#5A6072" },
      ],
      edX + 36,
      midY,
      24,
      999
    );

    // Live check on right side of bar
    drawCheckmark(ctx, edX + edW - 155, midY, 17, barSummaryAlpha, { ringGlow: false });
    ctx.font = fontSpec(700, 20, env);
    ctx.fillStyle = COLORS.emerald;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("200 OK", edX + edW - 128, midY + 1);
    ctx.restore();
  }

  ctx.restore(); // end editor clip

  // ---- SCENE 1B: PROGRAM-TO-PROGRAM API BRIDGE (2.55s -> 10.4s) ----
  if (bridgeAmt > 0.01) {
    ctx.save();
    ctx.globalAlpha = bridgeAmt;

    // Right card: Stripe API Server
    const srvX = lerp(1280, 1140, bridgeIn);
    const srvY = 175;
    const srvW = 670;
    const srvH = 430;

    drawCard(ctx, srvX, srvY, srvW, srvH, {
      radius: 22,
      fill: COLORS.card,
      border: COLORS.indigoBorder,
      borderWidth: 2,
      elevation: 1.1,
      accentGlow: true,
    });

    // Stripe Server Header
    drawStripeWordmark(ctx, srvX + 115, srvY + 62, 44, env, COLORS.indigo);
    drawPill(ctx, srvX + srvW - 32, srvY + 62, "API SERVER", env, {
      align: "right",
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
      dotColor: COLORS.emerald,
    });

    // Clean server endpoints inside card
    const endpoints = [
      { method: "POST", path: "/v1/charges", status: "200 OK", delay: 3.4 },
      { method: "POST", path: "/v1/tokens", status: "VERIFIED", delay: 4.3 },
      { method: "GET", path: "/v1/merchants", status: "ACTIVE", delay: 5.2 },
    ];
    for (let i = 0; i < endpoints.length; i++) {
      const ep = endpoints[i];
      const epP = prog(t, ep.delay, 0.45, easeOutCubic);
      if (epP <= 0.01) continue;
      const ry = srvY + 135 + i * 86;
      ctx.save();
      ctx.globalAlpha = bridgeAmt * epP;
      roundRectPath(ctx, srvX + 34, ry, srvW - 68, 66, 14);
      ctx.fillStyle = COLORS.bgSubtle;
      ctx.fill();
      ctx.strokeStyle = COLORS.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      drawPill(ctx, srvX + 52, ry + 33, ep.method, env, {
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: null,
        fontSize: 15,
        padX: 11,
        padY: 5,
      });

      ctx.font = `600 20px ${MONO}`;
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(ep.path, srvX + 140, ry + 34);

      ctx.font = fontSpec(700, 16, env);
      ctx.fillStyle = COLORS.emerald;
      ctx.textAlign = "right";
      ctx.fillText(ep.status, srvX + srvW - 56, ry + 34);
      ctx.restore();
    }

    // Animated Bidirectional API Bridge between Editor (x=800) and Server (x=1140)
    const bx1 = edX + edW + 14;
    const bx2 = srvX - 14;
    const topRailY = 335;
    const botRailY = 445;

    const railP = prog(t, 4.7, 0.7, easeOutCubic);
    if (railP > 0.01) {
      // Upper rail (Request ->)
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(bx1, topRailY);
      ctx.lineTo(lerp(bx1, bx2, railP), topRailY);
      ctx.stroke();

      // Lower rail (<- Response)
      ctx.strokeStyle = COLORS.emeraldBorder;
      ctx.beginPath();
      ctx.moveTo(bx2, botRailY);
      ctx.lineTo(lerp(bx2, bx1, railP), botRailY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving request packet pill (indigo)
      const reqCycle = ((t - 4.9) * 0.75) % 1;
      if (t >= 4.9) {
        const px = lerp(bx1 + 20, bx2 - 20, easeInOutCubic(reqCycle));
        ctx.fillStyle = COLORS.indigo;
        ctx.beginPath();
        ctx.arc(px, topRailY, 9, 0, Math.PI * 2);
        ctx.fill();
        drawPill(ctx, (bx1 + bx2) * 0.5, topRailY - 34, "REQUEST →", env, {
          align: "center",
          bg: COLORS.indigoSoft,
          fg: COLORS.indigo,
          border: COLORS.indigoBorder,
          fontSize: 15,
          padX: 12,
          padY: 5,
        });
      }

      // Moving response packet pill (emerald)
      const resCycle = ((t - 5.4) * 0.75) % 1;
      if (t >= 5.4) {
        const px = lerp(bx2 - 20, bx1 + 20, easeInOutCubic(resCycle));
        ctx.fillStyle = COLORS.emerald;
        ctx.beginPath();
        ctx.arc(px, botRailY, 9, 0, Math.PI * 2);
        ctx.fill();
        drawPill(ctx, (bx1 + bx2) * 0.5, botRailY + 34, "← 200 OK", env, {
          align: "center",
          bg: COLORS.emeraldSoft,
          fg: COLORS.emerald,
          border: COLORS.emeraldBorder,
          fontSize: 15,
          padX: 12,
          padY: 5,
        });
      }
    }

    ctx.restore();
  }

  // ---- SCENE 1C: INSTANT MERCHANT ONBOARDING DRAWER (7.15s -> 10.4s) ----
  if (onboardAmt > 0.01) {
    ctx.save();
    ctx.globalAlpha = onboardAmt;
    const drY = lerp(740, 655, onboardIn);
    const drX = 110;
    const drW = 1700;
    const drH = 270;

    drawCard(ctx, drX, drY, drW, drH, {
      radius: 22,
      fill: COLORS.card,
      border: COLORS.border,
      elevation: 1.0,
    });

    drawPill(ctx, drX + 36, drY + 46, "BEHIND THE SCENES  ·  INSTANT ONBOARDING", env, {
      bg: COLORS.bgSubtle,
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 16,
      padX: 14,
      padY: 6,
      dotColor: COLORS.emerald,
    });

    // 3 onboarding step cards checking off rapidly
    const steps = [
      { title: "Merchant Account", sub: "Auto-provisioned", tAt: 7.45 },
      { title: "Identity & Bank Link", sub: "Verified in seconds", tAt: 8.15 },
      { title: "Live API Keys", sub: "Ready to charge", tAt: 8.85 },
    ];
    const stepW = 505;
    const gap = 42;
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      const stP = prog(t, st.tAt, 0.45, easeOutBack);
      const sx = drX + 36 + i * (stepW + gap);
      const sy = drY + 94;

      roundRectPath(ctx, sx, sy, stepW, 136, 16);
      ctx.fillStyle = stP > 0.4 ? COLORS.emeraldSoft : COLORS.bgSubtle;
      ctx.fill();
      ctx.strokeStyle = stP > 0.4 ? COLORS.emeraldBorder : COLORS.border;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      drawCheckmark(ctx, sx + 48, sy + 68, 22, stP, { ringGlow: true });

      ctx.font = fontSpec(700, 26, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(st.title, sx + 92, sy + 52);

      ctx.font = fontSpec(500, 20, env);
      ctx.fillStyle = COLORS.slate;
      ctx.fillText(st.sub, sx + 92, sy + 88);
    }

    ctx.restore();
  }

  // ---- SCENE 2A: LIVE MERCHANT WEBSITE CHECKOUT CARD (10.5s -> 16.5s) ----
  const webIn = prog(t, 12.85, 0.65, easeOutCubic);
  const webOut = prog(t, 16.4, 0.5, easeInCubic);
  const webAmt = webIn * (1 - webOut);

  if (webAmt > 0.01) {
    ctx.save();
    ctx.globalAlpha = webAmt;
    const wx = lerp(1240, 1100, webIn);
    const wy = 185;
    const ww = 715;
    const wh = 685;

    // Animated paste beam from Editor -> Website
    const pasteP = prog(t, 13.1, 0.75, easeInOutCubic);
    if (pasteP > 0 && pasteP < 1) {
      const startX = 1025;
      const endX = wx;
      const beamY = 480;
      const curX = lerp(startX, endX, pasteP);
      ctx.save();
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(startX, beamY);
      ctx.lineTo(endX, beamY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = COLORS.indigo;
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(lerp(startX, curX, 0.35), beamY);
      ctx.lineTo(curX, beamY);
      ctx.stroke();

      ctx.fillStyle = COLORS.indigo;
      ctx.beginPath();
      ctx.arc(curX, beamY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawCard(ctx, wx, wy, ww, wh, {
      radius: 22,
      fill: COLORS.card,
      border: COLORS.border,
      elevation: 1.15,
    });

    // Browser bar
    ctx.save();
    roundRectPath(ctx, wx, wy, ww, wh, 22);
    ctx.clip();
    ctx.fillStyle = "#F8F9FC";
    ctx.fillRect(wx, wy, ww, 58);
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(wx, wy + 58);
    ctx.lineTo(wx + ww, wy + 58);
    ctx.stroke();

    // URL pill
    roundRectPath(ctx, wx + 130, wy + 13, 455, 32, 16);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.strokeStyle = COLORS.border;
    ctx.stroke();

    ctx.font = fontSpec(500, 16, env);
    ctx.fillStyle = COLORS.slate;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("yourstartup.com/checkout", wx + ww * 0.5, wy + 30);

    // Checkout form body
    ctx.font = fontSpec(700, 32, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.fillText("Pro Plan", wx + 56, wy + 122);

    ctx.font = fontSpec(800, 36, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "right";
    ctx.fillText("$20.00", wx + ww - 56, wy + 122);

    // Card brand badges popping in on "credit cards" (14.8s)
    const cardBadgesP = prog(t, 14.3, 0.55, easeOutBack);
    const brands = [
      { label: "VISA", bg: "#EFF6FF", fg: "#1D4ED8" },
      { label: "MASTERCARD", bg: "#FEF2F2", fg: "#DC2626" },
      { label: "AMEX", bg: "#ECFEFF", fg: "#0E7490" },
    ];
    for (let i = 0; i < brands.length; i++) {
      const b = brands[i];
      const bx = wx + 56 + i * 158;
      const by = wy + 188;
      ctx.save();
      ctx.translate(bx + 70, by + 24);
      ctx.scale(cardBadgesP, cardBadgesP);
      ctx.translate(-(bx + 70), -(by + 24));
      roundRectPath(ctx, bx, by, 142, 48, 10);
      ctx.fillStyle = b.bg;
      ctx.fill();
      ctx.font = fontSpec(800, 16, env);
      ctx.fillStyle = b.fg;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(b.label, bx + 71, by + 25);
      ctx.restore();
    }

    // Mock Card Input Field
    roundRectPath(ctx, wx + 56, wy + 266, ww - 112, 66, 12);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
    ctx.strokeStyle = COLORS.indigoBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = `600 22px ${MONO}`;
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.fillText("4242  ••••  ••••  4242", wx + 82, wy + 300);

    // Pay button -> transforms to Emerald Approved!
    const paidP = prog(t, 14.85, 0.55, easeOutCubic);
    const btnY = wy + 370;
    roundRectPath(ctx, wx + 56, btnY, ww - 112, 74, 14);
    ctx.fillStyle = paidP > 0.35 ? COLORS.emerald : COLORS.indigo;
    ctx.fill();

    ctx.font = fontSpec(700, 24, env);
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.fillText(paidP > 0.35 ? "Payment Accepted" : "Pay $20.00", wx + ww * 0.5, btnY + 38);

    // Big Emerald Confirmation + "LIVE IN MINUTES" pill
    if (paidP > 0.05) {
      drawCheckmark(ctx, wx + ww * 0.5 - 110, wy + 530, 30, paidP, { ringGlow: true });
      ctx.font = fontSpec(800, 28, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.fillText("LIVE IN MINUTES", wx + ww * 0.5 - 64, wy + 532);
    }

    ctx.restore(); // end browser clip
    ctx.restore();
  }

  // ---- SCENE 2B: TANGLED COMPLEXITY COLLAPSING INTO SINGLE STRIPE LAYER (16.5s -> 24.4s) ----
  const messIn = prog(t, 16.75, 0.7, easeOutCubic);
  if (messIn > 0.01) {
    // Collapse progress: wires & chaos collapse neatly into center Stripe layer from 21.6s -> 23.1s
    const absorbP = prog(t, 21.55, 1.35, easeInOutCubic);

    const stripeLayerY = 500;
    const stripeLayerH = 196;
    const stripeLayerX = 260;
    const stripeLayerW = 1400;

    // 3 Complexity Columns (Banking, Compliance, Card Routing)
    const pillars = [
      {
        title: "BANKING RELATIONSHIPS",
        nodes: ["Acquiring Bank", "Merchant Account", "Settlement Clearing"],
        cx: 430,
        tLit: 17.55,
        icon: "bank",
      },
      {
        title: "COMPLIANCE RULES",
        nodes: ["PCI-DSS Level 1", "KYC / AML Checks", "Fraud & Risk"],
        cx: 960,
        tLit: 19.0,
        icon: "shield",
      },
      {
        title: "CARD ROUTING",
        nodes: ["Visa / MC Rails", "3DS Authentication", "ISO 8583 Retries"],
        cx: 1490,
        tLit: 20.3,
        icon: "card",
      },
    ];

    // Draw chaotic tangled crimson/slate wires underneath before they collapse
    const wireAlpha = messIn * (1 - prog(t, 22.1, 0.7, easeOutCubic));
    if (wireAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = wireAlpha;
      // 16 tangled cross-column bezier wires
      for (let i = 0; i < 16; i++) {
        const x1 = 230 + (i * 113) % 1460;
        const x2 = 230 + ((i * 331 + 380) % 1460);
        const y1 = lerp(290 + (i % 4) * 165, stripeLayerY + stripeLayerH * 0.5, absorbP);
        const y2 = lerp(920 - (i % 4) * 145, stripeLayerY + stripeLayerH * 0.5, absorbP);
        const cp1x = lerp((x1 + x2) * 0.5 + Math.sin(i * 2.1 + t * 2.4) * 260, (x1 + x2) * 0.5, absorbP);
        const cp1y = lerp(540 + Math.cos(i * 1.7 + t * 2.0) * 210, stripeLayerY + stripeLayerH * 0.5, absorbP);

        ctx.strokeStyle = i % 2 === 0 ? "rgba(225, 29, 72, 0.45)" : "rgba(100, 116, 139, 0.55)";
        ctx.lineWidth = i % 2 === 0 ? 3.4 : 2.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(cp1x, cp1y, x2, y2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Draw the 3 Pillar Cards pulling straight into the Stripe Layer
    for (let pIdx = 0; pIdx < pillars.length; pIdx++) {
      const p = pillars[pIdx];
      const litP = prog(t, p.tLit, 0.45, easeOutBack);
      const cardW = 430;
      const cardH = 470;
      const baseX = p.cx - cardW * 0.5;
      const baseY = 360;

      // Collapse toward center Stripe Layer
      const curY = lerp(baseY, stripeLayerY + 10, absorbP);
      const curScaleY = lerp(1, 0.25, absorbP);
      const curScaleX = lerp(1, 0.78, absorbP);
      const cardAlpha = messIn * (1 - prog(t, 22.0, 0.65, easeInCubic));

      if (cardAlpha <= 0.01) continue;

      ctx.save();
      ctx.globalAlpha = cardAlpha;
      ctx.translate(p.cx, curY + cardH * 0.5 * curScaleY);
      ctx.scale(curScaleX, curScaleY);
      ctx.translate(-p.cx, -(baseY + cardH * 0.5));

      drawCard(ctx, baseX, baseY, cardW, cardH, {
        radius: 20,
        fill: COLORS.card,
        border: litP > 0.3 ? COLORS.crimsonBorder : COLORS.border,
        borderWidth: litP > 0.3 ? 2 : 1.5,
        elevation: 0.9,
      });

      // Header icon + label
      const iconCol = litP > 0.3 ? COLORS.crimson : COLORS.slate;
      if (p.icon === "bank") drawBankIcon(ctx, p.cx, baseY + 64, 44, iconCol);
      else if (p.icon === "shield") drawShieldIcon(ctx, p.cx, baseY + 64, 44, iconCol);
      else drawCardRouteIcon(ctx, p.cx, baseY + 64, 44, iconCol);

      ctx.font = fontSpec(800, 20, env);
      ctx.fillStyle = litP > 0.3 ? COLORS.crimson : COLORS.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.title, p.cx, baseY + 124);

      // Sub-nodes inside each pillar
      for (let n = 0; n < p.nodes.length; n++) {
        const ny = baseY + 172 + n * 88;
        roundRectPath(ctx, baseX + 30, ny, cardW - 60, 68, 12);
        ctx.fillStyle = litP > 0.3 ? COLORS.crimsonSoft : COLORS.bgSubtle;
        ctx.fill();
        ctx.strokeStyle = litP > 0.3 ? COLORS.crimsonBorder : COLORS.border;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.font = fontSpec(600, 21, env);
        ctx.fillStyle = COLORS.ink;
        ctx.textAlign = "center";
        ctx.fillText(p.nodes[n], p.cx, ny + 35);
      }
      ctx.restore();
    }

    // ---- THE UNIFIED STRIPE INFRASTRUCTURE LAYER (sweeps in at 21.55s) ----
    const layerReveal = prog(t, 21.55, 0.95, easeOutQuart);
    if (layerReveal > 0.01) {
      ctx.save();
      ctx.globalAlpha = layerReveal;

      // Vertical clean connection lines from Top Simple Interface -> Stripe Layer
      const connH = stripeLayerY - (edY + edH);
      ctx.strokeStyle = COLORS.indigo;
      ctx.lineWidth = 3;
      for (const offset of [-320, 0, 320]) {
        const lx = W * 0.5 + offset;
        ctx.beginPath();
        ctx.moveTo(lx, edY + edH);
        ctx.lineTo(lx, edY + edH + connH * layerReveal);
        ctx.stroke();

        // Flowing indigo pulse dot
        const pulseY = edY + edH + (((t * 1.4 + (offset + 320) * 0.001) % 1) * connH);
        ctx.fillStyle = COLORS.indigo;
        ctx.beginPath();
        ctx.arc(lx, pulseY, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Hero Stripe Layer Slab
      const slabW = lerp(420, stripeLayerW, layerReveal);
      const slabX = W * 0.5 - slabW * 0.5;
      drawCard(ctx, slabX, stripeLayerY, slabW, stripeLayerH, {
        radius: 26,
        fill: COLORS.indigo,
        border: "#7C6FFF",
        borderWidth: 2,
        elevation: 1.4,
        accentGlow: true,
      });

      // Internal clean parallel data rails inside the indigo slab
      ctx.save();
      roundRectPath(ctx, slabX, stripeLayerY, slabW, stripeLayerH, 26);
      ctx.clip();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.lineWidth = 2;
      for (let r = 0; r < 4; r++) {
        const ry = stripeLayerY + 38 + r * 40;
        ctx.beginPath();
        ctx.moveTo(slabX, ry);
        ctx.lineTo(slabX + slabW, ry);
        ctx.stroke();
      }

      // Crisp white Stripe wordmark + absorbed tags
      drawStripeWordmark(ctx, W * 0.5, stripeLayerY + 74, 62, env, "#FFFFFF");

      const tags = ["BANKING", "COMPLIANCE", "CARD ROUTING"];
      const tagSpacing = 260;
      for (let i = 0; i < tags.length; i++) {
        const tx = W * 0.5 + (i - 1) * tagSpacing;
        drawPill(ctx, tx, stripeLayerY + 146, tags[i], env, {
          align: "center",
          bg: "rgba(255, 255, 255, 0.16)",
          fg: "#FFFFFF",
          border: "rgba(255, 255, 255, 0.3)",
          fontSize: 16,
          padX: 16,
          padY: 6,
          dotColor: COLORS.emerald,
        });
      }
      ctx.restore();

      ctx.restore();
    }
  }

  ctx.restore();
}
