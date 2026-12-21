// Section 6 scenes: Collison Installation, Paul Graham Essay, Debug & Lock-In, Legacy vs. Stripe, Seed Ecosystem
import { COLORS, fontSpec } from "/shared/theme.js";
import { clamp, lerp, easeOutCubic, easeInCubic, easeInOutCubic, easeOutBack, easeOutExpo, prog } from "/shared/ease.js";
import { roundRectPath, drawCard, drawPill, drawCheckmark, drawSourceTag, drawStripeWordmark, setFittedFont } from "/shared/ui.js";
import {
  drawYCBadge,
  drawPersonBadge,
  drawTopDownLaptop,
  drawArticleCard,
  drawCurvedArrow,
  drawStartupNode,
  drawRetailBuilding,
  drawBriefcaseIcon,
  drawCodeIcon,
  drawHackathonIcon,
} from "./helpers.js";

// ============================================================================
// SCENE 1 (0.00s – 16.05s): Top-down desk opening -> The Collison Installation
// ============================================================================
export function renderScene1(ctx, t, env, w, h, timing) {
  const {
    tPatrick,
    tPromised,
    tLaptop,
    tTerminal,
    tInstalled,
    tHandBack,
    tPaulGraham,
  } = timing;

  // Exit transition into Scene 2 (laptop glides to left third while PG essay arrives)
  const toScene2 = prog(t, tPaulGraham - 0.15, 0.85, easeInOutCubic);

  // Subtle top-down desk mat frame that gives tactile architectural context
  const deskFadeOut = 1 - toScene2;
  if (deskFadeOut > 0.01) {
    ctx.save();
    ctx.globalAlpha = deskFadeOut;
    drawCard(ctx, 170, 125, w - 340, h - 250, {
      radius: 32,
      fill: "rgba(255, 255, 255, 0.62)",
      border: COLORS.border,
      borderWidth: 1.5,
      elevation: 0.7,
    });
    // Subtle corner YC coaster badge (continuity from sec05's YC orange square)
    const ycScale = lerp(1, 0.82, prog(t, 0.5, 1.0, easeOutCubic));
    drawYCBadge(ctx, 255, 210, 62 * ycScale, env, { shadow: false });

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(700, 17, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Y COMBINATOR · 2011", 300, 210);
    ctx.restore();
  }

  // Beat 1A (0.00s – 3.90s): "Stripe still did not wait for founders to sign up on their own."
  // A muted "Passive Signup Link" card on the right gets crossed out as Stripe takes action
  const passiveIn = prog(t, 0.85, 0.55, easeOutCubic);
  const passiveOut = prog(t, tPatrick - 0.25, 0.45, easeInCubic);
  const passiveAlpha = passiveIn * (1 - passiveOut);
  if (passiveAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = passiveAlpha;
    const px = 1230;
    const py = 435;
    drawCard(ctx, px, py, 370, 185, {
      radius: 20,
      fill: COLORS.card,
      border: COLORS.borderStrong,
      elevation: 0.9,
    });
    drawPill(ctx, px + 26, py + 38, "PASSIVE SIGNUP", env, {
      bg: COLORS.bgSubtle,
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 15,
    });
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 22, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Waiting for founders...", px + 26, py + 76);

    // Idle progress bar stuck at 8%
    roundRectPath(ctx, px + 26, py + 124, 318, 12, 6);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
    roundRectPath(ctx, px + 26, py + 124, 34, 12, 6);
    ctx.fillStyle = COLORS.slateLight;
    ctx.fill();

    // Crimson strike-through slash at "did not wait" (1.39s)
    const slashP = prog(t, 1.35, 0.42, easeOutExpo);
    if (slashP > 0) {
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(px + 22, py + 158);
      ctx.lineTo(lerp(px + 22, px + 348, slashP), lerp(py + 158, py + 28, slashP));
      ctx.stroke();
    }
    ctx.restore();
  }

  // Beat 1B (3.92s – 15.85s): Patrick & John on left, YC Founder on right
  const actorsIn = prog(t, tPatrick, 0.55, easeOutBack);
  const actorsAlpha = clamp(actorsIn) * (1 - toScene2);
  if (actorsAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = actorsAlpha;
    const leftX = lerp(240, 345, clamp(actorsIn));
    const rightX = lerp(1680, 1575, clamp(actorsIn));

    drawPersonBadge(ctx, leftX, 455, 38, "P", "Patrick", env, { bg: COLORS.indigo });
    drawPersonBadge(ctx, leftX, 610, 38, "J", "John", env, { bg: COLORS.indigoHover });
    drawPersonBadge(ctx, rightX, 530, 44, "YC", "Founder", env, {
      bg: "#FF6600",
      ring: "rgba(255, 102, 0, 0.30)",
    });
    ctx.restore();
  }

  // --- THE MINIMALIST ALUMINUM LAPTOP (continuous hero object across Scene 1 -> Scene 2) ---
  const pMoveToFounder = prog(t, tPatrick, 0.85, easeInOutCubic);
  const pGrab = prog(t, tLaptop - 0.55, 0.95, easeInOutCubic);
  const pZoomTerm = prog(t, tTerminal - 0.15, 0.65, easeOutCubic);
  const pHandBack = prog(t, tHandBack, 0.85, easeInOutCubic);

  let lx = lerp(960, 810, prog(t, 0.6, 0.8, easeInOutCubic));
  lx = lerp(lx, 1235, pMoveToFounder);
  lx = lerp(lx, 880, pGrab);
  lx = lerp(lx, 1235, pHandBack);
  lx = lerp(lx, 415, toScene2);

  let ly = 540;
  ly = lerp(ly, 555, pMoveToFounder);
  ly = lerp(ly, 550, pGrab);
  ly = lerp(ly, 555, pHandBack);
  ly = lerp(ly, 555, toScene2);

  let lScale = lerp(1.06, 0.92, pMoveToFounder);
  lScale = lerp(lScale, 1.08, pGrab);
  lScale = lerp(lScale, 1.24, pZoomTerm * (1 - pHandBack));
  lScale = lerp(lScale, 0.96, pHandBack);
  lScale = lerp(lScale, 0.90, toScene2);

  let lAngle = lerp(0, -0.06, pMoveToFounder);
  lAngle = lerp(lAngle, 0.04, pGrab);
  lAngle = lerp(lAngle, 0, pZoomTerm);
  lAngle = lerp(lAngle, -0.05, pHandBack);
  lAngle = lerp(lAngle, -0.02, toScene2);

  const installProg = prog(t, tTerminal, tInstalled + 0.75 - tTerminal, (x) => x);
  const isInstalled = t >= tInstalled + 0.35;
  const haloAlpha = prog(t, tInstalled + 0.25, 0.6, easeOutCubic);

  // Fade laptop cleanly when Scene 2 transitions into Debug Console at 20.77s
  const laptopFade = 1 - prog(t, timing.tManual - 0.15, 0.55, easeInCubic);
  if (laptopFade > 0.01) {
    ctx.save();
    ctx.globalAlpha = laptopFade;
    drawTopDownLaptop(ctx, lx, ly, lScale, env, {
      angle: lAngle,
      installProg,
      installed: isInstalled,
      haloAlpha,
      cursorBlink: t,
      badgeText: toScene2 > 0.4 ? "COLLISON INSTALLATION" : null,
    });
    ctx.restore();
  }

  // Draw foreground speech bubble & motion arrows AFTER laptop so nothing is occluded
  if (actorsAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = actorsAlpha;
    const rightX = lerp(1680, 1575, clamp(actorsIn));

    // Speech bubble at 7.00s: "I'll try it later" positioned cleanly above Founder (no laptop overlap!)
    const bubbleIn = prog(t, tPromised, 0.38, easeOutBack);
    const bubbleOut = prog(t, tLaptop + 0.12, 0.32, easeInCubic);
    const bubbleA = clamp(bubbleIn) * (1 - bubbleOut);
    if (bubbleA > 0.01) {
      ctx.save();
      ctx.globalAlpha = bubbleA * actorsAlpha;
      const bx = rightX - 165;
      const by = 248;
      drawCard(ctx, bx, by, 260, 72, {
        radius: 20,
        fill: "#FFFFFF",
        border: COLORS.indigoBorder,
        borderWidth: 1.8,
        elevation: 0.9,
      });
      // Subtle speech-bubble pointer dot trail toward Founder
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = COLORS.indigoBorder;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(rightX - 18, by + 88, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rightX - 8, by + 106, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(700, 24, env);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("“I'll try it later”", bx + 130, by + 37);
      ctx.restore();
    }

    // Motion arc arrow when laptop is taken on the spot (8.72s – 11.4s)
    const grabArrowP = prog(t, tLaptop - 0.35, 0.75, easeOutCubic);
    const grabArrowFade = 1 - prog(t, tTerminal + 0.2, 0.4, easeOutCubic);
    if (grabArrowP > 0 && grabArrowFade > 0.01) {
      ctx.save();
      ctx.globalAlpha = grabArrowFade * actorsAlpha;
      drawCurvedArrow(ctx, 1340, 320, 1110, 215, 920, 275, grabArrowP, {
        color: COLORS.indigo,
        width: 4,
        dashed: true,
      });
      drawPill(ctx, 1120, 198, "ON THE SPOT", env, {
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 18,
        align: "center",
      });
      ctx.restore();
    }

    // Return arrow when laptop is handed back (14.56s – 15.8s)
    const backArrowP = prog(t, tHandBack - 0.1, 0.65, easeOutCubic);
    if (backArrowP > 0) {
      ctx.save();
      ctx.globalAlpha = actorsAlpha;
      drawCurvedArrow(ctx, 975, 785, 1145, 860, 1315, 760, backArrowP, {
        color: COLORS.emerald,
        width: 4,
        dashed: false,
      });
      drawPill(ctx, 1145, 882, "INSTALLED & LIVE", env, {
        bg: COLORS.emeraldSoft,
        fg: COLORS.emerald,
        border: COLORS.emeraldBorder,
        fontSize: 18,
        align: "center",
      });
      ctx.restore();
    }

    ctx.restore();
  }
}

// ============================================================================
// SCENE 2 (16.00s – 28.95s): Paul Graham's Essay -> Bug Fixing -> Startup Lock-In
// ============================================================================
export function renderScene2(ctx, t, env, w, h, timing, assets) {
  const { tPaulGraham, tCollisonTerm, tManual, tFixBugs, tLockIn, tFocusing } = timing;

  // --- PART 2A (16.00s – 21.25s): Real Paul Graham Essay Card ---
  const cardIn = prog(t, tPaulGraham - 0.1, 0.75, easeOutCubic);
  const cardOut = prog(t, tManual - 0.15, 0.55, easeInCubic);
  const cardAlpha = cardIn * (1 - cardOut);

  if (cardAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = cardAlpha;

    // Eyebrow pill above article
    const cardX = lerp(1960, 740, cardIn) + cardOut * 140;
    const cardY = 128;
    const cardW = 1070;
    const cardH = 810;

    drawPill(ctx, cardX, cardY - 34, "PAUL GRAHAM · JULY 2013", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 17,
      dotColor: COLORS.indigo,
    });

    // Smooth scroll from header ("Do Things that Don't Scale", sy=95) down to "Collison installation" paragraph (sy=1045)
    const scrollP = prog(t, tPaulGraham + 0.55, 2.15, easeInOutCubic);
    const scrollY = lerp(95, 1055, scrollP);

    // Highlight sweep timed exactly to "Collison installation" (19.28s)
    const hlProg = prog(t, tCollisonTerm - 0.05, 0.65, easeOutCubic);

    drawArticleCard(ctx, assets.pgArticle, cardX, cardY, cardW, cardH, env, {
      scrollY,
      highlightProg: hlProg,
      highlightBox: { x: 218, y: 1320, w: 253, h: 32 },
      urlText: "paulgraham.com/ds.html",
      sourceCropX: 162,
      sourceCropW: 970,
    });

    drawSourceTag(ctx, w, h, 'Source: Paul Graham, "Do Things That Don\'t Scale" (2013)', env, cardAlpha);
    ctx.restore();
  }

  // --- PART 2B (20.77s – 28.95s): Manual & Slow -> Fix Onboarding Bugs Immediately -> Lock In Dozens of Startups ---
  const opsIn = prog(t, tManual, 0.65, easeOutCubic);
  const opsOut = prog(t, tFocusing - 0.25, 0.55, easeInCubic);
  const opsAlpha = opsIn * (1 - opsOut);

  if (opsAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = opsAlpha;

    // When "lock in dozens of young startups" starts at 24.92s, the top cards compact cleanly upward
    // to make generous room for the 32-startup lock-in lattice below!
    const lockShift = prog(t, tLockIn - 0.15, 0.72, easeInOutCubic);
    const topCardsY = lerp(220, 108, lockShift);
    const topCardsH = lerp(520, 295, lockShift);

    // LEFT CARD: Manual & Slow pace gauge
    const leftW = 480;
    const leftX = 140;
    drawCard(ctx, leftX, topCardsY, leftW, topCardsH, {
      radius: 24,
      fill: COLORS.card,
      border: COLORS.border,
      elevation: 1.0,
    });

    drawPill(ctx, leftX + 32, topCardsY + 42, "MANUAL · 1-BY-1", env, {
      bg: COLORS.amberSoft,
      fg: "#B45309",
      border: "rgba(245, 158, 11, 0.35)",
      fontSize: 16,
      dotColor: COLORS.amber,
    });

    // Animated slow metronome / step counter
    const stepCount = Math.min(12, Math.floor(1 + Math.max(0, t - tManual) * 1.4));
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, lerp(78, 56, lockShift), env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`+${stepCount}`, leftX + 34, topCardsY + lerp(165, 130, lockShift));

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 22, env);
    ctx.fillText("Hands-on installs", leftX + 34, topCardsY + lerp(230, 184, lockShift));

    // Pace bar
    const barY = topCardsY + topCardsH - 64;
    roundRectPath(ctx, leftX + 34, barY, leftW - 68, 14, 7);
    ctx.fillStyle = COLORS.bgSubtle;
    ctx.fill();
    const paceP = clamp((t - tManual) / 7.5);
    roundRectPath(ctx, leftX + 34, barY, Math.max(24, (leftW - 68) * paceP), 14, 7);
    ctx.fillStyle = COLORS.indigo;
    ctx.fill();

    // RIGHT CARD: Live Onboarding Bug-Fix Console
    const rightX = 660;
    const rightW = 1120;
    drawCard(ctx, rightX, topCardsY, rightW, topCardsH, {
      radius: 24,
      fill: COLORS.card,
      border: COLORS.border,
      elevation: 1.1,
      accentGlow: t >= tFixBugs,
    });

    drawPill(ctx, rightX + 34, topCardsY + 42, "REAL-TIME ONBOARDING DEBUG", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
      dotColor: COLORS.indigo,
    });

    const bugs = [
      { code: "AUTH_KEY_MISMATCH", desc: "API key copy-paste friction", fixAt: tFixBugs + 0.12 },
      { code: "WEBHOOK_400_ERR", desc: "Localhost callback timeout", fixAt: tFixBugs + 0.58 },
      { code: "CARD_TOKEN_FAIL", desc: "SSL test-mode handshake", fixAt: tFixBugs + 1.05 },
    ];

    const rowStartY = topCardsY + lerp(108, 88, lockShift);
    const rowStep = lerp(124, 66, lockShift);
    const rowH = lerp(96, 54, lockShift);

    for (let i = 0; i < bugs.length; i++) {
      const b = bugs[i];
      const ry = rowStartY + i * rowStep;
      const fixP = prog(t, b.fixAt, 0.36, easeOutCubic);
      const isFixed = fixP > 0.45;

      roundRectPath(ctx, rightX + 34, ry, rightW - 68, rowH, 14);
      ctx.fillStyle = isFixed ? COLORS.emeraldSoft : COLORS.crimsonSoft;
      ctx.fill();
      ctx.strokeStyle = isFixed ? COLORS.emeraldBorder : COLORS.crimsonBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Status dot or animated checkmark
      if (isFixed) {
        drawCheckmark(ctx, rightX + 68, ry + rowH / 2, lerp(18, 13, lockShift), clamp((fixP - 0.4) / 0.6), {
          ringGlow: false,
        });
      } else {
        ctx.fillStyle = COLORS.crimson;
        ctx.beginPath();
        ctx.arc(rightX + 68, ry + rowH / 2, lerp(9, 7, lockShift), 0, Math.PI * 2);
        ctx.fill();
      }

      // Code label
      ctx.fillStyle = COLORS.ink;
      ctx.font = `700 ${Math.round(lerp(22, 18, lockShift))}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(b.code, rightX + 102, ry + rowH / 2);

      // Short description (hidden when compacted only if needed, still fits cleanly!)
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, Math.round(lerp(20, 16, lockShift)), env);
      ctx.fillText(b.desc, rightX + 410, ry + rowH / 2);

      // Right status chip
      drawPill(ctx, rightX + rightW - 56, ry + rowH / 2, isFixed ? "PATCHED" : "BUG FOUND", env, {
        bg: "#FFFFFF",
        fg: isFixed ? COLORS.emerald : COLORS.crimson,
        border: isFixed ? COLORS.emeraldBorder : COLORS.crimsonBorder,
        fontSize: Math.round(lerp(16, 14, lockShift)),
        padX: 14,
        padY: 6,
        align: "right",
      });
    }

    // BOTTOM LATTICE (24.92s – 28.95s): "lock in dozens of young startups before they grew"
    if (lockShift > 0.02) {
      ctx.save();
      ctx.globalAlpha = lockShift * opsAlpha;

      const gridX = 140;
      const gridY = 448;
      const gridW = 1640;
      const gridH = 515;

      drawCard(ctx, gridX, gridY, gridW, gridH, {
        radius: 26,
        fill: COLORS.card,
        border: COLORS.indigoBorder,
        elevation: 1.1,
        accentGlow: true,
      });

      drawPill(ctx, gridX + 34, gridY + 44, "YOUNG STARTUPS LOCKED IN", env, {
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 17,
        dotColor: COLORS.indigo,
      });

      // Live counter rolling up to 36+
      const countP = prog(t, tLockIn, 2.4, easeOutCubic);
      const lockedCount = Math.round(lerp(1, 36, countP));
      ctx.fillStyle = COLORS.indigo;
      ctx.font = fontSpec(800, 42, env);
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(`${lockedCount}+ YC Startups`, gridX + gridW - 36, gridY + 46);

      // 3 rows x 12 columns = 36 glowing young startup nodes locking in with cascade
      const cols = 12;
      const rows = 3;
      const padX = 88;
      const padTop = 132;
      const stepX = (gridW - padX * 2) / (cols - 1);
      const stepY = 126;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const nx = gridX + padX + c * stepX;
          const ny = gridY + padTop + r * stepY;
          const nodeDelay = tLockIn + idx * 0.055;
          const np = prog(t, nodeDelay, 0.35, easeOutBack);

          if (np > 0.01) {
            // Subtle connection hairline to neighbor
            if (c < cols - 1 && np > 0.5) {
              ctx.strokeStyle = "rgba(91, 75, 255, 0.14)";
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(nx + 16, ny);
              ctx.lineTo(nx + stepX - 16, ny);
              ctx.stroke();
            }

            // Crisp glowing indigo node
            const pulse = 0.5 + 0.5 * Math.sin(t * 4.5 + idx * 0.7);
            const growWisp = prog(t, tLockIn + 1.8, 1.1, easeOutCubic) * (14 + (idx % 3) * 8);
            drawStartupNode(ctx, nx, ny, 15 * clamp(np), {
              glow: 0.9,
              pulse,
              wispHeight: growWisp,
              alpha: clamp(np),
            });
          } else {
            // Unlit placeholder dot
            ctx.fillStyle = COLORS.border;
            ctx.beginPath();
            ctx.arc(nx, ny, 6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();
    }

    ctx.restore();
  }
}

// ============================================================================
// SCENE 3 (28.95s – 41.35s): Distribution Contrast — Legacy Processors vs. Stripe
// ============================================================================
export function renderScene3(ctx, t, env, w, h, timing) {
  const { tFocusing, tLegacy, tRetail, tIgnored, tOpposite } = timing;

  const sIn = prog(t, tFocusing - 0.1, 0.65, easeOutCubic);
  const sExit = prog(t, tOpposite - 0.05, 0.72, easeInOutCubic);
  if (sIn <= 0.01 || sExit >= 0.995) return;

  ctx.save();
  // Slide legacy panel smoothly off-left when Stripe flips the script at 41.09s
  const slideOutX = -sExit * 980;
  ctx.globalAlpha = sIn * (1 - sExit);

  // Top center eyebrow
  drawPill(ctx, w / 2, 100, "DISTRIBUTION ADVANTAGE", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 18,
    align: "center",
    dotColor: COLORS.indigo,
  });

  // --- LEFT PANEL: LEGACY PROCESSORS ---
  const lx = 110 + slideOutX;
  const ly = 152;
  const lw = 820;
  const lh = 820;

  drawCard(ctx, lx, ly, lw, lh, {
    radius: 28,
    fill: "#FFFFFF",
    border: COLORS.borderStrong,
    elevation: 1.0,
  });

  drawPill(ctx, lx + 34, ly + 44, "LEGACY PROCESSORS", env, {
    bg: COLORS.bgSubtle,
    fg: COLORS.slate,
    border: COLORS.borderStrong,
    fontSize: 17,
  });

  // Giant Retail Chains at top-right of Legacy card (33.67s – 36.76s)
  const retailIn = prog(t, tLegacy + 0.4, 0.75, easeOutCubic);
  if (retailIn > 0.01) {
    ctx.save();
    ctx.globalAlpha = retailIn * sIn * (1 - sExit);
    const rx = lx + 430;
    const ry = ly + 115;

    // 3 monolithic enterprise retail chain buildings
    drawRetailBuilding(ctx, rx, ry + 55, 92, 165);
    drawRetailBuilding(ctx, rx + 104, ry + 12, 114, 208);
    drawRetailBuilding(ctx, rx + 230, ry + 42, 96, 178);

    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 26, env);
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText("Giant Retail Chains", rx + 162, ry + 236);

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 18, env);
    ctx.fillText("$500M+ Enterprise Contracts", rx + 162, ry + 270);

    // Slow sales team briefcases marching across a long dashed pipeline
    const pipeX1 = lx + 65;
    const pipeX2 = rx - 24;
    const pipeY = ry + 150;
    ctx.strokeStyle = COLORS.bankSlate;
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(pipeX1, pipeY);
    ctx.lineTo(pipeX2, pipeY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 3 slow briefcases trudging along the pipeline
    const salesP = prog(t, tLegacy + 0.9, 4.5, (x) => x);
    for (let i = 0; i < 3; i++) {
      const f = clamp((salesP + i * 0.28) % 1);
      const bx = lerp(pipeX1 + 20, pipeX2 - 20, f);
      drawBriefcaseIcon(ctx, bx, pipeY - 26, 30, COLORS.slate);
    }

    drawPill(ctx, (pipeX1 + pipeX2) / 2, pipeY + 46, "SLOW SALES TEAMS", env, {
      bg: COLORS.bgSubtle,
      fg: COLORS.slate,
      border: COLORS.border,
      fontSize: 15,
      align: "center",
    });
    ctx.restore();
  }

  // Bottom half of Legacy card: Early Apps ($2K–$5K/mo) visible early so bottom isn't empty,
  // then stamped IGNORED right at 37.38s
  const appsIn = prog(t, tLegacy + 1.0, 0.65, easeOutCubic);
  const ignoredStamp = prog(t, tIgnored + 0.12, 0.42, easeOutBack);
  if (appsIn > 0.01) {
    ctx.save();
    ctx.globalAlpha = appsIn * sIn * (1 - sExit);

    const dividerY = ly + 468;
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(lx + 34, dividerY);
    ctx.lineTo(lx + lw - 34, dividerY);
    ctx.stroke();

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(700, 20, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Early Internet Apps", lx + 36, dividerY + 42);

    const apps = [
      { name: "App #1", vol: "$2K / mo" },
      { name: "App #2", vol: "$4K / mo" },
      { name: "App #3", vol: "$1.5K / mo" },
      { name: "App #4", vol: "$5K / mo" },
    ];
    const cardW = 166;
    const gap = 22;
    for (let i = 0; i < apps.length; i++) {
      const ax = lx + 36 + i * (cardW + gap);
      const ay = dividerY + 86;
      drawCard(ctx, ax, ay, cardW, 134, {
        radius: 16,
        fill: COLORS.cardMuted,
        border: COLORS.border,
        elevation: 0.4,
      });
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(700, 17, env);
      ctx.textAlign = "center";
      ctx.fillText(apps[i].name, ax + cardW / 2, ay + 42);

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 22, env);
      ctx.fillText(apps[i].vol, ax + cardW / 2, ay + 84);
    }

    // Crimson "IGNORED" stamp slamming over the early apps row
    if (ignoredStamp > 0.01) {
      ctx.save();
      ctx.translate(lx + lw / 2, dividerY + 154);
      ctx.rotate(-0.08);
      ctx.scale(lerp(1.35, 1.0, clamp(ignoredStamp)), lerp(1.35, 1.0, clamp(ignoredStamp)));
      drawPill(ctx, 0, 0, "IGNORED · TOO SMALL", env, {
        bg: COLORS.crimsonSoft,
        fg: COLORS.crimson,
        border: COLORS.crimson,
        fontSize: 22,
        padX: 26,
        padY: 12,
        align: "center",
      });
      ctx.restore();
    }
    ctx.restore();
  }

  // --- RIGHT PANEL: STRIPE'S TINY STARTUP ENGINE (previewing Scene 4 takeover) ---
  const rx = 990 - sExit * 180;
  const ry = 152;
  const rw = 820;
  const rh = 820;

  drawCard(ctx, rx, ry, rw, rh, {
    radius: 28,
    fill: "#FFFFFF",
    border: COLORS.indigoBorder,
    borderWidth: 2,
    elevation: 1.25,
    accentGlow: true,
  });

  drawStripeWordmark(ctx, rx + 96, ry + 48, 34, env, COLORS.indigo);
  drawPill(ctx, rx + rw - 34, ry + 48, "TINY STARTUPS FIRST", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 16,
    align: "right",
    dotColor: COLORS.indigo,
  });

  // Concentric indigo radar pulse radiating from Stripe center toward a growing swarm of tiny startup nodes
  const cx = rx + rw / 2;
  const cy = ry + rh / 2 + 24;
  for (let i = 0; i < 3; i++) {
    const ringP = ((t * 0.45 + i * 0.33) % 1);
    const rr = 48 + ringP * 260;
    ctx.strokeStyle = `rgba(91, 75, 255, ${(1 - ringP) * 0.28})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Central Stripe hub node
  drawCard(ctx, cx - 86, cy - 36, 172, 72, {
    radius: 20,
    fill: COLORS.indigo,
    border: COLORS.indigo,
    elevation: 1.1,
    accentGlow: true,
  });
  drawStripeWordmark(ctx, cx, cy, 34, env, "#FFFFFF");

  // 14 glowing tiny startup nodes orbiting & linking in
  const orbitCount = 14;
  for (let i = 0; i < orbitCount; i++) {
    const ang = (i / orbitCount) * Math.PI * 2 + t * 0.14;
    const dist = (i % 2 === 0 ? 185 : 265);
    const nx = cx + Math.cos(ang) * dist;
    const ny = cy + Math.sin(ang) * dist * 0.86;
    const np = prog(t, tFocusing + 0.45 + i * 0.12, 0.45, easeOutBack);
    if (np > 0.01) {
      ctx.strokeStyle = "rgba(91, 75, 255, 0.18)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      drawStartupNode(ctx, nx, ny, 12 * clamp(np), {
        glow: 0.9,
        pulse: 0.5 + 0.5 * Math.sin(t * 5 + i),
        alpha: clamp(np),
      });
    }
  }

  ctx.restore();
}

