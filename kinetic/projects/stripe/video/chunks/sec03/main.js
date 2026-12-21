// Section 03 — "Banking Hell" (1:02–1:31, 29.04s)
// Theme A Light-Mode: Alabaster paper, crisp white cards, electric indigo & crimson friction
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  easeOutBack,
  prog,
  wordStart,
} from "/shared/ease.js";
import {
  drawPaperCanvas,
  drawCard,
  drawPill,
  drawBankIcon,
  roundRectPath,
} from "/shared/ui.js";
import {
  drawStageHeader,
  drawCreditCard,
  drawFolderStack,
  drawRubberStamp,
  drawFaxWaveform,
  drawContractCard,
  drawPCIPadlockCard,
  drawThirtyDayCalendar,
  drawEastCoastMap,
  drawRoutingWire,
} from "./drawings.js";

function getTiming(env) {
  const w = (q, fb, from = 0) => wordStart(env, "b03", q, fb, from);
  return {
    t2009: w("2009", 0.68),
    tAccept: w("accepting", 1.12),
    tCard: w("credit", 1.85),
    tWebsite: w("website", 2.85),
    tWeeks: w("weeks", 3.64),
    tPaperwork: w("paperwork", 4.18),
    tFounder: w("founder", 5.17),
    tMerchant: w("merchant", 6.78),
    tBank: w("traditional", 8.10),
    tSign: w("sign", 9.28),
    tFax: w("fax", 10.50),
    tFees: w("setup", 11.11),
    tConnect: w("connect", 12.15),
    tGateway: w("gateway", 14.75),
    tAuthorize: w("Authorize", 15.54),
    tEvenThen: w("Even", 16.90),
    tStrict: w("strict", 19.56),
    tCompliance: w("compliance", 20.86),
    tStartup: w("small", 22.64),
    tMonth: w("month", 24.89),
    tCharge: w("charge", 26.15),
    tTenDollars: w("ten", 27.85),
  };
}

