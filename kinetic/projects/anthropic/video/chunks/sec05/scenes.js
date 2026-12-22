import { COLORS, fontSpec } from '/shared/theme.js';
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  easeOutBack,
  prog,
} from '/shared/ease.js';
import {
  roundRectPath,
  drawCard,
  drawPill,
  drawLogo,
  drawBrowserShot,
  drawTweetCard,
  drawTweetHighlight,
  drawStamp,
  drawStarIcon,
  drawCheckBadge,
  drawCrossBadge,
} from './ui.js';

/**
 * ACT 1 (0.00s – 10.80s):
 * Opens seamlessly from sec04's stacking crimson cancelled Claude Max cards,
 * transitions into Nathan Lambert's REAL "Your Claude Max subscription was canceled" tweet
 * beside a pulsing #declaude pill and rising cancellation wave.
 */
export function drawAct1DeclaudeWave(ctx, t, env, imgs) {
  if (t > 11.2) return;

  const actExit = prog(t, 9.55, 0.95, easeInOutCubic);
  const exitShiftX = -actExit * 1980;
  const actAlpha = 1 - actExit;
  if (actAlpha <= 0.005) return;

  ctx.save();
  ctx.translate(exitShiftX, 0);
  ctx.globalAlpha = actAlpha;

  // 1) Seamless opening handoff from sec04's stacking crimson cards (0.00s – 3.40s)
  const handoffSlideOut = prog(t, 1.35, 1.05, easeInOutCubic);
  if (handoffSlideOut < 0.995) {
    const cards = [
      { user: '@ml_researcher', plan: 'Claude Max · $200/mo', xOff: 0, yOff: 0 },
      { user: '@ostrisai', plan: 'Claude Max · $200/mo', xOff: 26, yOff: -102 },
      { user: '@cuda_dev', plan: 'Claude Max · $200/mo', xOff: 52, yOff: -204 },
      { user: '@open_weights', plan: 'Claude Max · $200/mo', xOff: 78, yOff: -306 },
      { user: '@kernel_eng', plan: 'Claude Max · $200/mo', xOff: 104, yOff: -408 },
    ];
    // Continue sec04's live upward drift from t=0 seamlessly
    const sec04EndDrift = 1.441 * 14;
    const aliveDrift = sec04EndDrift + t * 18;

    ctx.save();
    ctx.globalAlpha = (1 - handoffSlideOut) * actAlpha;
    const shiftRight = handoffSlideOut * 780;
    const shiftLeft = -handoffSlideOut * 620;

    // Lower-left boycott wave banner from sec04 gliding out left
    const boxY = 708 - aliveDrift * 0.35;
    drawCard(ctx, 190 + shiftLeft, boxY, 680, 168, {
      r: 20,
      fill: COLORS.crimsonSoft,
      border: COLORS.crimsonBorder,
      shadowBlur: 24,
      shadowY: 10,
    });
    drawLogo(ctx, imgs.logoClaude, 252 + shiftLeft, boxY + 84, 48);
    ctx.fillStyle = COLORS.crimson;
    ctx.font = fontSpec(800, 30, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Claude Max Boycott Wave', 302 + shiftLeft, boxY + 62);
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 18, env);
    ctx.fillText('Paying developers begin cancelling en masse →', 302 + shiftLeft, boxY + 106);

    // Top-right #declaude pill from sec04
    drawPill(ctx, 1340 + shiftRight * 0.4, 128 - aliveDrift * 0.25, '#declaude · CANCELLATIONS RISING', env, {
      bg: COLORS.crimson,
      color: '#FFFFFF',
      size: 18,
      padX: 22,
      padY: 10,
    });

    // Five stacked crimson cancelled cards from sec04
    cards.forEach((c) => {
      const cw = 720;
      const ch = 136;
      const baseX = 955 + c.xOff + shiftRight;
      const baseY = 840 + c.yOff - aliveDrift;

      drawCard(ctx, baseX, baseY, cw, ch, {
        r: 18,
        fill: COLORS.card,
        border: COLORS.crimson,
        shadowColor: 'rgba(225, 29, 72, 0.16)',
        shadowBlur: 28,
        shadowY: 12,
        lineWidth: 2,
      });

      roundRectPath(ctx, baseX, baseY, 10, ch, 5);
      ctx.fillStyle = COLORS.crimson;
      ctx.fill();

      drawLogo(ctx, imgs.logoClaude, baseX + 58, baseY + ch / 2, 42);

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(700, 22, env);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.plan, baseX + 102, baseY + 48);

      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 16, env);
      ctx.fillText(`${c.user} · Subscription Terminated`, baseX + 102, baseY + 84);

      drawStamp(ctx, baseX + cw - 122, baseY + ch / 2, 'CANCELLED', env, {
        scale: 0.92,
        angle: -0.06,
        size: 18,
        padX: 14,
        padY: 6,
      });
    });
    ctx.restore();
  }

  // 2) Top-left Date Pill ("By December 19")
  const dateIn = prog(t, 0.51, 0.55, easeOutQuart);
  if (dateIn > 0.01) {
    ctx.save();
    ctx.globalAlpha = dateIn * actAlpha;
    drawPill(ctx, 212, 70 + lerp(-24, 0, dateIn), 'DEC 19, 2026 · DEVELOPER REVOLT', env, {
      bg: COLORS.card,
      color: COLORS.ink,
      border: COLORS.borderStrong,
      size: 15,
      padX: 18,
      padY: 8,
      dot: true,
      dotColor: COLORS.crimson,
    });
    ctx.restore();
  }

  // 3) REAL Nathan Lambert Tweet Screenshot (lands center-left as cancelled screenshots surge, highlights on "Nathan Lambert")
  const tweetIn = prog(t, 2.25, 0.85, easeOutQuart);
  const tweetFocus = prog(t, 6.45, 0.65, easeInOutCubic);
  if (tweetIn > 0.01) {
    ctx.save();
    const tx = lerp(580, 560, tweetFocus);
    const ty = lerp(630, 558, tweetIn);
    const maxW = lerp(680, 725, tweetFocus);
    const maxH = lerp(740, 790, tweetFocus);
    ctx.globalAlpha = clamp(tweetIn * 1.4) * actAlpha;

    // Header pill above Nathan Lambert's real tweet
    const pillY = ty - maxH / 2 - 30;
    drawCard(ctx, tx - maxW / 2 + 12, pillY - 22, 345, 44, {
      r: 22,
      fill: COLORS.card,
      border: COLORS.borderStrong,
      shadowBlur: 14,
      shadowY: 4,
    });
    drawLogo(ctx, imgs.logoX, tx - maxW / 2 + 40, pillY, 18);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(700, 15, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Nathan Lambert · AI Researcher', tx - maxW / 2 + 62, pillY + 1);

    // 378K VIEWS badge pops when Nathan Lambert is named (6.6s)
    const viewsP = prog(t, 6.65, 0.55, easeOutBack);
    if (viewsP > 0.01) {
      ctx.save();
      ctx.translate(tx + maxW / 2 - 86, pillY);
      ctx.scale(viewsP, viewsP);
      drawPill(ctx, 0, 0, '378K VIEWS', env, {
        bg: COLORS.crimson,
        color: '#FFFFFF',
        size: 15,
        padX: 16,
        padY: 8,
      });
      ctx.restore();
    }

    const tweetRect = drawTweetCard(ctx, imgs.tweetNathan, tx, ty, maxW, maxH, {
      radius: 22,
      shadowAlpha: 0.22,
    });

    // Animated crimson highlight across "Your Claude Max subscription was canceled"
    const hlCancel = prog(t, 3.55, 0.65, easeOutCubic);
    if (hlCancel > 0.01) {
      drawTweetHighlight(
        ctx,
        tweetRect,
        0.195,
        0.522,
        0.76,
        0.045,
        hlCancel,
        'rgba(225, 29, 72, 0.24)',
        COLORS.crimson
      );
    }

    ctx.restore();
  }

  // 4) Right Panel: Pulsing #declaude Hero Pill + Rising Cancellation Wave Chart
  const rightIn = prog(t, 2.4, 0.85, easeOutQuart);
  if (rightIn > 0.01) {
    ctx.save();
    ctx.globalAlpha = rightIn * actAlpha;
    const rx = 1020 + lerp(90, 0, rightIn);
    const rw = 790;

    // 4a) Pulsing #declaude Hero Card (top-right)
    const pulse = 0.5 + 0.5 * Math.sin(t * 5.2);
    const declaudePop = prog(t, 5.45, 0.5, easeOutBack);
    const cardScale = 1 + 0.025 * declaudePop * Math.sin(clamp((t - 5.45) * 4, 0, Math.PI));

    ctx.save();
    ctx.translate(rx + rw / 2, 275);
    ctx.scale(cardScale, cardScale);

    // Soft pulsing crimson aura behind #declaude card
    if (t >= 5.2) {
      const auraP = prog(t, 5.2, 0.6, easeOutCubic);
      ctx.save();
      ctx.globalAlpha = auraP * (0.14 + 0.08 * pulse);
      roundRectPath(ctx, -rw / 2 - 10, -110 - 10, rw + 20, 220 + 20, 30);
      ctx.fillStyle = COLORS.crimson;
      ctx.fill();
      ctx.restore();
    }

    drawCard(ctx, -rw / 2, -110, rw, 220, {
      r: 24,
      fill: COLORS.card,
      border: t >= 5.3 ? COLORS.crimson : COLORS.borderStrong,
      shadowColor: 'rgba(225, 29, 72, 0.14)',
      shadowBlur: 32,
      shadowY: 14,
      lineWidth: t >= 5.3 ? 2.5 : 1.5,
    });

    // Real X logo + trending tag
    drawLogo(ctx, imgs.logoX, -rw / 2 + 54, -56, 26);
    drawPill(ctx, -rw / 2 + 185, -56, 'TRENDING ON X', env, {
      bg: COLORS.crimsonSoft,
      color: COLORS.crimson,
      size: 14,
      padX: 14,
      padY: 6,
      dot: true,
    });

    // Big #declaude typography
    ctx.fillStyle = COLORS.crimson;
    ctx.font = fontSpec(900, 82, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('#declaude', -rw / 2 + 40, 26);

    // Live pulsing dot + status pill on right side of card
    const badgeX = rw / 2 - 140;
    drawCard(ctx, badgeX - 100, -18, 200, 74, {
      r: 16,
      fill: COLORS.crimsonSoft,
      border: COLORS.crimsonBorder,
      shadow: false,
    });
    drawLogo(ctx, imgs.logoClaude, badgeX - 60, 19, 32);
    ctx.fillStyle = COLORS.crimson;
    ctx.font = fontSpec(800, 18, env);
    ctx.textAlign = 'left';
    ctx.fillText('CANCELLED', badgeX - 32, 11);
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 14, env);
    ctx.fillText('$200/mo Max', badgeX - 32, 34);

    ctx.restore();

    // 4b) Rising Cancellation Wave Chart Card (bottom-right)
    const chartY = 425;
    const chartH = 510;
    drawCard(ctx, rx, chartY, rw, chartH, {
      r: 24,
      fill: COLORS.card,
      border: COLORS.border,
      shadowBlur: 30,
      shadowY: 14,
    });

    // Chart header
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 26, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Claude Max Cancellation Wave', rx + 36, chartY + 46);

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(500, 17, env);
    ctx.fillText('Public cancellation screenshots posted under #declaude', rx + 36, chartY + 78);

    // Gridlines
    const plotX = rx + 42;
    const plotY = chartY + 124;
    const plotW = rw - 84;
    const plotH = 264;

    ctx.save();
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const gy = plotY + (plotH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(plotX, gy);
      ctx.lineTo(plotX + plotW, gy);
      ctx.stroke();
    }

    // Animated rising wave curve (exponential surge across Dec 18 -> Dec 19)
    const curveP = prog(t, 2.75, 4.6, easeOutCubic);
    const steps = 64;
    const maxStep = Math.floor(steps * curveP);

    if (maxStep >= 1) {
      const getPt = (idx) => {
        const u = idx / steps;
        const val = 0.06 + 0.90 * Math.pow(u, 2.35) + 0.025 * Math.sin(u * 14);
        return {
          x: plotX + u * plotW,
          y: plotY + plotH - clamp(val, 0, 0.98) * plotH,
        };
      };

      // Area fill
      ctx.beginPath();
      const first = getPt(0);
      ctx.moveTo(first.x, plotY + plotH);
      for (let i = 0; i <= maxStep; i++) {
        const p = getPt(i);
        ctx.lineTo(p.x, p.y);
      }
      const last = getPt(maxStep);
      ctx.lineTo(last.x, plotY + plotH);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, plotY, 0, plotY + plotH);
      grad.addColorStop(0, 'rgba(225, 29, 72, 0.26)');
      grad.addColorStop(1, 'rgba(225, 29, 72, 0.02)');
      ctx.fillStyle = grad;
      ctx.fill();

      // Stroke
      ctx.beginPath();
      for (let i = 0; i <= maxStep; i++) {
        const p = getPt(i);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Pulsing tip dot
      ctx.beginPath();
      ctx.arc(last.x, last.y, 13 + pulse * 5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(225, 29, 72, 0.22)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(last.x, last.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.crimson;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.restore();

    // X-axis labels
    const labels = ['Dec 18 · 6PM', 'Dec 19 · 12AM', 'Dec 19 · 8AM', 'Dec 19 · 4PM', 'Dec 19 · Night'];
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 14, env);
    ctx.textBaseline = 'top';
    labels.forEach((lbl, idx) => {
      const lx = plotX + (plotW * idx) / (labels.length - 1);
      ctx.textAlign = idx === 0 ? 'left' : idx === labels.length - 1 ? 'right' : 'center';
      ctx.fillText(lbl, lx, plotY + plotH + 14);
    });

    // Mini cancelled feed chips at bottom of chart card
    const feedChips = [
      { tag: '@natolambert', delay: 6.5 },
      { tag: '@ostrisai', delay: 4.1 },
      { tag: '@ml_builder', delay: 5.0 },
    ];
    feedChips.forEach((chip, i) => {
      const cp = prog(t, chip.delay, 0.45, easeOutBack);
      if (cp <= 0.01) return;
      const cx = rx + 145 + i * 245;
      const cy = chartY + chartH - 46;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(cp, cp);
      drawPill(ctx, 0, 0, `${chip.tag} · CANCELLED`, env, {
        bg: COLORS.crimsonSoft,
        color: COLORS.crimson,
        border: COLORS.crimsonBorder,
        size: 14,
        padX: 14,
        padY: 7,
      });
      ctx.restore();
    });

    ctx.restore();
  }

  ctx.restore();
}

/**
 * ACT 2 (9.80s – 16.20s):
 * REAL GitHub MITNC-1.0 ("MIT + NO CLAUDE") browser capture paired with real GitHub logo
 * and animated highlights sweeping over "MIT + NO CLAUDE" and "Anthropic, PBC".
 */
export function drawAct2GithubRepo(ctx, t, env, imgs) {
  if (t < 9.6 || t > 16.5) return;

  const enterP = prog(t, 9.85, 0.95, easeOutQuart);
  const exitP = prog(t, 15.15, 0.85, easeInOutCubic);
  const alpha = clamp(enterP * 1.3) * (1 - exitP);
  if (alpha <= 0.005) return;

  ctx.save();
  ctx.globalAlpha = alpha;

  // Browser shot enters from right, exits smoothly upward-left for Act 3 split diagram
  const bx = 92 + lerp(1100, 0, enterP) - exitP * 1250;
  const by = 128;
  const bw = 1170;
  const bh = 816;

  // Highlights on the real GitHub screenshot (article-github-com-5069a1.png, 2560x1800)
  const hlTitle = prog(t, 12.65, 0.7, easeOutCubic);
  const hlAnthropic1 = prog(t, 13.75, 0.65, easeOutCubic);
  const hlAnthropic2 = prog(t, 14.2, 0.65, easeOutCubic);

  drawBrowserShot(ctx, imgs.githubRepo, bx, by, bw, bh, env, {
    urlLabel: 'github.com/the-shop/mitnc',
    scrollFrac: 0.02,
    highlights: [
      {
        // "MIT + NO CLAUDE License (MITNC-1.0)"
        rx: 0.048,
        ry: 0.21,
        rw: 0.468,
        rh: 0.048,
        progress: hlTitle,
        fill: 'rgba(91, 75, 255, 0.20)',
        stroke: COLORS.indigo,
      },
      {
        // "except Anthropic, PBC."
        rx: 0.292,
        ry: 0.33,
        rw: 0.14,
        rh: 0.026,
        progress: hlAnthropic1,
        fill: 'rgba(225, 29, 72, 0.26)',
        stroke: COLORS.crimson,
      },
      {
        // "Anthropic, PBC" in paragraph
        rx: 0.44,
        ry: 0.406,
        rw: 0.092,
        rh: 0.026,
        progress: hlAnthropic2,
        fill: 'rgba(225, 29, 72, 0.26)',
        stroke: COLORS.crimson,
      },
    ],
  });

  // Right floating summary card anchored by REAL GitHub logo
  const rx = 1300 + lerp(900, 0, enterP) + exitP * 700;
  const ry = 128;
  const rw = 528;
  const rh = 816;

  drawCard(ctx, rx, ry, rw, rh, {
    r: 24,
    fill: COLORS.card,
    border: COLORS.borderStrong,
    shadowBlur: 32,
    shadowY: 14,
  });

  // Real GitHub official logo + badge
  drawCard(ctx, rx + 36, ry + 36, 72, 72, {
    r: 18,
    fill: COLORS.bgSubtle,
    border: COLORS.border,
    shadow: false,
  });
  drawLogo(ctx, imgs.logoGithub, rx + 72, ry + 72, 42);

  drawPill(ctx, rx + 245, ry + 72, 'GITHUB PROTEST LICENSE', env, {
    bg: COLORS.indigoSoft,
    color: COLORS.indigo,
    size: 15,
    padX: 16,
    padY: 8,
  });

  // Big MITNC-1.0 title
  const codePop = prog(t, 10.35, 0.7, easeOutQuart);
  ctx.save();
  ctx.globalAlpha = clamp(0.35 + 0.65 * codePop) * alpha;
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(900, 72, env);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('MITNC-1.0', rx + 36, ry + 195);

  // "MIT + NO CLAUDE" crimson pill
  drawPill(ctx, rx + 186, ry + 270, 'MIT + NO CLAUDE', env, {
    bg: COLORS.crimson,
    color: '#FFFFFF',
    size: 22,
    padX: 22,
    padY: 11,
  });
  ctx.restore();

  // Divider
  ctx.fillStyle = COLORS.border;
  ctx.fillRect(rx + 36, ry + 332, rw - 72, 1.5);

  // Clause 1: Standard MIT (emerald)
  const c1 = prog(t, 11.15, 0.65, easeOutQuart);
  if (c1 > 0.01) {
    ctx.save();
    ctx.globalAlpha = c1 * alpha;
    drawCard(ctx, rx + 36, ry + 364 + lerp(24, 0, c1), rw - 72, 168, {
      r: 18,
      fill: COLORS.emeraldSoft,
      border: COLORS.emeraldBorder,
      shadow: false,
    });
    drawCheckBadge(ctx, rx + 82, ry + 448 + lerp(24, 0, c1), 22);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 24, env);
    ctx.textAlign = 'left';
    ctx.fillText('Standard MIT Terms', rx + 120, ry + 428 + lerp(24, 0, c1));
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 17, env);
    ctx.fillText('Permissive open-source rights', rx + 120, ry + 462 + lerp(24, 0, c1));
    ctx.fillText('for everyone else on Earth.', rx + 120, ry + 488 + lerp(24, 0, c1));
    ctx.restore();
  }

  // Clause 2: Anthropic Excluded (crimson + real Anthropic logo)
  const c2 = prog(t, 13.85, 0.55, easeOutQuart);
  if (c2 > 0.01) {
    ctx.save();
    ctx.globalAlpha = c2 * alpha;
    const cy2 = ry + 562 + lerp(24, 0, c2);
    drawCard(ctx, rx + 36, cy2, rw - 72, 212, {
      r: 18,
      fill: COLORS.crimsonSoft,
      border: COLORS.crimson,
      shadow: false,
      lineWidth: 2,
    });

    // Real Anthropic logo
    drawCard(ctx, rx + 62, cy2 + 28, 178, 56, {
      r: 12,
      fill: '#FFFFFF',
      border: COLORS.crimsonBorder,
      shadow: false,
    });
    drawLogo(ctx, imgs.logoAnthropic, rx + 151, cy2 + 56, 30);

    // Stamp EXCLUDED
    const stP = prog(t, 14.15, 0.4, easeOutBack);
    if (stP > 0.01) {
      drawStamp(ctx, rx + rw - 134, cy2 + 56, 'EXCLUDED', env, {
        scale: lerp(1.4, 0.92, stP),
        angle: -0.07,
        size: 18,
        padX: 14,
        padY: 6,
      });
    }

    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 22, env);
    ctx.textAlign = 'left';
    ctx.fillText('Explicitly Carves Out Anthropic', rx + 62, cy2 + 126);
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 16, env);
    ctx.fillText('No rights granted to Anthropic, PBC', rx + 62, cy2 + 160);
    ctx.fillText('or its crawlers & training pipelines.', rx + 62, cy2 + 184);
    ctx.restore();
  }

  ctx.restore();
}

