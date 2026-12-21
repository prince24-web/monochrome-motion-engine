// Beat 5 & Beat 6: Private Liquidity Engine vs Quarterly Wall Street Earnings
// Ends on: $159B milestone splitting into two forward-looking electric-indigo rails extending right across the canvas (for sec12).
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
} from "/shared/ui.js";

export function drawLiquidityAndHandoff(ctx, t, env, w, h, timing) {
  const sceneIn = prog(t, timing.b18Start - 0.15, 0.65, easeOutCubic);
  if (sceneIn <= 0.01) return;

  // Transition into the final two-rail handoff starting around 36.2s
  const handoffP = prog(t, timing.handoffStart, 1.35, easeInOutCubic);
  const diagramFade = 1 - prog(t, timing.handoffStart - 0.1, 0.75, easeOutCubic);

  // ---------------------------------------------------------------------------
  // 1) PRIVATE LIQUIDITY ENGINE vs. WALL STREET QUARTERLY PRESSURE (25.9s..36.9s)
  // ---------------------------------------------------------------------------
  if (diagramFade > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(sceneIn * diagramFade);

    // Top eyebrow pill
    drawPill(ctx, 100, 102, "WHY STRIPE STAYS PRIVATE", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
      dotColor: COLORS.indigo,
    });

    // Left-Main Card: STRIPE PRIVATE LIQUIDITY LOOP (x: 100..1120, y: 160..920)
    const lx = 100;
    const ly = 162 + (1 - sceneIn) * 32;
    const lw = 1020;
    const lh = 758;

    drawCard(ctx, lx, ly, lw, lh, {
      radius: 28,
      fill: COLORS.card,
      border: COLORS.indigoBorder,
      borderWidth: 2,
      elevation: 1.15,
      accentGlow: true,
    });

    // Card header: Stripe wordmark + $159B Private pill
    drawStripeWordmark(ctx, lx + 92, ly + 52, 40, env, COLORS.indigo);
    drawPill(ctx, lx + 178, ly + 52, "$159B · PRIVATE", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
    });

    // Clear architectural section title inside card so frame is rich immediately at 26s-29s
    ctx.font = fontSpec(800, 32, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Private Liquidity Engine", lx + 44, ly + 132);

    ctx.font = fontSpec(500, 19, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("How Stripe delivers public-market cash to employees without going public", lx + 44, ly + 170);

    // Subtle hairline divider
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(lx + 44, ly + 206);
    ctx.lineTo(lx + lw - 44, ly + 206);
    ctx.stroke();

    // Subtle dashed blueprint outlines for the 3 stages before they illuminate
    const slotXs = [lx + 44, lx + 372, lx + 700];
    const slotLabels = ["01 · PROFITABILITY", "02 · TENDER OFFERS", "03 · LIQUIDITY"];
    for (let s = 0; s < 3; s++) {
      ctx.save();
      roundRectPath(ctx, slotXs[s], ly + 250, 276, 260, 22);
      ctx.fillStyle = "rgba(244, 245, 248, 0.55)";
      ctx.fill();
      ctx.strokeStyle = "rgba(203, 213, 225, 0.8)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      ctx.stroke();
      ctx.font = fontSpec(700, 14, env);
      ctx.fillStyle = COLORS.slateLight;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(slotLabels[s], slotXs[s] + 138, ly + 380);
      ctx.restore();
    }

    // "IPO" resisted stamp on top-right of left card (27.7s+)
    const ipoP = prog(t, timing.ipoStart, 0.45, easeOutBack);
    if (ipoP > 0.01) {
      ctx.save();
      ctx.globalAlpha = clamp(sceneIn * diagramFade * ipoP);
      const ix = lx + lw - 210;
      const iy = ly + 52;
      drawPill(ctx, ix, iy, "TRADITIONAL IPO", env, {
        bg: COLORS.cardMuted,
        fg: COLORS.slateLight,
        border: COLORS.borderStrong,
        fontSize: 16,
        align: "center",
      });
      // Clean crimson strike-through
      const strikeP = prog(t, timing.ipoStart + 0.18, 0.3, easeOutCubic);
      if (strikeP > 0.01) {
        ctx.strokeStyle = COLORS.crimson;
        ctx.lineWidth = 3.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(ix - 82, iy + 14);
        ctx.lineTo(lerp(ix - 82, ix + 82, strikeP), lerp(iy + 14, iy - 14, strikeP));
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3-Stage Horizontal Flow inside the Private Liquidity Card:
    // Stage 1: Profitable Core (29.2s) -> Stage 2: Multi-Billion Share Sales (30.5s) -> Stage 3: Employee Cash (32.1s)
    const p1 = prog(t, timing.prof2Start, 0.50, easeOutCubic);
    const p2 = prog(t, timing.shareStart, 0.50, easeOutCubic);
    const p3 = prog(t, timing.empStart, 0.50, easeOutCubic);
    const pLiq = prog(t, timing.liqStart, 0.55, easeOutBack);

    const nodeY = ly + 250;
    const nodeW = 276;
    const nodeH = 260;
    const n1x = lx + 44;
    const n2x = lx + 372;
    const n3x = lx + 700;

    // Connecting rails between Stage 1 -> 2 -> 3
    drawFlowRail(ctx, t, n1x + nodeW, nodeY + nodeH / 2, n2x, nodeY + nodeH / 2, p2, COLORS.emerald);
    drawFlowRail(ctx, t, n2x + nodeW, nodeY + nodeH / 2, n3x, nodeY + nodeH / 2, p3, COLORS.indigo);

    // Stage 1 Card: Profitable Engine
    if (p1 > 0.01) {
      ctx.save();
      ctx.globalAlpha = clamp(sceneIn * diagramFade * p1);
      drawCard(ctx, n1x, nodeY + (1 - p1) * 18, nodeW, nodeH, {
        radius: 22,
        fill: COLORS.emeraldSoft,
        border: COLORS.emeraldBorder,
        borderWidth: 1.8,
        elevation: 0.5,
      });
      drawCheckmark(ctx, n1x + nodeW / 2, nodeY + 72, 28, prog(t, timing.prof2Start + 0.1, 0.55));
      ctx.font = fontSpec(800, 26, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Profitable", n1x + nodeW / 2, nodeY + 146);
      ctx.font = fontSpec(600, 17, env);
      ctx.fillStyle = COLORS.emerald;
      ctx.fillText("SELF-FUNDING CORE", n1x + nodeW / 2, nodeY + 186);
      ctx.font = fontSpec(500, 16, env);
      ctx.fillStyle = COLORS.slate;
      ctx.fillText("$1.9T Annual Volume", n1x + nodeW / 2, nodeY + 220);
      ctx.restore();
    }

    // Stage 2 Card: Multi-Billion Tender Offers
    if (p2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = clamp(sceneIn * diagramFade * p2);
      drawCard(ctx, n2x, nodeY + (1 - p2) * 18, nodeW, nodeH, {
        radius: 22,
        fill: COLORS.indigoSoft,
        border: COLORS.indigoBorder,
        borderWidth: 1.8,
        elevation: 0.5,
      });
      // Geometric stacked share bars icon
      const icx = n2x + nodeW / 2;
      const icy = nodeY + 72;
      for (let k = -1; k <= 1; k++) {
        roundRectPath(ctx, icx - 30 + k * 4, icy - 18 + k * 12, 60, 10, 5);
        ctx.fillStyle = k === 1 ? COLORS.indigo : "rgba(91, 75, 255, 0.45)";
        ctx.fill();
      }
      ctx.font = fontSpec(800, 25, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Tender Offers", n2x + nodeW / 2, nodeY + 146);
      ctx.font = fontSpec(600, 17, env);
      ctx.fillStyle = COLORS.indigo;
      ctx.fillText("MULTI-BILLION SALES", n2x + nodeW / 2, nodeY + 186);
      ctx.font = fontSpec(500, 16, env);
      ctx.fillStyle = COLORS.slate;
      ctx.fillText("Thrive · Coatue · a16z", n2x + nodeW / 2, nodeY + 220);
      ctx.restore();
    }

    // Stage 3 Card: Employee Cash Liquidity
    if (p3 > 0.01) {
      ctx.save();
      ctx.globalAlpha = clamp(sceneIn * diagramFade * p3);
      drawCard(ctx, n3x, nodeY + (1 - p3) * 18, nodeW, nodeH, {
        radius: 22,
        fill: COLORS.card,
        border: COLORS.emerald,
        borderWidth: 2,
        elevation: 0.65,
      });
      // Clean "$" emblem
      ctx.fillStyle = COLORS.emeraldSoft;
      ctx.beginPath();
      ctx.arc(n3x + nodeW / 2, nodeY + 72, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = fontSpec(800, 30, env);
      ctx.fillStyle = COLORS.emerald;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("$", n3x + nodeW / 2, nodeY + 73);

      ctx.font = fontSpec(800, 25, env);
      ctx.fillStyle = COLORS.ink;
      ctx.fillText("Employee Cash", n3x + nodeW / 2, nodeY + 146);
      ctx.font = fontSpec(600, 17, env);
      ctx.fillStyle = COLORS.emerald;
      ctx.fillText("NO IPO REQUIRED", n3x + nodeW / 2, nodeY + 186);
      ctx.font = fontSpec(500, 16, env);
      ctx.fillStyle = COLORS.slate;
      ctx.fillText("Direct Share Liquidity", n3x + nodeW / 2, nodeY + 220);
      ctx.restore();
    }

    // Bottom Result Banner: PUBLIC-COMPANY LIQUIDITY (33.3s+)
    if (pLiq > 0.01) {
      const by = ly + 564;
      ctx.save();
      ctx.globalAlpha = clamp(sceneIn * diagramFade * clamp(pLiq));
      roundRectPath(ctx, lx + 44, by, lw - 88, 128, 22);
      ctx.fillStyle = COLORS.indigo;
      ctx.fill();

      drawCheckmark(ctx, lx + 106, by + 64, 24, prog(t, timing.liqStart + 0.1, 0.5), {
        bg: COLORS.emerald,
        stroke: "#FFFFFF",
      });

      ctx.font = fontSpec(800, 34, env);
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Public-Company Liquidity", lx + 150, by + 48);

      ctx.font = fontSpec(500, 20, env);
      ctx.fillStyle = "rgba(255, 255, 255, 0.84)";
      ctx.fillText("Long-term R&D roadmap — zero quarterly Wall Street pressure", lx + 150, by + 88);
      ctx.restore();
    }

    // Right Column Card: WALL STREET QUARTERLY EARNINGS TARGETS (34.4s+, gets crossed out!)
    const wsIn = prog(t, timing.wallStStart, 0.55, easeOutCubic);
    const wsSlash = prog(t, timing.wallStSlash, 0.45, easeOutCubic);
    if (wsIn > 0.01) {
      const rx = 1170 + (1 - wsIn) * 50;
      const ry = 162;
      const rw = 650;
      const rh = 758;
      const dimFactor = lerp(1, 0.56, wsSlash);

      ctx.save();
      ctx.globalAlpha = clamp(sceneIn * diagramFade * wsIn * dimFactor);
      drawCard(ctx, rx, ry, rw, rh, {
        radius: 28,
        fill: COLORS.card,
        border: wsSlash > 0.2 ? COLORS.crimsonBorder : COLORS.border,
        borderWidth: 1.8,
        elevation: 0.85,
      });

      drawPill(ctx, rx + 34, ry + 50, "PUBLIC MARKET PRESSURE", env, {
        bg: COLORS.crimsonSoft,
        fg: COLORS.crimson,
        border: COLORS.crimsonBorder,
        fontSize: 15,
        dotColor: COLORS.crimson,
      });

      ctx.font = fontSpec(800, 34, env);
      ctx.fillStyle = COLORS.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Quarterly Earnings", rx + 34, ry + 116);
      ctx.fillText("Targets", rx + 34, ry + 158);

      // 4 Cramped Quarter Boxes: Q1, Q2, Q3, Q4 with jagged ticker wave
      const qLabels = ["Q1", "Q2", "Q3", "Q4"];
      const qGap = 16;
      const qw = (rw - 68 - qGap * 3) / 4;
      const qy = ry + 224;
      const qh = 152;
      for (let i = 0; i < 4; i++) {
        const qx = rx + 34 + i * (qw + qGap);
        roundRectPath(ctx, qx, qy, qw, qh, 16);
        ctx.fillStyle = COLORS.cardMuted;
        ctx.fill();
        ctx.strokeStyle = COLORS.borderStrong;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.font = fontSpec(800, 26, env);
        ctx.fillStyle = COLORS.slate;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(qLabels[i], qx + qw / 2, qy + 44);

        ctx.font = fontSpec(600, 14, env);
        ctx.fillStyle = COLORS.crimson;
        ctx.fillText("90 DAYS", qx + qw / 2, qy + 82);

        // Mini jagged ticker line inside each quarter
        ctx.strokeStyle = COLORS.crimson;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(qx + 16, qy + 124);
        ctx.lineTo(qx + qw * 0.35, qy + 108);
        ctx.lineTo(qx + qw * 0.58, qy + 132);
        ctx.lineTo(qx + qw - 16, qy + 114);
        ctx.stroke();
      }

      // Short-term pressure bar visual
      const sy = ry + 430;
      roundRectPath(ctx, rx + 34, sy, rw - 68, 124, 20);
      ctx.fillStyle = COLORS.crimsonSoft;
      ctx.fill();
      ctx.font = fontSpec(700, 22, env);
      ctx.fillStyle = COLORS.crimson;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("WALL STREET EARNINGS CYCLE", rx + rw / 2, sy + 44);
      ctx.font = fontSpec(500, 18, env);
      ctx.fillStyle = COLORS.slate;
      ctx.fillText("Short-term guidance over multi-year infrastructure", rx + rw / 2, sy + 84);

      ctx.restore();

      // Bold Crimson AVOIDED / BYPASSED stamp & diagonal slash across the Wall Street card
      if (wsSlash > 0.01) {
        ctx.save();
        ctx.globalAlpha = clamp(sceneIn * diagramFade * wsSlash);
        // Diagonal crimson cross line
        ctx.strokeStyle = "rgba(225, 29, 72, 0.72)";
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(rx + 60, ry + rh - 80);
        ctx.lineTo(lerp(rx + 60, rx + rw - 60, wsSlash), lerp(ry + rh - 80, ry + 80, wsSlash));
        ctx.stroke();

        // Crisp "BYPASSED" stamp pill in center with clean elevation halo
        ctx.translate(rx + rw / 2, ry + rh * 0.52);
        ctx.rotate(-0.14);
        ctx.shadowColor = "rgba(17, 19, 24, 0.24)";
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 8;
        drawPill(ctx, 0, 0, "BYPASSED · PRIVATE ROADMAP", env, {
          bg: COLORS.crimson,
          fg: "#FFFFFF",
          border: "#FFFFFF",
          fontSize: 22,
          weight: 800,
          padX: 28,
          padY: 14,
          align: "center",
        });
        ctx.restore();
      }
    }

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 2) CLOSING HANDOFF FOR SEC12 (36.2s..38.28s):
  //    "$159B milestone splits into two forward-looking electric-indigo rails
  //     extending right across the canvas."
  // ---------------------------------------------------------------------------
  if (handoffP > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp(handoffP);

    const cy = h * 0.5;
    const nodeX = lerp(460, 320, handoffP);
    const railTopY = cy - 120;
    const railBotY = cy + 120;
    const splitX = nodeX + 210;
    const railEndX = lerp(splitX + 120, w + 40, easeOutQuart(handoffP));

    // Draw the two smooth Bezier branching electric-indigo rails extending right across the canvas
    const rails = [railTopY, railBotY];
    for (let r = 0; r < rails.length; r++) {
      const targetY = rails[r];

      // Subtle indigo ambient rail glow
      ctx.save();
      ctx.strokeStyle = "rgba(91, 75, 255, 0.14)";
      ctx.lineWidth = 18;
      ctx.lineCap = "round";
      drawBranchPath(ctx, nodeX + 130, cy, splitX, targetY, railEndX);
      ctx.stroke();

      // Crisp primary electric-indigo rail
      ctx.strokeStyle = COLORS.indigo;
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      drawBranchPath(ctx, nodeX + 130, cy, splitX, targetY, railEndX);
      ctx.stroke();

      // Streaming forward light packets along each rail (keeps final frame alive!)
      const packetCount = 4;
      for (let p = 0; p < packetCount; p++) {
        const u = ((t * 0.52 + p / packetCount + r * 0.18) % 1);
        const px = lerp(splitX + 40, w - 20, u);
        if (px > railEndX - 10) continue;
        // Glowing packet pill
        roundRectPath(ctx, px - 24, targetY - 5, 48, 10, 5);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        roundRectPath(ctx, px - 24, targetY - 5, 48, 10, 5);
        ctx.strokeStyle = COLORS.indigo;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Forward-pointing chevrons near right side of each rail
      const arrowX = Math.min(railEndX - 90, w - 160);
      if (arrowX > splitX + 140) {
        ctx.strokeStyle = COLORS.indigo;
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(arrowX - 14, targetY - 14);
        ctx.lineTo(arrowX, targetY);
        ctx.lineTo(arrowX - 14, targetY + 14);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Left-anchored $159B Milestone Hero Node Card
    const cardW = 300;
    const cardH = 168;
    const cardX = nodeX - cardW / 2;
    const cardY = cy - cardH / 2;

    // Subtle pulsing halo behind the $159B hub
    const pulse = 1 + Math.sin(t * 4) * 0.06;
    ctx.fillStyle = "rgba(91, 75, 255, 0.10)";
    roundRectPath(ctx, cardX - 12 * pulse, cardY - 12 * pulse, cardW + 24 * pulse, cardH + 24 * pulse, 34);
    ctx.fill();

    drawCard(ctx, cardX, cardY, cardW, cardH, {
      radius: 26,
      fill: COLORS.card,
      border: COLORS.indigo,
      borderWidth: 2.5,
      elevation: 1.3,
      accentGlow: true,
    });

    drawPill(ctx, nodeX, cardY + 34, "FEB 2026 · PRIVATE", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 14,
      dotColor: COLORS.emerald,
      align: "center",
    });

    ctx.font = fontSpec(800, 62, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("$159B", nodeX, cardY + 104);

    // Output socket dot on right edge of $159B card
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(cardX + cardW, cy, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(cardX + cardW, cy, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

function drawBranchPath(ctx, x0, y0, splitX, targetY, endX) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.bezierCurveTo(
    x0 + (splitX - x0) * 0.55,
    y0,
    x0 + (splitX - x0) * 0.45,
    targetY,
    splitX + 60,
    targetY
  );
  ctx.lineTo(endX, targetY);
}

function drawFlowRail(ctx, t, x1, y1, x2, y2, progress, color) {
  if (progress <= 0.01) return;
  const ex = lerp(x1, x2, progress);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(ex, y2);
  ctx.stroke();

  if (progress > 0.85) {
    // Moving pulse dot
    const u = (t * 1.1) % 1;
    const px = lerp(x1 + 6, x2 - 6, u);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(px, y1, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