// ============================================================================
// SCENE 4 (41.00s – 50.232s): Stripe Seeds Tutorials, Hackathons & Accelerators
// -> Glowing electric-indigo startup nodes cluster along bottom edge for sec07
// ============================================================================
export function renderScene4(ctx, t, env, w, h, timing) {
  const { tOpposite, tTutorials, tHackathons, tAccelerators, tNewCompanies } = timing;

  const sIn = prog(t, tOpposite - 0.05, 0.72, easeOutCubic);
  if (sIn <= 0.01) return;

  // In final 2.6s ("where new internet companies started"), lift the top ecosystem cards gently
  // so the bottom edge opens up cleanly for the clustering glowing startup nodes!
  const surgePrep = prog(t, tNewCompanies - 0.15, 1.45, easeInOutCubic);

  ctx.save();
  ctx.globalAlpha = sIn;

  // --- TOP STRIPE DEFAULT HUB ---
  const hubY = lerp(164, 118, surgePrep);
  const hubW = 360;
  const hubH = 92;
  drawCard(ctx, w / 2 - hubW / 2, hubY - hubH / 2, hubW, hubH, {
    radius: 24,
    fill: "#FFFFFF",
    border: COLORS.indigoBorder,
    borderWidth: 2,
    elevation: 1.2,
    accentGlow: true,
  });
  drawStripeWordmark(ctx, w / 2 - 86, hubY, 38, env, COLORS.indigo);
  drawPill(ctx, w / 2 + 18, hubY, "DEFAULT OPTION", env, {
    bg: COLORS.indigoSoft,
    fg: COLORS.indigo,
    border: COLORS.indigoBorder,
    fontSize: 16,
    align: "left",
    dotColor: COLORS.indigo,
  });

  // --- THREE DISTRIBUTION CHANNELS (Tutorials, Hackathons, Accelerators) ---
  const channels = [
    {
      title: "Coding Tutorials",
      sub: "npm install stripe",
      badge: "DOCS & GUIDES",
      cx: 380,
      at: tTutorials,
      kind: "code",
    },
    {
      title: "Hackathons",
      sub: "48h weekend launches",
      badge: "FIRST BUILD",
      cx: 960,
      at: tHackathons,
      kind: "hack",
    },
    {
      title: "Accelerators",
      sub: "YC & early batches",
      badge: "SEED COHORTS",
      cx: 1540,
      at: tAccelerators,
      kind: "accel",
    },
  ];

  const cardW = 460;
  const cardH = lerp(236, 198, surgePrep);
  const cardY = lerp(355, 250, surgePrep);

  for (let i = 0; i < channels.length; i++) {
    const ch = channels[i];
    const cp = prog(t, ch.at - 0.08, 0.55, easeOutBack);
    if (cp <= 0.01) continue;

    // Curved electric-indigo distribution rail from Stripe hub down to each channel
    const railP = prog(t, ch.at - 0.18, 0.45, easeOutCubic);
    ctx.save();
    ctx.strokeStyle = "rgba(91, 75, 255, 0.32)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w / 2, hubY + hubH / 2);
    const midY = (hubY + hubH / 2 + cardY) / 2;
    ctx.bezierCurveTo(w / 2, midY, ch.cx, midY, ch.cx, lerp(hubY + hubH / 2, cardY, railP));
    ctx.stroke();

    // Animated indigo seed packet travelling down each rail
    const pktT = ((t * 0.85 + i * 0.31) % 1);
    const u = pktT;
    const px = Math.pow(1 - u, 3) * (w / 2) + 3 * Math.pow(1 - u, 2) * u * (w / 2) + 3 * (1 - u) * u * u * ch.cx + Math.pow(u, 3) * ch.cx;
    const py = Math.pow(1 - u, 3) * (hubY + hubH / 2) + 3 * Math.pow(1 - u, 2) * u * midY + 3 * (1 - u) * u * u * midY + Math.pow(u, 3) * cardY;
    if (railP > 0.8) {
      ctx.fillStyle = COLORS.indigo;
      ctx.beginPath();
      ctx.arc(px, py, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Channel Card
    ctx.save();
    ctx.globalAlpha = clamp(cp) * sIn;
    const liftY = (1 - clamp(cp)) * 28;
    const x0 = ch.cx - cardW / 2;
    const y0 = cardY + liftY;

    drawCard(ctx, x0, y0, cardW, cardH, {
      radius: 24,
      fill: "#FFFFFF",
      border: COLORS.indigoBorder,
      borderWidth: 1.8,
      elevation: 1.15,
      accentGlow: true,
    });

    // Icon badge
    const iconBoxX = x0 + 30;
    const iconBoxY = y0 + 30;
    if (ch.kind === "accel") {
      drawYCBadge(ctx, iconBoxX + 30, iconBoxY + 30, 58, env, { shadow: false });
    } else {
      roundRectPath(ctx, iconBoxX, iconBoxY, 60, 60, 16);
      ctx.fillStyle = COLORS.indigoSoft;
      ctx.fill();
      if (ch.kind === "code") drawCodeIcon(ctx, iconBoxX + 30, iconBoxY + 30, 34, COLORS.indigo);
      else drawHackathonIcon(ctx, iconBoxX + 30, iconBoxY + 30, 32, COLORS.indigo);
    }

    // Pill top-right
    drawPill(ctx, x0 + cardW - 26, iconBoxY + 30, ch.badge, env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 14,
      padX: 12,
      padY: 6,
      align: "right",
    });

    // Title
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 28, env);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(ch.title, x0 + 30, y0 + 108);

    // Subtitle
    ctx.fillStyle = COLORS.slate;
    ctx.font = ch.kind === "code"
      ? `600 19px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
      : fontSpec(500, 20, env);
    ctx.fillText(ch.sub, x0 + 30, y0 + 148);
    ctx.restore();
  }

  // --- BOTTOM-EDGE GLOWING ELECTRIC-INDIGO STARTUP NODES (Handoff to sec07!) ---
  // 24 deterministic glowing startup nodes streaming out of the 3 channels and clustering
  // along the bottom edge (y = 835..975), humming with upward launch wisps ready to surge in sec07!
  const nodeCount = 24;
  const baselineY = 985;

  // Subtle architectural baseline horizon along the bottom edge
  const baseLineIn = prog(t, tTutorials + 0.6, 0.9, easeOutCubic);
  if (baseLineIn > 0.01) {
    ctx.save();
    ctx.globalAlpha = baseLineIn * 0.7;
    ctx.strokeStyle = COLORS.indigoBorder;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(140, baselineY);
    ctx.lineTo(w - 140, baselineY);
    ctx.stroke();
    ctx.restore();
  }

  for (let i = 0; i < nodeCount; i++) {
    // Deterministic distribution clustered nicely across x = 190..1730
    const clusterIdx = i % 3;
    const ch = channels[clusterIdx];
    const frac = i / (nodeCount - 1);
    const targetX = lerp(210, 1710, frac) + Math.sin(i * 2.7) * 26;
    const targetY = 928 - Math.abs(Math.sin(i * 1.9)) * 74 + (i % 2) * 18;

    // Nodes begin spawning as soon as their parent channel appears, and all gather tightly by 49.5s
    const spawnAt = Math.min(ch.at + 0.25 + Math.floor(i / 3) * 0.22, 48.35);
    const travelP = prog(t, spawnAt, 0.95, easeOutCubic);
    if (travelP <= 0.01) continue;

    const startX = ch.cx + ((i % 5) - 2) * 34;
    const startY = cardY + cardH;

    const nx = lerp(startX, targetX, travelP);
    // Subtle alive upward breathing bob once settled at bottom edge
    const bob = travelP > 0.85 ? Math.sin(t * 3.8 + i * 0.9) * 5.5 : 0;
    const ny = lerp(startY, targetY, travelP) + bob;

    // Faint dotted trajectory trail from channel to clustered node (fades as surgePrep rises)
    const trailA = (1 - surgePrep * 0.62) * 0.22 * travelP;
    if (trailA > 0.02) {
      ctx.save();
      ctx.strokeStyle = `rgba(91, 75, 255, ${trailA})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo((startX + targetX) / 2, (startY + targetY) / 2 + 20, nx, ny);
      ctx.stroke();
      ctx.restore();
    }

    // Upward launch-vector wisps grow strongly in the final 2 seconds so sec07 can launch curves directly from them!
    const wispP = prog(t, tNewCompanies + 0.15, 1.8, easeOutCubic);
    const wispH = wispP * (64 + (i % 4) * 24 + Math.sin(t * 5 + i) * 8);
    const radius = lerp(8, 13 + (i % 3) * 2.5, travelP);
    const pulse = 0.5 + 0.5 * Math.sin(t * 4.5 + i * 1.1);

    drawStartupNode(ctx, nx, ny, radius, {
      glow: 1.0 + surgePrep * 0.42,
      pulse,
      wispHeight: wispH,
      alpha: clamp(travelP * 1.4),
    });
  }

  // Clean minimal footer label when nodes cluster along bottom edge
  const readyP = prog(t, tNewCompanies + 0.45, 0.7, easeOutCubic);
  if (readyP > 0.01) {
    ctx.save();
    ctx.globalAlpha = readyP;
    drawPill(ctx, w / 2, 1018, "NEXT-GENERATION STARTUPS · READY TO SCALE", env, {
      bg: COLORS.indigoSoft,
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      fontSize: 16,
      align: "center",
      dotColor: COLORS.indigo,
    });
    ctx.restore();
  }

  ctx.restore();
}
