// Scene 3 (29.20s - 45.14s): 16-Year Strategy Contrast -> Checkout Confirmation Pulse into Calm 4-Rail Overview (handoff to sec14)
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
  drawPayPalMark,
  drawBankIcon,
  drawAIIcon,
  drawBagIcon,
} from "/shared/ui.js";
import {
  drawAnimatedRail,
  drawPadlockIcon,
  drawPulseRings,
} from "../helpers.js";

export function renderScene3(ctx, t, env, state) {
  const { width: W, height: H } = env;
  const { marks } = state;

  const enterP = prog(t, marks.s3Start - 0.15, 0.65, easeOutCubic);
  if (enterP <= 0.001) return;

  // Final handoff transformation: checkout confirmation pulse radiates outward into calm architectural overview of all Stripe rails
  // Starts right as "switching away became too costly" finishes (43.25s -> 45.14s)
  const overviewP = prog(t, marks.wSwitching - 0.15, 1.25, easeInOutCubic);

  ctx.save();
  ctx.globalAlpha = enterP;

  // ---------------------------------------------------------------
  // PART A: 16-YEAR STRATEGY CONTRAST (29.2s -> 43.8s, fades cleanly into overview)
  // ---------------------------------------------------------------
  const compareAlpha = 1 - prog(t, marks.wSwitching - 0.1, 0.75, easeInOutCubic);
  if (compareAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = enterP * compareAlpha;

    // Top Header: 16-year ruler (2010 — 2026)
    const rulerP = prog(t, marks.wSixteen - 0.1, 0.8, easeOutCubic);
    drawPill(ctx, 96, 102, "16 YEARS  ·  A DIFFERENT STRATEGY", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
      padX: 18,
      padY: 9,
      dotColor: COLORS.indigo,
    });

    // Horizontal 2010 -> 2026 timeline ruler on top right
    const rx1 = 620;
    const rx2 = W - 96;
    const ry = 102;
    ctx.strokeStyle = COLORS.borderStrong;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rx1, ry);
    ctx.lineTo(lerp(rx1, rx2, rulerP), ry);
    ctx.stroke();

    // Ticks for 16 years
    const ticks = 16;
    for (let i = 0; i <= ticks; i++) {
      const f = i / ticks;
      if (f > rulerP) break;
      const tx = lerp(rx1, rx2, f);
      const major = i === 0 || i === ticks || i % 4 === 0;
      ctx.strokeStyle = major ? COLORS.indigo : COLORS.borderStrong;
      ctx.lineWidth = major ? 2.2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(tx, ry - (major ? 9 : 5));
      ctx.lineTo(tx, ry + (major ? 9 : 5));
      ctx.stroke();
    }

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(700, 16, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("2010", rx1, ry + 14);
    if (rulerP > 0.9) {
      ctx.fillStyle = COLORS.indigo;
      ctx.textAlign = "right";
      ctx.fillText("2026", rx2, ry + 14);
    }

    // 3 Strategy Columns: PayPal | Traditional Banks | Stripe
    const colY = 186;
    const colH = 740;
    const gap = 36;
    const colW = (W - 192 - gap * 2) / 3; // 552px each
    const col1X = 96;
    const col2X = col1X + colW + gap;
    const col3X = col2X + colW + gap;

    // Architectural blueprint skeletons visible immediately at Scene 3 start (29.6s -> 39.5s)
    // so there is zero empty canvas during "Over sixteen years, Stripe followed a different strategy..."
    const skeletonP = prog(t, marks.s3Start, 0.55, easeOutCubic);
    const colSpecs = [
      { x: col1X, num: "01", label: "CONSUMER WALLET", revealAt: marks.wPayPal - 0.15 },
      { x: col2X, num: "02", label: "LEGACY BANKS", revealAt: marks.wBanks - 0.2 },
      { x: col3X, num: "03", label: "STRIPE STRATEGY", revealAt: marks.wStripeStrat - 0.15 },
    ];
    for (let i = 0; i < colSpecs.length; i++) {
      const cs = colSpecs[i];
      const revealed = prog(t, cs.revealAt, 0.35, easeOutCubic);
      if (revealed >= 0.98) continue;
      ctx.save();
      ctx.globalAlpha *= skeletonP * (1 - revealed) * 0.78;
      ctx.setLineDash([8, 8]);
      roundRectPath(ctx, cs.x, colY, colW, colH, 24);
      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.fill();
      ctx.strokeStyle = i === 2 ? COLORS.indigoBorder : COLORS.borderStrong;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = i === 2 ? COLORS.indigo : COLORS.slateLight;
      ctx.font = fontSpec(800, 44, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(cs.num, cs.x + colW / 2, colY + colH / 2 - 22);

      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(700, 15, env);
      ctx.fillText(cs.label, cs.x + colW / 2, colY + colH / 2 + 24);
      ctx.restore();
    }

    // Center-top floating 16-Year Strategy Hero Badge during intro beat (29.8s -> 33.7s)
    const heroIntroIn = prog(t, marks.wSixteen - 0.1, 0.5, easeOutBack);
    const heroIntroOut = prog(t, marks.wPayPal - 0.35, 0.45, easeInOutCubic);
    const heroIntroA = clamp(heroIntroIn) * (1 - heroIntroOut);
    if (heroIntroA > 0.01) {
      const hw = 520;
      const hh = 220;
      const hx = (W - hw) / 2;
      const hy = colY + (colH - hh) / 2;
      const yearsCount = Math.round(lerp(1, 16, prog(t, marks.wSixteen - 0.05, 0.9, easeOutQuart)));
      ctx.save();
      ctx.globalAlpha *= heroIntroA;
      drawCard(ctx, hx, hy, hw, hh, {
        radius: 26,
        fill: COLORS.card,
        border: COLORS.indigo,
        borderWidth: 2,
        elevation: 1.35,
        accentGlow: true,
      });
      ctx.fillStyle = COLORS.indigo;
      ctx.font = fontSpec(800, 76, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${yearsCount} Years`, W / 2, hy + 88);

      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(600, 21, env);
      ctx.fillText("2010 — 2026  ·  Different Strategy", W / 2, hy + 158);
      ctx.restore();
    }

    // --- Column 1: PayPal (33.79s) ---
    const ppP = prog(t, marks.wPayPal - 0.15, 0.55, easeOutBack);
    if (ppP > 0.01) {
      ctx.save();
      ctx.globalAlpha *= clamp(ppP);
      ctx.translate(0, (1 - clamp(ppP)) * 24);

      drawCard(ctx, col1X, colY, colW, colH, {
        radius: 24,
        fill: COLORS.card,
        border: COLORS.border,
        borderWidth: 1.5,
        elevation: 0.75,
      });

      drawPayPalMark(ctx, col1X + 54, colY + 60, 44);
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 32, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("PayPal", col1X + 90, colY + 60);

      drawPill(ctx, col1X + 36, colY + 132, "CONSUMER WALLET", env, {
        bg: COLORS.amberSoft,
        fg: "#B45309",
        border: "rgba(245, 158, 11, 0.35)",
        fontSize: 15,
        padX: 16,
        padY: 7,
      });

      // Loud yellow PayPal consumer checkout card mockup
      const mockX = col1X + 36;
      const mockY = colY + 190;
      const mockW = colW - 72;
      drawCard(ctx, mockX, mockY, mockW, 250, {
        radius: 18,
        fill: COLORS.bg,
        border: COLORS.border,
        borderWidth: 1.25,
        elevation: 0,
      });

      // Yellow PayPal wallet button
      roundRectPath(ctx, mockX + 34, mockY + 66, mockW - 68, 72, 36);
      ctx.fillStyle = COLORS.paypalYellow;
      ctx.fill();
      ctx.fillStyle = COLORS.paypalNavy;
      ctx.font = fontSpec(800, 26, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Pay with PayPal", mockX + mockW / 2, mockY + 102);

      // Visible consumer redirect tag
      roundRectPath(ctx, mockX + 76, mockY + 168, mockW - 152, 42, 10);
      ctx.fillStyle = COLORS.crimsonSoft;
      ctx.fill();
      ctx.fillStyle = COLORS.crimson;
      ctx.font = fontSpec(700, 15, env);
      ctx.fillText("VISIBLE TO BUYERS", mockX + mockW / 2, mockY + 189);

      // Bottom summary metric
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(600, 20, env);
      ctx.textAlign = "left";
      ctx.fillText("Focus: Front-end consumer brand", col1X + 36, colY + 516);
      ctx.fillStyle = COLORS.slateLight;
      ctx.font = fontSpec(500, 17, env);
      ctx.fillText("Competes with merchant checkout UX", col1X + 36, colY + 554);

      ctx.restore();
    }

    // --- Column 2: Traditional Banks (35.80s) ---
    const bankP = prog(t, marks.wBanks - 0.2, 0.55, easeOutBack);
    if (bankP > 0.01) {
      ctx.save();
      ctx.globalAlpha *= clamp(bankP);
      ctx.translate(0, (1 - clamp(bankP)) * 24);

      drawCard(ctx, col2X, colY, colW, colH, {
        radius: 24,
        fill: COLORS.card,
        border: COLORS.border,
        borderWidth: 1.5,
        elevation: 0.75,
      });

      drawBankIcon(ctx, col2X + 54, colY + 60, 42, COLORS.slate);
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 32, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Traditional Banks", col2X + 90, colY + 60);

      drawPill(ctx, col2X + 36, colY + 132, "LEGACY GATEKEEPERS", env, {
        bg: COLORS.crimsonSoft,
        fg: COLORS.crimson,
        border: COLORS.crimsonBorder,
        fontSize: 15,
        padX: 16,
        padY: 7,
      });

      // Paperwork & Compliance Barrier visual
      const mockX = col2X + 36;
      const mockY = colY + 190;
      const mockW = colW - 72;
      drawCard(ctx, mockX, mockY, mockW, 250, {
        radius: 18,
        fill: COLORS.bg,
        border: COLORS.border,
        borderWidth: 1.25,
        elevation: 0,
      });

      // Stacked paperwork sheets
      for (let s = 2; s >= 0; s--) {
        const sx = mockX + 64 + s * 14;
        const sy = mockY + 34 + s * 10;
        drawCard(ctx, sx, sy, 140, 152, {
          radius: 10,
          fill: "#FFFFFF",
          border: COLORS.borderStrong,
          borderWidth: 1.25,
          elevation: 0.25,
        });
        ctx.fillStyle = COLORS.borderStrong;
        for (let ln = 0; ln < 5; ln++) {
          ctx.fillRect(sx + 18, sy + 26 + ln * 22, ln === 4 ? 64 : 102, 6);
        }
      }

      // Crimson compliance padlock barrier badge
      const compP = prog(t, marks.wCompliance - 0.1, 0.45, easeOutBack);
      if (compP > 0.01) {
        ctx.save();
        ctx.globalAlpha *= clamp(compP);
        drawCard(ctx, mockX + 244, mockY + 52, 198, 146, {
          radius: 16,
          fill: COLORS.crimsonSoft,
          border: COLORS.crimsonBorder,
          borderWidth: 1.6,
          elevation: 0.4,
        });
        drawPadlockIcon(ctx, mockX + 343, mockY + 104, 24, COLORS.crimson);
        ctx.fillStyle = COLORS.crimson;
        ctx.font = fontSpec(700, 15, env);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("COMPLIANCE WALL", mockX + 343, mockY + 158);
        ctx.restore();
      }

      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(600, 20, env);
      ctx.textAlign = "left";
      ctx.fillText("Focus: Paperwork & old fees", col2X + 36, colY + 516);
      ctx.fillStyle = COLORS.slateLight;
      ctx.font = fontSpec(500, 17, env);
      ctx.fillText("Weeks of underwriting & rigid moats", col2X + 36, colY + 554);

      ctx.restore();
    }

    // --- Column 3: Stripe Hero Strategy (39.44s) ---
    const strP = prog(t, marks.wStripeStrat - 0.15, 0.6, easeOutBack);
    if (strP > 0.01) {
      ctx.save();
      ctx.globalAlpha *= clamp(strP);
      ctx.translate(0, (1 - clamp(strP)) * 26);

      drawCard(ctx, col3X, colY, colW, colH, {
        radius: 24,
        fill: COLORS.card,
        border: COLORS.indigo,
        borderWidth: 2.2,
        elevation: 1.35,
        accentGlow: true,
      });

      // Top electric-indigo accent bar
      ctx.save();
      roundRectPath(ctx, col3X, colY, colW, colH, 24);
      ctx.clip();
      ctx.fillStyle = COLORS.indigo;
      ctx.fillRect(col3X, colY, colW, 8);
      ctx.restore();

      drawStripeWordmark(ctx, col3X + 94, colY + 62, 42, env, COLORS.indigo);

      drawPill(ctx, col3X + 36, colY + 132, "INFRASTRUCTURE MOAT", env, {
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 15,
        padX: 16,
        padY: 7,
        dotColor: COLORS.emerald,
      });

      // 3 Stacked Pillars landing on the exact words:
      // 1. Won over developers (39.74s)
      // 2. Stayed invisible to buyers (40.99s)
      // 3. Stacked software tools (42.11s)
      const pillars = [
        {
          at: marks.wDevelopers - 0.1,
          badge: "</>",
          badgeBg: COLORS.ink,
          badgeFg: "#FFFFFF",
          title: "Won Over Developers",
          sub: "7 lines of clean API code",
        },
        {
          at: marks.wInvisible - 0.1,
          badge: "✓",
          badgeBg: COLORS.emeraldSoft,
          badgeFg: COLORS.emerald,
          title: "Invisible to Buyers",
          sub: "Native merchant-owned checkout",
        },
        {
          at: marks.wStacked - 0.1,
          badge: "STACK",
          badgeBg: COLORS.indigoSoft,
          badgeFg: COLORS.indigo,
          title: "Stacked Software Tools",
          sub: "Connect · Billing · Radar · Bridge · ACP",
        },
      ];

      const pX = col3X + 36;
      const pW = colW - 72;
      const pH = 122;
      for (let i = 0; i < pillars.length; i++) {
        const pl = pillars[i];
        const pp = prog(t, pl.at, 0.45, easeOutCubic);
        if (pp <= 0.01) continue;
        const py = colY + 190 + i * (pH + 18);

        ctx.save();
        ctx.globalAlpha *= pp;
        ctx.translate(0, (1 - pp) * 16);

        drawCard(ctx, pX, py, pW, pH, {
          radius: 16,
          fill: i === 2 ? COLORS.indigoSoft : COLORS.bg,
          border: i === 2 ? COLORS.indigoBorder : COLORS.border,
          borderWidth: 1.4,
          elevation: 0.25,
        });

        // Left icon badge
        roundRectPath(ctx, pX + 20, py + 28, 66, 66, 14);
        ctx.fillStyle = pl.badgeBg;
        ctx.fill();
        ctx.fillStyle = pl.badgeFg;
        ctx.font = fontSpec(800, i === 2 ? 14 : 24, env);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(pl.badge, pX + 53, py + 61);

        // Text
        ctx.fillStyle = COLORS.ink;
        ctx.font = fontSpec(800, 22, env);
        ctx.textAlign = "left";
        ctx.fillText(pl.title, pX + 106, py + 46);

        ctx.fillStyle = COLORS.slate;
        ctx.font = fontSpec(500, 16, env);
        ctx.fillText(pl.sub, pX + 106, py + 78);

        ctx.restore();
      }

      // Switching-cost lock footer (43.35s)
      const lockP = prog(t, marks.wSwitching - 0.15, 0.45, easeOutBack);
      if (lockP > 0.01) {
        const ly = colY + 620;
        ctx.save();
        ctx.globalAlpha *= clamp(lockP);
        roundRectPath(ctx, pX, ly, pW, 74, 16);
        ctx.fillStyle = COLORS.indigo;
        ctx.fill();
        drawPadlockIcon(ctx, pX + 44, ly + 37, 17, "#FFFFFF");
        ctx.fillStyle = "#FFFFFF";
        ctx.font = fontSpec(700, 20, env);
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("Switching Away = Too Costly", pX + 76, ly + 38);
        ctx.restore();
      }

      ctx.restore();
    }

    ctx.restore();
  }

  // ---------------------------------------------------------------
  // PART B: HANDOFF ENDING (43.2s -> 45.14s)
  // Checkout confirmation pulse radiates outward into a calm architectural overview of all Stripe rails (for sec14)
  // ---------------------------------------------------------------
  if (overviewP > 0.01) {
    ctx.save();
    ctx.globalAlpha = overviewP;

    const cx = W / 2;
    const cy = H / 2 + 12;

    // Radiating calm checkout confirmation pulse rings (continuously alive at t=45.14s!)
    drawPulseRings(ctx, cx, cy, 110, 560, t - marks.wSwitching, "91, 75, 255", 3);
    drawPulseRings(ctx, cx, cy, 90, 420, t - marks.wSwitching + 0.4, "16, 185, 129", 2);

    // 4 Symmetrical Stripe Rail Nodes around the central Stripe core
    const rails = [
      {
        x: cx - 540,
        y: cy - 235,
        tag: "RAIL 01",
        title: "Software Suite",
        sub: "Connect · Billing · Radar · Tax",
        accent: COLORS.indigo,
      },
      {
        x: cx + 540,
        y: cy - 235,
        tag: "RAIL 02",
        title: "Marketplaces",
        sub: "Shopify · Etsy · Global Platforms",
        accent: COLORS.emerald,
      },
      {
        x: cx - 540,
        y: cy + 235,
        tag: "RAIL 03",
        title: "Stablecoins",
        sub: "Bridge · Instant Cross-Border",
        accent: COLORS.indigo,
      },
      {
        x: cx + 540,
        y: cy + 235,
        tag: "RAIL 04",
        title: "AI Agents",
        sub: "ACP · ChatGPT Instant Checkout",
        accent: COLORS.emerald,
      },
    ];

    const nodeW = 360;
    const nodeH = 136;

    // Draw connecting architectural rails from center core outward to all 4 rail cards
    for (let i = 0; i < rails.length; i++) {
      const r = rails[i];
      const railProg = clamp((overviewP - 0.12 - i * 0.06) / 0.55);
      const midX = lerp(cx, r.x, 0.5);
      drawAnimatedRail(
        ctx,
        { x: cx, y: cy },
        { x: midX, y: cy },
        { x: midX, y: r.y },
        { x: r.x, y: r.y },
        railProg,
        {
          color: r.accent,
          width: 3,
          alpha: 0.85,
          packets: 2,
          t: t + i * 0.25,
          packetSpeed: 0.55,
          packetRadius: 4.5,
        },
      );
    }

    // Draw the 4 Rail Cards
    for (let i = 0; i < rails.length; i++) {
      const r = rails[i];
      const cardP = clamp((overviewP - 0.22 - i * 0.06) / 0.5);
      if (cardP <= 0.01) continue;
      const nx = r.x - nodeW / 2;
      const ny = r.y - nodeH / 2;

      ctx.save();
      ctx.globalAlpha = cardP * overviewP;
      const s = 0.92 + 0.08 * easeOutCubic(cardP);
      ctx.translate(r.x, r.y);
      ctx.scale(s, s);
      ctx.translate(-r.x, -r.y);

      drawCard(ctx, nx, ny, nodeW, nodeH, {
        radius: 20,
        fill: COLORS.card,
        border: r.accent === COLORS.indigo ? COLORS.indigoBorder : COLORS.emeraldBorder,
        borderWidth: 1.6,
        elevation: 0.9,
      });

      drawPill(ctx, nx + 24, ny + 32, r.tag, env, {
        bg: r.accent === COLORS.indigo ? COLORS.indigoSoft : COLORS.emeraldSoft,
        fg: r.accent,
        border: null,
        fontSize: 13,
        padX: 12,
        padY: 5,
      });

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 26, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(r.title, nx + 24, ny + 74);

      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 16, env);
      ctx.fillText(r.sub, nx + 24, ny + 106);

      ctx.restore();
    }

    // Central Stripe Core Hub Card with live checkout confirmation pulse
    const coreW = 300;
    const coreH = 166;
    const coreScale = 0.88 + 0.12 * easeOutQuart(overviewP);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(coreScale, coreScale);

    drawCard(ctx, -coreW / 2, -coreH / 2, coreW, coreH, {
      radius: 28,
      fill: COLORS.indigo,
      border: "#4335E0",
      borderWidth: 2,
      elevation: 1.5,
      accentGlow: true,
    });

    drawStripeWordmark(ctx, 0, -18, 56, env, "#FFFFFF");

    // Emerald confirmed pill inside core
    const checkP = clamp((overviewP - 0.25) / 0.55);
    drawCheckmark(ctx, -78, 40, 14, checkP, {
      bg: COLORS.emerald,
      stroke: "#FFFFFF",
      ringGlow: false,
    });
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.font = fontSpec(600, 16, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("ALL RAILS ACTIVE", -54, 41);

    ctx.restore();

    // Top subtle architectural overview eyebrow
    drawPill(ctx, cx, 98, "STRIPE  ·  UNIFIED INTERNET PAYMENT RAILS", env, {
      bg: COLORS.card,
      fg: COLORS.ink,
      border: COLORS.borderStrong,
      fontSize: 16,
      padX: 20,
      padY: 9,
      dotColor: COLORS.emerald,
      align: "center",
    });

    ctx.restore();
  }

  ctx.restore();
}
