// Scene 2 (15.25s - 29.20s): Two decades of Amazon & Google search bars vs. AI Assistants + Stripe checkout layer underneath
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
  drawStripeWordmark,
  drawAIIcon,
  drawBagIcon,
} from "/shared/ui.js";
import {
  drawAnimatedRail,
  drawAmazonMark,
  drawGoogleMark,
  drawSearchIcon,
  drawSparkStarIcon,
  drawAgentNodesIcon,
} from "../helpers.js";

export function renderScene2(ctx, t, env, state) {
  const { width: W, height: H } = env;
  const { marks } = state;

  const enterP = prog(t, marks.s2Start - 0.15, 0.6, easeOutCubic);
  const exitP = prog(t, marks.s3Start - 0.35, 0.55, easeInOutCubic);
  if (enterP <= 0.001 || exitP >= 1) return;

  // When AI assistants enter (21.79s), the Search Era panel slides left & softens to let AI Agents dominate the right
  const aiShiftP = prog(t, marks.wAIAssistants - 0.25, 0.85, easeInOutCubic);

  ctx.save();
  ctx.globalAlpha = enterP * (1 - exitP);
  ctx.translate((1 - enterP) * 70 - exitP * 80, 0);

  // ---------------------------------------------------------------
  // LEFT / INITIAL STAGE: 20 YEARS OF SEARCH-BAR SHOPPING (Amazon & Google)
  // ---------------------------------------------------------------
  const searchPanelW = lerp(1080, 680, aiShiftP);
  const searchPanelX = lerp((W - 1080) / 2, 96, aiShiftP);
  const searchPanelY = 176;
  const searchPanelH = 720;

  ctx.save();
  // Gently dim the old era once AI assistants take focus
  const legacyDim = lerp(1, 0.62, aiShiftP);
  ctx.globalAlpha *= legacyDim;

  drawCard(ctx, searchPanelX, searchPanelY, searchPanelW, searchPanelH, {
    radius: 26,
    fill: aiShiftP > 0.3 ? COLORS.cardMuted : COLORS.card,
    border: COLORS.borderStrong,
    borderWidth: 1.5,
    elevation: lerp(1.1, 0.35, aiShiftP),
  });

  // Era eyebrow pill + "20 YEARS" big editorial marker
  drawPill(ctx, searchPanelX + 36, searchPanelY + 52, "2005 — 2025  ·  SEARCH ERA", env, {
    bg: COLORS.bgSubtle,
    fg: COLORS.slate,
    border: COLORS.border,
    fontSize: 15,
    padX: 16,
    padY: 7,
  });

  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(800, lerp(52, 40, aiShiftP), env);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("20 Years", searchPanelX + 36, searchPanelY + 122);

  ctx.fillStyle = COLORS.slate;
  ctx.font = fontSpec(500, lerp(22, 18, aiShiftP), env);
  ctx.fillText("Every purchase began in a search bar", searchPanelX + 36, searchPanelY + 164);

  // Amazon Search Bar Card (16.31s)
  const amzP = prog(t, marks.wAmazon - 0.15, 0.55, easeOutBack);
  const barX = searchPanelX + 36;
  const barW = searchPanelW - 72;
  const barH = 128;
  const amzY = searchPanelY + 216;

  if (amzP > 0.01) {
    ctx.save();
    ctx.globalAlpha *= clamp(amzP);
    ctx.translate(0, (1 - clamp(amzP)) * 18);
    drawCard(ctx, barX, amzY, barW, barH, {
      radius: 18,
      fill: "#FFFFFF",
      border: COLORS.border,
      borderWidth: 1.5,
      elevation: 0.55,
    });
    drawAmazonMark(ctx, barX + 26, amzY + 34, 24, env);

    // Inner search input pill
    const inY = amzY + 62;
    const inH = 46;
    roundRectPath(ctx, barX + 24, inY, barW - 48, inH, 12);
    ctx.fillStyle = COLORS.bg;
    ctx.fill();
    ctx.strokeStyle = COLORS.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    drawSearchIcon(ctx, barX + 48, inY + inH / 2, 10, COLORS.slate);

    // Typed query
    const query1 = "handmade ceramic gift set";
    const type1 = prog(t, marks.wAmazon + 0.15, 1.1, easeOutCubic);
    const shown1 = query1.slice(0, Math.floor(query1.length * type1));
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(500, 18, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(shown1, barX + 72, inY + inH / 2 + 1);

    // Blinking cursor
    if (type1 > 0.05 && aiShiftP < 0.5) {
      const tw = ctx.measureText(shown1).width;
      const blink = Math.floor(t * 2.5) % 2 === 0;
      if (blink) {
        ctx.fillStyle = COLORS.ink;
        ctx.fillRect(barX + 75 + tw, inY + 12, 2, 22);
      }
    }
    ctx.restore();
  }

  // Google Search Bar Card (16.88s)
  const gglP = prog(t, marks.wGoogle - 0.15, 0.55, easeOutBack);
  const gglY = amzY + barH + 26;

  if (gglP > 0.01) {
    ctx.save();
    ctx.globalAlpha *= clamp(gglP);
    ctx.translate(0, (1 - clamp(gglP)) * 18);
    drawCard(ctx, barX, gglY, barW, barH, {
      radius: 18,
      fill: "#FFFFFF",
      border: COLORS.border,
      borderWidth: 1.5,
      elevation: 0.55,
    });
    drawGoogleMark(ctx, barX + 26, gglY + 34, 24, env);

    const inY = gglY + 62;
    const inH = 46;
    roundRectPath(ctx, barX + 24, inY, barW - 48, inH, 23);
    ctx.fillStyle = COLORS.bg;
    ctx.fill();
    ctx.strokeStyle = COLORS.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    drawSearchIcon(ctx, barX + 48, inY + inH / 2, 10, COLORS.slate);

    const query2 = "best ceramic dinnerware under $100";
    const type2 = prog(t, marks.wGoogle + 0.15, 1.2, easeOutCubic);
    const shown2 = query2.slice(0, Math.floor(query2.length * type2));
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(500, 18, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(shown2, barX + 72, inY + inH / 2 + 1);
    ctx.restore();
  }

  // Funnel footer: Search -> Links -> External Cart (appears right after Google bar, highlights on "search bars")
  const funnelP = prog(t, marks.wGoogle + 0.45, 0.55, easeOutCubic);
  const searchHighlight = prog(t, marks.wSearchBars - 0.1, 0.4, easeOutCubic) * (1 - aiShiftP);
  if (funnelP > 0.01) {
    const fy = gglY + barH + 54;
    ctx.save();
    ctx.globalAlpha *= funnelP;
    const steps = ["Search Bar", "10 Blue Links", "Store Cart"];
    const stepW = (barW - 44) / 3;
    for (let i = 0; i < 3; i++) {
      const sx = barX + i * (stepW + 22);
      const isActive = i === 0 && searchHighlight > 0.05;
      roundRectPath(ctx, sx, fy, stepW, 56, 12);
      ctx.fillStyle = isActive ? COLORS.indigoSoft : "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = isActive ? COLORS.indigo : COLORS.border;
      ctx.lineWidth = isActive ? 1.8 : 1.25;
      ctx.stroke();

      ctx.fillStyle = isActive ? COLORS.indigo : COLORS.slate;
      ctx.font = fontSpec(isActive ? 700 : 600, 17, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(steps[i], sx + stepW / 2, fy + 28);

      if (i < 2) {
        ctx.fillStyle = COLORS.slateLight;
        ctx.font = fontSpec(700, 18, env);
        ctx.fillText("→", sx + stepW + 11, fy + 28);
      }
    }
    ctx.restore();
  }

  ctx.restore(); // end legacy dim

  // ---------------------------------------------------------------
  // RIGHT STAGE: NEW STARTING POINT — AI ASSISTANTS + STRIPE UNIVERSAL CHECKOUT LAYER
  // ---------------------------------------------------------------
  if (aiShiftP > 0.01) {
    const rightX = 824;
    const rightW = W - rightX - 96; // 1000px wide hero stage!
    const rightY = 176;
    const rightH = 720;

    ctx.save();
    ctx.globalAlpha *= aiShiftP;
    ctx.translate((1 - aiShiftP) * 60, 0);

    // Subtle light container
    drawCard(ctx, rightX, rightY, rightW, rightH, {
      radius: 26,
      fill: COLORS.card,
      border: COLORS.indigoBorder,
      borderWidth: 1.8,
      elevation: 1.2,
      accentGlow: true,
    });

    // Top eyebrow pill
    drawPill(ctx, rightX + 38, rightY + 52, "NEW STARTING POINT  ·  AI ASSISTANTS", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 15,
      padX: 16,
      padY: 7,
      dotColor: COLORS.indigo,
    });

    // 3 AI Agent Cards across top
    const agents = [
      { name: "ChatGPT", sub: "Instant Checkout", drawIcon: (x, y) => drawAIIcon(ctx, x, y, 22, COLORS.ink) },
      { name: "Claude", sub: "Agentic Tools", drawIcon: (x, y) => drawSparkStarIcon(ctx, x, y, 22, "#D97757") },
      { name: "AI Agents", sub: "Autonomous Buy", drawIcon: (x, y) => drawAgentNodesIcon(ctx, x, y, 22, COLORS.indigo) },
    ];

    const agentY = rightY + 112;
    const agentH = 224;
    const gap = 24;
    const agentW = (rightW - 76 - gap * 2) / 3;

    const stripeSlabY = rightY + 478;
    const stripeSlabH = 196;
    const slabP = prog(t, marks.wStripeAims - 0.15, 0.7, easeOutQuart);

    for (let i = 0; i < agents.length; i++) {
      const a = agents[i];
      const ax = rightX + 38 + i * (agentW + gap);
      const ap = prog(t, marks.wAIAssistants + i * 0.25, 0.55, easeOutBack);
      if (ap <= 0.01) continue;

      // Vertical electric-indigo rail flowing from each agent card into the Stripe foundation slab
      const railP = prog(t, marks.wCheckoutLayer - 0.25 + i * 0.12, 0.65, easeOutCubic);
      if (railP > 0.01) {
        const cx = ax + agentW / 2;
        drawAnimatedRail(
          ctx,
          { x: cx, y: agentY + agentH },
          { x: cx, y: agentY + agentH + 46 },
          { x: cx, y: stripeSlabY - 46 },
          { x: cx, y: stripeSlabY },
          railP,
          {
            color: COLORS.indigo,
            width: 3.8,
            packets: 2,
            t: t + i * 0.3,
            packetSpeed: 0.85,
            packetRadius: 5,
          },
        );
      }

      ctx.save();
      ctx.globalAlpha *= clamp(ap);
      ctx.translate(0, (1 - clamp(ap)) * 22);

      drawCard(ctx, ax, agentY, agentW, agentH, {
        radius: 20,
        fill: "#FFFFFF",
        border: COLORS.border,
        borderWidth: 1.5,
        elevation: 0.7,
      });

      // Icon badge circle
      ctx.fillStyle = COLORS.bgSubtle;
      ctx.beginPath();
      ctx.arc(ax + agentW / 2, agentY + 56, 32, 0, Math.PI * 2);
      ctx.fill();
      a.drawIcon(ax + agentW / 2, agentY + 56);

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 24, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(a.name, ax + agentW / 2, agentY + 120);

      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 16, env);
      ctx.fillText(a.sub, ax + agentW / 2, agentY + 150);

      // Mini buy pill inside each agent
      roundRectPath(ctx, ax + 28, agentY + 172, agentW - 56, 32, 16);
      ctx.fillStyle = COLORS.indigoSoft;
      ctx.fill();
      ctx.fillStyle = COLORS.indigo;
      ctx.font = fontSpec(700, 13, env);
      ctx.fillText("Buy in Chat", ax + agentW / 2, agentY + 189);

      ctx.restore();
    }

    // Subtle architectural blueprint slot before Stripe slab snaps in (eliminates empty space at 22-25s)
    if (slabP < 0.95) {
      const slotX = rightX + 38;
      const slotW = rightW - 76;
      ctx.save();
      ctx.globalAlpha *= (1 - slabP) * 0.72;
      ctx.setLineDash([8, 8]);
      roundRectPath(ctx, slotX, stripeSlabY, slotW, stripeSlabH, 22);
      ctx.fillStyle = COLORS.bgSubtle;
      ctx.fill();
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = COLORS.slateLight;
      ctx.font = fontSpec(700, 15, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("SHARED CHECKOUT INFRASTRUCTURE LAYER", slotX + slotW / 2, stripeSlabY + stripeSlabH / 2);
      ctx.restore();
    }

    // WIDE ELECTRIC-INDIGO STRIPE CHECKOUT LAYER SLAB UNDERNEATH EVERY AGENT (25.37s)
    if (slabP > 0.01) {
      ctx.save();
      ctx.globalAlpha *= clamp(slabP);
      ctx.translate(0, (1 - clamp(slabP)) * 28);

      const slabX = rightX + 38;
      const slabW = rightW - 76;

      // Glowing electric-indigo foundation slab
      drawCard(ctx, slabX, stripeSlabY, slabW, stripeSlabH, {
        radius: 22,
        fill: COLORS.indigo,
        border: "#4335E0",
        borderWidth: 2,
        elevation: 1.4,
        accentGlow: true,
      });

      // Subtle architectural inner grid lines on slab
      ctx.save();
      roundRectPath(ctx, slabX, stripeSlabY, slabW, stripeSlabH, 22);
      ctx.clip();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.10)";
      ctx.lineWidth = 1;
      for (let gx = slabX + 48; gx < slabX + slabW; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, stripeSlabY);
        ctx.lineTo(gx, stripeSlabY + stripeSlabH);
        ctx.stroke();
      }
      ctx.restore();

      // Left: Stripe Wordmark
      drawStripeWordmark(ctx, slabX + 138, stripeSlabY + stripeSlabH / 2 - 6, 56, env, "#FFFFFF");

      // Center: Layer role
      ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
      ctx.font = fontSpec(700, 14, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("UNIVERSAL AGENT INFRASTRUCTURE", slabX + 276, stripeSlabY + 64);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = fontSpec(800, 32, env);
      ctx.fillText("Checkout Layer Underneath", slabX + 276, stripeSlabY + 106);

      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.font = fontSpec(500, 17, env);
      ctx.fillText("Tokenized credentials  ·  Fraud defense  ·  Instant settlement", slabX + 276, stripeSlabY + 146);

      // Right: Emerald settlement checkmark (pops on "every agent" 27.85s)
      const okP = prog(t, marks.wEveryAgent - 0.1, 0.55, easeOutCubic);
      if (okP > 0.01) {
        drawCheckmark(ctx, slabX + slabW - 64, stripeSlabY + stripeSlabH / 2, 28, okP, {
          bg: COLORS.emerald,
          stroke: "#FFFFFF",
          ringGlow: true,
        });
      }

      ctx.restore();
    }

    ctx.restore();
  }

  ctx.restore();
}
