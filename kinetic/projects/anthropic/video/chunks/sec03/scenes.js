// Scene renderers for sec03 (1:31–2:27, 56.049s)
// Theme A Light Mode — Alabaster Paper Canvas + Electric Indigo + Crimson Alert + Emerald Growth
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
  C,
  font,
  roundRectPath,
  drawCard,
  drawPill,
  drawLogo,
  drawBrowserShot,
  drawTweetCard,
  drawLockIcon,
  drawCheckIcon,
  drawHighlightSweep,
} from './ui.js';

// ============================================================================
// ACT 1 (0.00s – 21.30s): Two-Tier Rule ($200/mo Claude Max & Double Standard)
// Opens directly from sec02's ending: $200/mo Claude Max badge on left,
// everyday coding green, AI research locked in crimson.
// ============================================================================
export function renderAct1TwoTier(ctx, t, env, assets, W, H, alpha = 1) {
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  // Phase 1: 0.00s – 12.60s (Everyday coding open vs AI research locked + $200/mo Claude Max)
  // Phase 2: 12.60s – 21.30s (Anthropic internal uncapped vs rest of field restricted)
  const splitMorph = prog(t, 12.55, 0.85, easeInOutCubic);

  // Subtle top section marker
  drawPill(
    ctx,
    248,
    92,
    splitMorph < 0.5 ? 'CLAUDE SAFEGUARD POLICY' : 'THE TWO-TIER STANDARD',
    {
      bg: splitMorph < 0.5 ? C.indigoSoft : C.crimsonSoft,
      color: splitMorph < 0.5 ? C.indigo : C.crimson,
      size: 15,
      weight: 700,
      padX: 16,
      padY: 7,
      dot: true,
    },
    env
  );

  // ---- PHASE 1 CONTENT (fades/slides cleanly into Phase 2) ----
  const p1Alpha = 1 - prog(t, 12.40, 0.65, easeOutCubic);
  if (p1Alpha > 0.005) {
    ctx.save();
    ctx.globalAlpha *= p1Alpha;
    const p1ShiftY = -30 * prog(t, 12.40, 0.65, easeInOutCubic);
    ctx.translate(0, p1ShiftY);

    // Focus shift at 6.61s ("Still, for independent AI researchers and startups paying $200/mo...")
    const focusLocked = prog(t, 6.61, 0.7, easeInOutCubic);
    const pricePulse = prog(t, 9.68, 0.5, easeOutBack);

    // 1. Left Card: $200/mo Claude Max Billing Badge (present from t=0 for sec02 continuity!)
    const billX = 110;
    const billY = lerp(220, 200, focusLocked);
    const billW = 420;
    const billH = 580;

    drawCard(ctx, billX, billY, billW, billH, {
      r: 22,
      border: focusLocked > 0.3 ? C.crimsonBorder : C.border,
      lineWidth: lerp(1.5, 2.5, focusLocked),
      shadowBlur: lerp(28, 40, focusLocked),
    });

    // Top accent bar
    ctx.save();
    roundRectPath(ctx, billX, billY, billW, 10, 4);
    ctx.fillStyle = focusLocked > 0.4 ? C.crimson : C.indigo;
    ctx.fill();
    ctx.restore();

    // Real Claude logo + label
    drawLogo(ctx, assets.claude, billX + 78, billY + 86, 62, 62);
    ctx.font = font(800, 32, env);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Claude Max', billX + 128, billY + 74);
    ctx.font = font(500, 17, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('Pro & Research Tier', billX + 128, billY + 106);

    // Price block ($200 / month)
    const priceScale = 1 + 0.06 * Math.sin(pricePulse * Math.PI);
    ctx.save();
    ctx.translate(billX + billW / 2, billY + 235);
    ctx.scale(priceScale, priceScale);
    roundRectPath(ctx, -168, -68, 336, 136, 16);
    ctx.fillStyle = focusLocked > 0.4 ? C.crimsonSoft : C.bgSubtle;
    ctx.fill();
    ctx.strokeStyle = focusLocked > 0.4 ? C.crimsonBorder : C.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = font(800, 64, env);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$200', 0, -10);
    ctx.font = font(600, 19, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('PER MONTH', 0, 42);
    ctx.restore();

    // Subscribers list (independent researchers & startups)
    const subProg = prog(t, 7.24, 0.55, easeOutCubic);
    const rows = [
      { label: 'Independent Researchers', status: 'LOCKED', col: C.crimson, bg: C.crimsonSoft },
      { label: 'AI Startups & Labs', status: 'LOCKED', col: C.crimson, bg: C.crimsonSoft },
      { label: 'Everyday Coding', status: 'OPEN', col: C.emerald, bg: C.emeraldSoft },
    ];
    rows.forEach((row, i) => {
      const ry = billY + 358 + i * 64;
      const rowAlpha = i === 2 ? 1 : lerp(0.55, 1, subProg);
      ctx.save();
      ctx.globalAlpha *= rowAlpha;
      roundRectPath(ctx, billX + 28, ry, billW - 56, 50, 12);
      ctx.fillStyle = C.bg;
      ctx.fill();
      ctx.strokeStyle = C.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.font = font(600, 15, env);
      ctx.fillStyle = C.ink;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(row.label, billX + 44, ry + 25);

      drawPill(
        ctx,
        billX + billW - 76,
        ry + 25,
        row.status,
        { bg: row.bg, color: row.col, size: 12, weight: 800, padX: 11, padY: 5 },
        env
      );
      ctx.restore();
    });

    // 2. Center Card: Everyday Coding & Non-LLM ML (Emerald OPEN)
    const openX = 576;
    const openY = 175;
    const openW = 580;
    const openH = 660;
    const openDim = lerp(1, 0.42, focusLocked);

    ctx.save();
    ctx.globalAlpha *= openDim;
    drawCard(ctx, openX, openY, openW, openH, {
      r: 22,
      border: C.emeraldBorder,
      lineWidth: 2,
    });

    drawPill(
      ctx,
      openX + 104,
      openY + 52,
      'OPEN ACCESS',
      { bg: C.emeraldSoft, color: C.emerald, size: 14, weight: 800, padX: 16, padY: 7, dot: true },
      env
    );

    ctx.font = font(800, 32, env);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Everyday Coding', openX + 40, openY + 94);
    ctx.font = font(500, 20, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('& Non-Language ML Work', openX + 40, openY + 138);

    // Animated feature cards inside Open Access (first item visible from t=0 for rich continuity)
    const openItems = [
      { title: 'General Software Engineering', sub: 'Web, APIs, DevOps, Debugging', at: -0.5, icon: '</>' },
      { title: 'Recommendation Engines', sub: 'Ranking, collaborative filtering', at: 3.46, icon: '◈' },
      { title: 'Fraud Detection Models', sub: 'Anomaly scoring & risk pipelines', at: 4.82, icon: '⛨' },
    ];
    openItems.forEach((item, idx) => {
      const p = item.at < 0 ? 1 : prog(t, item.at, 0.45, easeOutBack);
      const iy = openY + 210 + idx * 124;
      // Subtle placeholder slot before item pops in so card is never blank at t=0
      if (p < 0.99) {
        ctx.save();
        roundRectPath(ctx, openX + 36, iy, openW - 72, 102, 16);
        ctx.fillStyle = C.bgSubtle;
        ctx.fill();
        ctx.strokeStyle = C.border;
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
      if (p <= 0.01) return;
      ctx.save();
      ctx.globalAlpha *= clamp(p, 0, 1);
      ctx.translate(0, (1 - clamp(p, 0, 1)) * 18);

      roundRectPath(ctx, openX + 36, iy, openW - 72, 102, 16);
      ctx.fillStyle = C.bg;
      ctx.fill();
      ctx.strokeStyle = C.emeraldBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Icon tile
      roundRectPath(ctx, openX + 54, iy + 21, 60, 60, 14);
      ctx.fillStyle = C.emeraldSoft;
      ctx.fill();
      ctx.font = font(800, 22, env);
      ctx.fillStyle = C.emerald;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.icon, openX + 84, iy + 52);

      ctx.textAlign = 'left';
      ctx.font = font(700, 21, env);
      ctx.fillStyle = C.ink;
      ctx.fillText(item.title, openX + 134, iy + 39);
      ctx.font = font(500, 16, env);
      ctx.fillStyle = C.slate;
      ctx.fillText(item.sub, openX + 134, iy + 68);

      drawCheckIcon(ctx, openX + openW - 72, iy + 51, 16, C.emerald);
      ctx.restore();
    });

    // Bottom status banner
    const remainP = prog(t, 5.77, 0.4, easeOutCubic);
    if (remainP > 0.01) {
      ctx.save();
      ctx.globalAlpha *= remainP;
      roundRectPath(ctx, openX + 36, openY + openH - 72, openW - 72, 46, 12);
      ctx.fillStyle = C.emeraldSoft;
      ctx.fill();
      ctx.font = font(700, 16, env);
      ctx.fillStyle = C.emerald;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('FULL MODEL ACCESS PERMITTED', openX + openW / 2, openY + openH - 49);
      ctx.restore();
    }
    ctx.restore();

    // 3. Right Card: AI Pretraining Research (Crimson LOCKED)
    const lockX = 1200;
    const lockY = lerp(175, 160, focusLocked);
    const lockW = 610;
    const lockH = 660;
    const lockScale = lerp(1, 1.03, focusLocked);

    ctx.save();
    ctx.translate(lockX + lockW / 2, lockY + lockH / 2);
    ctx.scale(lockScale, lockScale);
    ctx.translate(-(lockX + lockW / 2), -(lockY + lockH / 2));

    drawCard(ctx, lockX, lockY, lockW, lockH, {
      r: 22,
      fill: '#FFFFFF',
      border: C.crimson,
      lineWidth: lerp(2, 3, focusLocked),
      shadowColor: 'rgba(225, 29, 72, 0.14)',
      shadowBlur: lerp(30, 48, focusLocked),
    });

    // Subtle crimson tint header
    ctx.save();
    roundRectPath(ctx, lockX, lockY, lockW, 180, 22);
    ctx.fillStyle = C.crimsonSoft;
    ctx.fill();
    ctx.restore();

    drawPill(
      ctx,
      lockX + 114,
      lockY + 52,
      'RESTRICTED',
      { bg: '#FFFFFF', color: C.crimson, border: C.crimsonBorder, size: 14, weight: 800, padX: 16, padY: 7, dot: true },
      env
    );

    ctx.font = font(800, 32, env);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('AI Research & LLM Pretraining', lockX + 40, lockY + 94);
    ctx.font = font(500, 19, env);
    ctx.fillStyle = C.crimson;
    ctx.fillText('Blocked or silently downgraded on Claude', lockX + 40, lockY + 138);

    // Big central crimson padlock emblem with subtle pulse
    const pulse = 1 + 0.04 * Math.sin(t * 4.2);
    const padCx = lockX + lockW / 2;
    const padCy = lockY + 355;

    ctx.save();
    ctx.beginPath();
    ctx.arc(padCx, padCy, 96 * pulse, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(225, 29, 72, 0.07)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(padCx, padCy, 72, 0, Math.PI * 2);
    ctx.fillStyle = C.crimsonSoft;
    ctx.fill();
    ctx.strokeStyle = C.crimsonBorder;
    ctx.lineWidth = 2;
    ctx.stroke();

    drawLockIcon(ctx, padCx, padCy + 2, 64, C.crimson, false);
    ctx.restore();

    // Locked capability chips
    const lockedTags = ['Pretraining Loops', 'Tokenizers', 'Scaling Laws', 'Frontier Weights'];
    lockedTags.forEach((tag, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const tx = lockX + 48 + col * 268;
      const ty = lockY + 492 + row * 66;
      roundRectPath(ctx, tx, ty, 246, 50, 12);
      ctx.fillStyle = C.bg;
      ctx.fill();
      ctx.strokeStyle = C.crimsonBorder;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.font = font(600, 17, env);
      ctx.fillStyle = C.slate;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(tag, tx + 18, ty + 25);

      ctx.font = font(800, 16, env);
      ctx.fillStyle = C.crimson;
      ctx.textAlign = 'right';
      ctx.fillText('✕', tx + 228, ty + 25);
    });

    ctx.restore();
    ctx.restore();
  }

  // ---- PHASE 2 CONTENT (12.60s – 21.30s): Anthropic Uncapped vs Rest of Field Restricted ----
  if (splitMorph > 0.01) {
    ctx.save();
    ctx.globalAlpha *= splitMorph;
    const enterY = (1 - splitMorph) * 34;
    ctx.translate(0, enterY);

    const cardY = 170;
    const cardH = 740;
    const leftX = 110;
    const rightX = 1010;
    const cardW = 800;

    // LEFT HERO CARD: ANTHROPIC INTERNAL (UNCAPPED)
    drawCard(ctx, leftX, cardY, cardW, cardH, {
      r: 24,
      border: C.indigoBorder,
      lineWidth: 2.5,
      shadowColor: 'rgba(91, 75, 255, 0.12)',
      shadowBlur: 40,
    });

    // Real Anthropic + Claude logos with crisp wordmark label
    drawLogo(ctx, assets.anthropic, leftX + 76, cardY + 78, 46, 46);
    ctx.font = font(800, 30, env);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('ANTHROPIC', leftX + 114, cardY + 79);
    drawLogo(ctx, assets.claude, leftX + cardW - 86, cardY + 78, 54, 54);

    drawPill(
      ctx,
      leftX + 160,
      cardY + 150,
      'INTERNAL ACCESS · UNCAPPED',
      { bg: C.indigoSoft, color: C.indigo, size: 15, weight: 800, padX: 18, padY: 8, dot: true },
      env
    );

    ctx.font = font(800, 40, env);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Frontier Model Building', leftX + 48, cardY + 194);

    // Animated rising uncapped capability bars (14.69s - 16.70s)
    const barP = prog(t, 14.55, 1.8, easeOutQuart);
    const bars = [
      { label: 'Pretraining Research', val: 0.96 },
      { label: 'Architecture Discovery', val: 0.92 },
      { label: 'Internal Compute Multipliers', val: 1.0 },
      { label: 'Uncapped AI Tooling', val: 0.98 },
    ];
    bars.forEach((b, i) => {
      const by = cardY + 286 + i * 96;
      ctx.font = font(600, 19, env);
      ctx.fillStyle = C.ink;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillText(b.label, leftX + 48, by);

      ctx.font = font(700, 17, env);
      ctx.fillStyle = C.indigo;
      ctx.textAlign = 'right';
      ctx.fillText('100% UNLOCKED', leftX + cardW - 48, by);

      // Track
      roundRectPath(ctx, leftX + 48, by + 12, cardW - 96, 26, 13);
      ctx.fillStyle = C.indigoSoft;
      ctx.fill();

      // Fill
      const bw = Math.max(26, (cardW - 96) * b.val * clamp(barP * 1.15 - i * 0.1, 0, 1));
      roundRectPath(ctx, leftX + 48, by + 12, bw, 26, 13);
      ctx.fillStyle = C.indigo;
      ctx.fill();
    });

    // Unlocked badge footer
    drawLockIcon(ctx, leftX + 76, cardY + cardH - 56, 36, C.emerald, true);
    ctx.font = font(700, 20, env);
    ctx.fillStyle = C.emerald;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Full frontier models available internally', leftX + 108, cardY + cardH - 54);

    // RIGHT HERO CARD: REST OF THE FIELD (RESTRICTED)
    const restrictP = prog(t, 17.12, 0.9, easeOutQuart);
    drawCard(ctx, rightX, cardY, cardW, cardH, {
      r: 24,
      border: C.crimsonBorder,
      lineWidth: 2.5,
      shadowColor: 'rgba(225, 29, 72, 0.12)',
      shadowBlur: 40,
    });

    ctx.font = font(800, 28, env);
    ctx.fillStyle = C.slate;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('OUTSIDE RESEARCHERS & STARTUPS', rightX + 48, cardY + 78);

    drawPill(
      ctx,
      rightX + 168,
      cardY + 150,
      'PUBLIC TIER · RESTRICTED',
      { bg: C.crimsonSoft, color: C.crimson, size: 15, weight: 800, padX: 18, padY: 8, dot: true },
      env
    );

    ctx.font = font(800, 40, env);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Capped & Downgraded', rightX + 48, cardY + 194);

    // Throttled crimson bars with hard ceiling wall
    const ceilingX = rightX + 48 + (cardW - 96) * 0.28;
    bars.forEach((b, i) => {
      const by = cardY + 286 + i * 96;
      ctx.font = font(600, 19, env);
      ctx.fillStyle = C.slate;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillText(b.label, rightX + 48, by);

      ctx.font = font(700, 17, env);
      ctx.fillStyle = C.crimson;
      ctx.textAlign = 'right';
      ctx.fillText('BLOCKED', rightX + cardW - 48, by);

      roundRectPath(ctx, rightX + 48, by + 12, cardW - 96, 26, 13);
      ctx.fillStyle = C.crimsonSoft;
      ctx.fill();

      const bw = Math.max(26, (cardW - 96) * 0.26 * clamp(restrictP * 1.2 - i * 0.08, 0, 1));
      roundRectPath(ctx, rightX + 48, by + 12, bw, 26, 13);
      ctx.fillStyle = C.crimson;
      ctx.fill();
    });

    // Hard crimson dashed cap wall
    if (restrictP > 0.05) {
      ctx.save();
      ctx.globalAlpha *= restrictP;
      ctx.strokeStyle = C.crimson;
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.moveTo(ceilingX, cardY + 258);
      ctx.lineTo(ceilingX, cardY + 628);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    drawLockIcon(ctx, rightX + 76, cardY + cardH - 56, 36, C.crimson, false);
    ctx.font = font(700, 20, env);
    ctx.fillStyle = C.crimson;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Paying $200/mo — locked out of pretraining', rightX + 108, cardY + cardH - 54);

    // Center Divider Badge
    const midX = W / 2;
    const midY = cardY + cardH / 2;
    ctx.save();
    ctx.beginPath();
    ctx.arc(midX, midY, 44, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(17,19,24,0.14)';
    ctx.shadowBlur = 24;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = C.borderStrong;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.font = font(800, 22, env);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('VS', midX, midY + 1);
    ctx.restore();

    ctx.restore();
  }

  ctx.restore();
}

// ============================================================================
// ACT 2 (21.10s – 34.70s): Industry Backlash Wave + Clement Delangue (Hugging Face)
// ============================================================================
export function renderAct2Backlash(ctx, t, env, assets, W, H, alpha = 1) {
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  // Phase 2A: 21.37s – 26.00s ("Within hours, prominent leaders across AI and software called the decision out publicly.")
  // Phase 2B: 26.10s – 34.70s (Hugging Face CEO Clement Delangue + Power Concentration Diagram)
  const delangueP = prog(t, 26.05, 0.75, easeInOutCubic);

  // ---- PHASE 2A: Shockwave of Real Company Logos ----
  const waveAlpha = 1 - delangueP;
  if (waveAlpha > 0.005) {
    ctx.save();
    ctx.globalAlpha *= waveAlpha;

    const cx = W / 2;
    const cy = H / 2;

    // Expanding crimson shockwave rings from the locked AI-research badge
    const waveT = Math.max(0, t - 21.37);
    for (let r = 0; r < 3; r++) {
      const rp = ((waveT * 0.55 + r * 0.33) % 1);
      const rad = 110 + rp * 680;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(225, 29, 72, ${(1 - rp) * 0.28})`;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    }

    // Central locked badge
    drawCard(ctx, cx - 150, cy - 86, 300, 172, {
      r: 22,
      border: C.crimson,
      lineWidth: 2.5,
      shadowColor: 'rgba(225, 29, 72, 0.18)',
      shadowBlur: 36,
    });
    drawLockIcon(ctx, cx, cy - 22, 46, C.crimson, false);
    ctx.font = font(800, 21, env);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AI RESEARCH LOCKED', cx, cy + 38);
    drawPill(
      ctx,
      cx,
      cy - 118,
      'WITHIN HOURS',
      { bg: C.crimson, color: '#FFFFFF', size: 15, weight: 800, padX: 18, padY: 7 },
      env
    );

    // Orbiting real-logo industry reaction cards popping in on beat
    const reactions = [
      { img: assets.huggingface, label: 'Hugging Face', sub: 'Open Source AI', x: 340, y: 260, at: 22.10 },
      { img: assets.pytorch, label: 'PyTorch Community', sub: 'ML Frameworks', x: 1580, y: 255, at: 22.65 },
      { img: assets.google, label: 'Research Pioneers', sub: 'Transformer Authors', x: 320, y: 800, at: 23.25 },
      { img: assets.x, label: 'X / AI Discourse', sub: 'Millions of Views', x: 1580, y: 800, at: 23.85 },
      { img: assets.openai, label: 'Broader AI Ecosystem', sub: 'Labs & Startups', x: 960, y: 175, at: 24.45 },
    ];

    reactions.forEach((node) => {
      const p = prog(t, node.at, 0.45, easeOutBack);
      if (p <= 0.01) return;

      // Connecting line from center to reaction card
      ctx.save();
      ctx.globalAlpha *= clamp(p, 0, 1) * 0.45;
      ctx.strokeStyle = C.indigo;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(node.x, node.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.save();
      ctx.translate(node.x, node.y);
      const sc = clamp(p, 0, 1.08);
      ctx.scale(sc, sc);
      drawCard(ctx, -165, -56, 330, 112, { r: 18, border: C.borderStrong, shadowBlur: 26 });
      drawLogo(ctx, node.img, -108, 0, 56, 56);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = font(700, 21, env);
      ctx.fillStyle = C.ink;
      ctx.fillText(node.label, -62, -12);
      ctx.font = font(500, 16, env);
      ctx.fillStyle = C.slate;
      ctx.fillText(node.sub, -62, 16);
      ctx.restore();
    });

    ctx.restore();
  }

  // ---- PHASE 2B: Hugging Face CEO Clement Delangue + Power Concentration Diagram ----
  if (delangueP > 0.01) {
    ctx.save();
    ctx.globalAlpha *= delangueP;
    const slideX = (1 - delangueP) * 40;
    ctx.translate(slideX, 0);

    // Top section pill
    drawPill(
      ctx,
      230,
      92,
      'INDUSTRY BACKLASH',
      { bg: C.crimsonSoft, color: C.crimson, size: 15, weight: 800, padX: 16, padY: 7, dot: true },
      env
    );

    // LEFT CARD: Clement Delangue / Hugging Face Editorial Card
    const lcX = 100;
    const lcY = 165;
    const lcW = 790;
    const lcH = 740;
    drawCard(ctx, lcX, lcY, lcW, lcH, {
      r: 24,
      border: C.borderStrong,
      lineWidth: 1.5,
      shadowBlur: 36,
    });

    // Real Hugging Face Logo hero header
    roundRectPath(ctx, lcX + 44, lcY + 44, 96, 96, 22);
    ctx.fillStyle = '#FFFBEB';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
    drawLogo(ctx, assets.huggingface, lcX + 92, lcY + 92, 68, 68);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = font(800, 36, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('Clément Delangue', lcX + 164, lcY + 52);
    ctx.font = font(600, 21, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('CEO, Hugging Face', lcX + 164, lcY + 98);

    // Direct reply pill to Sam McCandlish (appears at 27.98s)
    const replyP = prog(t, 27.98, 0.45, easeOutCubic);
    if (replyP > 0.01) {
      ctx.save();
      ctx.globalAlpha *= replyP;
      roundRectPath(ctx, lcX + 44, lcY + 174, lcW - 88, 56, 14);
      ctx.fillStyle = C.bgSubtle;
      ctx.fill();
      ctx.strokeStyle = C.border;
      ctx.lineWidth = 1;
      ctx.stroke();
      drawLogo(ctx, assets.x, lcX + 76, lcY + 202, 24, 24);
      ctx.font = font(600, 18, env);
      ctx.fillStyle = C.slate;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Direct reply to ', lcX + 104, lcY + 203);
      ctx.font = font(700, 18, env);
      ctx.fillStyle = C.indigo;
      ctx.fillText('@SamMcCandlish', lcX + 234, lcY + 203);
      ctx.restore();
    }

    // Concise visual thesis callout (Card 1 visible gently from 28.2s, punches to crimson at 30.92s)
    const card1In = prog(t, 27.60, 0.55, easeOutCubic);
    const lessSafeP = prog(t, 30.92, 0.5, easeOutBack);
    const powerP = prog(t, 32.08, 0.5, easeOutBack);

    // Block 1: SAFETY PARADOX -> LESS SAFE
    ctx.save();
    ctx.globalAlpha *= clamp(card1In, 0, 1);
    ctx.translate(0, (1 - clamp(card1In, 0, 1)) * 16);
    roundRectPath(ctx, lcX + 44, lcY + 270, lcW - 88, 178, 20);
    ctx.fillStyle = lessSafeP > 0.15 ? C.crimsonSoft : C.bgSubtle;
    ctx.fill();
    ctx.strokeStyle = lessSafeP > 0.15 ? C.crimsonBorder : C.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = font(700, 16, env);
    ctx.fillStyle = lessSafeP > 0.15 ? C.crimson : C.slate;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(lessSafeP > 0.15 ? 'SAFETY PARADOX' : 'PUBLIC RESPONSE · DEC 2026', lcX + 76, lcY + 300);

    ctx.font = font(800, lessSafeP > 0.15 ? 56 : 38, env);
    ctx.fillStyle = C.ink;
    ctx.fillText(lessSafeP > 0.15 ? 'Less Safe.' : 'Restricting Research', lcX + 74, lcY + 336);
    ctx.restore();

    // Block 2: EXTREME POWER IN FEWER HANDS
    const card2In = prog(t, 28.40, 0.55, easeOutCubic);
    ctx.save();
    ctx.globalAlpha *= clamp(card2In, 0, 1);
    ctx.translate(0, (1 - clamp(card2In, 0, 1)) * 16);
    roundRectPath(ctx, lcX + 44, lcY + 482, lcW - 88, 198, 20);
    ctx.fillStyle = C.bg;
    ctx.fill();
    ctx.strokeStyle = powerP > 0.15 ? C.indigoBorder : C.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = font(700, 16, env);
    ctx.fillStyle = C.indigo;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('CORE WARNING', lcX + 76, lcY + 512);

    ctx.font = font(800, 44, env);
    ctx.fillStyle = powerP > 0.15 ? C.ink : C.slateLight;
    ctx.fillText('Extreme Power', lcX + 74, lcY + 548);
    ctx.font = font(700, 32, env);
    ctx.fillStyle = powerP > 0.15 ? C.crimson : C.slateLight;
    ctx.fillText('→ Fewer Hands', lcX + 74, lcY + 606);
    ctx.restore();

    // RIGHT PANEL: Kinetic Network-to-Monolith Power Concentration Diagram
    const rcX = 940;
    const rcY = 165;
    const rcW = 880;
    const rcH = 740;
    drawCard(ctx, rcX, rcY, rcW, rcH, {
      r: 24,
      border: C.borderStrong,
      shadowBlur: 36,
    });

    const ncx = rcX + rcW / 2;
    const ncy = rcY + rcH / 2 + 16;

    // Concentration progress: 0 = distributed open ecosystem, 1 = power pulled into 2 central monoliths
    const conc = prog(t, 30.15, 3.6, easeInOutCubic);

    // Header label switching from Open Ecosystem to Concentrated Power
    drawPill(
      ctx,
      ncx,
      rcY + 54,
      conc < 0.45 ? 'DISTRIBUTED OPEN RESEARCH' : 'CONCENTRATED POWER',
      {
        bg: conc < 0.45 ? C.emeraldSoft : C.crimsonSoft,
        color: conc < 0.45 ? C.emerald : C.crimson,
        size: 15,
        weight: 800,
        padX: 18,
        padY: 8,
        dot: true,
      },
      env
    );

    // 16 outer community nodes
    const outerCount = 16;
    const outerNodes = [];
    for (let i = 0; i < outerCount; i++) {
      const ang = (i / outerCount) * Math.PI * 2 - Math.PI / 2;
      const ringR = i % 2 === 0 ? 255 : 190;
      const ox = ncx + Math.cos(ang) * ringR;
      const oy = ncy + Math.sin(ang) * ringR;
      outerNodes.push({ x: ox, y: oy, ang });
    }

    // Draw mesh links between outer nodes (fade out as research is restricted)
    ctx.save();
    ctx.strokeStyle = `rgba(91, 75, 255, ${(1 - conc) * 0.25})`;
    ctx.lineWidth = 1.5;
    for (let i = 0; i < outerCount; i++) {
      const a = outerNodes[i];
      const b = outerNodes[(i + 1) % outerCount];
      const c = outerNodes[(i + 3) % outerCount];
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(c.x, c.y);
      ctx.stroke();
    }
    ctx.restore();

    // Draw inward siphoning lines toward the 2 central nodes as conc rises
    if (conc > 0.05) {
      ctx.save();
      outerNodes.forEach((n, i) => {
        const targetX = i % 2 === 0 ? ncx - 56 : ncx + 56;
        const targetY = ncy;
        ctx.strokeStyle = `rgba(225, 29, 72, ${conc * 0.22})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();

        // Flowing energy dot sucked inward
        const flowT = ((t * 0.8 + i * 0.13) % 1);
        const fx = lerp(n.x, targetX, flowT);
        const fy = lerp(n.y, targetY, flowT);
        ctx.beginPath();
        ctx.arc(fx, fy, 3.5 * conc, 0, Math.PI * 2);
        ctx.fillStyle = C.crimson;
        ctx.fill();
      });
      ctx.restore();
    }

    // Draw outer nodes (bright emerald/indigo when open -> dim locked slate when restricted)
    outerNodes.forEach((n, i) => {
      const nodeR = lerp(14, 9, conc);
      ctx.save();
      ctx.beginPath();
      ctx.arc(n.x, n.y, nodeR, 0, Math.PI * 2);
      ctx.fillStyle = conc < 0.4 ? (i % 2 === 0 ? C.indigoSoft : C.emeraldSoft) : C.bgSubtle;
      ctx.fill();
      ctx.strokeStyle = conc < 0.4 ? (i % 2 === 0 ? C.indigo : C.emerald) : C.borderStrong;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (conc > 0.55) {
        ctx.font = font(700, 11, env);
        ctx.fillStyle = C.crimson;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✕', n.x, n.y + 0.5);
      }
      ctx.restore();
    });

    // 2 Central Monolith Nodes growing massive as power concentrates ("fewer hands")
    const monoR = lerp(24, 72, conc);
    const monoSpread = lerp(38, 66, conc);
    const pulseM = 1 + 0.04 * Math.sin(t * 5) * conc;

    [ncx - monoSpread, ncx + monoSpread].forEach((mx, idx) => {
      ctx.save();
      if (conc > 0.2) {
        ctx.beginPath();
        ctx.arc(mx, ncy, monoR * 1.32 * pulseM, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(225, 29, 72, ${conc * 0.12})`;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(mx, ncy, monoR, 0, Math.PI * 2);
      ctx.fillStyle = conc > 0.4 ? C.crimson : C.indigo;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.stroke();

      if (conc > 0.5) {
        drawLockIcon(ctx, mx, ncy, 34, '#FFFFFF', false);
      }
      ctx.restore();
    });

    // Bottom caption inside diagram card
    ctx.font = font(600, 18, env);
    ctx.fillStyle = C.slate;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(
      conc < 0.5 ? 'Open research distributes safety & oversight' : 'Restricting research centralizes frontier control',
      ncx,
      rcY + rcH - 34
    );

    ctx.restore();
  }

  ctx.restore();
}

// ============================================================================
// ACT 3 (34.50s – 46.30s): Oliver Molander Real Tweet + REAL 2017 arXiv Paper
// + Google -> OpenAI & Anthropic Lineage Diagram (ALL REAL LOGOS!)
// ============================================================================
export function renderAct3HistoricalIrony(ctx, t, env, assets, W, H, alpha = 1) {
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  const tweetIn = prog(t, 34.55, 0.65, easeOutQuart);
  const paperIn = prog(t, 36.80, 0.70, easeOutQuart);
  const lineageIn = prog(t, 38.05, 0.65, easeOutQuart);

  // Highlight sweep over "Attention Is All You Need" right on cue ("2017 Transformer paper" @ 43.28s)
  // Start subtle anticipation at 42.90s and complete sweep by 44.30s
  const titleHighlightP = prog(t, 42.90, 1.15, easeInOutCubic);
  const dateHighlightP = prog(t, 43.15, 0.75, easeOutCubic);

  // "patented or locked down" brief crimson warning flash (41.86s – 44.60s)
  const lockFlashIn = prog(t, 41.80, 0.35, easeOutBack);
  const lockFlashOut = prog(t, 44.70, 0.40, easeOutCubic);
  const lockFlash = clamp(lockFlashIn - lockFlashOut, 0, 1);

  // "publishing it openly" emerald confirmation (45.02s+)
  const openBadgeP = prog(t, 44.95, 0.45, easeOutBack);

  // Top section pill
  drawPill(
    ctx,
    248,
    72,
    'HISTORICAL IRONY · 2017',
    { bg: C.indigoSoft, color: C.indigo, size: 15, weight: 800, padX: 16, padY: 7, dot: true },
    env
  );

  // 1. LEFT SIDE: Oliver Molander's REAL Tweet Screenshot
  if (tweetIn > 0.01) {
    ctx.save();
    ctx.globalAlpha *= tweetIn;
    const tx = lerp(420, 465, tweetIn);
    const ty = 435;
    const cardRect = drawTweetCard(ctx, assets.oliverTweet, tx, ty, 730, 500);

    // Clean X source pill above tweet
    drawPill(
      ctx,
      cardRect.x + 122,
      cardRect.y - 26,
      'OLIVER MOLANDER · X',
      { bg: '#FFFFFF', color: C.ink, border: C.borderStrong, size: 13, weight: 800, padX: 14, padY: 6 },
      env
    );
    ctx.restore();
  }

  // 2. RIGHT SIDE (TOP): REAL 2017 arXiv "Attention Is All You Need" Paper Screenshot
  if (paperIn > 0.01) {
    ctx.save();
    ctx.globalAlpha *= paperIn;
    const px = 880;
    const py = lerp(120, 86, paperIn);
    const pw = 950;
    const ph = 590;

    drawBrowserShot(
      ctx,
      assets.arxivPaper,
      px,
      py,
      pw,
      ph,
      'arxiv.org/abs/1706.03762',
      0,
      env,
      (rect) => {
        // Animated electric-indigo highlight over "Attention Is All You Need"
        // Verified coordinates on 2560x1800 article-arxiv-org-08b864.png:
        // Title "Attention Is All You Need": nx=0.014, ny=0.118, nw=0.222, nh=0.032
        drawHighlightSweep(
          ctx,
          rect,
          0.014,
          0.118,
          0.222,
          0.032,
          titleHighlightP,
          'rgba(91, 75, 255, 0.30)',
          C.indigo
        );
        // Subtle highlight over "12 Jun 2017"
        drawHighlightSweep(
          ctx,
          rect,
          0.077,
          0.097,
          0.052,
          0.017,
          dateHighlightP,
          'rgba(16, 185, 129, 0.25)',
          C.emerald
        );
      }
    );

    // Floating status badge on top-right of browser shot
    if (lockFlash > 0.01) {
      ctx.save();
      ctx.globalAlpha *= lockFlash;
      ctx.translate(px + pw - 165, py + 95);
      ctx.rotate(-0.06);
      drawCard(ctx, -135, -34, 270, 68, {
        r: 14,
        fill: C.crimsonSoft,
        border: C.crimson,
        lineWidth: 2.5,
        shadowColor: 'rgba(225, 29, 72, 0.22)',
      });
      drawLockIcon(ctx, -95, 0, 28, C.crimson, false);
      ctx.font = font(800, 19, env);
      ctx.fillStyle = C.crimson;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('IF PATENTED?', -66, 1);
      ctx.restore();
    }

    if (openBadgeP > 0.01) {
      ctx.save();
      ctx.globalAlpha *= openBadgeP;
      const sc = lerp(0.85, 1, openBadgeP);
      ctx.translate(px + pw - 165, py + 95);
      ctx.scale(sc, sc);
      drawCard(ctx, -145, -34, 290, 68, {
        r: 14,
        fill: C.emeraldSoft,
        border: C.emerald,
        lineWidth: 2.5,
        shadowColor: 'rgba(16, 185, 129, 0.22)',
      });
      drawCheckIcon(ctx, -104, 0, 15, C.emerald);
      ctx.font = font(800, 19, env);
      ctx.fillStyle = C.emerald;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('PUBLISHED OPENLY', -76, 1);
      ctx.restore();
    }

    ctx.restore();
  }

  // 3. BOTTOM LINEAGE STRIP: Google (2017 Transformer) -> OpenAI & Anthropic (ALL REAL LOGOS!)
  if (lineageIn > 0.01) {
    ctx.save();
    ctx.globalAlpha *= lineageIn;
    const stripX = 100;
    const stripY = 720;
    const stripW = 1730;
    const stripH = 260;

    drawCard(ctx, stripX, stripY, stripW, stripH, {
      r: 22,
      border: C.borderStrong,
      shadowBlur: 32,
    });

    // Ghosting effect during "never have existed" (39.56s - 41.20s) and "patented or locked down" (41.86s - 44.50s)
    const ghostIn = prog(t, 39.50, 0.35, easeOutCubic);
    const ghostMidReset = prog(t, 44.80, 0.45, easeOutCubic);
    const ghostAmt = clamp(ghostIn - ghostMidReset, 0, 1);

    // Left Origin Node: Real Google Logo + 2017 Transformer Paper
    const gX = stripX + 260;
    const gY = stripY + stripH / 2;
    drawCard(ctx, gX - 210, gY - 82, 420, 164, {
      r: 18,
      fill: C.bg,
      border: lockFlash > 0.3 ? C.crimson : C.indigoBorder,
      lineWidth: 2,
      shadow: false,
    });
    drawLogo(ctx, assets.google, gX - 132, gY, 64, 64);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = font(800, 24, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('Google Research', gX - 78, gY - 22);
    ctx.font = font(600, 17, env);
    ctx.fillStyle = C.indigo;
    ctx.fillText('2017 Transformer Paper', gX - 78, gY + 12);
    ctx.font = font(500, 15, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('arXiv:1706.03762 · Open Access', gX - 78, gY + 38);

    // Animated Flow Connectors from Google -> Anthropic & OpenAI
    const flowP = prog(t, 38.20, 0.85, easeOutCubic);
    const startX = gX + 210;
    const midX = stripX + 770;
    const destX = stripX + 1010;
    const topDestY = stripY + 74;
    const botDestY = stripY + 186;

    const drawBranch = (targetY) => {
      ctx.save();
      ctx.strokeStyle = lockFlash > 0.3 ? C.crimsonBorder : C.indigo;
      ctx.lineWidth = 3;
      if (lockFlash > 0.3) ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(startX, gY);
      ctx.bezierCurveTo(midX, gY, midX, targetY, lerp(startX, destX, flowP), targetY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Flowing pulse dot when open
      if (lockFlash < 0.4 && flowP > 0.8) {
        const pt = (t * 0.85) % 1;
        const bx = lerp(startX, destX, pt);
        const by = lerp(gY, targetY, easeInOutCubic(pt));
        ctx.beginPath();
        ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = C.indigo;
        ctx.fill();
      }
      ctx.restore();
    };
    drawBranch(topDestY);
    drawBranch(botDestY);

    // Center badge on connector
    drawPill(
      ctx,
      (startX + destX) / 2,
      gY,
      lockFlash > 0.3 ? 'IF LOCKED' : 'BUILT ON OPEN RESEARCH',
      {
        bg: lockFlash > 0.3 ? C.crimsonSoft : C.indigoSoft,
        color: lockFlash > 0.3 ? C.crimson : C.indigo,
        border: lockFlash > 0.3 ? C.crimsonBorder : C.indigoBorder,
        size: 13,
        weight: 800,
        padX: 14,
        padY: 6,
      },
      env
    );

    // Right Dependent Nodes: Anthropic (top) & OpenAI (bottom)
    const anthP = prog(t, 38.17, 0.45, easeOutBack);
    const oaiP = prog(t, 38.89, 0.45, easeOutBack);

    const drawDepCard = (logoImg, name, sub, cy, enterP) => {
      if (enterP <= 0.01) return;
      ctx.save();
      const visAlpha = lerp(1, 0.56, ghostAmt);
      ctx.globalAlpha *= clamp(enterP, 0, 1) * visAlpha;
      const cw = 640;
      const ch = 88;
      const cx0 = destX;
      const cy0 = cy - ch / 2;

      roundRectPath(ctx, cx0, cy0, cw, ch, 16);
      ctx.fillStyle = ghostAmt > 0.5 ? C.bgSubtle : '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = ghostAmt > 0.5 ? C.crimsonBorder : C.borderStrong;
      ctx.lineWidth = 2;
      if (ghostAmt > 0.5) ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      drawLogo(ctx, logoImg, cx0 + 48, cy, 40, 40);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = font(800, 22, env);
      ctx.fillStyle = C.ink;
      ctx.fillText(name, cx0 + 82, cy - 11);
      ctx.font = font(500, 15, env);
      ctx.fillStyle = C.slate;
      ctx.fillText(sub, cx0 + 82, cy + 14);

      if (ghostAmt > 0.4) {
        drawPill(
          ctx,
          cx0 + cw - 96,
          cy,
          'WOULD NOT EXIST',
          { bg: C.crimsonSoft, color: C.crimson, size: 11, weight: 800, padX: 10, padY: 5 },
          env
        );
      } else {
        drawCheckIcon(ctx, cx0 + cw - 38, cy, 14, C.emerald);
      }
      ctx.restore();
    };

    drawDepCard(assets.anthropic, 'Anthropic', 'Claude Frontier Models', topDestY, anthP);
    drawDepCard(assets.openai, 'OpenAI', 'GPT Frontier Models', botDestY, oaiP);

    ctx.restore();
  }

  ctx.restore();
}

// ============================================================================
// ACT 4 (46.20s – 56.05s): Julien Chaumond's Open-Research Ladder (REAL LOGOS)
// + Handoff to sec04 (Shifts left as X/Twitter Feed Rail opens on the right)
// ============================================================================
export function renderAct4LadderAndHandoff(ctx, t, env, assets, W, H, alpha = 1) {
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  // Smooth shift left starting at 53.90s so the X/Twitter feed rail opens on the right for sec04
  const handoffP = prog(t, 53.90, 1.55, easeInOutCubic);

  // Ladder stage center X shifts smoothly from W/2 (960) to 560
  const stageCx = lerp(960, 560, handoffP);
  const stageCy = lerp(565, 582, handoffP);
  const stageScale = lerp(1, 0.85, handoffP);

  // Header attribution: Hugging Face Co-Founder Julien Chaumond
  const headerIn = prog(t, 46.33, 0.55, easeOutCubic);
  if (headerIn > 0.01) {
    ctx.save();
    ctx.globalAlpha *= headerIn;
    const hx = lerp(100, 86, handoffP);
    const hy = 46;
    drawCard(ctx, hx, hy, 490, 70, { r: 16, border: C.borderStrong, shadowBlur: 22 });
    drawLogo(ctx, assets.huggingface, hx + 44, hy + 35, 42, 42);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = font(800, 20, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('Julien Chaumond', hx + 80, hy + 25);
    ctx.font = font(500, 14, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('Co-Founder, Hugging Face · The Ladder Metaphor', hx + 80, hy + 48);
    ctx.restore();
  }

  // ---- THE OPEN-RESEARCH LADDER ----
  ctx.save();
  ctx.translate(stageCx, stageCy);
  ctx.scale(stageScale, stageScale);
  ctx.translate(0, -565);

  const ladderW = 720;
  const railLeftX = -ladderW / 2 + 44;
  const railRightX = ladderW / 2 - 44;

  // Sawing progress: "Anthropic sawing off a ladder" @ 51.52s
  const sawP = prog(t, 51.45, 1.65, easeInOutCubic);
  const detachDrop = prog(t, 52.40, 1.35, easeOutQuart) * 26;
  const detachTilt = prog(t, 52.40, 1.35, easeOutQuart) * 0.022;

  // Top Platform Y (Anthropic) vs Lower Rungs Y (Open Research, PyTorch, 2017 Transformer Paper)
  const cutY = 395;

  // 1. UPPER RAIL SEGMENT + ANTHROPIC PLATFORM
  const topIn = prog(t, 49.60, 0.65, easeOutQuart);
  if (topIn > 0.01) {
    ctx.save();
    ctx.globalAlpha *= topIn;
    ctx.translate(0, (1 - topIn) * -28);

    // Upper vertical rails down to cutY
    ctx.strokeStyle = C.borderStrong;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(railLeftX, 240);
    ctx.lineTo(railLeftX, cutY - 6);
    ctx.moveTo(railRightX, 240);
    ctx.lineTo(railRightX, cutY - 6);
    ctx.stroke();

    // Anthropic Top Platform Card
    drawCard(ctx, -ladderW / 2, 180, ladderW, 172, {
      r: 22,
      fill: '#FFFFFF',
      border: sawP > 0.15 ? C.crimson : C.indigoBorder,
      lineWidth: 2.5,
      shadowBlur: 36,
    });

    drawLogo(ctx, assets.anthropic, -296, 266, 52, 52);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = font(800, 32, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('Anthropic', -254, 266);
    drawLogo(ctx, assets.claude, -54, 266, 48, 48);

    drawPill(
      ctx,
      195,
      266,
      sawP > 0.2 ? 'PULLING UP THE LADDER' : 'FRONTIER POSITION',
      {
        bg: sawP > 0.2 ? C.crimsonSoft : C.indigoSoft,
        color: sawP > 0.2 ? C.crimson : C.indigo,
        size: 13,
        weight: 800,
        padX: 14,
        padY: 7,
        dot: true,
      },
      env
    );
    ctx.restore();
  }

  // 2. LOWER LADDER (Detaches downward with subtle tilt as Anthropic saws it off!)
  ctx.save();
  ctx.translate(0, detachDrop);
  ctx.rotate(detachTilt);

  // Lower vertical ladder rails
  const railsIn = prog(t, 48.20, 0.6, easeOutCubic);
  if (railsIn > 0.01) {
    ctx.save();
    ctx.globalAlpha *= railsIn;
    ctx.strokeStyle = C.indigoBorder;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(railLeftX, cutY + 12);
    ctx.lineTo(railLeftX, 955);
    ctx.moveTo(railRightX, cutY + 12);
    ctx.lineTo(railRightX, 955);
    ctx.stroke();
    ctx.restore();
  }

  // Rung 3: Open Research & Weights (Real Hugging Face Logo) @ 52.93s (visible earlier, highlights on cue)
  const rung3In = prog(t, 48.50, 0.55, easeOutBack);
  const rung3Hi = prog(t, 52.85, 0.45, easeOutCubic);
  if (rung3In > 0.01) {
    ctx.save();
    ctx.globalAlpha *= clamp(rung3In, 0, 1);
    const ry = 435;
    drawCard(ctx, -ladderW / 2, ry, ladderW, 134, {
      r: 20,
      fill: rung3Hi > 0.2 ? '#FFFFFF' : C.bg,
      border: rung3Hi > 0.2 ? C.indigo : C.borderStrong,
      lineWidth: lerp(1.5, 2.5, rung3Hi),
      shadowBlur: lerp(18, 32, rung3Hi),
    });
    drawLogo(ctx, assets.huggingface, -ladderW / 2 + 86, ry + 67, 66, 66);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = font(800, 28, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('Open Research & Weights', -ladderW / 2 + 150, ry + 50);
    ctx.font = font(500, 17, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('Shared datasets, benchmarks & community models', -ladderW / 2 + 150, ry + 84);
    drawPill(
      ctx,
      ladderW / 2 - 84,
      ry + 67,
      'OPEN',
      { bg: C.emeraldSoft, color: C.emerald, size: 13, weight: 800, padX: 14, padY: 6 },
      env
    );
    ctx.restore();
  }

  // Rung 2: PyTorch Ecosystem (Real PyTorch Logo) @ 53.76s
  const rung2In = prog(t, 48.85, 0.55, easeOutBack);
  const rung2Hi = prog(t, 53.65, 0.45, easeOutCubic);
  if (rung2In > 0.01) {
    ctx.save();
    ctx.globalAlpha *= clamp(rung2In, 0, 1);
    const ry = 602;
    drawCard(ctx, -ladderW / 2, ry, ladderW, 134, {
      r: 20,
      fill: rung2Hi > 0.2 ? '#FFFFFF' : C.bg,
      border: rung2Hi > 0.2 ? C.indigo : C.borderStrong,
      lineWidth: lerp(1.5, 2.5, rung2Hi),
      shadowBlur: lerp(18, 32, rung2Hi),
    });
    drawLogo(ctx, assets.pytorch, -ladderW / 2 + 86, ry + 67, 58, 58);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = font(800, 28, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('PyTorch', -ladderW / 2 + 150, ry + 50);
    ctx.font = font(500, 17, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('Open-source deep learning training stack', -ladderW / 2 + 150, ry + 84);
    drawPill(
      ctx,
      ladderW / 2 - 84,
      ry + 67,
      'OPEN',
      { bg: C.emeraldSoft, color: C.emerald, size: 13, weight: 800, padX: 14, padY: 6 },
      env
    );
    ctx.restore();
  }

  // Rung 1 (Foundation): 2017 Transformer Paper (Real Google Logo + Real arXiv Thumbnail) @ 54.69s
  const rung1In = prog(t, 49.20, 0.55, easeOutBack);
  const rung1Hi = prog(t, 54.55, 0.45, easeOutCubic);
  if (rung1In > 0.01) {
    ctx.save();
    ctx.globalAlpha *= clamp(rung1In, 0, 1);
    const ry = 769;
    drawCard(ctx, -ladderW / 2, ry, ladderW, 160, {
      r: 20,
      fill: '#FFFFFF',
      border: rung1Hi > 0.2 ? C.indigo : C.borderStrong,
      lineWidth: lerp(1.5, 2.8, rung1Hi),
      shadowBlur: lerp(22, 36, rung1Hi),
    });

    // Real arXiv paper mini-thumbnail on left
    ctx.save();
    roundRectPath(ctx, -ladderW / 2 + 24, ry + 20, 174, 120, 12);
    ctx.clip();
    if (assets.arxivPaper && assets.arxivPaper.naturalWidth) {
      ctx.drawImage(assets.arxivPaper, -ladderW / 2 + 24, ry + 20, 174, 122);
    }
    ctx.restore();
    ctx.save();
    roundRectPath(ctx, -ladderW / 2 + 24, ry + 20, 174, 120, 12);
    ctx.strokeStyle = C.indigoBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    drawLogo(ctx, assets.google, -ladderW / 2 + 240, ry + 52, 34, 34);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = font(800, 26, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('2017 Transformer Paper', -ladderW / 2 + 268, ry + 52);
    ctx.font = font(600, 16, env);
    ctx.fillStyle = C.indigo;
    ctx.fillText('"Attention Is All You Need" · arXiv:1706.03762', -ladderW / 2 + 224, ry + 92);
    ctx.font = font(500, 15, env);
    ctx.fillStyle = C.slate;
    ctx.fillText('Published openly by Google Research', -ladderW / 2 + 224, ry + 120);
    ctx.restore();
  }

  ctx.restore(); // end lower ladder detach group

  // 3. ANIMATED CRIMSON SAW / CUT LINE SLICING ACROSS THE RAILS AT cutY
  if (sawP > 0.01) {
    const startX = -ladderW / 2 - 48;
    const endX = ladderW / 2 + 48;
    const curX = lerp(startX, endX, sawP);

    ctx.save();
    // Dashed crimson cut line
    ctx.strokeStyle = C.crimson;
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.moveTo(startX, cutY);
    ctx.lineTo(curX, cutY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Glowing cutting head & sparks while actively sawing
    if (sawP < 0.99) {
      ctx.beginPath();
      ctx.arc(curX, cutY, 10, 0, Math.PI * 2);
      ctx.fillStyle = C.crimson;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(curX, cutY, 22, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(225, 29, 72, 0.22)';
      ctx.fill();

      // Deterministic spark ticks
      for (let s = 0; s < 5; s++) {
        const ang = -Math.PI * 0.8 + s * 0.4 + Math.sin(t * 28 + s) * 0.2;
        const dist = 16 + ((t * 90 + s * 17) % 24);
        ctx.beginPath();
        ctx.moveTo(curX + Math.cos(ang) * 8, cutY + Math.sin(ang) * 8);
        ctx.lineTo(curX + Math.cos(ang) * dist, cutY + Math.sin(ang) * dist);
        ctx.strokeStyle = C.amber;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
    }

    // Small "ACCESS CUT" pill at left of cut line
    drawPill(
      ctx,
      -ladderW / 2 - 92,
      cutY,
      'CUT OFF',
      { bg: C.crimson, color: '#FFFFFF', size: 13, weight: 800, padX: 12, padY: 6 },
      env
    );
    ctx.restore();
  }

  ctx.restore(); // end ladder stage transform

  // ---- RIGHT-HAND X/TWITTER FEED RAIL OPENING FOR SEC04 HANDOFF (53.90s – 56.05s) ----
  if (handoffP > 0.01) {
    ctx.save();
    const railW = 680;
    const railX = lerp(W + 40, W - railW - 76, handoffP);
    const railY = 82;
    const railH = H - 164;

    drawCard(ctx, railX, railY, railW, railH, {
      r: 24,
      fill: '#FFFFFF',
      border: C.borderStrong,
      lineWidth: 2,
      shadowBlur: 40,
      shadowY: 16,
    });

    // Feed Rail Header with Real X Logo + Live pulsing dot
    ctx.save();
    roundRectPath(ctx, railX, railY, railW, 86, 24);
    ctx.fillStyle = C.bgSubtle;
    ctx.fill();
    ctx.fillStyle = C.border;
    ctx.fillRect(railX, railY + 85, railW, 1.5);
    ctx.restore();

    drawLogo(ctx, assets.x, railX + 48, railY + 43, 30, 30);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = font(800, 22, env);
    ctx.fillStyle = C.ink;
    ctx.fillText('Live Backlash Feed', railX + 80, railY + 44);

    // Pulsing live dot
    const livePulse = 0.55 + 0.45 * Math.sin(t * 7);
    drawPill(
      ctx,
      railX + railW - 96,
      railY + 43,
      'TRENDING',
      { bg: C.crimsonSoft, color: C.crimson, size: 12, weight: 800, padX: 14, padY: 6, dot: true },
      env
    );
    ctx.save();
    ctx.globalAlpha = livePulse;
    ctx.beginPath();
    ctx.arc(railX + railW - 140, railY + 43, 7, 0, Math.PI * 2);
    ctx.strokeStyle = C.crimson;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Incoming feed preview cards (animated upward drift so motion is alive at 56.05s!)
    const feedDrift = (t - 53.90) * 18;
    const feedItems = [
      { tag: '#declaude', metric: '2.2M+ views', title: 'Safeguard Blast Radius', accent: C.crimson },
      { tag: 'AI Research', metric: '300K+ views', title: 'Developer & Lab Reactions', accent: C.indigo },
      { tag: 'Open Source', metric: '2.3M+ views', title: 'Tokenizer & Policy Replies', accent: C.amber },
    ];

    ctx.save();
    roundRectPath(ctx, railX + 16, railY + 96, railW - 32, railH - 112, 16);
    ctx.clip();

    feedItems.forEach((item, i) => {
      const cardP = prog(t, 54.25 + i * 0.25, 0.6, easeOutQuart);
      const fy = railY + 122 + i * 246 - feedDrift * 0.35 + (1 - cardP) * 40;
      ctx.save();
      ctx.globalAlpha *= cardP;
      drawCard(ctx, railX + 34, fy, railW - 68, 218, {
        r: 18,
        fill: C.bg,
        border: C.border,
        shadow: false,
      });

      // Avatar circle placeholder + header
      ctx.beginPath();
      ctx.arc(railX + 76, fy + 46, 22, 0, Math.PI * 2);
      ctx.fillStyle = C.borderStrong;
      ctx.fill();

      ctx.font = font(700, 18, env);
      ctx.fillStyle = C.ink;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.title, railX + 114, fy + 38);
      ctx.font = font(600, 14, env);
      ctx.fillStyle = item.accent;
      ctx.fillText(item.tag, railX + 114, fy + 62);

      // Skeleton lines suggesting incoming posts
      roundRectPath(ctx, railX + 56, fy + 96, railW - 150, 14, 7);
      ctx.fillStyle = C.border;
      ctx.fill();
      roundRectPath(ctx, railX + 56, fy + 124, railW - 220, 14, 7);
      ctx.fillStyle = C.border;
      ctx.fill();

      // Engagement footer
      ctx.font = font(700, 14, env);
      ctx.fillStyle = C.slate;
      ctx.fillText(item.metric, railX + 56, fy + 178);
      ctx.restore();
    });

    ctx.restore();
    ctx.restore();
  }

  ctx.restore();
}
