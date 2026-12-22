import {
  clamp,
  lerp,
  prog,
  easeOutCubic,
  easeInOutCubic,
  easeOutBack,
  easeOutQuart,
} from '/shared/ease.js';
import {
  C,
  font,
  roundRectPath,
  drawCard,
  drawPill,
  drawLogo,
  drawBrowserShot,
  drawLockIcon,
  drawCheckIcon,
  drawSourceTag,
} from './helpers.js';

/**
 * Scene 3 (45.20s – 56.67s):
 * Part A (45.2s – 53.3s): 60–90 Day Government Waiting-Period Calendar beside scrolled real Anthropic blog post.
 * Part B (53.0s – 56.67s): Seamless handoff ending — $200/month Claude Max billing badge slides left
 * as Everyday Coding & Non-LLM ML stays green while AI Research locks in crimson (alive at t=56.67s for sec03).
 */
export function renderScene3(ctx, t, W, H, assets, env) {
  const enterP = prog(t, 45.2, 0.75, easeInOutCubic);
  if (enterP <= 0.001) return;

  // Transition into the final Claude Max handoff composition (52.9s -> 54.0s)
  const handoffP = prog(t, 52.9, 1.05, easeInOutCubic);

  // ── PART A: WAITING PERIOD CALENDAR + REAL BLOG SCROLL ──
  if (handoffP < 0.99) {
    ctx.save();
    ctx.globalAlpha = enterP * (1 - handoffP);
    ctx.translate(-handoffP * 140, -handoffP * 40);

    drawPill(ctx, 232, 86, 'GOVERNMENT WAITING PERIODS', {
      bg: C.crimsonSoft,
      color: C.crimson,
      border: C.crimsonBorder,
      size: 14,
      weight: 800,
      padX: 18,
      padY: 8,
      dot: true,
      env,
    });

    // Left: Scrolled Anthropic real blog capture showing "waiting periods of perhaps 60–90 days"
    const hlWait = prog(t, 50.8, 0.95, easeOutCubic);
    drawBrowserShot(ctx, assets.anthropicBlog, 86, 126, 800, 870, {
      urlLabel: 'anthropic.com/news/expanding-our-safeguards-on-ai-research',
      // Lower text region: paragraphs 3–5 ("we support laws ... waiting periods of perhaps 60–90 days")
      crop: { sx: 0.255, sy: 0.45, sw: 0.485, sh: 0.46 },
      highlights: [
        // Paragraph 4: "waiting periods of perhaps 60–90 days and government power to block"
        { x: 0.05, y: 0.375, w: 0.89, h: 0.105, p: hlWait, color: 'rgba(225, 29, 72, 0.22)' },
      ],
      borderColor: C.borderStrong,
      shadowBlur: 32,
      env,
    });

    // Right: 60–90 Day Waiting Period Calendar Card
    drawWaitingCalendarCard(ctx, 924, 126, 910, 870, t, env);

    drawSourceTag(ctx, 'Source: Anthropic · "Expanding our safeguards on AI research" (Dec 18, 2026)', W, H, 0.72, env);
    ctx.restore();
  }

  // ── PART B: FINAL HANDOFF — $200/MO CLAUDE MAX SLIDES LEFT, GREEN CODING VS CRIMSON AI RESEARCH ──
  if (handoffP > 0.01) {
    renderFinalHandoff(ctx, t, W, H, assets, handoffP, env);
  }
}