/**
 * ACT 3 (15.20s – 24.90s):
 * Visual Rights Split Diagram:
 * Top center MITNC-1.0 License hub (real GitHub logo) splits into:
 * - Left: EVERYONE ON EARTH (emerald checkmarks: Copy, Modify, Distribute, Commercial)
 * - Right: ANTHROPIC, PBC (real Anthropic logo stamped BARRED in crimson;
 *   Crawlers, Employees, and Training Pipelines locked out in exact sync with voice).
 */
export function drawAct3MitSplitDiagram(ctx, t, env, imgs) {
  if (t < 15.1 || t > 25.1) return;

  const enterP = prog(t, 15.35, 0.85, easeOutQuart);
  const exitP = prog(t, 24.15, 0.75, easeInOutCubic);
  const alpha = clamp(enterP * 1.4) * (1 - exitP);
  if (alpha <= 0.005) return;

  ctx.save();
  ctx.globalAlpha = alpha;
  const ySlide = lerp(36, 0, enterP) - exitP * 40;
  ctx.translate(0, ySlide);

  // 1) Top Center License Hub Card
  const hubW = 540;
  const hubH = 116;
  const hubX = 960 - hubW / 2;
  const hubY = 76;

  drawCard(ctx, hubX, hubY, hubW, hubH, {
    r: 22,
    fill: COLORS.card,
    border: COLORS.indigoBorder,
    shadowColor: 'rgba(91, 75, 255, 0.14)',
    shadowBlur: 30,
    shadowY: 12,
    lineWidth: 2,
  });

  drawLogo(ctx, imgs.logoGithub, hubX + 60, hubY + hubH / 2, 46);
  ctx.fillStyle = COLORS.ink;
  ctx.font = fontSpec(900, 32, env);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('MITNC-1.0 License', hubX + 104, hubY + 42);

  ctx.fillStyle = COLORS.indigo;
  ctx.font = fontSpec(700, 17, env);
  ctx.fillText('OPEN-SOURCE RIGHTS DISTRIBUTION', hubX + 104, hubY + 78);

  // 2) Animated Connector Pipes from Hub -> Left (Emerald) and Right (Crimson)
  const leftPipeP = prog(t, 15.75, 0.75, easeOutCubic);
  const rightPipeP = prog(t, 18.2, 0.65, easeOutCubic);

  // Left emerald branch
  ctx.save();
  ctx.strokeStyle = COLORS.emerald;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(810, hubY + hubH);
  ctx.bezierCurveTo(810, 250, 490, 225, 490, 286);
  ctx.setLineDash([420, 420]);
  ctx.lineDashOffset = 420 * (1 - leftPipeP);
  ctx.stroke();
  ctx.setLineDash([]);

  // Flowing emerald particle along left branch
  if (leftPipeP > 0.85) {
    const u = (t * 0.85) % 1;
    const px = lerp(810, 490, u);
    const py = lerp(hubY + hubH, 286, u) - Math.sin(u * Math.PI) * 18;
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.emerald;
    ctx.fill();
  }
  ctx.restore();

  // Right crimson branch (hits a barrier gate)
  ctx.save();
  ctx.strokeStyle = rightPipeP > 0.05 ? COLORS.crimson : COLORS.borderStrong;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1110, hubY + hubH);
  ctx.bezierCurveTo(1110, 250, 1430, 225, 1430, 286);
  ctx.setLineDash([420, 420]);
  ctx.lineDashOffset = 420 * (1 - rightPipeP);
  ctx.stroke();
  ctx.setLineDash([]);

  // Crimson barrier X badge on right branch at "except Anthropic" (18.4s)
  const barBadgeP = prog(t, 18.4, 0.4, easeOutBack);
  if (barBadgeP > 0.01) {
    ctx.save();
    ctx.translate(1275, 238);
    ctx.scale(barBadgeP, barBadgeP);
    drawCrossBadge(ctx, 0, 0, 24, COLORS.crimson, '#FFFFFF');
    ctx.restore();
  }
  ctx.restore();

  // 3) LEFT PANEL: EVERYONE ON EARTH (Emerald Standard MIT Rights)
  const leftCardIn = prog(t, 15.8, 0.7, easeOutQuart);
  if (leftCardIn > 0.01) {
    const lx = 110;
    const ly = 286 + lerp(32, 0, leftCardIn);
    const lw = 760;
    const lh = 680;

    ctx.save();
    ctx.globalAlpha = leftCardIn * alpha;

    drawCard(ctx, lx, ly, lw, lh, {
      r: 24,
      fill: COLORS.card,
      border: COLORS.emerald,
      shadowColor: 'rgba(16, 185, 129, 0.14)',
      shadowBlur: 32,
      shadowY: 14,
      lineWidth: 2.5,
    });

    // Emerald top header band
    roundRectPath(ctx, lx, ly, lw, 118, 24);
    ctx.fillStyle = COLORS.emeraldSoft;
    ctx.fill();
    ctx.fillRect(lx, ly + 94, lw, 24);

    drawCheckBadge(ctx, lx + 56, ly + 59, 26, '#FFFFFF', COLORS.emerald);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(900, 34, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Everyone on Earth', lx + 98, ly + 46);

    ctx.fillStyle = COLORS.emerald;
    ctx.font = fontSpec(700, 17, env);
    ctx.fillText('STANDARD MIT OPEN-SOURCE RIGHTS GRANTED', lx + 98, ly + 82);

    // 4 Emerald Rights Rows
    const rights = [
      { title: 'Copy, Modify & Merge', sub: 'Full freedom to fork, edit, and build', at: 16.0 },
      { title: 'Publish & Distribute', sub: 'Share code, research, benchmarks & weights', at: 16.45 },
      { title: 'Sublicense & Commercial Use', sub: 'Ship freely in startups and products', at: 16.9 },
      { title: 'Independent Devs & Other Labs', sub: 'Unrestricted open-source collaboration', at: 17.35 },
    ];

    rights.forEach((item, idx) => {
      const rp = prog(t, item.at, 0.45, easeOutBack);
      if (rp <= 0.01) return;
      const ry = ly + 150 + idx * 108;
      ctx.save();
      ctx.globalAlpha = clamp(rp * 1.4) * alpha;
      drawCard(ctx, lx + 34, ry + lerp(16, 0, clamp(rp)), lw - 68, 88, {
        r: 16,
        fill: COLORS.bg,
        border: COLORS.emeraldBorder,
        shadow: false,
      });
      drawCheckBadge(ctx, lx + 78, ry + 44 + lerp(16, 0, clamp(rp)), 20);

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 22, env);
      ctx.textAlign = 'left';
      ctx.fillText(item.title, lx + 116, ry + 32 + lerp(16, 0, clamp(rp)));

      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 16, env);
      ctx.fillText(item.sub, lx + 116, ry + 60 + lerp(16, 0, clamp(rp)));
      ctx.restore();
    });

    // Bottom emerald status pill
    drawPill(ctx, lx + lw / 2, ly + lh - 46, '✓  100% PERMISSIVE MIT LICENSE', env, {
      bg: COLORS.emerald,
      color: '#FFFFFF',
      size: 17,
      padX: 24,
      padY: 10,
    });

    ctx.restore();
  }

  // 4) RIGHT PANEL: ANTHROPIC, PBC (Stamped BARRED in Crimson)
  const rightCardIn = prog(t, 18.25, 0.65, easeOutQuart);
  if (rightCardIn > 0.01) {
    const rx = 1050;
    const ry = 286 + lerp(32, 0, rightCardIn);
    const rw = 760;
    const rh = 680;

    ctx.save();
    ctx.globalAlpha = rightCardIn * alpha;

    drawCard(ctx, rx, ry, rw, rh, {
      r: 24,
      fill: COLORS.card,
      border: COLORS.crimson,
      shadowColor: 'rgba(225, 29, 72, 0.16)',
      shadowBlur: 34,
      shadowY: 14,
      lineWidth: 2.5,
    });

    // Crimson top header band with REAL Anthropic logo
    roundRectPath(ctx, rx, ry, rw, 118, 24);
    ctx.fillStyle = COLORS.crimsonSoft;
    ctx.fill();
    ctx.fillRect(rx, ry + 94, rw, 24);

    // Real Anthropic logo box
    drawCard(ctx, rx + 32, ry + 26, 210, 66, {
      r: 14,
      fill: '#FFFFFF',
      border: COLORS.crimsonBorder,
      shadow: false,
    });
    drawLogo(ctx, imgs.logoAnthropic, rx + 137, ry + 59, 34);

    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(900, 28, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Anthropic, PBC', rx + 264, ry + 46);

    ctx.fillStyle = COLORS.crimson;
    ctx.font = fontSpec(800, 16, env);
    ctx.fillText('ZERO RIGHTS · EXPLICITLY EXCLUDED', rx + 264, ry + 80);

    // Big crimson BARRED stamp slams onto Anthropic header at 18.73s ("Anthropic")
    const barredStampP = prog(t, 18.73, 0.35, easeOutBack);
    if (barredStampP > 0.01) {
      drawStamp(ctx, rx + rw - 118, ry + 62, 'BARRED', env, {
        scale: lerp(1.75, 1.0, barredStampP),
        angle: -0.1,
        size: 26,
        padX: 20,
        padY: 9,
      });
    }

    // 3 Crimson Barred Targets synced precisely to spoken words:
    // "crawlers" @ 20.42, "employees" @ 21.01, "training pipelines" @ 21.85
    const barred = [
      {
        title: 'Anthropic Crawlers & Scrapers',
        sub: 'Automated bots & text/data mining explicitly forbidden',
        at: 20.25,
        tag: 'NO CRAWLERS',
      },
      {
        title: 'Anthropic Employees & Contractors',
        sub: 'Personnel acting on Anthropic’s behalf barred from use',
        at: 20.95,
        tag: 'NO EMPLOYEES',
      },
      {
        title: 'Training & Evaluation Pipelines',
        sub: 'Pretraining, post-training, RL & internal research models',
        at: 21.75,
        tag: 'NO TRAINING',
      },
    ];

    barred.forEach((item, idx) => {
      const bp = prog(t, item.at, 0.45, easeOutBack);
      if (bp <= 0.01) return;
      const itemY = ry + 158 + idx * 142;
      const dy = lerp(24, 0, clamp(bp));
      ctx.save();
      ctx.globalAlpha = clamp(bp * 1.4) * alpha;

      drawCard(ctx, rx + 34, itemY + dy, rw - 68, 118, {
        r: 18,
        fill: COLORS.crimsonSoft,
        border: COLORS.crimson,
        shadow: false,
        lineWidth: 2,
      });

      drawCrossBadge(ctx, rx + 82, itemY + 59 + dy, 24, COLORS.crimson, '#FFFFFF');

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 24, env);
      ctx.textAlign = 'left';
      ctx.fillText(item.title, rx + 124, itemY + 42 + dy);

      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 16, env);
      ctx.fillText(item.sub, rx + 124, itemY + 76 + dy);

      // Right crimson BLOCKED tag
      drawPill(ctx, rx + rw - 118, itemY + 59 + dy, item.tag, env, {
        bg: '#FFFFFF',
        color: COLORS.crimson,
        border: COLORS.crimson,
        size: 13,
        padX: 12,
        padY: 6,
      });

      ctx.restore();
    });

    // Bottom crimson prohibition banner at "from touching the code" (23.0s)
    const lockP = prog(t, 22.95, 0.45, easeOutBack);
    if (lockP > 0.01) {
      ctx.save();
      ctx.translate(rx + rw / 2, ry + rh - 46);
      ctx.scale(lockP, lockP);
      drawPill(ctx, 0, 0, '✕  BARRED FROM TOUCHING THE CODE', env, {
        bg: COLORS.crimson,
        color: '#FFFFFF',
        size: 17,
        padX: 24,
        padY: 10,
      });
      ctx.restore();
    }

    ctx.restore();
  }

  ctx.restore();
}

