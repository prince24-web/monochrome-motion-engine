// Section 11 (7:01–7:39): The Crash and the Comeback — $50B Trough to $159B & Private Liquidity
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  prog,
  wordStart,
} from "/shared/ease.js";
import {
  drawPaperCanvas,
  drawPill,
  drawSourceTag,
} from "/shared/ui.js";
import { drawValuationChart, drawResetMetrics } from "./chart.js";
import { preloadCnbcFrames, drawCnbcVideoCard, drawInvestorBadges } from "./cnbcCard.js";
import { drawLiquidityAndHandoff } from "./liquidityScene.js";

let cnbcFrames = [];

function getTiming(env) {
  return {
    // [b17] 0.17–25.55s
    instead:     wordStart(env, "b17", "Instead", 5.33),
    costStart:   wordStart(env, "b17", "strict", 6.69) - 0.35,
    volStart:    wordStart(env, "b17", "payment", 8.04),
    thirtyStart: wordStart(env, "b17", "thirty", 9.62),
    yr2024:      wordStart(env, "b17", "2024", 10.99),
    vol14Start:  wordStart(env, "b17", "1.4", 12.03),
    profStart:   wordStart(env, "b17", "full", 14.17) - 0.25,
    feb2025:     wordStart(env, "b17", "2025", 15.78) - 0.40,
    val915:      wordStart(env, "b17", "91.5", 18.04),
    feb2026:     wordStart(env, "b17", "2026", 20.06) - 0.45,
    thriveStart: wordStart(env, "b17", "Thrive", 21.35),
    coatueStart: wordStart(env, "b17", "Coatue", 22.15),
    a16zStart:   wordStart(env, "b17", "Andreessen", 22.77),
    val159:      wordStart(env, "b17", "159", 24.39),

    // [b18] 25.90–37.83s
    b18Start:    wordStart(env, "b18", "This", 25.96),
    ipoStart:    wordStart(env, "b18", "resisted", 27.77),
    prof2Start:  wordStart(env, "b18", "profitable", 29.63) - 0.35,
    shareStart:  wordStart(env, "b18", "multi-billion-dollar", 30.57),
    empStart:    wordStart(env, "b18", "employees", 32.27) - 0.20,
    liqStart:    wordStart(env, "b18", "public-company", 33.35),
    wallStStart: wordStart(env, "b18", "without", 34.40),
    wallStSlash: wordStart(env, "b18", "quarterly", 35.97),
    handoffStart: 36.45,
  };
}