function drawWaitingCalendarCard(ctx, x, y, w, h, t, env) {
  drawCard(ctx, x, y, w, h, {
    r: 22,
    fill: '#FFFFFF',
    border: C.border,
    shadowBlur: 30,
  });

  // Hero counter header
  const countP = prog(t, 49.4, 2.2, easeOutCubic);
  const daysNum = Math.round(lerp(1, 90, countP));

  ctx.save();
  ctx.font = font(800, 15, env);
  ctx.fillStyle = C.crimson;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('PROPOSED FEDERAL RULE', x + 44, y + 38);

  ctx.font = font(900, 56, env);
  ctx.fillStyle = C.ink;
  ctx.fillText(countP > 0.82 ? '60–90 Days' : `${daysNum} Days`, x + 44, y + 66);

  ctx.font = font(500, 18, env);
  ctx.fillStyle = C.slate;
  ctx.fillText('Mandatory waiting period before major training runs', x + 44, y + 134);
  ctx.restore();

  // Three 30-day calendar grids (Month 1, Month 2, Month 3)
  const months = [
    { title: 'DAYS 1–30', startDay: 1, accent: C.indigo, soft: C.indigoSoft },
    { title: 'DAYS 31–60', startDay: 31, accent: C.indigo, soft: C.indigoSoft },
    { title: 'DAYS 61–90', startDay: 61, accent: C.crimson, soft: C.crimsonSoft },
  ];

  const mW = (w - 88 - 32) / 3;
  const mY = y + 196;
  const mH = 380;

  for (let m = 0; m < 3; m++) {
    const mx = x + 44 + m * (mW + 16);
    const mo = months[m];

    drawCard(ctx, mx, mY, mW, mH, {
      r: 16,
      fill: C.bgSubtle,
      border: m === 2 && daysNum >= 60 ? C.crimsonBorder : C.border,
      shadow: false,
    });

    ctx.save();
    ctx.font = font(800, 14, env);
    ctx.fillStyle = m === 2 ? C.crimson : C.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(mo.title, mx + mW / 2, mY + 30);

    // 5 cols × 6 rows = 30 day tiles
    const cols = 5;
    const rows = 6;
    const pad = 16;
    const cellGap = 7;
    const cellW = (mW - pad * 2 - cellGap * (cols - 1)) / cols;
    const cellH = (mH - 72 - cellGap * (rows - 1)) / rows;

    for (let d = 0; d < 30; d++) {
      const globalDay = mo.startDay + d;
      const col = d % cols;
      const row = Math.floor(d / cols);
      const cx = mx + pad + col * (cellW + cellGap);
      const cy = mY + 54 + row * (cellH + cellGap);

      const filled = globalDay <= daysNum;
      roundRectPath(ctx, cx, cy, cellW, cellH, 6);
      if (filled) {
        ctx.fillStyle = globalDay > 60 ? C.crimson : C.indigo;
      } else {
        ctx.fillStyle = '#FFFFFF';
      }
      ctx.fill();
      ctx.strokeStyle = filled ? 'transparent' : C.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.font = font(700, 11.5, env);
      ctx.fillStyle = filled ? '#FFFFFF' : C.slateLight;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(globalDay), cx + cellW / 2, cy + cellH / 2 + 0.5);
    }
    ctx.restore();
  }

  // Bottom Locked Training Run Queue Bar
  const qY = y + 612;
  const qH = 210;
  drawCard(ctx, x + 44, qY, w - 88, qH, {
    r: 18,
    fill: '#111318',
    border: C.crimson,
    lineWidth: 1.8,
    shadow: false,
  });

  drawLockIcon(ctx, x + 106, qY + qH / 2, 40, '#FB7185', true);

  ctx.save();
  ctx.font = font(800, 24, env);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Major Frontier Training Run', x + 154, qY + 74);

  ctx.font = font(500, 16, env);
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('Held pending regulatory clearance · Government power to block', x + 154, qY + 112);

  // Progress bar stuck at HOLD
  const pbX = x + 154;
  const pbY = qY + 148;
  const pbW = w - 246;
  roundRectPath(ctx, pbX, pbY, pbW, 14, 7);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fill();
  roundRectPath(ctx, pbX, pbY, pbW * clamp(countP * 0.68, 0.08, 0.68), 14, 7);
  ctx.fillStyle = C.crimson;
  ctx.fill();
  ctx.restore();

  drawPill(ctx, x + w - 166, qY + 74, 'HOLD · 60–90D', {
    bg: 'rgba(225, 29, 72, 0.2)',
    color: '#FB7185',
    border: 'rgba(251, 113, 133, 0.45)',
    size: 13.5,
    weight: 800,
    padX: 16,
    padY: 7,
    dot: true,
    env,
  });
}

