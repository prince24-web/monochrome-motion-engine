// Scene 4 (~22.86s – 35.07s): Side-by-side Race Diagram (Multi-Hop Bank Wire vs Single-Hop Bridge)
// -> Visa/Mastercard rail-disruption shield -> Fast indigo rail curves smoothly into Chat-Prompt UI (for sec13)
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutBack,
  prog,
} from "/shared/ease.js";
import {
  drawCard,
  drawPill,
  drawCheckmark,
  drawBankIcon,
  drawSourceTag,
} from "/shared/ui.js";
import {
  drawBridgeMark,
  drawBezierRail,
  drawShieldIcon,
  drawCardNetworkBadge,
  drawChatPromptCard,
} from "../helpers.js";

export function renderWireVsBridge(ctx, t, env, tm) {
  const { width: w, height: h } = env;

  const pEnter = prog(t, tm.s4Start, 0.65, easeOutCubic);
  const pWireCrawl = prog(t, tm.wTraditional + 0.15, 3.8, (x) => clamp(x)); // Slow crawl across hops
  const pDays = prog(t, tm.wDays - 0.12, 0.5, easeOutBack);
  const pFees = prog(t, tm.wLose - 0.12, 0.65, easeOutBack);

  const pBridgeLane = prog(t, tm.wOwning - 0.15, 0.55, easeOutCubic);
  const pBridgeRocket = prog(t, tm.wBridge2 + 0.05, 0.95, easeOutCubic); // Fast single-hop zip
  const pMinutes = prog(t, tm.wMinutes - 0.1, 0.5, easeOutBack);
  const pMinimal = prog(t, tm.wMinimal - 0.05, 0.5, easeOutBack);

  const pProtect = prog(t, tm.wProtecting - 0.1, 0.72, easeOutCubic);
  const pVisaHighlight = prog(t, tm.wVisa - 0.15, 0.45, easeOutCubic);

  // Closing Handoff to sec13: rail curves smoothly into Chat-Prompt interface
  const pHandoff = prog(t, tm.tHandoff, tm.dur - tm.tHandoff - 0.05, easeInOutCubic);

  if (pEnter <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = clamp(pEnter);

  // ── Header Title (fades gently during final handoff) ────────────────────
  const headerAlpha = 1 - clamp(pHandoff * 1.45);
  if (headerAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = headerAlpha;
    drawPill(ctx, 116, 108, "CROSS-BORDER PAYMENT RACE", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
      dotColor: COLORS.indigo,
    });
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 20, env);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("Traditional Wire  vs  Bridge Stablecoin", w - 116, 108);
    ctx.restore();
  }

  // ── LANE 1 (TOP): Traditional International Bank Wire ───────────────────
  // Shifts slightly up & fades out cleanly during handoff
  const lane1Alpha = 1 - clamp(pHandoff * 1.6);
  const lane1Y = lerp(154, 134, pProtect) - lerp(0, 120, pHandoff);
  const laneX = 116;
  const laneW = w - 232; // 1688px
  const laneH = 264;

  if (lane1Alpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = lane1Alpha * lerp(1, 0.62, pProtect);
    drawCard(ctx, laneX, lane1Y, laneW, laneH, {
      radius: 26,
      fill: "#FFFFFF",
      border: pFees > 0.2 ? COLORS.crimsonBorder : COLORS.border,
      borderWidth: 2,
      elevation: 1.0,
    });

    // Lane 1 header row
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 26, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Traditional International Bank Wire", laneX + 36, lane1Y + 42);

    // Right status pills: 3–5 DAYS + -3.5% FX MARKUPS
    if (pDays > 0.01) {
      const dayNum = Math.min(5, Math.max(1, Math.round(lerp(1, 5, pWireCrawl))));
      const dayLabel = pWireCrawl > 0.72 ? "3–5 DAYS" : `DAY ${dayNum}...`;
      drawPill(ctx, laneX + laneW - 36, lane1Y + 42, dayLabel, env, {
        align: "right",
        bg: COLORS.crimsonSoft,
        fg: COLORS.crimson,
        border: COLORS.crimsonBorder,
        fontSize: 17,
        padX: 18,
        padY: 8,
      });
    }

    if (pFees > 0.01) {
      drawPill(ctx, laneX + laneW - 216, lane1Y + 42, "−3.5% FX MARKUPS", env, {
        align: "right",
        bg: COLORS.crimson,
        fg: "#FFFFFF",
        border: null,
        fontSize: 16,
        padX: 18,
        padY: 8,
      });
    }

    // 5-Hop Multi-Bank Track
    const hops = [
      { label: "Origin Bank", fee: null },
      { label: "Intermediary", fee: "−1.2%" },
      { label: "SWIFT Hub", fee: "−1.0%" },
      { label: "Correspondent", fee: "−1.3%" },
      { label: "Dest. Bank", fee: null },
    ];
    const trackY = lane1Y + 152;
    const startX = laneX + 112;
    const endX = laneX + laneW - 112;

    // Dashed sluggish wire line
    ctx.strokeStyle = COLORS.borderStrong;
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(startX, trackY);
    ctx.lineTo(endX, trackY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Active crimson progress segment (crawls slowly, only gets ~68% done!)
    const crawledX = lerp(startX, endX, pWireCrawl * 0.74);
    ctx.strokeStyle = COLORS.crimson;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(startX, trackY);
    ctx.lineTo(crawledX, trackY);
    ctx.stroke();

    // Draw 5 bank hop nodes
    for (let i = 0; i < hops.length; i++) {
      const hx = lerp(startX, endX, i / (hops.length - 1));
      const reached = crawledX >= hx - 6;

      ctx.fillStyle = reached ? COLORS.crimsonSoft : COLORS.bgSubtle;
      ctx.beginPath();
      ctx.arc(hx, trackY, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = reached ? COLORS.crimson : COLORS.borderStrong;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      drawBankIcon(ctx, hx, trackY, 26, reached ? COLORS.crimson : COLORS.slate);

      ctx.fillStyle = reached ? COLORS.ink : COLORS.slate;
      ctx.font = fontSpec(700, 17, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(hops[i].label, hx, trackY + 56);

      // Crimson FX fee bleed chip above intermediary hops
      if (hops[i].fee && pFees > 0.05 && reached) {
        const lift = lerp(10, 0, clamp(pFees));
        ctx.save();
        ctx.globalAlpha = clamp(pFees);
        drawPill(ctx, hx, trackY - 52 - lift, hops[i].fee, env, {
          align: "center",
          bg: COLORS.crimsonSoft,
          fg: COLORS.crimson,
          border: COLORS.crimsonBorder,
          fontSize: 14,
          padX: 12,
          padY: 5,
        });
        ctx.restore();
      }
    }

    // Sluggish crawling wire packet with warning pulse
    ctx.fillStyle = COLORS.crimson;
    ctx.beginPath();
    ctx.arc(crawledX, trackY, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.restore();
  }

  // ── LANE 2 (MIDDLE): Bridge Single-Hop Stablecoin Rail ──────────────────
  // During handoff (pHandoff 0->1), this lane's card fades while its fast electric-indigo rail
  // stays alive and curves smoothly into the Chat-Prompt Interface!
  const lane2Y = lerp(458, 434, pProtect);
  const lane2CardAlpha = clamp(pBridgeLane) * (1 - clamp(pHandoff * 1.45));
  const track2Y = lane2Y + 138;
  const start2X = laneX + 112;
  const end2X = laneX + laneW - 112;

  if (lane2CardAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = lane2CardAlpha;
    drawCard(ctx, laneX, lane2Y, laneW, laneH, {
      radius: 26,
      fill: "#FFFFFF",
      border: COLORS.indigo,
      borderWidth: 2.5,
      elevation: 1.35,
      accentGlow: true,
    });

    // Lane 2 header row
    drawBridgeMark(ctx, laneX + 52, lane2Y + 42, 34, COLORS.indigo);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 26, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Bridge Stablecoin Transfer", laneX + 82, lane2Y + 42);

    // Emerald winner pills: MINUTES + MINIMAL COST
    if (pMinutes > 0.01) {
      drawPill(ctx, laneX + laneW - 36, lane2Y + 42, "MINUTES", env, {
        align: "right",
        bg: COLORS.emerald,
        fg: "#FFFFFF",
        border: null,
        fontSize: 17,
        padX: 20,
        padY: 8,
      });
    }
    if (pMinimal > 0.01) {
      drawPill(ctx, laneX + laneW - 186, lane2Y + 42, "MINIMAL COST (<0.1%)", env, {
        align: "right",
        bg: COLORS.emeraldSoft,
        fg: COLORS.emerald,
        border: COLORS.emeraldBorder,
        fontSize: 16,
        padX: 18,
        padY: 8,
      });
    }

    // Origin & Destination single-hop nodes
    const drawEndpoint = (ex, title, sub, isDone) => {
      ctx.fillStyle = isDone ? COLORS.emeraldSoft : COLORS.indigoSoft;
      ctx.beginPath();
      ctx.arc(ex, track2Y, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isDone ? COLORS.emerald : COLORS.indigo;
      ctx.lineWidth = 3;
      ctx.stroke();

      if (isDone) {
        drawCheckmark(ctx, ex, track2Y, 22, clamp((pBridgeRocket - 0.78) / 0.22));
      } else {
        ctx.fillStyle = COLORS.indigo;
        ctx.font = fontSpec(800, 26, env);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("$", ex, track2Y + 1);
      }

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(700, 18, env);
      ctx.textAlign = "center";
      ctx.fillText(title, ex, track2Y + 56);
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(600, 14, env);
      ctx.fillText(sub, ex, track2Y + 78);
    };

    drawEndpoint(start2X, "US Dollars", "Origin", false);
    drawEndpoint(end2X, "Global Recipient", "Direct Settlement", pBridgeRocket > 0.85);

    // Center Bridge hub pill riding the direct rail
    const mid2X = (start2X + end2X) / 2;
    drawPill(ctx, mid2X, track2Y - 46, "SINGLE-HOP DIRECT RAIL", env, {
      align: "center",
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 15,
      padX: 18,
      padY: 6,
      dotColor: COLORS.indigo,
    });

    ctx.restore();
  }

  // ── Persistent Fast Electric-Indigo Stablecoin Rail (Morphs into Chat UI!) ──
  if (pBridgeLane > 0.02) {
    // At pHandoff=0: straight direct rail from start2X..end2X at y=track2Y
    // At pHandoff=1: sweeps smoothly from left edge (-30, 560) curving right into the Chat-Prompt Card left edge (540, 540)
    const chatW = 940;
    const chatH = 540;
    const chatX = lerp(1980, 620, pHandoff);
    const chatY = (h - chatH) / 2;

    const rP0 = {
      x: lerp(start2X + 34, -20, pHandoff),
      y: lerp(track2Y, 640, pHandoff),
    };
    const rP1 = {
      x: lerp(start2X + 420, 220, pHandoff),
      y: lerp(track2Y, 640, pHandoff),
    };
    const rP2 = {
      x: lerp(end2X - 420, 360, pHandoff),
      y: lerp(track2Y, chatY + chatH * 0.5, pHandoff),
    };
    const rP3 = {
      x: lerp(end2X - 34, chatX + 4, pHandoff),
      y: lerp(track2Y, chatY + chatH * 0.5, pHandoff),
    };

    const railPulses = pBridgeRocket > 0.02
      ? [
          pBridgeRocket < 0.99 ? pBridgeRocket : (t * 0.72) % 1,
          (t * 0.72 + 0.5) % 1,
        ]
      : [];

    drawBezierRail(ctx, rP0, rP1, rP2, rP3, {
      drawP: pHandoff > 0.01 ? 1 : clamp(pBridgeRocket * 1.15),
      color: COLORS.indigo,
      width: lerp(6, 7, pHandoff),
      glow: true,
      pulses: railPulses,
      pulseRadius: 6,
      alpha: clamp(pBridgeLane),
    });

    // Subtle origin label cleanly above the left rail during handoff
    if (pHandoff > 0.35) {
      const hLblA = clamp((pHandoff - 0.35) / 0.45);
      ctx.save();
      ctx.globalAlpha = hLblA;
      drawPill(ctx, 116, 548, "STABLECOIN RAIL · ACTIVE", env, {
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 15,
        dotColor: COLORS.emerald,
      });
      ctx.restore();
    }

    // ── Chat-Prompt Interface Card (Handoff to sec13) ─────────────────────
    if (pHandoff > 0.05) {
      drawChatPromptCard(ctx, chatX, chatY, chatW, chatH, t, env, pHandoff);

      // Glowing indigo socket dot where rail connects into the chat card
      ctx.save();
      ctx.globalAlpha = clamp(pHandoff);
      ctx.fillStyle = COLORS.indigo;
      ctx.beginPath();
      ctx.arc(chatX, chatY + chatH * 0.5, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }
  }

  // ── BOTTOM MOAT BAR: Visa / Mastercard Disruption Shield ────────────────
  const moatAlpha = clamp(pProtect) * (1 - clamp(pHandoff * 1.7));
  if (moatAlpha > 0.02) {
    const moatY = lerp(804, 738, pProtect) + lerp(0, 120, pHandoff);
    const moatH = 192;

    ctx.save();
    ctx.globalAlpha = moatAlpha;
    drawCard(ctx, laneX, moatY, laneW, moatH, {
      radius: 26,
      fill: "#FFFFFF",
      border: COLORS.indigoBorder,
      borderWidth: 2,
      elevation: 1.0,
    });

    // Left: Legacy Card Networks (Visa & Mastercard) with volume-shift risk
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(700, 16, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("LEGACY CARD NETWORKS", laneX + 38, moatY + 42);

    drawCardNetworkBadge(ctx, laneX + 38, moatY + 72, 136, 62, "visa", env, pVisaHighlight > 0.3);
    drawCardNetworkBadge(ctx, laneX + 190, moatY + 72, 186, 62, "mastercard", env, pVisaHighlight > 0.3);

    // Volume shift arrow from Card Networks -> Stripe Owned Rail
    const arrStartX = laneX + 412;
    const arrEndX = laneX + 740;
    const arrY = moatY + 103;
    ctx.strokeStyle = pVisaHighlight > 0.2 ? COLORS.indigo : COLORS.borderStrong;
    ctx.lineWidth = 3.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(arrStartX, arrY);
    ctx.lineTo(arrEndX, arrY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Arrowhead
    ctx.fillStyle = pVisaHighlight > 0.2 ? COLORS.indigo : COLORS.borderStrong;
    ctx.beginPath();
    ctx.moveTo(arrEndX + 10, arrY);
    ctx.lineTo(arrEndX - 6, arrY - 8);
    ctx.lineTo(arrEndX - 6, arrY + 8);
    ctx.closePath();
    ctx.fill();

    drawPill(ctx, (arrStartX + arrEndX) / 2, arrY - 32, "IF VOLUME SHIFTS TO STABLECOINS", env, {
      align: "center",
      bg: COLORS.bgSubtle,
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 13,
      padX: 14,
      padY: 5,
    });

    // Right: Stripe Strategic Hedge / Shield Card
    const shieldBoxX = laneX + 776;
    const shieldBoxW = laneW - 814;
    drawCard(ctx, shieldBoxX, moatY + 28, shieldBoxW, moatH - 56, {
      radius: 20,
      fill: COLORS.indigoSoft,
      border: COLORS.indigo,
      borderWidth: 2,
      elevation: 0.6,
      accentGlow: true,
    });

    drawShieldIcon(ctx, shieldBoxX + 58, moatY + moatH / 2, 54, COLORS.indigo, "#FFFFFF");
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 26, env);
    ctx.textAlign = "left";
    ctx.fillText("Stripe Owns the Next Rail", shieldBoxX + 106, moatY + moatH / 2 - 14);
    ctx.fillStyle = COLORS.indigo;
    ctx.font = fontSpec(700, 17, env);
    ctx.fillText("Hedged against card-network disruption", shieldBoxX + 106, moatY + moatH / 2 + 18);

    drawPill(ctx, shieldBoxX + shieldBoxW - 28, moatY + moatH / 2, "PROTECTED", env, {
      align: "right",
      bg: COLORS.emerald,
      fg: "#FFFFFF",
      border: null,
      fontSize: 15,
      padX: 16,
      padY: 7,
    });

    ctx.restore();
  }

  if (headerAlpha > 0.05) {
    drawSourceTag(ctx, w, h, "Source: Stripe / Bridge, 2025", env, headerAlpha);
  }

  ctx.restore();
}