export default {
  render(ctx, t, env) {
    const W = env.width;
    const H = env.height;
    const tm = getTiming(env);

    // Subtle paper parallax tied to scene progression
    const panX = -t * 14;
    drawPaperCanvas(ctx, W, H, { ox: panX, oy: 0, spacing: 48, showCrosshairs: true });

    // Compute active stage & ticking day count (1 -> 30 across section)
    let activeStage = 0;
    if (t >= tm.tFounder && t < tm.tSign - 0.15) activeStage = 1;
    else if (t >= tm.tSign - 0.15 && t < tm.tConnect - 0.15) activeStage = 2;
    else if (t >= tm.tConnect - 0.15 && t < tm.tEvenThen - 0.15) activeStage = 3;
    else if (t >= tm.tEvenThen - 0.15 && t < tm.tStartup - 0.15) activeStage = 4;
    else if (t >= tm.tStartup - 0.15) activeStage = 5;

    // Compute unified 1 -> 30 day counter shared by header and 30-day calendar
    let dayCount = 1;
    if (t < tm.tWeeks) dayCount = 1;
    else if (t < tm.tSign) dayCount = lerp(1, 7, prog(t, tm.tWeeks, tm.tSign - tm.tWeeks));
    else if (t < tm.tConnect) dayCount = lerp(7, 12, prog(t, tm.tSign, tm.tConnect - tm.tSign));
    else if (t < tm.tEvenThen) dayCount = lerp(12, 16, prog(t, tm.tConnect, tm.tEvenThen - tm.tConnect));
    else if (t < 22.35) dayCount = lerp(16, 21, prog(t, tm.tEvenThen, 22.35 - tm.tEvenThen));
    else dayCount = lerp(21, 30, prog(t, 22.65, 2.95, easeOutQuart));

    // =========================================================================
    // OPENING HANDOFF (0.00s -> 1.45s): Bold 2009 Timeline Marker (from sec02)
    // Self-contained so it can be easily matched to sec02's exact last frame.
    // =========================================================================
    const openOut = prog(t, 0.72, 0.65, easeInOutCubic);
    if (openOut < 0.99) {
      ctx.save();
      const alpha = 1 - openOut;
      ctx.globalAlpha = alpha;

      const railY = lerp(H * 0.5, 110, openOut);
      const scale = lerp(1, 0.88, openOut);

      ctx.translate(W * 0.5, railY);
      ctx.scale(scale, scale);

      // Horizontal timeline rail spanning full safe width
      ctx.strokeStyle = COLORS.borderStrong;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-W * 0.42, 0);
      ctx.lineTo(W * 0.42, 0);
      ctx.stroke();

      // Year ticks receding to the right (2012..2026) with generous breathing room after 2009
      const years = [2009, 2012, 2015, 2018, 2021, 2024, 2026];
      for (let i = 0; i < years.length; i++) {
        const yx = i === 0 ? -380 : -150 + (i - 1) * 145;
        const is2009 = years[i] === 2009;
        ctx.strokeStyle = is2009 ? COLORS.indigo : COLORS.borderStrong;
        ctx.lineWidth = is2009 ? 3.5 : 1.5;
        ctx.beginPath();
        ctx.moveTo(yx, is2009 ? -28 : -14);
        ctx.lineTo(yx, is2009 ? 28 : 14);
        ctx.stroke();

        if (!is2009) {
          ctx.fillStyle = COLORS.slateLight;
          ctx.font = fontSpec(600, 17, env);
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText(String(years[i]), yx, 22);
        }
      }

      // Bold 2009 marker card anchored at center-left of rail
      const mx = -380;
      const pulse = 1 + 0.03 * Math.sin(t * 7);
      ctx.save();
      ctx.translate(mx, 0);
      ctx.scale(pulse, pulse);

      drawCard(ctx, -118, -58, 236, 116, {
        radius: 24,
        fill: COLORS.indigo,
        border: null,
        borderWidth: 0,
        elevation: 1.4,
        accentGlow: true,
      });

      ctx.fillStyle = "#FFFFFF";
      ctx.font = fontSpec(900, 58, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("2009", 0, 2);
      ctx.restore();

      // Subtle right-side context pill
      drawPill(ctx, 210, -52, "ONLINE PAYMENTS · BEFORE STRIPE", env, {
        bg: COLORS.card,
        fg: COLORS.slate,
        border: COLORS.border,
        fontSize: 16,
        weight: 700,
        padX: 16,
        padY: 8,
        align: "center",
      });

      ctx.restore();
    }

    // Persistent top header fades in as 2009 timeline settles upward
    const headerAlpha = prog(t, 0.85, 0.55, easeOutCubic);
    drawStageHeader(ctx, W, env, {
      activeStage,
      dayCount,
      alpha: headerAlpha,
      yOffset: lerp(-24, 0, headerAlpha),
    });

    // =========================================================================
    // SCENE 1 (0.95s -> 5.20s): Credit Card on Website -> Wall of Paperwork
    // =========================================================================
    const s1In = prog(t, 0.95, 0.55, easeOutCubic);
    const s1Out = prog(t, 4.90, 0.50, easeInOutCubic);
    if (s1In > 0.01 && s1Out < 0.99) {
      ctx.save();
      ctx.globalAlpha = s1In * (1 - s1Out);
      const slideX = lerp(0, -140, s1Out);
      ctx.translate(slideX, 0);

      // Left: Website Checkout Card
      const siteP = prog(t, 1.05, 0.55, easeOutBack);
      const siteX = 140;
      const siteY = 260;
      const siteW = 410;
      const siteH = 470;

      ctx.save();
      ctx.translate(siteX + siteW / 2, siteY + siteH / 2);
      ctx.scale(lerp(0.92, 1, siteP), lerp(0.92, 1, siteP));
      drawCard(ctx, -siteW / 2, -siteH / 2, siteW, siteH, {
        radius: 24,
        fill: COLORS.card,
        border: COLORS.border,
        borderWidth: 1.8,
        elevation: 1.15,
      });

      // Browser dots
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i === 0 ? "#FCA5A5" : i === 1 ? "#FCD34D" : "#6EE7B7";
        ctx.beginPath();
        ctx.arc(-siteW / 2 + 28 + i * 18, -siteH / 2 + 26, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = COLORS.bgSubtle;
      roundRectPath(ctx, -siteW / 2 + 86, -siteH / 2 + 16, 220, 20, 10);
      ctx.fill();
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(600, 11, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("startup-app.com/checkout", -siteW / 2 + 196, -siteH / 2 + 26);

      // Credit card popping in inside checkout
      const cardP = prog(t, tm.tCard - 0.1, 0.55, easeOutBack);
      ctx.save();
      ctx.globalAlpha *= clamp(cardP);
      drawCreditCard(ctx, -165, -145, 330, 195, env, { amount: "$10.00" });
      ctx.restore();

      // Pay button at bottom of checkout
      const btnY = 92;
      roundRectPath(ctx, -165, btnY, 330, 58, 14);
      ctx.fillStyle = t >= tm.tWeeks ? COLORS.crimsonSoft : COLORS.indigo;
      ctx.fill();
      if (t >= tm.tWeeks) {
        ctx.strokeStyle = COLORS.crimsonBorder;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
      ctx.fillStyle = t >= tm.tWeeks ? COLORS.crimson : "#FFFFFF";
      ctx.font = fontSpec(800, 19, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t >= tm.tWeeks ? "BLOCKED — SETUP REQUIRED" : "PAY $10.00", 0, btnY + 29);

      ctx.restore();

      // Right: Target Bank Deposit Node
      const bankNodeX = 1420;
      const bankNodeY = 390;
      const bankNodeW = 340;
      const bankNodeH = 220;
      drawCard(ctx, bankNodeX, bankNodeY, bankNodeW, bankNodeH, {
        radius: 24,
        fill: COLORS.card,
        border: COLORS.border,
        borderWidth: 1.8,
        elevation: 1.0,
      });
      drawBankIcon(ctx, bankNodeX + bankNodeW / 2, bankNodeY + 84, 62, COLORS.slate);
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 21, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("MERCHANT BANK", bankNodeX + bankNodeW / 2, bankNodeY + 150);
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(600, 14, env);
      ctx.fillText("DEPOSIT ACCOUNT", bankNodeX + bankNodeW / 2, bankNodeY + 178);

      // Connecting wire (clean before "weeks", tangled crimson maze after "weeks")
      const wireP = prog(t, 1.8, 0.7, easeOutCubic);
      const wallP = prog(t, tm.tWeeks - 0.1, 0.55, easeOutCubic);

      if (wallP < 0.05) {
        drawRoutingWire(
          ctx,
          [[550, 500], [1420, 500]],
          wireP,
          (t - 1.8) * 0.55,
          { color: COLORS.indigoBorder, activeColor: COLORS.indigo, lineWidth: 3.5, showPacket: true }
        );
        // Floating $10.00 payment packet pill traveling along the clean wire
        if (wireP > 0.2) {
          const px = lerp(640, 1280, clamp((t - 1.8) / 1.7));
          drawPill(ctx, px, 458, "$10.00 PAYMENT", env, {
            bg: COLORS.indigoSoft,
            fg: COLORS.indigo,
            border: COLORS.indigoBorder,
            fontSize: 15,
            weight: 800,
            padX: 15,
            padY: 7,
            align: "center",
            dotColor: COLORS.indigo,
          });
        }
      } else {
        // Tangled bureaucratic detour lines erupting around the folder stack
        drawRoutingWire(
          ctx,
          [
            [550, 500],
            [680, 500],
            [680, 310],
            [970, 310],
            [970, 690],
            [1260, 690],
            [1260, 500],
            [1420, 500],
          ],
          1,
          (t - tm.tWeeks) * 0.22,
          { color: COLORS.crimsonBorder, activeColor: COLORS.crimson, lineWidth: 3, dashed: true, showPacket: true }
        );

        // Stacked bank application folders slamming down in the middle
        drawFolderStack(ctx, 980, 540, 4, wallP, env, [
          "TAX & EIN FILING",
          "BANK STATEMENTS",
          "UNDERWRITING FORM",
          "MERCHANT APPLICATION",
        ]);

        // Bold "WEEKS OF PAPERWORK" stamp badge above folders
        const stampP = prog(t, tm.tPaperwork - 0.1, 0.4, easeOutCubic);
        drawRubberStamp(ctx, 980, 260, "WEEKS OF PAPERWORK", stampP, env, {
          color: COLORS.crimson,
          angle: -0.05,
          fontSize: 22,
        });
      }

      ctx.restore();
    }

    // =========================================================================
    // SCENE 2 (5.00s -> 9.35s): Stage 1 — Traditional Bank Merchant Account
    // =========================================================================
    const s2In = prog(t, 4.95, 0.55, easeOutCubic);
    const s2Out = prog(t, 9.05, 0.45, easeInOutCubic);
    if (s2In > 0.01 && s2Out < 0.99) {
      ctx.save();
      ctx.globalAlpha = s2In * (1 - s2Out);
      ctx.translate(lerp(90, 0, s2In) + lerp(0, -110, s2Out), 0);

      // Left-Center: Stacked Merchant Folders (expanded)
      const folderP = prog(t, tm.tFounder, 0.85, easeOutCubic);
      drawFolderStack(ctx, 430, 580, 4, folderP, env, [
        "PERSONAL GUARANTEE",
        "BUSINESS LICENSE",
        "RISK QUESTIONNAIRE",
        "MERCHANT ACCOUNT APP",
      ]);

      // Tangled wire from Founder Folders -> Traditional Bank
      drawRoutingWire(
        ctx,
        [[600, 520], [720, 520], [720, 440], [820, 440], [820, 520], [920, 520]],
        prog(t, tm.tMerchant - 0.3, 0.65),
        t * 0.35,
        { color: COLORS.borderStrong, activeColor: COLORS.crimson, lineWidth: 3, dashed: true, showPacket: true }
      );

      // Right: Traditional Bank Underwriting Desk Card
      const bankCardP = prog(t, tm.tMerchant - 0.2, 0.6, easeOutBack);
      const bx = 940;
      const by = 225;
      const bw = 780;
      const bh = 610;

      ctx.save();
      ctx.translate(bx + bw / 2, by + bh / 2);
      ctx.scale(lerp(0.93, 1, bankCardP), lerp(0.93, 1, bankCardP));

      drawCard(ctx, -bw / 2, -bh / 2, bw, bh, {
        radius: 26,
        fill: COLORS.card,
        border: COLORS.border,
        borderWidth: 1.8,
        elevation: 1.2,
      });

      // Bank header strip
      drawBankIcon(ctx, -bw / 2 + 64, -bh / 2 + 68, 54, COLORS.ink);
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 28, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("TRADITIONAL BANK", -bw / 2 + 114, -bh / 2 + 56);
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(600, 16, env);
      ctx.fillText("MERCHANT ACQUIRING & UNDERWRITING DESK", -bw / 2 + 114, -bh / 2 + 86);

      // Divider
      ctx.strokeStyle = COLORS.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-bw / 2 + 34, -bh / 2 + 124);
      ctx.lineTo(bw / 2 - 34, -bh / 2 + 124);
      ctx.stroke();

      // Application checklist rows
      const rows = [
        { title: "Merchant Account Application", status: "IN REVIEW", badge: COLORS.amber, bg: COLORS.amberSoft },
        { title: "Credit & Underwriting Check", status: "10–14 DAYS", badge: COLORS.crimson, bg: COLORS.crimsonSoft },
        { title: "Rolling Reserve Requirement", status: "10% HELD", badge: COLORS.crimson, bg: COLORS.crimsonSoft },
        { title: "Manual Risk Officer Sign-Off", status: "PENDING", badge: COLORS.slate, bg: COLORS.bgSubtle },
      ];

      for (let i = 0; i < rows.length; i++) {
        const rp = prog(t, tm.tMerchant + i * 0.26, 0.4, easeOutCubic);
        const ry = -bh / 2 + 158 + i * 96;
        ctx.save();
        ctx.globalAlpha *= rp;
        ctx.translate(0, lerp(16, 0, rp));

        roundRectPath(ctx, -bw / 2 + 34, ry, bw - 68, 76, 16);
        ctx.fillStyle = COLORS.bg;
        ctx.fill();
        ctx.strokeStyle = COLORS.border;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.fillStyle = COLORS.ink;
        ctx.font = fontSpec(700, 19, env);
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(rows[i].title, -bw / 2 + 60, ry + 38);

        drawPill(ctx, bw / 2 - 56, ry + 38, rows[i].status, env, {
          bg: rows[i].bg,
          fg: rows[i].badge,
          border: null,
          fontSize: 13,
          weight: 800,
          padX: 14,
          padY: 6,
          align: "right",
        });

        ctx.restore();
      }

      // Heavy UNDERWRITING stamp slamming down on "traditional bank"
      const stampP = prog(t, tm.tBank, 0.35, easeOutCubic);
      drawRubberStamp(ctx, 130, 80, "MANUAL REVIEW", stampP, env, {
        color: COLORS.crimson,
        angle: -0.15,
        fontSize: 28,
      });

      ctx.restore();
      ctx.restore();
    }

    // =========================================================================
    // SCENE 3 (9.15s -> 12.25s): Stage 2 — Sign Contracts Over Fax & Setup Fees
    // =========================================================================
    const s3In = prog(t, 9.10, 0.45, easeOutCubic);
    const s3Out = prog(t, 11.95, 0.45, easeInOutCubic);
    if (s3In > 0.01 && s3Out < 0.99) {
      ctx.save();
      ctx.globalAlpha = s3In * (1 - s3Out);
      ctx.translate(lerp(80, 0, s3In) + lerp(0, -100, s3Out), 0);

      // Left: Contract Card with live cursive signature + fax scan beam
      const signP = prog(t, tm.tSign, 0.85, easeOutCubic);
      const scanP = prog(t, tm.tFax - 0.2, 1.35, easeInOutCubic);
      drawContractCard(ctx, 140, 230, 480, 600, signP, scanP, env);

      // Wire from Contract -> Fax Waveform
      drawRoutingWire(
        ctx,
        [[620, 420], [720, 420]],
        prog(t, tm.tFax - 0.35, 0.4),
        t * 0.9,
        { color: COLORS.crimsonBorder, activeColor: COLORS.crimson, lineWidth: 3, dashed: true, showPacket: true }
      );

      // Top-Right: Chattering Fax-Line Waveform Card
      const faxActive = prog(t, tm.tFax - 0.25, 0.45, easeOutCubic);
      drawFaxWaveform(ctx, 720, 230, 1060, 290, t, faxActive, env);

      // Bottom-Right: Setup Fees Panel (container appears softly with fax, fee chips pop in on "setup fees")
      const feeShellP = prog(t, tm.tFax - 0.15, 0.45, easeOutCubic);
      if (feeShellP > 0.01) {
        ctx.save();
        ctx.globalAlpha *= feeShellP;
        drawCard(ctx, 720, 560, 1060, 270, {
          radius: 22,
          fill: COLORS.card,
          border: t >= tm.tFees - 0.1 ? COLORS.crimsonBorder : COLORS.border,
          borderWidth: 1.8,
          elevation: 1.05,
        });

        ctx.fillStyle = COLORS.ink;
        ctx.font = fontSpec(800, 21, env);
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("UPFRONT & RECURRING BANK FEES", 756, 604);

        const fees = [
          { amt: "-$295", label: "SETUP FEE" },
          { amt: "-$49/mo", label: "GATEWAY FEE" },
          { amt: "-$25/mo", label: "STATEMENT FEE" },
        ];

        for (let i = 0; i < fees.length; i++) {
          const fp = prog(t, tm.tFees - 0.1 + i * 0.18, 0.38, easeOutBack);
          const fx = 756 + i * 336;
          const fy = 648;
          const fw = 312;
          const fh = 148;

          // Subtle placeholder slot before each fee pops in
          if (fp <= 0.02) {
            roundRectPath(ctx, fx, fy, fw, fh, 16);
            ctx.fillStyle = COLORS.bg;
            ctx.fill();
            ctx.strokeStyle = COLORS.border;
            ctx.lineWidth = 1.25;
            ctx.stroke();
            continue;
          }

          ctx.save();
          ctx.translate(fx + fw / 2, fy + fh / 2);
          ctx.scale(lerp(0.85, 1, fp), lerp(0.85, 1, fp));
          ctx.globalAlpha *= clamp(fp * 1.4);

          roundRectPath(ctx, -fw / 2, -fh / 2, fw, fh, 16);
          ctx.fillStyle = COLORS.crimsonSoft;
          ctx.fill();
          ctx.strokeStyle = COLORS.crimsonBorder;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = COLORS.crimson;
          ctx.font = fontSpec(900, 40, env);
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(fees[i].amt, 0, -14);

          ctx.fillStyle = COLORS.slate;
          ctx.font = fontSpec(700, 14, env);
          ctx.fillText(fees[i].label, 0, 34);

          ctx.restore();
        }
        ctx.restore();
      }

      ctx.restore();
    }

    // =========================================================================
    // SCENE 4 (12.10s -> 17.10s): Stage 3 — Authorize.net Multi-Hop Gateway
    // =========================================================================
    const s4In = prog(t, 12.05, 0.5, easeOutCubic);
    const s4Out = prog(t, 16.80, 0.45, easeInOutCubic);
    if (s4In > 0.01 && s4Out < 0.99) {
      ctx.save();
      ctx.globalAlpha = s4In * (1 - s4Out);
      ctx.translate(lerp(80, 0, s4In) + lerp(0, -100, s4Out), 0);

      // 3-Column Multi-Hop Architecture:
      // [1. Startup Website] --tangled hops--> [2. Authorize.Net Gateway] --tangled hops--> [3. Bank Merchant Acct]
      const leftX = 120;
      const midX = 685;
      const rightX = 1380;
      const cardY = 270;

      // Node 1: Startup Website
      drawCard(ctx, leftX, cardY + 60, 340, 390, {
        radius: 22,
        fill: COLORS.card,
        border: COLORS.border,
        borderWidth: 1.8,
        elevation: 1.0,
      });
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(700, 13, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("HOP 1 · STOREFRONT", leftX + 26, cardY + 96);
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 23, env);
      ctx.fillText("Startup Website", leftX + 26, cardY + 128);
      drawCreditCard(ctx, leftX + 24, cardY + 166, 292, 168, env, { amount: "$10.00" });
      drawPill(ctx, leftX + 170, cardY + 392, "POST /gateway.dll", env, {
        bg: COLORS.bgSubtle,
        fg: COLORS.slate,
        border: COLORS.border,
        fontSize: 13,
        weight: 700,
        align: "center",
      });

      // Tangled Hop Wire 1 -> 2
      const hop1P = prog(t, tm.tConnect + 0.1, 0.9, easeOutCubic);
      drawRoutingWire(
        ctx,
        [
          [leftX + 340, 520],
          [leftX + 410, 520],
          [leftX + 410, 410],
          [leftX + 490, 410],
          [leftX + 490, 620],
          [midX - 55, 620],
          [midX - 55, 520],
          [midX, 520],
        ],
        hop1P,
        t * 0.45,
        { color: COLORS.indigoBorder, activeColor: COLORS.indigo, lineWidth: 3.2, dashed: true, showPacket: true }
      );

      // Node 2 (HERO): Authorize.Net Payment Gateway
      const authP = prog(t, tm.tGateway - 0.5, 0.65, easeOutBack);
      const authHighlight = prog(t, tm.tAuthorize - 0.15, 0.35, easeOutCubic);
      const gwW = 470;
      const gwH = 510;

      ctx.save();
      ctx.translate(midX + gwW / 2, cardY + gwH / 2);
      ctx.scale(lerp(0.92, 1, authP), lerp(0.92, 1, authP));

      drawCard(ctx, -gwW / 2, -gwH / 2, gwW, gwH, {
        radius: 24,
        fill: COLORS.card,
        border: authHighlight > 0.2 ? COLORS.indigo : COLORS.borderStrong,
        borderWidth: authHighlight > 0.2 ? 2.5 : 1.8,
        elevation: 1.35,
        accentGlow: authHighlight > 0.2,
      });

      // Legacy Gateway top bar
      ctx.save();
      roundRectPath(ctx, -gwW / 2, -gwH / 2, gwW, 82, 24);
      ctx.fillStyle = "#1E293B";
      ctx.fill();
      ctx.fillRect(-gwW / 2, -gwH / 2 + 56, gwW, 26);
      ctx.restore();

      ctx.fillStyle = "#FFFFFF";
      ctx.font = fontSpec(800, 28, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Authorize.Net", -gwW / 2 + 28, -gwH / 2 + 42);

      drawPill(ctx, gwW / 2 - 24, -gwH / 2 + 42, "SEPARATE GATEWAY", env, {
        bg: "rgba(91, 75, 255, 0.28)",
        fg: "#FFFFFF",
        border: "rgba(165, 180, 252, 0.45)",
        fontSize: 12,
        weight: 800,
        padX: 12,
        padY: 5,
        align: "right",
      });

      // Manual credential fields inside Authorize.Net
      const fields = [
        { k: "API_LOGIN_ID", v: "8Kp9mN2x4Q" },
        { k: "TRANSACTION_KEY", v: "••••••••••••9aF2" },
        { k: "MERCHANT_ROUTING", v: "BANK_MID_0049182" },
        { k: "BATCH_SETTLEMENT", v: "3–5 BUSINESS DAYS" },
      ];
      for (let i = 0; i < fields.length; i++) {
        const fy = -gwH / 2 + 114 + i * 84;
        roundRectPath(ctx, -gwW / 2 + 26, fy, gwW - 52, 66, 12);
        ctx.fillStyle = COLORS.bg;
        ctx.fill();
        ctx.strokeStyle = COLORS.border;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.fillStyle = COLORS.slateLight;
        ctx.font = fontSpec(700, 11, env);
        ctx.textAlign = "left";
        ctx.fillText(fields[i].k, -gwW / 2 + 42, fy + 22);

        ctx.fillStyle = COLORS.ink;
        ctx.font = fontSpec(700, 16, env);
        ctx.fillText(fields[i].v, -gwW / 2 + 42, fy + 46);
      }

      // Bottom warning strip
      drawPill(ctx, 0, gwH / 2 - 34, "EXTRA ACCOUNT · EXTRA CONTRACT · EXTRA FEE", env, {
        bg: COLORS.crimsonSoft,
        fg: COLORS.crimson,
        border: COLORS.crimsonBorder,
        fontSize: 12,
        weight: 800,
        padX: 14,
        padY: 6,
        align: "center",
      });

      ctx.restore();

      // Tangled Hop Wire 2 -> 3
      const hop2P = prog(t, tm.tGateway - 0.1, 0.9, easeOutCubic);
      drawRoutingWire(
        ctx,
        [
          [midX + gwW, 520],
          [midX + gwW + 65, 520],
          [midX + gwW + 65, 640],
          [rightX - 70, 640],
          [rightX - 70, 420],
          [rightX - 30, 420],
          [rightX - 30, 520],
          [rightX, 520],
        ],
        hop2P,
        t * 0.45 + 0.4,
        { color: COLORS.crimsonBorder, activeColor: COLORS.crimson, lineWidth: 3.2, dashed: true, showPacket: true }
      );

      // Node 3: Bank Merchant Account
      drawCard(ctx, rightX, cardY + 60, 420, 390, {
        radius: 22,
        fill: COLORS.card,
        border: COLORS.border,
        borderWidth: 1.8,
        elevation: 1.0,
      });
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(700, 13, env);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("HOP 3 · ACQUIRING BANK", rightX + 28, cardY + 96);
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 23, env);
      ctx.fillText("Merchant Account", rightX + 28, cardY + 128);

      drawBankIcon(ctx, rightX + 210, cardY + 235, 76, COLORS.slate);

      drawPill(ctx, rightX + 210, cardY + 345, "SEPARATE LOGIN & BILLING", env, {
        bg: COLORS.amberSoft,
        fg: "#B45309",
        border: "rgba(245, 158, 11, 0.35)",
        fontSize: 13,
        weight: 800,
        align: "center",
      });

      // Top hop-count caption pills
      drawPill(ctx, 570, 355, "HOP 1", env, {
        bg: "#FFFFFF",
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 12,
        weight: 800,
        align: "center",
      });
      drawPill(ctx, 1265, 685, "HOP 2 · SETTLE", env, {
        bg: "#FFFFFF",
        fg: COLORS.crimson,
        border: COLORS.crimsonBorder,
        fontSize: 12,
        weight: 800,
        align: "center",
      });

      ctx.restore();
    }

    // =========================================================================
    // SCENE 5 (16.90s -> 22.55s): Stage 4 — PCI-DSS Compliance Padlocks
    // =========================================================================
    const s5In = prog(t, 16.90, 0.5, easeOutCubic);
    const s5Out = prog(t, 22.25, 0.45, easeInOutCubic);
    if (s5In > 0.01 && s5Out < 0.99) {
      ctx.save();
      ctx.globalAlpha = s5In * (1 - s5Out);
      ctx.translate(0, lerp(40, 0, s5In) + lerp(0, -50, s5Out));

      const cx = W * 0.5;
      const cy = H * 0.54;

      // Central Startup Server / Card Data Card (being boxed in by compliance locks)
      const coreW = 410;
      const coreH = 260;
      const lockedAmt = prog(t, tm.tStrict, 1.8, easeOutCubic);

      drawCard(ctx, cx - coreW / 2, cy - coreH / 2, coreW, coreH, {
        radius: 24,
        fill: COLORS.card,
        border: lockedAmt > 0.2 ? COLORS.crimson : COLORS.borderStrong,
        borderWidth: 2.2,
        elevation: 1.3,
      });

      // Shield/vault emblem in center card
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(700, 14, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("SMALL STARTUP TEAM", cx, cy - 72);

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(900, 32, env);
      ctx.fillText("CARD SECURITY", cx, cy - 26);

      ctx.fillStyle = COLORS.crimson;
      ctx.font = fontSpec(800, 18, env);
      ctx.fillText("SELF-MANAGED LIABILITY", cx, cy + 16);

      drawPill(ctx, cx, cy + 72, lockedAmt > 0.5 ? "PCI-DSS REQUIRED" : "RAW CARD NUMBERS", env, {
        bg: COLORS.crimsonSoft,
        fg: COLORS.crimson,
        border: COLORS.crimsonBorder,
        fontSize: 15,
        weight: 800,
        padX: 18,
        padY: 8,
        align: "center",
        dotColor: COLORS.crimson,
      });

      // 6 Heavy PCI Compliance Padlock Cards snapping around the startup in a ring
      const locks = [
        { dx: -470, dy: -200, label: "PCI-DSS LEVEL 1", sub: "12 Security Requirements", delay: 0.0 },
        { dx: 470, dy: -200, label: "SAQ-D AUDIT", sub: "300+ Compliance Controls", delay: 0.28 },
        { dx: -520, dy: 10, label: "NETWORK FIREWALL", sub: "Isolated Cardholder Zone", delay: 0.56 },
        { dx: 520, dy: 10, label: "QUARTERLY SCANS", sub: "External Penetration Tests", delay: 0.84 },
        { dx: -440, dy: 215, label: "KEY ENCRYPTION", sub: "HSM & Vault Rotation", delay: 1.12 },
        { dx: 440, dy: 215, label: "BREACH LIABILITY", sub: "Fines Up To $100K/mo", delay: 1.40 },
      ];

      // Connecting crimson lock-lines from each padlock to central card
      for (const lk of locks) {
        const lp = prog(t, tm.tStrict - 0.15 + lk.delay, 0.45, easeOutCubic);
        if (lp <= 0.01) continue;
        drawRoutingWire(
          ctx,
          [[cx + lk.dx * 0.72, cy + lk.dy * 0.78], [cx + (lk.dx > 0 ? coreW / 2 : -coreW / 2), cy + lk.dy * 0.22]],
          lp,
          0,
          { color: COLORS.crimsonBorder, lineWidth: 2.5, dashed: true }
        );
        drawPCIPadlockCard(ctx, cx + lk.dx, cy + lk.dy, 330, 96, lk.label, lk.sub, lp, env);
      }

      ctx.restore();
    }

    // =========================================================================
    // SCENE 6 (22.35s -> 29.04s): 30-Day Calendar + Stalled $10 Invoice +
    // US East Coast Outline with MIT & Harvard University Pins (Handoff to sec04)
    // =========================================================================
    const s6In = prog(t, 22.35, 0.55, easeOutCubic);
    if (s6In > 0.01) {
      ctx.save();
      ctx.globalAlpha = s6In;

      // Calendar enters centered, then glides left at 27.15s to make room for US East Coast map
      const splitP = prog(t, 27.05, 0.95, easeInOutCubic);

      const calW = lerp(1080, 860, splitP);
      const calH = lerp(700, 680, splitP);
      const calX = lerp((W - calW) / 2, 100, splitP);
      const calY = lerp(195, 205, splitP);

      // Days finish ticking 21 -> 30 in lockstep with header dayCount
      const fillDays = dayCount;

      // Stalled $10.00 invoice badge locks onto the calendar at "charge their first customer ten dollars"
      const lockP = prog(t, tm.tCharge - 0.1, 0.65, easeOutCubic);

      drawThirtyDayCalendar(ctx, calX, calY, calW, calH, fillDays, lockP, t, env);

      // Right side (27.15s -> 29.04s): Minimal US East Coast outline + MIT & Harvard pins
      const mapP = prog(t, 27.20, 0.85, easeOutCubic);
      const harvardP = prog(t, 27.75, 0.65, easeOutCubic);
      const mitP = prog(t, 28.10, 0.65, easeOutCubic);

      const mapX = lerp(1100, 1020, mapP);
      const mapY = 205;
      const mapW = 800;
      const mapH = 680;
      drawEastCoastMap(ctx, mapX, mapY, mapW, mapH, mapP, mitP, harvardP, t, env);

      ctx.restore();
    }
  },

  sounds(env) {
    const tm = getTiming(env);
    return [
      { at: 0.72, sound: "whoosh-soft", duration: 0.54, volume: 0.35 },
      { at: Math.max(0.1, tm.tWeeks - 0.08), sound: "paper-shuffle", volume: 0.45 },
      { at: tm.tBank, sound: "stamp-heavy", volume: 0.42 },
      { at: tm.tSign, sound: "signature", volume: 0.40 },
      { at: tm.tFax - 0.15, sound: "old-modem", duration: 1.4, volume: 0.18 },
      { at: tm.tFees - 0.05, sound: "coins", volume: 0.36 },
      { at: tm.tConnect, sound: "digital-transition", volume: 0.35 },
      { at: tm.tAuthorize, sound: "beep-short", volume: 0.32 },
      { at: tm.tStrict, sound: "lock-click", volume: 0.36 },
      { at: tm.tStrict + 0.84, sound: "lock-click", volume: 0.30 },
      { at: 22.90, sound: "clock-ticking", duration: 2.6, volume: 0.22 },
      { at: tm.tCharge - 0.05, sound: "stamp", volume: 0.44 },
      { at: 27.75, sound: "marimba-pop", volume: 0.38 },
      { at: 28.10, sound: "marimba-pop", volume: 0.42 },
    ];
  },
};