function renderFinalHandoff(ctx, t, W, H, assets, handoffP, env) {
  ctx.save();
  ctx.globalAlpha = clamp(handoffP, 0, 1);

  // Subtle ambient pulse so the ending frame is alive and ready for sec03
  const pulse = 0.5 + 0.5 * Math.sin(t * 4.2);

  // ── LEFT: $200/MONTH CLAUDE MAX BILLING BADGE SLIDING LEFT ──
  // Slides from center-left smoothly toward left anchor (x: 110)
  const slideLeft = prog(t, 53.3, 2.2, easeOutQuart);
  const badgeW = 540;
  const badgeH = 540;
  const badgeX = lerp(310, 110, slideLeft);
  const badgeY = (H - badgeH) / 2;

  drawCard(ctx, badgeX, badgeY, badgeW, badgeH, {
    r: 28,
    fill: '#FFFFFF',
    border: C.borderStrong,
    lineWidth: 2,
    shadowColor: 'rgba(17, 19, 24, 0.12)',
    shadowBlur: 40,
    shadowY: 16,
  });

  // Top dark accent header inside billing badge
  ctx.save();
  roundRectPath(ctx, badgeX, badgeY, badgeW, 136, 28);
  ctx.clip();
  ctx.fillStyle = '#111318';
  ctx.fillRect(badgeX, badgeY, badgeW, 136);
  ctx.restore();
  // Square off bottom corners of top band
  ctx.fillStyle = '#111318';
  ctx.fillRect(badgeX, badgeY + 106, badgeW, 30);

  // Real Claude SVG logo + title inside billing badge header
  drawLogo(ctx, assets.claudeLogo, badgeX + 68, badgeY + 68, 52);

  ctx.save();
  ctx.font = font(800, 30, env);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Claude Max', badgeX + 114, badgeY + 56);

  ctx.font = font(600, 15, env);
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('PAID DEVELOPER TIER', badgeX + 114, badgeY + 88);

  // Giant $200/month price figure (dynamically measured so "/ month" never overlaps)
  ctx.font = font(900, 88, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'left';
  const priceText = '$200';
  const priceW = ctx.measureText(priceText).width;
  ctx.fillText(priceText, badgeX + 48, badgeY + 244);

  ctx.font = font(700, 28, env);
  ctx.fillStyle = C.slate;
  ctx.fillText('/ month', badgeX + 48 + priceW + 14, badgeY + 258);

  // Hairline divider
  ctx.fillStyle = C.border;
  ctx.fillRect(badgeX + 48, badgeY + 322, badgeW - 96, 1.5);

  // Billing metadata rows
  ctx.font = font(600, 17, env);
  ctx.fillStyle = C.slate;
  ctx.fillText('Policy Effective', badgeX + 48, badgeY + 372);
  ctx.font = font(800, 17, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'right';
  ctx.fillText('Dec 18, 2026', badgeX + badgeW - 48, badgeY + 372);

  ctx.textAlign = 'left';
  ctx.font = font(600, 17, env);
  ctx.fillStyle = C.slate;
  ctx.fillText('Next Opus Model', badgeX + 48, badgeY + 422);
  ctx.font = font(800, 17, env);
  ctx.fillStyle = C.crimson;
  ctx.textAlign = 'right';
  ctx.fillText('Pretraining Blocked', badgeX + badgeW - 48, badgeY + 422);
  ctx.restore();

  drawPill(ctx, badgeX + badgeW / 2, badgeY + 486, 'ACTIVE SUBSCRIPTION · RESTRICTED', {
    bg: C.crimsonSoft,
    color: C.crimson,
    border: C.crimsonBorder,
    size: 13.5,
    weight: 800,
    padX: 18,
    padY: 8,
    dot: true,
    env,
  });

  // ── RIGHT: TWO SPLIT CAPABILITY CARDS (GREEN ALLOWED vs CRIMSON LOCKED) ──
  const rightX = badgeX + badgeW + 58;
  const rightW = W - rightX - 106;
  const cardH = 252;

  // Card 1: Everyday Coding & Non-LLM ML (EMERALD GREEN)
  const c1Y = badgeY;
  const c1P = prog(t, 53.3, 0.75, easeOutQuart);
  ctx.save();
  ctx.globalAlpha = handoffP * c1P;
  drawCard(ctx, rightX, c1Y, rightW, cardH, {
    r: 22,
    fill: '#FFFFFF',
    border: C.emeraldBorder,
    lineWidth: 2,
    shadowColor: 'rgba(16, 185, 129, 0.12)',
    shadowBlur: 28,
    shadowY: 10,
  });

  // Left emerald accent bar
  ctx.save();
  roundRectPath(ctx, rightX, c1Y, 10, cardH, 5);
  ctx.fillStyle = C.emerald;
  ctx.fill();
  ctx.restore();

  drawCheckIcon(ctx, rightX + 64, c1Y + 68, 42, C.emerald);

  ctx.font = font(800, 30, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Everyday Coding & Non-LLM ML', rightX + 104, c1Y + 56);

  ctx.font = font(500, 18, env);
  ctx.fillStyle = C.slate;
  ctx.fillText('Web apps, scripts, vision & general engineering', rightX + 104, c1Y + 92);

  drawPill(ctx, rightX + rightW - 116, c1Y + 68, 'ALLOWED', {
    bg: C.emeraldSoft,
    color: C.emerald,
    border: C.emeraldBorder,
    size: 15,
    weight: 900,
    padX: 18,
    padY: 8,
    dot: true,
    env,
  });

  // Live green throughput pills spaced evenly across the card
  const greenTags = ['App Code', 'Debugging', 'Classical ML', 'APIs'];
  for (let i = 0; i < greenTags.length; i++) {
    const cx = rightX + 180 + i * 246;
    drawPill(ctx, cx, c1Y + 178, greenTags[i], {
      bg: C.emeraldSoft,
      color: '#047857',
      border: C.emeraldBorder,
      size: 15,
      weight: 700,
      padX: 22,
      padY: 10,
      env,
    });
  }
  ctx.restore();

  // Card 2: AI / LLM Pretraining Research (CRIMSON LOCKED)
  const c2Y = badgeY + badgeH - cardH;
  const c2P = prog(t, 53.65, 0.75, easeOutBack);
  ctx.save();
  ctx.globalAlpha = handoffP * clamp(c2P, 0, 1);
  drawCard(ctx, rightX, c2Y, rightW, cardH, {
    r: 22,
    fill: C.crimsonSoft,
    border: C.crimson,
    lineWidth: 2.2,
    shadowColor: `rgba(225, 29, 72, ${0.14 + 0.08 * pulse})`,
    shadowBlur: 34,
    shadowY: 12,
  });

  // Left crimson accent bar
  ctx.save();
  roundRectPath(ctx, rightX, c2Y, 10, cardH, 5);
  ctx.fillStyle = C.crimson;
  ctx.fill();
  ctx.restore();

  // Pulsing ring around crimson lock
  ctx.beginPath();
  ctx.arc(rightX + 64, c2Y + 68, 25 + pulse * 4, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(225, 29, 72, ${0.35 * (1 - pulse * 0.4)})`;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  drawLockIcon(ctx, rightX + 64, c2Y + 68, 36, C.crimson, true);

  ctx.font = font(800, 30, env);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('AI Pretraining Research', rightX + 104, c2Y + 56);

  ctx.font = font(500, 18, env);
  ctx.fillStyle = C.crimson;
  ctx.fillText('Blocked on next Opus · Auto-downgraded to older model', rightX + 104, c2Y + 92);

  drawPill(ctx, rightX + rightW - 116, c2Y + 68, 'LOCKED', {
    bg: C.crimson,
    color: '#FFFFFF',
    size: 15,
    weight: 900,
    padX: 20,
    padY: 8,
    env,
  });

  const redTags = ['Tokenizers', 'Architectures', 'Optimizers', 'Scaling Laws'];
  for (let i = 0; i < redTags.length; i++) {
    const cx = rightX + 180 + i * 246;
    drawPill(ctx, cx, c2Y + 178, redTags[i], {
      bg: '#FFFFFF',
      color: C.crimson,
      border: C.crimsonBorder,
      size: 15,
      weight: 700,
      padX: 22,
      padY: 10,
      env,
    });
  }
  ctx.restore();

  drawSourceTag(ctx, 'Source: Anthropic · Expanding our safeguards on AI research (Dec 18, 2026)', W, H, 0.72, env);
  ctx.restore();
}
