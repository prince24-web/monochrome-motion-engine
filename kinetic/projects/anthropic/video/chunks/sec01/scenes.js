import { COLORS, fontSpec } from '/shared/theme.js';
import {
  clamp,
  lerp,
  prog,
  easeOutCubic,
  easeInCubic,
  easeInOutCubic,
  easeOutQuart,
  easeOutExpo,
  easeOutBack,
} from '/shared/ease.js';
import {
  roundRectPath,
  drawCard,
  drawPill,
  drawSourceTag,
  drawLogo,
  drawBrowserShot,
  drawTweetCard,
  drawLockIcon,
  drawShieldBlockIcon,
  drawCubicBezierProgress,
  sampleCubicBezier,
} from './ui.js';

// ---------------------------------------------------------------------------
// SCENE 1 (0.00 – 9.20s): Dec 18, 2026 Breaking Policy Card + Revolt Ripples
// Narration: "On December 18, 2026, Anthropic published a policy post that
//             triggered one of the loudest developer revolts in recent AI history."
// ---------------------------------------------------------------------------
export function renderScene1Breaking(ctx, t, env, imgs) {
  const W = env.width;
  const H = env.height;
  const cx = W / 2;
  const cy = H / 2;

  const enter = prog(t, -0.05, 0.72, easeOutQuart);
  const exit = prog(t, 8.35, 0.68, easeInCubic);
  if (exit >= 1) return;

  ctx.save();
  const exitSlideX = -exit * 420;
  ctx.globalAlpha = clamp((1 - exit) * prog(t, -0.08, 0.35, easeOutCubic), 0, 1);
  ctx.translate(exitSlideX, 0);

  // Expanding crimson shockwaves when "triggered one of the loudest developer revolts" hits (4.48s+)
  const revoltP = prog(t, 4.48, 0.65, easeOutCubic);
  if (revoltP > 0) {
    for (let i = 0; i < 3; i++) {
      const waveT = ((t - 4.48) * 0.55 + i * 0.33) % 1;
      if (t - 4.48 >= i * 0.25) {
        const rad = lerp(220, 760, easeOutCubic(waveT));
        const alpha = (1 - waveT) * 0.24 * revoltP;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = COLORS.crimson;
        ctx.globalAlpha = alpha * (1 - exit);
        ctx.lineWidth = lerp(3.5, 1, waveT);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  // Main breaking card
  const cardW = 1040;
  const cardH = 510;
  const floatY = Math.sin(t * 1.9) * 4;
  const cardScale = lerp(0.92, 1, enter);
  const cardY = cy - cardH / 2 + lerp(48, 0, enter) + floatY;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(cardScale, cardScale);
  ctx.translate(-cx, -cy);

  drawCard(ctx, cx - cardW / 2, cardY, cardW, cardH, {
    r: 24,
    fill: COLORS.card,
    border: revoltP > 0.2 ? COLORS.crimsonBorder : COLORS.border,
    shadowBlur: 44,
    shadowY: 18,
    shadowColor: revoltP > 0.2 ? 'rgba(225, 29, 72, 0.12)' : 'rgba(17, 19, 24, 0.09)',
    lineWidth: 2,
  });

  // Top crimson accent bar inside card
  ctx.save();
  roundRectPath(ctx, cx - cardW / 2, cardY, cardW, cardH, 24);
  ctx.clip();
  ctx.fillStyle = COLORS.crimson;
  ctx.fillRect(cx - cardW / 2, cardY, cardW * prog(t, 0.25, 0.6, easeOutExpo), 6);
  ctx.restore();

  // Breaking badge + date
  const dateP = prog(t, 0.55, 0.5, easeOutCubic);
  const pulse = 1 + Math.sin(t * 7) * 0.16;
  drawPill(ctx, cx, cardY + 62, 'BREAKING POLICY UPDATE  ·  DECEMBER 18, 2026', env, {
    bg: COLORS.crimsonSoft,
    color: COLORS.crimson,
    border: COLORS.crimsonBorder,
    size: 16,
    weight: 700,
    padX: 22,
    padY: 9,
    dot: true,
    dotPulse: pulse,
  });

  // Real official logos row (Anthropic + Claude)
  const logoP = prog(t, 1.55, 0.65, easeOutBack);
  const logoRowY = cardY + 180;
  ctx.save();
  ctx.globalAlpha = clamp(logoP, 0, 1) * (1 - exit);

  // Anthropic pill box
  const boxW = 340;
  const boxH = 98;
  const gap = 36;
  const leftBoxX = cx - boxW - gap / 2;
  const rightBoxX = cx + gap / 2;

  drawCard(ctx, leftBoxX, logoRowY - boxH / 2, boxW, boxH, {
    r: 16,
    fill: COLORS.bgSubtle,
    border: COLORS.border,
    shadow: false,
  });
  drawLogo(ctx, imgs.anthropic, leftBoxX + 64, logoRowY, 44);
  ctx.font = fontSpec(800, 30, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Anthropic', leftBoxX + 108, logoRowY + 1);

  // Claude pill box
  drawCard(ctx, rightBoxX, logoRowY - boxH / 2, boxW, boxH, {
    r: 16,
    fill: COLORS.bgSubtle,
    border: COLORS.border,
    shadow: false,
  });
  drawLogo(ctx, imgs.claude, rightBoxX + 64, logoRowY, 48);
  ctx.font = fontSpec(800, 30, env);
  ctx.fillStyle = COLORS.ink;
  ctx.fillText('Claude', rightBoxX + 108, logoRowY + 1);

  // Subtle divider dot between logos
  ctx.beginPath();
  ctx.arc(cx, logoRowY, 4, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.slateLight;
  ctx.fill();
  ctx.restore();

  // Policy post headline block (appears at "published a policy post", 2.74s)
  const postP = prog(t, 2.55, 0.58, easeOutQuart);
  if (postP > 0) {
    ctx.save();
    ctx.globalAlpha = postP * (1 - exit);
    const subY = cardY + 270 + lerp(18, 0, postP);
    drawCard(ctx, cx - 440, subY, 880, 148, {
      r: 16,
      fill: '#FAFBFD',
      border: COLORS.borderStrong,
      shadow: false,
    });

    ctx.font = fontSpec(600, 15, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('ANTHROPIC.COM/NEWS', cx - 404, subY + 24);

    ctx.font = fontSpec(800, 34, env);
    ctx.fillStyle = COLORS.ink;
    ctx.fillText('Expanding our safeguards on AI research', cx - 404, subY + 54);

    // Subtle status pill inside post card
    drawPill(ctx, cx + 296, subY + 34, 'AI RESEARCH POLICY', env, {
      bg: COLORS.indigoSoft,
      color: COLORS.indigo,
      size: 13,
      weight: 700,
      padX: 14,
      padY: 6,
    });

    // Bottom thin metadata line
    ctx.font = fontSpec(500, 17, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText('New pretraining restrictions · Effective next Opus release', cx - 404, subY + 104);
    ctx.restore();
  }

  ctx.restore(); // end main card scale

  // Peripheral developer revolt signal chips popping around the card (4.8s – 7.5s)
  const chips = [
    { label: 'DEVELOPER BACKLASH', x: 255, y: 245, start: 5.05, color: COLORS.crimson, bg: COLORS.crimsonSoft },
    { label: '31M+ IMPRESSIONS', x: 1665, y: 265, start: 5.75, color: COLORS.indigo, bg: COLORS.indigoSoft },
    { label: '12K REPLIES', x: 245, y: 825, start: 6.35, color: COLORS.crimson, bg: COLORS.crimsonSoft },
    { label: '#declaude TRENDING', x: 1660, y: 815, start: 6.95, color: COLORS.crimson, bg: COLORS.crimsonSoft },
  ];

  for (const ch of chips) {
    const p = prog(t, ch.start, 0.45, easeOutBack);
    if (p <= 0) continue;
    ctx.save();
    ctx.globalAlpha = clamp(p, 0, 1) * (1 - exit);
    ctx.translate(ch.x, ch.y + Math.sin(t * 2.5 + ch.start) * 5);
    ctx.scale(lerp(0.6, 1, p), lerp(0.6, 1, p));
    drawPill(ctx, 0, 0, ch.label, env, {
      bg: ch.bg,
      color: ch.color,
      border: ch.color === COLORS.crimson ? COLORS.crimsonBorder : COLORS.indigoBorder,
      size: 16,
      weight: 700,
      padX: 20,
      padY: 10,
      dot: true,
    });
    ctx.restore();
  }

  drawSourceTag(ctx, 'Source: Anthropic Newsroom · Dec 18, 2026', env, W, H, 0.65 * dateP);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 2 (8.40 – 15.10s): Sam McCandlish Real 31M-View Tweet + Viral Counter
// Narration: "Co-founder Sam McCandlish announced on X, in a post that
//             quickly passed 31 million views,"
// ---------------------------------------------------------------------------
export function renderScene2Tweet(ctx, t, env, imgs) {
  const W = env.width;
  const H = env.height;

  const enter = prog(t, 8.55, 0.65, easeOutQuart);
  const exit = prog(t, 14.30, 0.62, easeInCubic);
  if (enter <= 0 || exit >= 1) return;

  ctx.save();
  ctx.globalAlpha = clamp(enter * (1 - exit), 0, 1);

  // Left: Real Sam McCandlish tweet screenshot
  const tweetTargetX = 595;
  const tweetX = lerp(tweetTargetX + 160, tweetTargetX, enter) - exit * 260;
  const tweetY = H / 2 + Math.sin(t * 1.6) * 4;
  const rect = drawTweetCard(ctx, imgs.samTweet, tweetX, tweetY, 720, 820);

  // Highlight pulse over the "31M" view count at the bottom-right of the tweet (13.0s+)
  const viewSpotP = prog(t, 12.95, 0.45, easeOutBack);
  if (viewSpotP > 0 && rect.w > 0) {
    const spotX = rect.x + rect.w * 0.725;
    const spotY = rect.y + rect.h * 0.942;
    ctx.save();
    ctx.globalAlpha = clamp(viewSpotP, 0, 1) * (1 - exit);
    roundRectPath(ctx, spotX - 58, spotY - 22, 116, 44, 22);
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.fillStyle = 'rgba(91, 75, 255, 0.22)';
    ctx.fill();
    ctx.restore();
  }

  // Right column cards
  const colX = 1040 + lerp(140, 0, enter) + exit * 260;
  const colW = 740;

  // Card A: Sam McCandlish Identity + Real X logo (8.83s)
  const idP = prog(t, 8.75, 0.55, easeOutQuart);
  if (idP > 0) {
    const idY = 175 + lerp(28, 0, idP);
    ctx.save();
    ctx.globalAlpha = idP * (1 - exit);
    drawCard(ctx, colX, idY, colW, 178, {
      r: 22,
      fill: COLORS.card,
      border: COLORS.border,
      shadowBlur: 30,
      shadowY: 12,
    });

    // Real X logo badge on left
    drawCard(ctx, colX + 34, idY + 41, 96, 96, {
      r: 20,
      fill: COLORS.bgSubtle,
      border: COLORS.border,
      shadow: false,
    });
    drawLogo(ctx, imgs.xLogo, colX + 82, idY + 89, 44);

    // Name & title
    ctx.font = fontSpec(800, 38, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Sam McCandlish', colX + 158, idY + 46);

    ctx.font = fontSpec(600, 22, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText('Co-founder & Chief Architect, Anthropic', colX + 158, idY + 98);

    // Real Anthropic mini-logo on far right
    drawLogo(ctx, imgs.anthropic, colX + colW - 60, idY + 89, 36);
    ctx.restore();
  }

  // Card B: 31 Million Views Hero Counter + Viral Curve (11.6s – 14.3s)
  const statP = prog(t, 11.45, 0.58, easeOutQuart);
  if (statP > 0) {
    const statY = 390 + lerp(36, 0, statP);
    const statH = 505;
    ctx.save();
    ctx.globalAlpha = statP * (1 - exit);
    drawCard(ctx, colX, statY, colW, statH, {
      r: 24,
      fill: COLORS.card,
      border: COLORS.indigoBorder,
      shadowBlur: 36,
      shadowY: 16,
      shadowColor: 'rgba(91, 75, 255, 0.12)',
      lineWidth: 2,
    });

    drawPill(ctx, colX + 148, statY + 52, 'VIRAL REACH ON X', env, {
      bg: COLORS.indigoSoft,
      color: COLORS.indigo,
      size: 15,
      weight: 700,
      padX: 18,
      padY: 8,
      dot: true,
    });

    // Animated counter rolling up to 31M on "passed 31 million views" (12.32 – 13.75s)
    const countP = prog(t, 12.15, 1.45, easeOutExpo);
    const valM = countP * 31.0;
    const displayNum = valM < 30.8 ? `${valM.toFixed(1)}M` : '31M+';

    ctx.font = fontSpec(900, 124, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(displayNum, colX + 44, statY + 98);

    ctx.font = fontSpec(600, 24, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText('VIEWS IN UNDER 48 HOURS', colX + 48, statY + 236);

    // Viral exponential growth sparkline curve
    const gx = colX + 48;
    const gy = statY + 300;
    const gw = colW - 96;
    const gh = 155;

    // Subtle baseline grid inside chart
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
      const ly = gy + (gh / 3) * i;
      ctx.beginPath();
      ctx.moveTo(gx, ly);
      ctx.lineTo(gx + gw, ly);
      ctx.stroke();
    }

    const curveP = prog(t, 12.0, 1.6, easeOutQuart);
    if (curveP > 0) {
      const pts = [];
      const steps = 40;
      const maxStep = Math.floor(steps * curveP);
      for (let i = 0; i <= maxStep; i++) {
        const u = i / steps;
        const px = gx + u * gw;
        const py = gy + gh - Math.pow(u, 2.35) * (gh - 14) - 6;
        pts.push({ x: px, y: py });
      }
      if (pts.length > 1) {
        // Area fill
        const grad = ctx.createLinearGradient(0, gy, 0, gy + gh);
        grad.addColorStop(0, 'rgba(91, 75, 255, 0.24)');
        grad.addColorStop(1, 'rgba(91, 75, 255, 0.0)');
        ctx.beginPath();
        ctx.moveTo(pts[0].x, gy + gh);
        for (const p of pts) ctx.lineTo(p.x, p.y);
        ctx.lineTo(pts[pts.length - 1].x, gy + gh);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // Stroke line
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (const p of pts) ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = COLORS.indigo;
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Glowing tip dot
        const tip = pts[pts.length - 1];
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.indigo;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 16, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(91, 75, 255, 0.22)';
        ctx.fill();
      }
    }

    ctx.restore();
  }

  drawSourceTag(ctx, 'Source: @Sam_McCandlish on X · Dec 18, 2026', env, W, H, 0.68);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 3 (14.30 – 22.70s): Real Anthropic Blog Post Capture + Visible Block
// Narration: "that starting with their next Opus model, Claude will visibly
//             block users from doing large language model pretraining research."
// ---------------------------------------------------------------------------
export function renderScene3BlogBlock(ctx, t, env, imgs) {
  const W = env.width;
  const H = env.height;

  const enter = prog(t, 14.35, 0.65, easeOutQuart);
  const exit = prog(t, 22.05, 0.60, easeInCubic);
  if (enter <= 0 || exit >= 1) return;

  ctx.save();
  ctx.globalAlpha = clamp(enter * (1 - exit), 0, 1);

  // Right: Real Anthropic blog post browser capture with animated highlights
  const bW = 1090;
  const bH = 820;
  const bX = 720 + lerp(140, 0, enter) + exit * 240;
  const bY = 128 + Math.sin(t * 1.4) * 3;

  // Animated highlight sweeps synchronized to "visibly block" (17.71s) and "pretraining research" (20.2s)
  const hl1 = prog(t, 17.55, 0.75, easeOutCubic);
  const hl2 = prog(t, 18.25, 0.70, easeOutCubic);
  const hl3 = prog(t, 20.15, 0.85, easeOutCubic);

  // Subtle scroll down slightly as the second highlight appears so both passages stay dead-center
  const scrollFrac = lerp(0.0, 0.14, prog(t, 19.6, 1.4, easeInOutCubic));

  drawBrowserShot(ctx, imgs.blogPost, bX, bY, bW, bH, env, {
    urlLabel: 'anthropic.com/news/expanding-our-safeguards-on-ai-research',
    scrollFrac,
    cropZoom: 1.38,
    highlights: [
      // "we place these limits on released models for safety"
      { nx: 0.275, ny: 0.070, nw: 0.42, nh: 0.023, p: hl1, color: 'rgba(225, 29, 72, 0.22)', underline: COLORS.crimson },
      { nx: 0.275, ny: 0.097, nw: 0.43, nh: 0.023, p: hl2, color: 'rgba(225, 29, 72, 0.22)', underline: COLORS.crimson },
      // "We delayed our next major pretraining run by at least six weeks"
      { nx: 0.395, ny: 0.389, nw: 0.31, nh: 0.023, p: hl3, color: 'rgba(91, 75, 255, 0.22)', underline: COLORS.indigo },
    ],
  });

  // Left: Safeguard Policy Control Panel
  const lX = 104 - lerp(120, 0, enter) - exit * 240;
  const lW = 570;

  // Top card: Next Opus Model + Real Claude Logo (15.53s)
  const opusP = prog(t, 15.10, 0.55, easeOutQuart);
  const opusY = 152 + lerp(24, 0, opusP);
  ctx.save();
  ctx.globalAlpha = opusP * (1 - exit);
  drawCard(ctx, lX, opusY, lW, 210, {
    r: 22,
    fill: COLORS.card,
    border: COLORS.border,
    shadowBlur: 28,
    shadowY: 12,
  });

  drawPill(ctx, lX + 130, opusY + 46, 'STARTING WITH', env, {
    bg: COLORS.indigoSoft,
    color: COLORS.indigo,
    size: 14,
    weight: 700,
    padX: 16,
    padY: 6,
  });

  drawLogo(ctx, imgs.claude, lX + 76, opusY + 132, 62);
  ctx.font = fontSpec(800, 40, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Next Opus', lX + 128, opusY + 120);

  ctx.font = fontSpec(600, 20, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText('Frontier Claude Model', lX + 128, opusY + 158);
  ctx.restore();

  // Bottom card: Visible Block on LLM Pretraining Research (17.5s+)
  const blockP = prog(t, 17.55, 0.55, easeOutBack);
  if (blockP > 0) {
    const blkY = 400;
    ctx.save();
    ctx.globalAlpha = clamp(blockP, 0, 1) * (1 - exit);
    ctx.translate(lX + lW / 2, blkY + 240);
    ctx.scale(lerp(0.9, 1, clamp(blockP, 0, 1)), lerp(0.9, 1, clamp(blockP, 0, 1)));
    ctx.translate(-(lX + lW / 2), -(blkY + 240));

    drawCard(ctx, lX, blkY, lW, 500, {
      r: 24,
      fill: COLORS.card,
      border: COLORS.crimsonBorder,
      shadowBlur: 36,
      shadowY: 16,
      shadowColor: 'rgba(225, 29, 72, 0.14)',
      lineWidth: 2,
    });

    // Big crimson shield block icon
    drawShieldBlockIcon(ctx, lX + lW / 2, blkY + 120, 108, COLORS.crimson);

    // "VISIBLY BLOCKED" stamp
    drawPill(ctx, lX + lW / 2, blkY + 225, 'VISIBLY BLOCKED', env, {
      bg: COLORS.crimson,
      color: '#FFFFFF',
      size: 18,
      weight: 800,
      padX: 26,
      padY: 10,
    });

    // Target label appearing at 19.57s ("large language model pretraining research")
    const targetP = prog(t, 19.45, 0.5, easeOutCubic);
    if (targetP > 0) {
      ctx.save();
      ctx.globalAlpha = targetP * (1 - exit);
      drawCard(ctx, lX + 36, blkY + 292, lW - 72, 166, {
        r: 16,
        fill: COLORS.crimsonSoft,
        border: COLORS.crimsonBorder,
        shadow: false,
      });

      ctx.font = fontSpec(700, 14, env);
      ctx.fillStyle = COLORS.crimson;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('RESTRICTED CAPABILITY', lX + lW / 2, blkY + 314);

      ctx.font = fontSpec(800, 32, env);
      ctx.fillStyle = COLORS.ink;
      ctx.fillText('LLM Pretraining', lX + lW / 2, blkY + 348);
      ctx.fillText('Research', lX + lW / 2, blkY + 390);
      ctx.restore();
    }

    ctx.restore();
  }

  drawSourceTag(ctx, 'Source: anthropic.com/news/expanding-our-safeguards-on-ai-research', env, W, H, 0.68);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 4 (22.05 – 32.55s): 5 Pretraining Prompt Chips -> Crimson Block -> Downgrade
// Narration: "Any prompt involving training data, tokenizers, model architectures,
//             optimizers, or scaling laws will be blocked and automatically
//             downgraded to an older, weaker Claude model."
// ---------------------------------------------------------------------------
export function renderScene4Downgrade(ctx, t, env, imgs) {
  const W = env.width;
  const H = env.height;

  const enter = prog(t, 22.10, 0.55, easeOutQuart);
  const exit = prog(t, 31.85, 0.65, easeInCubic);
  if (enter <= 0 || exit >= 1) return;

  ctx.save();
  ctx.globalAlpha = clamp(enter * (1 - exit), 0, 1);

  // Subtle top section header pill
  drawPill(ctx, W / 2, 74, 'AUTOMATIC SAFEGUARD ROUTING', env, {
    bg: COLORS.card,
    color: COLORS.slate,
    border: COLORS.border,
    size: 15,
    weight: 700,
    padX: 22,
    padY: 9,
  });

  // 5 Pretraining prompt categories timed to exact narration words
  const prompts = [
    { label: 'Training Data', tag: 'DATASETS', at: 23.45 },
    { label: 'Tokenizers', tag: 'BPE / VOCAB', at: 24.55 },
    { label: 'Model Architectures', tag: 'TRANSFORMERS', at: 25.45 },
    { label: 'Optimizers', tag: 'ADAMW / MUON', at: 26.75 },
    { label: 'Scaling Laws', tag: 'COMPUTE OPTIMAL', at: 27.75 },
  ];

  const isBlocked = prog(t, 28.95, 0.38, easeOutBack);
  const isDowngraded = prog(t, 29.75, 0.65, easeOutQuart);

  const chipX = 108;
  const chipW = 430;
  const chipH = 104;
  const startY = 152;
  const gapY = 148;

  // Center Opus node coordinates
  const opusX = 760;
  const opusY = 230;
  const opusW = 380;
  const opusH = 310;
  const opusLeftX = opusX;
  const opusMidY = opusY + opusH / 2;

  // Draw flow pipes from each prompt chip to Opus gate
  for (let i = 0; i < prompts.length; i++) {
    const item = prompts[i];
    const p = prog(t, item.at, 0.45, easeOutBack);
    if (p <= 0) continue;

    const cy = startY + i * gapY + chipH / 2;
    const p0 = { x: chipX + chipW, y: cy };
    const p1 = { x: chipX + chipW + 110, y: cy };
    const p2 = { x: opusLeftX - 110, y: opusMidY };
    const p3 = { x: opusLeftX - 12, y: opusMidY };

    const pipeP = prog(t, item.at + 0.15, 0.45, easeOutCubic);
    ctx.save();
    ctx.strokeStyle = isBlocked > 0.2 ? COLORS.crimson : COLORS.indigo;
    ctx.globalAlpha = (isBlocked > 0.2 ? 0.55 : 0.35) * (1 - exit);
    ctx.lineWidth = 3.2;
    drawCubicBezierProgress(ctx, p0, p1, p2, p3, pipeP, 32);

    // Moving prompt packet dot along pipe
    if (pipeP > 0.6) {
      const speed = isBlocked > 0.3 ? 0.65 : 0.9;
      let u = ((t - item.at) * speed) % 1;
      if (isBlocked > 0.3 && u > 0.86) u = 0.86 - (u - 0.86) * 2.5; // bounce back at barrier
      const pt = sampleCubicBezier(p0, p1, p2, p3, clamp(u, 0, 1));
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = isBlocked > 0.2 ? COLORS.crimson : COLORS.indigo;
      ctx.globalAlpha = 0.95 * (1 - exit);
      ctx.fill();
    }
    ctx.restore();
  }

  // Draw the 5 prompt cards
  for (let i = 0; i < prompts.length; i++) {
    const item = prompts[i];
    const p = prog(t, item.at, 0.42, easeOutBack);
    if (p <= 0) continue;

    const y = startY + i * gapY;
    const slideX = lerp(-60, 0, clamp(p, 0, 1));
    ctx.save();
    ctx.globalAlpha = clamp(p, 0, 1) * (1 - exit);
    ctx.translate(slideX, 0);

    drawCard(ctx, chipX, y, chipW, chipH, {
      r: 16,
      fill: isBlocked > 0.2 ? COLORS.crimsonSoft : COLORS.card,
      border: isBlocked > 0.2 ? COLORS.crimsonBorder : COLORS.border,
      shadowBlur: 20,
      shadowY: 8,
      lineWidth: 1.8,
    });

    // Left color stripe
    ctx.fillStyle = isBlocked > 0.2 ? COLORS.crimson : COLORS.indigo;
    roundRectPath(ctx, chipX + 14, y + 18, 6, chipH - 36, 3);
    ctx.fill();

    ctx.font = fontSpec(700, 13, env);
    ctx.fillStyle = isBlocked > 0.2 ? COLORS.crimson : COLORS.indigo;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(item.tag, chipX + 36, y + 20);

    ctx.font = fontSpec(800, 26, env);
    ctx.fillStyle = COLORS.ink;
    ctx.fillText(item.label, chipX + 36, y + 46);

    // Status icon on right of chip
    if (isBlocked > 0.2) {
      drawShieldBlockIcon(ctx, chipX + chipW - 38, y + chipH / 2, 34, COLORS.crimson);
    } else {
      ctx.beginPath();
      ctx.arc(chipX + chipW - 38, y + chipH / 2, 6, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.indigo;
      ctx.fill();
    }
    ctx.restore();
  }

  // Center Card: Next Opus Model (gets slammed by Crimson Barrier at 29.07s)
  const opusEnter = prog(t, 22.35, 0.55, easeOutQuart);
  ctx.save();
  ctx.globalAlpha = opusEnter * (1 - exit);
  drawCard(ctx, opusX, opusY, opusW, opusH, {
    r: 22,
    fill: isBlocked > 0.2 ? '#FFF5F6' : COLORS.card,
    border: isBlocked > 0.2 ? COLORS.crimson : COLORS.indigoBorder,
    shadowBlur: 34,
    shadowY: 14,
    lineWidth: isBlocked > 0.2 ? 2.5 : 2,
  });

  drawLogo(ctx, imgs.claude, opusX + opusW / 2, opusY + 95, 68);
  ctx.font = fontSpec(800, 32, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('Next Opus', opusX + opusW / 2, opusY + 150);

  ctx.font = fontSpec(600, 18, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText('Frontier Model', opusX + opusW / 2, opusY + 194);

  if (isBlocked > 0.05) {
    ctx.save();
    const s = lerp(1.35, 1, clamp(isBlocked, 0, 1));
    ctx.translate(opusX + opusW / 2, opusY + 258);
    ctx.scale(s, s);
    drawPill(ctx, 0, 0, 'BLOCKED', env, {
      bg: COLORS.crimson,
      color: '#FFFFFF',
      size: 18,
      weight: 800,
      padX: 28,
      padY: 10,
    });
    ctx.restore();

    // Vertical crimson firewall bar slamming on the left edge of Opus
    const barH = opusH * clamp(isBlocked, 0, 1);
    ctx.fillStyle = COLORS.crimson;
    roundRectPath(ctx, opusX - 10, opusY + (opusH - barH) / 2, 8, barH, 4);
    ctx.fill();
  } else {
    drawPill(ctx, opusX + opusW / 2, opusY + 258, 'INCOMING PROMPTS', env, {
      bg: COLORS.indigoSoft,
      color: COLORS.indigo,
      size: 15,
      weight: 700,
      padX: 20,
      padY: 8,
    });
  }
  ctx.restore();

  // Detour Pipe: Opus -> Older, Weaker Claude Model (29.75s+)
  const destX = 1320;
  const destY = 555;
  const destW = 480;
  const destH = 330;

  if (isDowngraded > 0) {
    const dp0 = { x: opusX + opusW / 2, y: opusY + opusH };
    const dp1 = { x: opusX + opusW / 2, y: destY + destH / 2 };
    const dp2 = { x: destX - 140, y: destY + destH / 2 };
    const dp3 = { x: destX, y: destY + destH / 2 };

    ctx.save();
    ctx.strokeStyle = COLORS.crimson;
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 8]);
    ctx.lineDashOffset = -t * 70;
    drawCubicBezierProgress(ctx, dp0, dp1, dp2, dp3, clamp(isDowngraded, 0, 1), 40);
    ctx.setLineDash([]);

    // Arrowhead at destination
    if (isDowngraded > 0.85) {
      ctx.fillStyle = COLORS.crimson;
      ctx.beginPath();
      ctx.moveTo(destX, destY + destH / 2);
      ctx.lineTo(destX - 18, destY + destH / 2 - 11);
      ctx.lineTo(destX - 18, destY + destH / 2 + 11);
      ctx.closePath();
      ctx.fill();
    }

    // Rerouting crimson packet dot
    const ru = ((t - 29.75) * 0.95) % 1;
    const rpt = sampleCubicBezier(dp0, dp1, dp2, dp3, ru);
    ctx.beginPath();
    ctx.arc(rpt.x, rpt.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.crimson;
    ctx.fill();
    ctx.restore();

    // Label positioned cleanly above the detour curve
    drawPill(ctx, opusX + opusW / 2 + 185, destY + destH / 2 - 78, 'AUTO-DOWNGRADE', env, {
      bg: COLORS.crimsonSoft,
      color: COLORS.crimson,
      border: COLORS.crimsonBorder,
      size: 15,
      weight: 800,
      padX: 18,
      padY: 8,
    });
  }

  // Top-Right Slot: Frontier Access (Locked / Crossed out)
  const topDestY = 195;
  ctx.save();
  ctx.globalAlpha = opusEnter * (isBlocked > 0.2 ? 0.55 : 0.85) * (1 - exit);
  drawCard(ctx, destX, topDestY, destW, 210, {
    r: 20,
    fill: COLORS.bgSubtle,
    border: COLORS.borderStrong,
    shadow: false,
  });
  ctx.font = fontSpec(700, 15, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('FRONTIER OUTPUT', destX + 34, topDestY + 34);
  ctx.font = fontSpec(800, 30, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText('Next Opus Access', destX + 34, topDestY + 68);
  drawPill(ctx, destX + 114, topDestY + 148, isBlocked > 0.2 ? 'DENIED' : 'GATED', env, {
    bg: isBlocked > 0.2 ? COLORS.crimsonSoft : COLORS.card,
    color: isBlocked > 0.2 ? COLORS.crimson : COLORS.slate,
    size: 14,
    weight: 800,
    padX: 18,
    padY: 7,
  });
  drawLockIcon(ctx, destX + destW - 64, topDestY + 105, 48, isBlocked > 0.2 ? COLORS.crimson : COLORS.slateLight, isBlocked);
  ctx.restore();

  // Bottom-Right Slot: Older, Weaker Claude Model
  const weakP = prog(t, 30.15, 0.55, easeOutBack);
  if (weakP > 0) {
    ctx.save();
    ctx.globalAlpha = clamp(weakP, 0, 1) * (1 - exit);
    const scaleW = lerp(0.92, 1, clamp(weakP, 0, 1));
    ctx.translate(destX + destW / 2, destY + destH / 2);
    ctx.scale(scaleW, scaleW);
    ctx.translate(-(destX + destW / 2), -(destY + destH / 2));

    drawCard(ctx, destX, destY, destW, destH, {
      r: 22,
      fill: '#FAFBFD',
      border: COLORS.crimsonBorder,
      shadowBlur: 32,
      shadowY: 14,
      lineWidth: 2,
    });

    // Muted Claude logo
    ctx.save();
    ctx.globalAlpha = 0.52 * (1 - exit);
    drawLogo(ctx, imgs.claude, destX + 74, destY + 86, 56);
    ctx.restore();

    ctx.font = fontSpec(800, 32, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Older Claude Model', destX + 124, destY + 52);

    ctx.font = fontSpec(600, 18, env);
    ctx.fillStyle = COLORS.crimson;
    ctx.fillText('↓ Fallback · Reduced Capability', destX + 124, destY + 96);

    // Animated capability meter dropping from 96% to 44%
    const dropP = prog(t, 30.65, 1.15, easeOutQuart);
    const capPct = lerp(0.96, 0.44, dropP);
    const barX = destX + 38;
    const barY = destY + 190;
    const barW = destW - 76;
    const barH = 22;

    ctx.font = fontSpec(700, 15, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText('CAPABILITY LEVEL', barX, barY - 28);
    ctx.textAlign = 'right';
    ctx.fillStyle = COLORS.crimson;
    ctx.fillText(`${Math.round(capPct * 100)}%`, barX + barW, barY - 28);

    roundRectPath(ctx, barX, barY, barW, barH, 11);
    ctx.fillStyle = COLORS.border;
    ctx.fill();

    roundRectPath(ctx, barX, barY, barW * capPct, barH, 11);
    ctx.fillStyle = COLORS.crimson;
    ctx.fill();

    // Footnote pill
    drawPill(ctx, destX + destW / 2, destY + 272, 'AUTOMATIC IN CLAUDE APPS', env, {
      bg: COLORS.bgSubtle,
      color: COLORS.slate,
      size: 14,
      weight: 700,
      padX: 18,
      padY: 7,
    });

    ctx.restore();
  }

  drawSourceTag(ctx, 'Source: Anthropic Safeguards Policy · Dec 18, 2026', env, W, H, 0.65);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 5 (31.85 – 33.84s): Split-Screen Divider Handoff to sec02
// Ends on: Vertical split-screen divider sliding down the center, separating
//          Anthropic's glowing internal lab from a locked public customer box.
// ---------------------------------------------------------------------------
export function renderScene5SplitHandoff(ctx, t, env, imgs) {
  const W = env.width;
  const H = env.height;
  const midX = W / 2;

  const p = prog(t, 31.95, 0.95, easeOutQuart);
  if (p <= 0) return;

  ctx.save();
  ctx.globalAlpha = clamp(p, 0, 1);

  // Subtle left & right ambient zones
  // Left: Anthropic Internal Lab (warm electric indigo glow)
  const leftGrad = ctx.createRadialGradient(midX * 0.5, H * 0.5, 40, midX * 0.5, H * 0.5, 560);
  leftGrad.addColorStop(0, 'rgba(91, 75, 255, 0.13)');
  leftGrad.addColorStop(1, 'rgba(91, 75, 255, 0.0)');
  ctx.fillStyle = leftGrad;
  ctx.fillRect(0, 0, midX, H);

  // Right: Locked Public Customer Zone (subtle crimson wash)
  const rightGrad = ctx.createRadialGradient(midX * 1.5, H * 0.5, 40, midX * 1.5, H * 0.5, 540);
  rightGrad.addColorStop(0, 'rgba(225, 29, 72, 0.09)');
  rightGrad.addColorStop(1, 'rgba(225, 29, 72, 0.0)');
  ctx.fillStyle = rightGrad;
  ctx.fillRect(midX, 0, midX, H);

  // LEFT HALF: Glowing Internal Lab Card
  const leftCardP = prog(t, 32.15, 0.75, easeOutQuart);
  const lcW = 640;
  const lcH = 540;
  const lcX = midX / 2 - lcW / 2;
  const lcY = H / 2 - lcH / 2 + lerp(44, 0, leftCardP);

  ctx.save();
  ctx.globalAlpha = leftCardP;

  // Alive pulsing orbital glow rings behind the internal lab card
  const ringPulse = 1 + Math.sin(t * 4.2) * 0.035;
  ctx.beginPath();
  ctx.arc(midX / 2, H / 2, 310 * ringPulse, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(91, 75, 255, 0.16)';
  ctx.lineWidth = 2;
  ctx.stroke();

  drawCard(ctx, lcX, lcY, lcW, lcH, {
    r: 26,
    fill: COLORS.card,
    border: COLORS.indigo,
    shadowBlur: 48,
    shadowY: 16,
    shadowColor: 'rgba(91, 75, 255, 0.18)',
    lineWidth: 2.2,
  });

  drawPill(ctx, midX / 2, lcY + 62, 'ANTHROPIC INTERNAL LAB', env, {
    bg: COLORS.indigoSoft,
    color: COLORS.indigo,
    border: COLORS.indigoBorder,
    size: 16,
    weight: 800,
    padX: 22,
    padY: 9,
    dot: true,
    dotPulse: 1 + Math.sin(t * 6) * 0.18,
  });

  // Real Anthropic logo in glowing medallion
  ctx.beginPath();
  ctx.arc(midX / 2, lcY + 210, 68, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.indigoSoft;
  ctx.fill();
  drawLogo(ctx, imgs.anthropic, midX / 2, lcY + 210, 64);

  ctx.font = fontSpec(800, 42, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('Internal Research', midX / 2, lcY + 312);

  ctx.font = fontSpec(600, 22, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText('Full frontier pretraining access', midX / 2, lcY + 368);

  drawPill(ctx, midX / 2, lcY + 455, 'UNRESTRICTED', env, {
    bg: COLORS.emeraldSoft,
    color: COLORS.emerald,
    border: COLORS.emeraldBorder,
    size: 17,
    weight: 800,
    padX: 26,
    padY: 10,
    dot: true,
  });
  ctx.restore();

  // RIGHT HALF: Locked Public Customer Box
  const rightCardP = prog(t, 32.30, 0.75, easeOutQuart);
  const rcW = 640;
  const rcH = 540;
  const rcX = midX + midX / 2 - rcW / 2;
  const rcY = H / 2 - rcH / 2 + lerp(44, 0, rightCardP);

  ctx.save();
  ctx.globalAlpha = rightCardP;
  drawCard(ctx, rcX, rcY, rcW, rcH, {
    r: 26,
    fill: '#FAFBFD',
    border: COLORS.crimson,
    shadowBlur: 40,
    shadowY: 16,
    shadowColor: 'rgba(225, 29, 72, 0.14)',
    lineWidth: 2.2,
  });

  drawPill(ctx, midX + midX / 2, rcY + 62, 'PUBLIC CUSTOMERS', env, {
    bg: COLORS.crimsonSoft,
    color: COLORS.crimson,
    border: COLORS.crimsonBorder,
    size: 16,
    weight: 800,
    padX: 22,
    padY: 9,
    dot: true,
  });

  // Real Claude logo + padlock badge
  ctx.beginPath();
  ctx.arc(midX + midX / 2, rcY + 210, 68, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.crimsonSoft;
  ctx.fill();
  ctx.save();
  ctx.globalAlpha = 0.72 * rightCardP;
  drawLogo(ctx, imgs.claude, midX + midX / 2, rcY + 210, 62);
  ctx.restore();

  // Crisp padlock snapping shut on top-right of medallion
  const lockSnap = prog(t, 32.85, 0.45, easeOutBack);
  ctx.beginPath();
  ctx.arc(midX + midX / 2 + 48, rcY + 252, 26, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = COLORS.crimsonBorder;
  ctx.lineWidth = 2;
  ctx.stroke();
  drawLockIcon(ctx, midX + midX / 2 + 48, rcY + 252, 28, COLORS.crimson, clamp(lockSnap, 0, 1));

  ctx.font = fontSpec(800, 42, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('Released Models', midX + midX / 2, rcY + 312);

  ctx.font = fontSpec(600, 22, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText('Pretraining blocked & downgraded', midX + midX / 2, rcY + 368);

  drawPill(ctx, midX + midX / 2, rcY + 455, 'LOCKED', env, {
    bg: COLORS.crimsonSoft,
    color: COLORS.crimson,
    border: COLORS.crimsonBorder,
    size: 17,
    weight: 800,
    padX: 28,
    padY: 10,
  });
  ctx.restore();

  // CENTER VERTICAL SPLIT-SCREEN DIVIDER sliding down from y=0 to y=H
  const divP = prog(t, 32.00, 1.05, easeOutExpo);
  const divH = H * divP;

  ctx.save();
  // Soft vertical glow behind divider
  const divGrad = ctx.createLinearGradient(midX - 24, 0, midX + 24, 0);
  divGrad.addColorStop(0, 'rgba(17, 19, 24, 0)');
  divGrad.addColorStop(0.5, 'rgba(17, 19, 24, 0.08)');
  divGrad.addColorStop(1, 'rgba(17, 19, 24, 0)');
  ctx.fillStyle = divGrad;
  ctx.fillRect(midX - 24, 0, 48, divH);

  // Crisp center hairline
  ctx.fillStyle = COLORS.ink;
  ctx.fillRect(midX - 2, 0, 4, divH);

  // Center VS handle node (appears once divider passes midpoint)
  if (divH > H / 2) {
    const handleP = prog(t, 32.45, 0.45, easeOutBack);
    ctx.save();
    ctx.translate(midX, H / 2);
    ctx.scale(clamp(handleP, 0, 1), clamp(handleP, 0, 1));
    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.ink;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.font = fontSpec(800, 15, env);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('VS', 0, 1);
    ctx.restore();
  }
  ctx.restore();

  ctx.restore();
}