export default {
  async setup(env) {
    cnbcFrames = await preloadCnbcFrames(env);
  },

  render(ctx, t, env) {
    const w = env.width || 1920;
    const h = env.height || 1080;
    const tm = getTiming(env);

    // Subtle continuous architectural paper drift
    drawPaperCanvas(ctx, w, h, {
      ox: -t * 10,
      oy: 0,
      spacing: 48,
      showCrosshairs: true,
    });

    // -------------------------------------------------------------------------
    // PART A: VALUATION COMEBACK CHART + METRICS + CNBC VIDEO (0.00s – 26.50s)
    // -------------------------------------------------------------------------
    const chartExit = prog(t, tm.b18Start - 0.15, 0.70, easeInOutCubic);
    const chartAlpha = 1 - chartExit;

    if (chartAlpha > 0.01) {
      // Phase 1: Full-width chart (0..5.8s)
      // Phase 2: Chart shifts left (w=940) so Cost Discipline + Volume cards sit on right (5.8s..15.3s)
      // Phase 3: Chart expands wide for Feb 2025 $91.5B surge (15.3s..19.3s)
      // Phase 4: Chart docks left (w=830) while CNBC John Collison video + investors fill right (19.3s..26.0s)
      const splitForMetrics = prog(t, tm.costStart - 0.35, 0.75, easeInOutCubic);
      const clearMetrics = prog(t, tm.feb2025 - 0.20, 0.65, easeInOutCubic);
      const splitForCnbc = prog(t, tm.feb2026 - 0.30, 0.75, easeInOutCubic);

      // Compute smooth chart rect
      let chartW = 1600;
      let chartX = 160;
      let chartY = 215;
      let chartH = 665;
      let compact = false;

      // Apply Beat 2/3 split
      const mAmt = splitForMetrics * (1 - clearMetrics);
      chartW = lerp(chartW, 920, mAmt);
      chartX = lerp(chartX, 130, mAmt);

      // Apply Beat 4 CNBC split
      chartW = lerp(chartW, 800, splitForCnbc);
      chartX = lerp(chartX, 128, splitForCnbc);
      chartY = lerp(chartY, 210, splitForCnbc);
      chartH = lerp(chartH, 680, splitForCnbc);
      if (mAmt > 0.4 || splitForCnbc > 0.4) compact = true;

      // Smoothly expand Y-axis max from $118B (close-up on $50B..$95B) up to $175B (for $159B peak)
      const scaleUpY = prog(t, tm.feb2026 - 0.15, 1.15, easeInOutCubic);
      const maxVal = lerp(116, 178, scaleUpY);

      // Curve progress synced to narration milestones:
      // t=0: 0.31 (crimson trough at 0.28 + small indigo upward bend already visible for sec10 seam)
      // 5.3s..11.2s: bends up smoothly from 0.31 -> 0.50 (2024)
      // 15.3s..18.5s: surges from 0.50 -> 0.74 (Feb 2025 $91.5B)
      // 19.6s..24.4s: rockets from 0.74 -> 0.96 (Feb 2026 $159B)
      let drawProgress = 0.31 + prog(t, 0, 1.2, easeOutCubic) * 0.015;
      drawProgress += prog(t, tm.instead, 5.4, easeInOutCubic) * (0.50 - 0.325);
      drawProgress += prog(t, tm.feb2025, 2.7, easeOutQuart) * (0.74 - 0.50);
      drawProgress += prog(t, tm.feb2026, 4.4, easeOutQuart) * (0.96 - 0.74);

      const skepticAlpha =
        prog(t, 0.85, 0.55, easeOutCubic) * (1 - prog(t, tm.instead - 0.15, 0.55, easeOutCubic));
      const profLineProg = prog(t, tm.profStart, 0.85, easeOutCubic);
      const show2024 = prog(t, tm.yr2024, 0.50, easeOutCubic);
      const show2025 = prog(t, tm.val915 - 0.35, 0.55, easeOutCubic);
      const show2026 = prog(t, tm.val159 - 0.35, 0.55, easeOutCubic);
      const troughGlow = 1 - prog(t, tm.instead, 1.2, easeOutCubic);

      // Top section eyebrow
      ctx.save();
      ctx.globalAlpha = chartAlpha;
      const eyebrow =
        t < tm.instead
          ? "MARCH 2023 · THE RESET"
          : t < tm.feb2025
          ? "2023–2024 · DISCIPLINE & COMPOUNDING"
          : "2025–2026 · THE $159B COMEBACK";
      drawPill(ctx, 100, 96, eyebrow, env, {
        bg: t < tm.instead ? COLORS.crimsonSoft : COLORS.indigoSoft,
        fg: t < tm.instead ? COLORS.crimson : COLORS.indigo,
        border: t < tm.instead ? COLORS.crimsonBorder : COLORS.indigoBorder,
        fontSize: 16,
        dotColor: t < tm.instead ? COLORS.crimson : COLORS.indigo,
      });
      ctx.restore();

      // Slide chart slightly left as it exits into Beat 5
      const exitOffsetX = -chartExit * 140;

      const pts = drawValuationChart(
        ctx,
        t,
        env,
        {
          rect: { x: chartX + exitOffsetX, y: chartY, w: chartW, h: chartH },
          alpha: chartAlpha,
          maxVal,
          compact,
        },
        {
          drawProgress,
          skepticAlpha,
          profLineProg,
          show2024,
          show2025,
          show2026,
          troughGlow,
        }
      );

      // Right panel during Beat 2 & Beat 3: Cost Discipline + >30% Volume & $1.4T Profitability
      const metricsAlpha = splitForMetrics * (1 - clearMetrics) * chartAlpha;
      if (metricsAlpha > 0.01) {
        drawResetMetrics(
          ctx,
          t,
          env,
          1120 + (1 - splitForMetrics) * 60 + clearMetrics * 80,
          178,
          690,
          metricsAlpha,
          tm
        );
      }

      // Right panel during Beat 4: Floating CNBC John Collison Video Card + Lead Investors
      // Note: CNBC video stays alive on right during 25.9s..34.2s until Wall Street card takes over!
      const invAlpha = splitForCnbc * chartAlpha;
      if (invAlpha > 0.01) {
        const cnbcX = 1005 + (1 - splitForCnbc) * 70 + chartExit * 120;
        const cnbcY = 156;
        const cnbcW = 815;
        const cardH = 54 + Math.round(((cnbcW - 32) * 9) / 16) + 16 + 26;

        // Investor badges directly beneath the CNBC player during Beat 4
        drawInvestorBadges(ctx, t, env, cnbcX, cnbcY + cardH + 28, cnbcW, invAlpha, tm);

        // Subtle electric-indigo connector wire from $159B peak to CNBC card
        if (show2026 > 0.15 && pts && pts.p159) {
          ctx.save();
          ctx.globalAlpha = clamp(invAlpha * show2026 * 0.55);
          ctx.strokeStyle = COLORS.indigo;
          ctx.lineWidth = 2.5;
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.moveTo(pts.p159.x + 12, pts.p159.y);
          ctx.lineTo(cnbcX - 8, cnbcY + 120);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    // -------------------------------------------------------------------------
    // PART B: PRIVATE LIQUIDITY ENGINE vs WALL STREET + TWO-RAIL HANDOFF (25.8s–38.28s)
    // -------------------------------------------------------------------------
    drawLiquidityAndHandoff(ctx, t, env, w, h, tm);

    // Persistent Floating CNBC John Collison Video Window (19.4s..34.4s):
    // Docks cleanly on the right beside the $159B chart (19.4s..26.0s), then smoothly
    // shifts into the right column beside the Private Liquidity Engine (26.0s..34.3s)
    // before yielding cleanly to the Wall Street Quarterly Earnings card at 34.4s!
    const cnbcIn = prog(t, tm.feb2026 - 0.30, 0.75, easeInOutCubic);
    const cnbcToDock = prog(t, tm.b18Start - 0.15, 0.70, easeInOutCubic);
    const cnbcOut = prog(t, tm.wallStStart - 0.25, 0.55, easeOutCubic);
    const cnbcVis = cnbcIn * (1 - cnbcOut);
    if (cnbcVis > 0.01) {
      const cnbcX = lerp(1005 + (1 - cnbcIn) * 70, 1170, cnbcToDock) + cnbcOut * 60;
      const cnbcY = lerp(156, 260, cnbcToDock);
      const cnbcW = lerp(815, 650, cnbcToDock);
      drawCnbcVideoCard(ctx, t, env, cnbcFrames, {
        x: cnbcX,
        y: cnbcY,
        w: cnbcW,
        alpha: cnbcVis,
        clipStart: tm.feb2026 - 0.25,
      });
    }

    // Subtle bottom-right source attribution
    const srcText =
      t < tm.feb2025
        ? "Source: Stripe 2024 Annual Letter (Feb 2025)"
        : t < tm.b18Start
        ? "Source: Stripe Newsroom · CNBC Interview (Feb 24, 2026)"
        : "Source: Stripe 2025 Annual Letter · Tender Offer Disclosures";
    const srcAlpha = 1 - prog(t, tm.handoffStart + 0.3, 0.5, easeOutCubic);
    drawSourceTag(ctx, w, h, srcText, env, srcAlpha);
  },

  sounds(env) {
    const tm = getTiming(env);
    return [
      { at: 1.75, sound: "tick", volume: 0.35 },
      { at: tm.instead, sound: "whoosh-soft", duration: 0.65, volume: 0.45 },
      { at: tm.costStart + 0.1, sound: "swipe-ui", duration: 0.38, volume: 0.40 },
      { at: tm.volStart + 0.2, sound: "pop-soft", volume: 0.35 },
      { at: tm.vol14Start - 0.05, sound: "blip-up", volume: 0.42 },
      { at: tm.profStart + 0.15, sound: "success", volume: 0.48 },
      { at: tm.val915 - 0.45, sound: "rise-short", duration: 0.85, volume: 0.42 },
      { at: tm.feb2026 - 0.15, sound: "swipe-ui", duration: 0.38, volume: 0.42 },
      { at: tm.thriveStart, sound: "pop-soft", volume: 0.34 },
      { at: tm.coatueStart, sound: "tick", volume: 0.34 },
      { at: tm.a16zStart, sound: "pop-soft", volume: 0.34 },
      { at: tm.val159 - 0.05, sound: "impact-soft", volume: 0.55 },
      { at: tm.ipoStart + 0.15, sound: "stamp", volume: 0.42 },
      { at: tm.empStart + 0.2, sound: "chime-soft", volume: 0.44 },
      { at: tm.handoffStart, sound: "whoosh-air", duration: 0.65, volume: 0.45 },
    ];
  },
};