/**
 * ACT 4 & ACT 5 (24.40s – 50.56s):
 * - Act 4 (24.40s – 36.85s): Real GitHub MITNC-1.0 browser capture returns on left with animated
 *   highlight over the stars counter, beside a surging 48-hour GitHub Star Counter card (top-right)
 *   and an OSI Non-Compliant legal nuance card (bottom-right).
 * - Act 5 (36.85s – 50.56s): GitHub capture shifts smoothly left and stays anchored while the right
 *   stage moves beyond legal enforceability to Developer Trust — showing years of developer workflow
 *   pipelines connected to the real Claude logo, then visibly detaching & unplugging from Claude
 *   in motion at t=50.56s to hand off seamlessly to sec06!
 */
export function drawAct4And5(ctx, t, env, imgs) {
  if (t < 24.3) return;

  const enterP = prog(t, 24.5, 0.85, easeOutQuart);
  const act5Shift = prog(t, 36.85, 0.95, easeInOutCubic);

  // 1) PERSISTENT REAL GITHUB MITNC-1.0 BROWSER CAPTURE (left side, shifts tighter left in Act 5 for sec06 handoff)
  const bx = lerp(92 - lerp(960, 0, enterP), 72, act5Shift);
  const by = lerp(136, 174, act5Shift);
  const bw = lerp(990, 680, act5Shift);
  const bh = lerp(808, 720, act5Shift);

  const hlStars = prog(t, 25.8, 0.65, easeOutCubic);
  const hlAnthropicEnd = prog(t, 37.5, 0.7, easeOutCubic);

  ctx.save();
  ctx.globalAlpha = clamp(enterP * 1.4);

  // Small label pill above browser capture in Act 5
  if (act5Shift > 0.1) {
    ctx.save();
    ctx.globalAlpha = act5Shift;
    drawPill(ctx, bx + 178, by - 28, 'GITHUB · MITNC-1.0 PROTEST LICENSE', env, {
      bg: COLORS.card,
      color: COLORS.ink,
      border: COLORS.borderStrong,
      size: 14,
      padX: 16,
      padY: 7,
      dot: true,
      dotColor: COLORS.crimson,
    });
    ctx.restore();
  }

  drawBrowserShot(ctx, imgs.githubRepo, bx, by, bw, bh, env, {
    urlLabel: 'github.com/the-shop/mitnc',
    scrollFrac: lerp(0.0, 0.08, act5Shift),
    highlights: [
      {
        // "19.6k stars" in right sidebar of the real GitHub screenshot
        rx: 0.755,
        ry: 0.214,
        rw: 0.098,
        rh: 0.028,
        progress: hlStars * (1 - act5Shift * 0.4),
        fill: 'rgba(245, 158, 11, 0.30)',
        stroke: COLORS.amber,
      },
      {
        // "except Anthropic, PBC." stays highlighted during the trust-break transition
        rx: 0.292,
        ry: 0.33,
        rw: 0.14,
        rh: 0.026,
        progress: Math.max(hlStars * 0.7, hlAnthropicEnd),
        fill: 'rgba(225, 29, 72, 0.24)',
        stroke: COLORS.crimson,
      },
    ],
  });
  ctx.restore();

  // 2) ACT 4 RIGHT CARDS: 48-Hour Star Surge (top-right) + OSI Non-Compliant Nuance (bottom-right)
  const act4RightExit = prog(t, 36.65, 0.7, easeInOutCubic);
  if (act4RightExit < 0.995) {
    const rx = 1120 + lerp(800, 0, enterP) + act4RightExit * 860;
    const rw = 710;
    const rAlpha = clamp(enterP * 1.3) * (1 - act4RightExit);

    ctx.save();
    ctx.globalAlpha = rAlpha;

    // 2a) TOP-RIGHT: 48-Hour GitHub Star Surge Card
    const starY = 136;
    const starH = 382;
    drawCard(ctx, rx, starY, rw, starH, {
      r: 24,
      fill: COLORS.card,
      border: COLORS.borderStrong,
      shadowBlur: 32,
      shadowY: 14,
    });

    // Real GitHub logo + 48 HOURS pill
    drawLogo(ctx, imgs.logoGithub, rx + 52, starY + 52, 36);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 24, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('GitHub Star Surge', rx + 84, starY + 52);

    drawPill(ctx, rx + rw - 118, starY + 52, 'WITHIN 48 HOURS', env, {
      bg: COLORS.amberSoft,
      color: '#B45309',
      border: 'rgba(245, 158, 11, 0.38)',
      size: 14,
      padX: 16,
      padY: 7,
    });

    // Rolling Star Counter (surging from 0 -> 19,600 matching the real repo screenshot)
    const countP = prog(t, 25.15, 2.75, easeOutQuart);
    const starVal = Math.round(lerp(120, 19600, countP));
    const formatted = starVal >= 1000 ? `${(starVal / 1000).toFixed(1)}K+` : `${starVal}`;

    drawStarIcon(ctx, rx + 78, starY + 152, 32, COLORS.amber);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(900, 84, env);
    ctx.textAlign = 'left';
    ctx.fillText(formatted, rx + 126, starY + 156);
    const numW = ctx.measureText(formatted).width;

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(700, 22, env);
    ctx.fillText('STARS', rx + 126 + numW + 20, starY + 170);

    // Exponential star curve inside bottom of card
    const spX = rx + 42;
    const spY = starY + 224;
    const spW = rw - 84;
    const spH = 116;

    ctx.save();
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(spX, spY + spH);
    ctx.lineTo(spX + spW, spY + spH);
    ctx.stroke();

    const curveSteps = 44;
    const maxS = Math.floor(curveSteps * countP);
    if (maxS >= 1) {
      const pt = (i) => {
        const u = i / curveSteps;
        return {
          x: spX + u * spW,
          y: spY + spH - Math.pow(u, 2.2) * (spH - 12),
        };
      };
      ctx.beginPath();
      ctx.moveTo(spX, spY + spH);
      for (let i = 0; i <= maxS; i++) {
        const p = pt(i);
        ctx.lineTo(p.x, p.y);
      }
      const endP = pt(maxS);
      ctx.lineTo(endP.x, spY + spH);
      ctx.closePath();
      const sGrad = ctx.createLinearGradient(0, spY, 0, spY + spH);
      sGrad.addColorStop(0, 'rgba(245, 158, 11, 0.28)');
      sGrad.addColorStop(1, 'rgba(245, 158, 11, 0.02)');
      ctx.fillStyle = sGrad;
      ctx.fill();

      ctx.beginPath();
      for (let i = 0; i <= maxS; i++) {
        const p = pt(i);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = COLORS.amber;
      ctx.lineWidth = 4;
      ctx.stroke();

      drawStarIcon(ctx, endP.x, endP.y, 11, COLORS.amber);
    }
    ctx.restore();

    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(600, 14, env);
    ctx.textAlign = 'left';
    ctx.fillText('Hour 0', spX, spY + spH + 18);
    ctx.textAlign = 'center';
    ctx.fillText('24 Hours', spX + spW / 2, spY + spH + 18);
    ctx.textAlign = 'right';
    ctx.fillText('48 Hours · Thousands of Stars', spX + spW, spY + spH + 18);

    // 2b) BOTTOM-RIGHT: OSI Non-Compliant Nuance Card (enters at 28.4s)
    const osiIn = prog(t, 28.45, 0.75, easeOutQuart);
    if (osiIn > 0.01) {
      const oy = 548 + lerp(44, 0, osiIn);
      const oh = 396;
      ctx.save();
      ctx.globalAlpha = osiIn * rAlpha;

      drawCard(ctx, rx, oy, rw, oh, {
        r: 24,
        fill: COLORS.card,
        border: t >= 32.5 ? COLORS.crimsonBorder : COLORS.borderStrong,
        shadowBlur: 30,
        shadowY: 14,
        lineWidth: 2,
      });

      drawPill(ctx, rx + 168, oy + 46, 'LEGAL NUANCE · OSI REVIEW', env, {
        bg: COLORS.indigoSoft,
        color: COLORS.indigo,
        size: 14,
        padX: 16,
        padY: 7,
      });

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 28, env);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Open Source Initiative (OSI)', rx + 36, oy + 102);

      // Rule box
      drawCard(ctx, rx + 36, oy + 136, rw - 72, 118, {
        r: 16,
        fill: COLORS.bg,
        border: COLORS.border,
        shadow: false,
      });
      ctx.fillStyle = COLORS.indigo;
      ctx.font = fontSpec(800, 15, env);
      ctx.fillText('OSI DEFINITION · CRITERION #5', rx + 58, oy + 166);
      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(700, 21, env);
      ctx.fillText('No Discrimination Against Persons or Groups', rx + 58, oy + 198);
      ctx.fillStyle = COLORS.slate;
      ctx.font = fontSpec(500, 16, env);
      ctx.fillText('Banning a specific company fails official open-source status.', rx + 58, oy + 228);

      // Crimson DISQUALIFIED / NOT OSI-COMPLIANT stamp at 32.5s ("disqualifies")
      const dqP = prog(t, 32.52, 0.45, easeOutBack);
      if (dqP > 0.01) {
        drawStamp(ctx, rx + rw / 2, oy + 322, 'NOT OSI-COMPLIANT', env, {
          scale: lerp(1.5, 1.0, dqP),
          angle: -0.04,
          size: 24,
          padX: 24,
          padY: 10,
        });
      }

      ctx.restore();
    }

    ctx.restore();
  }

  // 3) ACT 5 RIGHT STAGE (37.0s – 50.56s):
  // Beyond Legal Enforceability -> Years of Developer Trust -> Developer Workflow Pipelines Detaching from Real Claude Logo (for sec06!)
  const act5In = prog(t, 37.1, 0.85, easeOutQuart);
  if (act5In > 0.01) {
    const sx = 796 + lerp(120, 0, act5In);
    const sy = 104;
    const sw = 1052;
    const sh = 876;

    ctx.save();
    ctx.globalAlpha = act5In;

    // Top contrast pill: Legal Enforceability (crossed out) -> Developer Trust (dominant)
    const trustFocus = prog(t, 39.2, 0.75, easeOutQuart);
    drawCard(ctx, sx, sy, sw, 118, {
      r: 22,
      fill: COLORS.card,
      border: COLORS.borderStrong,
      shadowBlur: 24,
      shadowY: 10,
    });

    // Left faded: Legal Enforceability
    ctx.save();
    ctx.globalAlpha = lerp(1, 0.42, trustFocus) * act5In;
    ctx.fillStyle = COLORS.slate;
    ctx.font = fontSpec(700, 22, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Legal Enforceability', sx + 40, sy + 59);
    // Subtle strike line
    ctx.strokeStyle = COLORS.slate;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(sx + 36, sy + 59);
    ctx.lineTo(sx + 36 + 225 * trustFocus, sy + 59);
    ctx.stroke();
    ctx.restore();

    // Arrow
    ctx.fillStyle = COLORS.indigo;
    ctx.font = fontSpec(800, 26, env);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('→', sx + 318, sy + 59);

    // Right dominant: DEVELOPER TRUST & LOYALTY
    drawPill(ctx, sx + 565, sy + 59, 'DEVELOPER TRUST & ENGINEER LOYALTY', env, {
      bg: t >= 47.0 ? COLORS.crimsonSoft : COLORS.indigoSoft,
      color: t >= 47.0 ? COLORS.crimson : COLORS.indigo,
      border: t >= 47.0 ? COLORS.crimsonBorder : COLORS.indigoBorder,
      size: 19,
      padX: 24,
      padY: 11,
      dot: true,
    });

    // Main Developer Workflow Pipelines Card (connects to Claude during "spent years choosing Claude",
    // then visibly DETACHES from Claude in final seconds for sec06 rerouting!)
    const pipeCardY = sy + 146;
    const pipeCardH = sh - 146;
    const detachP = prog(t, 46.8, 3.2, easeInOutCubic); // Live motion right through 50.56s!
    const livePulse = 0.5 + 0.5 * Math.sin(t * 6.0);

    drawCard(ctx, sx, pipeCardY, sw, pipeCardH, {
      r: 26,
      fill: COLORS.card,
      border: detachP > 0.2 ? COLORS.crimsonBorder : COLORS.indigoBorder,
      shadowBlur: 32,
      shadowY: 14,
      lineWidth: 2,
    });

    // Card header with multi-year timeline pill
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 28, env);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Developer Workflow Pipelines', sx + 40, pipeCardY + 48);

    const statusLabel =
      detachP > 0.25 ? 'DETACHING FROM CLAUDE →' : 'ENGINEER-FIRST TRUST (2023–2026)';
    drawPill(ctx, sx + sw - 220, pipeCardY + 48, statusLabel, env, {
      bg: detachP > 0.25 ? COLORS.crimsonSoft : COLORS.emeraldSoft,
      color: detachP > 0.25 ? COLORS.crimson : COLORS.emerald,
      border: detachP > 0.25 ? COLORS.crimsonBorder : COLORS.emeraldBorder,
      size: 14,
      padX: 16,
      padY: 7,
      dot: true,
    });

    // REAL CLAUDE HUB on left side of pipeline stage
    const hubCx = sx + 195;
    const hubCy = pipeCardY + 382;
    const hubR = 96;

    // Halo around Claude hub shifts from warm indigo/emerald -> fractured crimson
    ctx.save();
    ctx.beginPath();
    ctx.arc(hubCx, hubCy, hubR + 22 + livePulse * 6, 0, Math.PI * 2);
    ctx.fillStyle =
      detachP > 0.2
        ? `rgba(225, 29, 72, ${0.12 + 0.06 * livePulse})`
        : `rgba(91, 75, 255, ${0.12 + 0.05 * livePulse})`;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(hubCx, hubCy, hubR, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = detachP > 0.2 ? COLORS.crimson : COLORS.indigo;
    ctx.lineWidth = 3.5;
    if (detachP > 0.2) ctx.setLineDash([16, 10]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Real Claude logo inside hub
    drawLogo(ctx, imgs.logoClaude, hubCx, hubCy - 12, 74);
    ctx.fillStyle = COLORS.ink;
    ctx.font = fontSpec(800, 21, env);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Claude', hubCx, hubCy + 48);

    // Real Anthropic logo pill directly beneath Claude hub
    drawCard(ctx, hubCx - 86, hubCy + hubR + 24, 172, 46, {
      r: 23,
      fill: COLORS.bg,
      border: COLORS.borderStrong,
      shadow: false,
    });
    drawLogo(ctx, imgs.logoAnthropic, hubCx, hubCy + hubR + 47, 22);
    ctx.restore();

    // 4 DEVELOPER WORKFLOW PIPELINES (connected during 38.0–46.8s, visibly detaching & pulling right 46.8–50.56s!)
    const pipelines = [
      { label: 'IDE & Code Generation', sub: 'Daily engineering workflows', yOff: -195, delay: 37.8 },
      { label: 'ML & Pretraining Research', sub: 'Tokenizers, optimizers, evals', yOff: -65, delay: 38.2 },
      { label: 'Open-Source Tooling', sub: 'MIT / community repos', yOff: 65, delay: 38.6 },
      { label: 'Production AI Agents', sub: 'Automated developer pipelines', yOff: 195, delay: 39.0 },
    ];

    pipelines.forEach((pipe, idx) => {
      const pIn = prog(t, pipe.delay, 0.65, easeOutQuart);
      if (pIn <= 0.01) return;

      // Staggered detach per pipeline so at t=50.56s they are actively peeling away with motion!
      const pDetach = prog(t, 46.9 + idx * 0.42, 2.4, easeInOutCubic);
      const liveDrift = Math.max(0, t - 48.0) * 16 * (0.7 + idx * 0.12);

      const nodeY = hubCy + pipe.yOff;
      const nodeW = 340;
      const nodeH = 92;
      // Pulls rightward as it detaches, leaving open reroute space for sec06
      const nodeX = sx + sw - nodeW - 44 + pDetach * 28 + Math.sin(t * 2.5 + idx) * 3 * pDetach;

      // Pipe start pulls away from Claude hub right edge (hubCx + hubR) as pDetach grows
      const startXConnected = hubCx + hubR + 6;
      const startYConnected = hubCy + pipe.yOff * 0.28;
      const breakGap = pDetach * 155 + liveDrift * 0.35;
      const pipeStartX = startXConnected + breakGap;
      const pipeStartY = lerp(startYConnected, nodeY, pDetach * 0.45);
      const pipeEndX = nodeX;
      const pipeEndY = nodeY;

      ctx.save();
      ctx.globalAlpha = clamp(pIn * 1.4) * act5In;

      // Ghost dashed broken link stub remaining on Claude hub
      if (pDetach > 0.04) {
        ctx.strokeStyle = 'rgba(225, 29, 72, 0.38)';
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.moveTo(startXConnected, startYConnected);
        ctx.lineTo(pipeStartX - 10, pipeStartY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Crimson disconnect spark / plug cap at detached pipe end
        ctx.beginPath();
        ctx.arc(pipeStartX, pipeStartY, 8 + livePulse * 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(225, 29, 72, 0.25)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pipeStartX, pipeStartY, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.crimson;
        ctx.fill();
      }

      // Main workflow pipeline curve
      const midX = (pipeStartX + pipeEndX) / 2;
      ctx.strokeStyle = pDetach > 0.2 ? COLORS.crimson : COLORS.indigo;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pipeStartX, pipeStartY);
      ctx.bezierCurveTo(midX, pipeStartY, midX, pipeEndY, pipeEndX, pipeEndY);
      ctx.stroke();

      // Animated data packet flowing along pipeline
      const flowU = ((t * 0.9 + idx * 0.23) % 1);
      const pktX = lerp(pipeStartX, pipeEndX, flowU);
      const pktY = lerp(pipeStartY, pipeEndY, easeInOutCubic(flowU));
      ctx.beginPath();
      ctx.arc(pktX, pktY, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = pDetach > 0.2 ? COLORS.crimson : COLORS.emerald;
      ctx.fill();

      // Workflow Node Card on right
      drawCard(ctx, nodeX, nodeY - nodeH / 2, nodeW, nodeH, {
        r: 16,
        fill: pDetach > 0.25 ? COLORS.crimsonSoft : COLORS.bg,
        border: pDetach > 0.25 ? COLORS.crimson : COLORS.indigoBorder,
        shadowBlur: 16,
        shadowY: 6,
        lineWidth: 1.8,
      });

      // Left status dot
      ctx.beginPath();
      ctx.arc(nodeX + 24, nodeY, 6, 0, Math.PI * 2);
      ctx.fillStyle = pDetach > 0.25 ? COLORS.crimson : COLORS.emerald;
      ctx.fill();

      ctx.fillStyle = COLORS.ink;
      ctx.font = fontSpec(800, 19, env);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(pipe.label, nodeX + 42, nodeY - 12);

      ctx.fillStyle = pDetach > 0.25 ? COLORS.crimson : COLORS.slate;
      ctx.font = fontSpec(600, 14, env);
      ctx.fillText(pDetach > 0.25 ? 'UNPLUGGING · REROUTING →' : pipe.sub, nodeX + 42, nodeY + 14);

      ctx.restore();
    });

    ctx.restore();
  }
}
