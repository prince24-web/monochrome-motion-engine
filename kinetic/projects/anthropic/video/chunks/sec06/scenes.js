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
  drawBezierPipe,
  drawPipePacket,
  drawLockIcon,
  drawCheckIcon,
  drawCrossIcon,
} from './ui.js';

/**
 * PHASE 1 (0.00–9.80s):
 * Developer workflow pipelines detach from crimson-capped Public Claude (beside uncapped Internal Research)
 * and reroute smoothly to official rival & open-weight platforms (Hugging Face, PyTorch, GitHub, Google, OpenAI).
 */
export function renderWorkflowReroute(ctx, t, env, imgs, alpha, offsetX = 0) {
  if (alpha <= 0.001) return;
  const W = env.width;
  const H = env.height;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(offsetX, 0);

  // Beat timings aligned to narration:
  // 0.66s: "capping public models" -> crimson cap clamps down
  // 2.10s: "while keeping internal research uncapped" -> internal uncapped module opens above
  // 4.04s: "Anthropic handed open-weight labs and rival model makers..." -> pipes detach & reroute right
  // 7.29s: "...their best recruiting pitch of the year." -> emerald active flow & badge
  const capP = prog(t, 0.66, 0.72, easeOutQuart);
  const internalP = prog(t, 2.05, 0.85, easeOutCubic);
  const detachP = prog(t, 4.04, 0.85, easeInOutCubic);
  const rerouteP = prog(t, 4.55, 1.45, easeInOutCubic);
  const pitchP = prog(t, 7.15, 0.7, easeOutCubic);

  // Top section header (clean minimal editorial marker)
  drawPill(ctx, 218, 86, 'THE REAL COST', env, {
    bg: COLORS.indigoSoft,
    color: COLORS.indigo,
    size: 16,
    weight: 700,
    padX: 16,
    padY: 7,
    dot: true,
  });

  if (pitchP > 0.01) {
    ctx.save();
    ctx.globalAlpha *= pitchP;
    drawPill(ctx, W - 260, 86, 'OPEN ECOSYSTEM ACTIVE', env, {
      bg: COLORS.emeraldSoft,
      color: COLORS.emerald,
      border: COLORS.emeraldBorder,
      size: 16,
      weight: 700,
      padX: 18,
      padY: 7,
      dot: true,
    });
    ctx.restore();
  }

  // Left column: 4 Developer Workflow source cards (already present at t=0 for seamless handoff from sec05)
  const devNodes = [
    { label: 'Codebase', sub: 'IDE + Git', y: 270, logo: imgs.github },
    { label: 'Pretraining', sub: 'Data & Evals', y: 450, logo: null },
    { label: 'Fine-Tuning', sub: 'Weights & RL', y: 630, logo: null },
    { label: 'Agents', sub: 'Production API', y: 810, logo: null },
  ];
  const devX = 120;
  const devW = 285;
  const devH = 120;

  // Center column: Anthropic / Claude Public card + Internal Research card
  const claudeX = 590;
  const claudeW = 410;
  const claudeH = 260;
  // Slightly shifts down when internal card expands above, and dims slightly once detached
  const claudeY = lerp(410, 560, internalP);
  const claudeDim = lerp(1, 0.42, detachP);

  // Right column: 5 Real Official Rival & Open-Weight Platforms
  const rivals = [
    { name: 'Hugging Face', role: 'Open-Weight Hub', logo: imgs.huggingface, accent: COLORS.emerald, y: 175 },
    { name: 'PyTorch', role: 'Open Research Stack', logo: imgs.pytorch, accent: COLORS.emerald, y: 345 },
    { name: 'GitHub', role: 'Open Ecosystem', logo: imgs.github, accent: COLORS.indigo, y: 515 },
    { name: 'Google', role: 'Frontier Rival', logo: imgs.google, accent: COLORS.indigo, y: 685 },
    { name: 'OpenAI', role: 'Frontier Rival', logo: imgs.openai, accent: COLORS.indigo, y: 855 },
  ];
  const rivalX = 1360;
  const rivalW = 430;
  const rivalH = 124;

  // Draw pipes FIRST (behind cards)
  // 1) Pipes from Dev Nodes -> Public Claude (active at t=0, turn crimson on capP, detach on detachP)
  devNodes.forEach((node, idx) => {
    const sx = devX + devW;
    const sy = node.y + devH / 2;
    const ex = claudeX;
    const ey = claudeY + 62 + idx * 46;

    // Retract from Claude as detachP grows
    const activeLen = 1 - detachP * 0.72;
    const pipeCol = capP > 0.35 ? COLORS.crimson : COLORS.indigo;
    drawBezierPipe(ctx, sx, sy, ex, ey, {
      color: pipeCol,
      width: 3.5,
      progress: activeLen,
      dashed: detachP > 0.15,
      alpha: lerp(0.85, 0.25, detachP),
    });

    // At t < 1.2s, flow packets into Claude; when capped, packets bounce/stall at barrier
    if (detachP < 0.3) {
      const speed = 0.55;
      const u = ((t * speed + idx * 0.23) % 1);
      if (capP < 0.5) {
        drawPipePacket(ctx, sx, sy, ex, ey, u, COLORS.indigo, 5.5);
      } else {
        // Bounced crimson packet stalling before cap
        const stalledU = Math.min(u, 0.82);
        drawPipePacket(ctx, sx, sy, ex, ey, stalledU, COLORS.crimson, 5);
      }
    }

    // Disconnect ring spark at detach moment
    if (detachP > 0.05 && detachP < 0.85) {
      const sparkAlpha = Math.sin(detachP * Math.PI);
      const sparkR = 8 + detachP * 22;
      ctx.save();
      ctx.globalAlpha *= sparkAlpha * 0.7;
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ex - 8, ey, sparkR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  });

  // 2) Rerouted workflow pipes: sweeping cleanly from Dev Nodes AROUND Claude straight to the 5 Rival Logos!
  const routePairs = [
    [0, 0],
    [0, 2],
    [1, 0],
    [1, 1],
    [2, 1],
    [2, 3],
    [3, 3],
    [3, 4],
  ];

  if (rerouteP > 0.01) {
    routePairs.forEach(([dIdx, rIdx], i) => {
      const d = devNodes[dIdx];
      const r = rivals[rIdx];
      const sx = devX + devW;
      const sy = d.y + devH / 2;
      const ex = rivalX;
      const ey = r.y + rivalH / 2;

      // Stagger each pipe slightly
      const localP = prog(t, 4.45 + i * 0.14, 0.95, easeInOutCubic);
      if (localP <= 0.001) return;

      // Custom arch routing cleanly over/around center so it feels like a physical reroute
      const routeColor = rIdx <= 1 ? COLORS.emerald : COLORS.indigo;
      const midX = (sx + ex) * 0.52;
      const archOffset = rIdx <= 1 ? -190 : rIdx === 2 ? -40 : 185;
      const cy1 = sy + archOffset * 0.45;
      const cy2 = ey + archOffset * 0.25;

      ctx.save();
      ctx.strokeStyle = routeColor;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.globalAlpha *= lerp(0.35, 0.88, localP);
      ctx.beginPath();
      const steps = 36;
      const maxS = Math.max(1, Math.floor(steps * localP));
      ctx.moveTo(sx, sy);
      for (let s = 1; s <= maxS; s++) {
        const u = (s / maxS) * localP;
        const m = 1 - u;
        const px = m * m * m * sx + 3 * m * m * u * (sx + 340) + 3 * m * u * u * (ex - 320) + u * u * u * ex;
        const py = m * m * m * sy + 3 * m * m * u * cy1 + 3 * m * u * u * cy2 + u * u * u * ey;
        ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Flowing live packets once connected
      if (localP > 0.78) {
        for (let k = 0; k < 2; k++) {
          const u = ((t * 0.58 + i * 0.17 + k * 0.5) % 1);
          const m = 1 - u;
          const px = m * m * m * sx + 3 * m * m * u * (sx + 340) + 3 * m * u * u * (ex - 320) + u * u * u * ex;
          const py = m * m * m * sy + 3 * m * m * u * cy1 + 3 * m * u * u * cy2 + u * u * u * ey;
          ctx.shadowColor = routeColor;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(px, py, 5, 0, Math.PI * 2);
          ctx.fillStyle = routeColor;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        }
      }
      ctx.restore();
    });
  }

  // Draw Left Column Dev Workflow Cards
  devNodes.forEach((node) => {
    drawCard(ctx, devX, node.y, devW, devH, {
      r: 16,
      border: detachP > 0.4 ? COLORS.emeraldBorder : COLORS.border,
      shadowBlur: 24,
      shadowY: 8,
    });

    // Left status dot / icon badge
    const badgeCol = detachP > 0.4 ? COLORS.emerald : capP > 0.35 ? COLORS.crimson : COLORS.indigo;
    roundRectPath(ctx, devX + 18, node.y + 30, 56, 56, 14);
    ctx.fillStyle = detachP > 0.4 ? COLORS.emeraldSoft : capP > 0.35 ? COLORS.crimsonSoft : COLORS.indigoSoft;
    ctx.fill();

    if (node.logo) {
      drawLogo(ctx, node.logo, devX + 46, node.y + 58, 32, 32);
    } else {
      ctx.beginPath();
      ctx.arc(devX + 46, node.y + 58, 10, 0, Math.PI * 2);
      ctx.fillStyle = badgeCol;
      ctx.fill();
    }

    ctx.font = fontSpec(700, 22, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.label, devX + 90, node.y + 48);

    ctx.font = fontSpec(500, 16, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText(node.sub, devX + 90, node.y + 76);

    // Output port circle on right edge
    ctx.beginPath();
    ctx.arc(devX + devW, node.y + devH / 2, 6, 0, Math.PI * 2);
    ctx.fillStyle = badgeCol;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Draw Center Internal Research card (drawn AFTER pipes so pipes pass cleanly behind)
  if (internalP > 0.01) {
    const intY = lerp(240, 210, internalP);
    const intH = 250;
    ctx.save();
    ctx.globalAlpha *= internalP;
    drawCard(ctx, claudeX, intY, claudeW, intH, {
      r: 20,
      fill: '#FFFFFF',
      border: COLORS.indigoBorder,
      shadowColor: COLORS.indigoGlow,
      shadowBlur: 34,
      shadowY: 12,
      lineWidth: 2,
    });

    // Subtle indigo top accent bar
    ctx.save();
    roundRectPath(ctx, claudeX, intY, claudeW, intH, 20);
    ctx.clip();
    ctx.fillStyle = COLORS.indigo;
    ctx.fillRect(claudeX, intY, claudeW, 6);
    ctx.restore();

    drawLogo(ctx, imgs.anthropic, claudeX + 46, intY + 54, 30, 30);
    ctx.font = fontSpec(700, 20, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Internal Research', claudeX + 74, intY + 46);

    ctx.font = fontSpec(500, 15, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText('Anthropic Frontier Lab', claudeX + 74, intY + 70);

    drawPill(ctx, claudeX + claudeW - 72, intY + 54, 'UNCAPPED', env, {
      bg: COLORS.indigoSoft,
      color: COLORS.indigo,
      size: 13,
      weight: 800,
      padX: 12,
      padY: 5,
    });

    // Animated unbounded capability curve inside Internal card
    const gx = claudeX + 28;
    const gy = intY + 112;
    const gw = claudeW - 56;
    const gh = 108;
    roundRectPath(ctx, gx, gy, gw, gh, 12);
    ctx.fillStyle = '#F7F8FF';
    ctx.fill();
    ctx.strokeStyle = 'rgba(91, 75, 255, 0.16)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.save();
    roundRectPath(ctx, gx, gy, gw, gh, 12);
    ctx.clip();
    const curveP = prog(t, 2.35, 1.1, easeOutCubic);
    ctx.beginPath();
    ctx.moveTo(gx + 14, gy + gh - 18);
    const pts = 24;
    for (let i = 1; i <= pts; i++) {
      const frac = (i / pts) * curveP;
      const px = gx + 14 + (gw - 28) * frac;
      const py = gy + gh - 18 - Math.pow(frac, 1.45) * (gh - 36);
      ctx.lineTo(px, py);
    }
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Glowing tip dot
    const tipX = gx + 14 + (gw - 28) * curveP;
    const tipY = gy + gh - 18 - Math.pow(curveP, 1.45) * (gh - 36);
    ctx.beginPath();
    ctx.arc(tipX, tipY, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.indigo;
    ctx.fill();
    ctx.restore();

    ctx.font = fontSpec(600, 14, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = 'right';
    ctx.fillText('100% Frontier Access', gx + gw - 12, gy + 24);
    ctx.restore();
  }

  // Draw Center Public Claude / Anthropic Card
  ctx.save();
  ctx.globalAlpha *= claudeDim;
  drawCard(ctx, claudeX, claudeY, claudeW, claudeH, {
    r: 22,
    border: capP > 0.2 ? COLORS.crimsonBorder : COLORS.borderStrong,
    shadowColor: capP > 0.2 ? 'rgba(225, 29, 72, 0.14)' : 'rgba(17, 19, 24, 0.09)',
    shadowBlur: 36,
    shadowY: 14,
    lineWidth: capP > 0.2 ? 2.2 : 1.5,
  });

  // Real official Claude + Anthropic logos with generous spacing around title
  drawLogo(ctx, imgs.claude, claudeX + 58, claudeY + 68, 50, 50);
  drawLogo(ctx, imgs.anthropic, claudeX + claudeW - 48, claudeY + 66, 30, 30);

  ctx.font = fontSpec(800, 26, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Public Claude', claudeX + 100, claudeY + 54);

  ctx.font = fontSpec(500, 16, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText('Customer API & Max Tier', claudeX + 100, claudeY + 84);

  // Crimson CAPPED throttle bar inside card
  const barX = claudeX + 28;
  const barY = claudeY + 140;
  const barW = claudeW - 56;
  const barH = 16;
  roundRectPath(ctx, barX, barY, barW, barH, 8);
  ctx.fillStyle = COLORS.bgSubtle;
  ctx.fill();

  const fillW = barW * lerp(0.92, 0.34, capP);
  roundRectPath(ctx, barX, barY, fillW, barH, 8);
  ctx.fillStyle = capP > 0.25 ? COLORS.crimson : COLORS.indigo;
  ctx.fill();

  // Crimson cap vertical stopper line
  if (capP > 0.05) {
    const stopX = barX + barW * 0.34;
    ctx.save();
    ctx.globalAlpha *= capP;
    ctx.strokeStyle = COLORS.crimson;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(stopX, barY - 8);
    ctx.lineTo(stopX, barY + barH + 8);
    ctx.stroke();

    // CAPPED pill
    drawPill(ctx, claudeX + 110, claudeY + 206, 'CAPPED FOR RESEARCH', env, {
      bg: COLORS.crimsonSoft,
      color: COLORS.crimson,
      border: COLORS.crimsonBorder,
      size: 14,
      weight: 800,
      padX: 14,
      padY: 6,
    });

    drawLockIcon(ctx, claudeX + claudeW - 54, claudeY + 206, 28, COLORS.crimson);
    ctx.restore();
  }
  ctx.restore();

  // Draw Right Column: 5 Real Official Rival & Open-Weight Cards
  rivals.forEach((rival, idx) => {
    const enterP = prog(t, 4.35 + idx * 0.16, 0.65, easeOutBack);
    const baseAlpha = lerp(0.28, 1, clamp(enterP, 0, 1));
    const slideX = lerp(42, 0, clamp(enterP, 0, 1));
    const connected = prog(t, 5.15 + idx * 0.18, 0.45, easeOutCubic);

    ctx.save();
    ctx.globalAlpha *= baseAlpha;
    const rx = rivalX + slideX;
    const ry = rival.y;

    drawCard(ctx, rx, ry, rivalW, rivalH, {
      r: 18,
      border: connected > 0.5 ? (idx <= 1 ? COLORS.emeraldBorder : COLORS.indigoBorder) : COLORS.border,
      shadowBlur: connected > 0.5 ? 30 : 18,
      shadowY: 10,
      lineWidth: connected > 0.5 ? 2 : 1.5,
    });

    // Logo box
    roundRectPath(ctx, rx + 20, ry + 24, 76, 76, 16);
    ctx.fillStyle = COLORS.bg;
    ctx.fill();
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    drawLogo(ctx, rival.logo, rx + 58, ry + 62, 48, 48);

    ctx.font = fontSpec(700, 25, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(rival.name, rx + 114, ry + 48);

    ctx.font = fontSpec(500, 16, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText(rival.role, rx + 114, ry + 78);

    // Emerald active checkmark badge once rerouted
    if (connected > 0.05) {
      ctx.save();
      ctx.globalAlpha *= connected;
      ctx.beginPath();
      ctx.arc(rx + rivalW - 42, ry + rivalH / 2, 18, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.emeraldSoft;
      ctx.fill();
      ctx.strokeStyle = COLORS.emeraldBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      drawCheckIcon(ctx, rx + rivalW - 42, ry + rivalH / 2, 20, COLORS.emerald);
      ctx.restore();
    }

    // Input port dot
    ctx.beginPath();
    ctx.arc(rx, ry + rivalH / 2, 6, 0, Math.PI * 2);
    ctx.fillStyle = connected > 0.3 ? COLORS.emerald : COLORS.borderStrong;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
  });

  ctx.restore();
}

/**
 * PHASE 2 (9.20–15.20s):
 * Brief visual callback to the real 2017 arXiv "Attention Is All You Need" Transformer paper
 * ("decades of open scientific papers") vs Anthropic gatekeeping who is allowed to do research.
 */
export function renderPaperCallback(ctx, t, env, imgs, alpha, offsetX = 0) {
  if (alpha <= 0.001) return;
  const W = env.width;
  const H = env.height;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(offsetX, 0);

  const paperIn = prog(t, 9.25, 0.75, easeOutQuart);
  const hlP = prog(t, 10.65, 0.95, easeOutCubic);
  const gateP = prog(t, 12.25, 0.72, easeOutBack);
  const blockP = prog(t, 13.05, 0.65, easeOutCubic);

  // Left: Real 2017 arXiv "Attention Is All You Need" paper in crisp browser frame
  const bx = lerp(40, 100, paperIn);
  const by = 138;
  const bw = 980;
  const bh = 790;

  drawBrowserShot(ctx, imgs.arxivPaper, bx, by, bw, bh, env, 'arxiv.org/abs/1706.03762', 0.0);

  // Animated electric-indigo highlight over "Attention Is All You Need" title on the real arXiv capture
  // In the 2560x1800 screenshot, "Attention Is All You Need" sits around y ≈ 12.5%–15.5% of image height
  if (hlP > 0.01) {
    const imgScale = bw / (imgs.arxivPaper?.naturalWidth || 2560);
    const hlX = bx + 36 * imgScale;
    const hlY = by + 44 + 206 * imgScale;
    const hlW = 580 * imgScale * hlP;
    const hlH = 62 * imgScale;

    ctx.save();
    roundRectPath(ctx, hlX, hlY, hlW, hlH, 8);
    ctx.fillStyle = 'rgba(91, 75, 255, 0.24)';
    ctx.fill();
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }

  // Crisp floating caption badge pinned to top-left of browser frame
  drawPill(ctx, bx + 150, by - 26, '2017 · OPEN SCIENTIFIC PAPER', env, {
    bg: COLORS.indigoSoft,
    color: COLORS.indigo,
    border: COLORS.indigoBorder,
    size: 16,
    weight: 800,
    padX: 18,
    padY: 8,
    dot: true,
  });

  // Right side: Foundation -> Gatekeeper contrast card
  const rx = 1170;
  const rw = 650;

  // Bottom card: Open Science Foundation (with real Google & PyTorch logos)
  const foundY = 630;
  const foundH = 260;
  drawCard(ctx, rx, foundY, rw, foundH, {
    r: 22,
    border: COLORS.emeraldBorder,
    shadowBlur: 28,
    shadowY: 10,
    lineWidth: 1.8,
  });

  drawPill(ctx, rx + 135, foundY + 46, 'OPEN FOUNDATION', env, {
    bg: COLORS.emeraldSoft,
    color: COLORS.emerald,
    size: 14,
    weight: 800,
    padX: 14,
    padY: 6,
    dot: true,
  });

  ctx.font = fontSpec(800, 30, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Decades of Open Research', rx + 36, foundY + 106);

  ctx.font = fontSpec(500, 18, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText('Transformers · PyTorch · Open Datasets', rx + 36, foundY + 144);

  // Real logos grounding the foundation
  const logoRowY = foundY + 206;
  const fLogos = [imgs.google, imgs.pytorch, imgs.huggingface, imgs.github];
  fLogos.forEach((lg, i) => {
    const lx = rx + 64 + i * 92;
    roundRectPath(ctx, lx - 28, logoRowY - 28, 56, 56, 12);
    ctx.fillStyle = COLORS.bg;
    ctx.fill();
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.stroke();
    drawLogo(ctx, lg, lx, logoRowY, 34, 34);
  });

  // Connecting upward foundation arrows from arXiv & Open Foundation -> Anthropic card
  drawBezierPipe(ctx, bx + bw, by + 320, rx, 310, {
    color: COLORS.indigo,
    width: 3.5,
    progress: paperIn,
  });
  drawPipePacket(ctx, bx + bw, by + 320, rx, 310, (t * 0.65) % 1, COLORS.indigo, 5.5);

  // Vertical pillars from Open Foundation up to Anthropic card
  for (let i = 0; i < 3; i++) {
    const px = rx + 160 + i * 165;
    ctx.save();
    ctx.strokeStyle = COLORS.emerald;
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(px, foundY);
    ctx.lineTo(px, 490);
    ctx.stroke();
    ctx.restore();
  }

  // Top-right card: Anthropic Gatekeeper card (slams in at "starts deciding who is allowed to do research")
  const topY = 170;
  const topH = 320;
  drawCard(ctx, rx, topY, rw, topH, {
    r: 22,
    border: gateP > 0.2 ? COLORS.crimsonBorder : COLORS.borderStrong,
    shadowColor: gateP > 0.2 ? 'rgba(225, 29, 72, 0.16)' : 'rgba(17, 19, 24, 0.08)',
    shadowBlur: 34,
    shadowY: 14,
    lineWidth: gateP > 0.2 ? 2.2 : 1.5,
  });

  drawLogo(ctx, imgs.anthropic, rx + 62, topY + 66, 44, 44);
  drawLogo(ctx, imgs.claude, rx + 122, topY + 66, 44, 44);

  ctx.font = fontSpec(800, 27, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Anthropic Policy Gate', rx + 162, topY + 56);

  ctx.font = fontSpec(500, 17, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText('Deciding who may do AI research', rx + 162, topY + 86);

  // Gatekeeper permission rows (Allowed vs Blocked)
  const rows = [
    { label: 'Anthropic Internal Lab', allowed: true, y: topY + 152 },
    { label: 'Outside Researchers', allowed: false, y: topY + 216 },
    { label: 'Open-Weight Developers', allowed: false, y: topY + 272 },
  ];

  rows.forEach((row, idx) => {
    const rp = idx === 0 ? paperIn : prog(t, 12.45 + (idx - 1) * 0.35, 0.45, easeOutCubic);
    if (rp <= 0.01) return;
    ctx.save();
    ctx.globalAlpha *= rp;
    roundRectPath(ctx, rx + 32, row.y - 22, rw - 64, 46, 12);
    ctx.fillStyle = row.allowed ? COLORS.indigoSoft : COLORS.crimsonSoft;
    ctx.fill();
    ctx.strokeStyle = row.allowed ? COLORS.indigoBorder : COLORS.crimsonBorder;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.font = fontSpec(600, 19, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(row.label, rx + 52, row.y + 1);

    ctx.font = fontSpec(800, 15, env);
    ctx.fillStyle = row.allowed ? COLORS.indigo : COLORS.crimson;
    ctx.textAlign = 'right';
    ctx.fillText(row.allowed ? 'ALLOWED' : 'BLOCKED', rx + rw - 76, row.y + 1);

    if (row.allowed) {
      drawCheckIcon(ctx, rx + rw - 52, row.y + 1, 20, COLORS.indigo);
    } else {
      drawCrossIcon(ctx, rx + rw - 52, row.y + 1, 20, COLORS.crimson);
    }
    ctx.restore();
  });

  // Crimson stamp overlay on blockP (positioned cleanly in top-right without touching title)
  if (blockP > 0.05) {
    ctx.save();
    ctx.translate(rx + rw - 88, topY + 34);
    ctx.rotate(-0.07);
    const s = lerp(1.35, 1, blockP);
    ctx.scale(s, s);
    ctx.globalAlpha *= blockP;
    drawPill(ctx, 0, 0, 'GATEKEPT', env, {
      bg: COLORS.crimson,
      color: '#FFFFFF',
      size: 15,
      weight: 800,
      padX: 16,
      padY: 6,
    });
    ctx.restore();
  }

  ctx.restore();
}

/**
 * PHASE 3 (14.50–20.40s):
 * Trust meter dropping rapidly ("trust evaporates quickly") beside
 * live workflow migration panel ("once developers rewrite their workflows around a competitor").
 */
export function renderTrustAndMigration(ctx, t, env, imgs, alpha, offsetX = 0) {
  if (alpha <= 0.001) return;
  const W = env.width;
  const H = env.height;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(offsetX, 0);

  const dropP = prog(t, 14.78, 1.55, easeInOutCubic);
  const rewriteP = prog(t, 17.0, 2.25, easeInOutCubic);

  // LEFT CARD: Developer Trust Telemetry Meter
  const tx = 110;
  const ty = 155;
  const tw = 780;
  const th = 750;

  drawCard(ctx, tx, ty, tw, th, {
    r: 24,
    border: dropP > 0.45 ? COLORS.crimsonBorder : COLORS.borderStrong,
    shadowColor: dropP > 0.45 ? 'rgba(225, 29, 72, 0.13)' : 'rgba(17, 19, 24, 0.08)',
    shadowBlur: 38,
    shadowY: 16,
    lineWidth: 2,
  });

  drawPill(ctx, tx + 148, ty + 54, 'DEVELOPER TRUST', env, {
    bg: dropP > 0.45 ? COLORS.crimsonSoft : COLORS.indigoSoft,
    color: dropP > 0.45 ? COLORS.crimson : COLORS.indigo,
    size: 15,
    weight: 800,
    padX: 16,
    padY: 7,
    dot: true,
  });

  // Big Trust Percentage Counter
  const trustVal = Math.round(lerp(94, 18, dropP));
  const trustColor = dropP > 0.4 ? COLORS.crimson : COLORS.emerald;

  ctx.font = fontSpec(800, 108, env);
  ctx.fillStyle = trustColor;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${trustVal}%`, tx + 48, ty + 168);

  ctx.font = fontSpec(600, 22, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText(dropP > 0.5 ? 'Evaporating rapidly' : 'Engineer-friendly reputation', tx + 320, ty + 168);

  // Horizontal segmented Trust Bar
  const mx = tx + 48;
  const my = ty + 258;
  const mw = tw - 96;
  const mh = 28;
  roundRectPath(ctx, mx, my, mw, mh, 14);
  ctx.fillStyle = COLORS.bgSubtle;
  ctx.fill();

  const barFillW = Math.max(28, mw * (trustVal / 100));
  roundRectPath(ctx, mx, my, barFillW, mh, 14);
  ctx.fillStyle = trustColor;
  ctx.fill();

  // Evaporating soft particles rising off the shrinking bar edge
  if (dropP > 0.05 && dropP < 0.98) {
    const edgeX = mx + barFillW;
    for (let p = 0; p < 10; p++) {
      const phase = ((t * 1.4 + p * 0.37) % 1);
      const px = edgeX + (p - 4.5) * 14 + Math.sin(t * 4 + p) * 6;
      const py = my - phase * 68;
      const pr = lerp(5, 1.5, phase);
      ctx.save();
      ctx.globalAlpha *= (1 - phase) * 0.65;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.crimson;
      ctx.fill();
      ctx.restore();
    }
  }

  // Trust Plunge Line Chart inside left card
  const cx = tx + 48;
  const cy = ty + 336;
  const cw = tw - 96;
  const ch = 356;
  roundRectPath(ctx, cx, cy, cw, ch, 16);
  ctx.fillStyle = '#FAFBFD';
  ctx.fill();
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Horizontal gridlines inside chart
  for (let g = 1; g <= 3; g++) {
    const gy = cy + (ch / 4) * g;
    ctx.strokeStyle = 'rgba(17, 19, 24, 0.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx + 18, gy);
    ctx.lineTo(cx + cw - 18, gy);
    ctx.stroke();
  }

  // Draw trust curve: steady high plateau -> sharp cliff drop on Dec 18
  const curveDraw = clamp(0.42 + dropP * 0.58, 0, 1);
  const totalPts = 60;
  const maxIdx = Math.max(2, Math.floor(totalPts * curveDraw));

  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= maxIdx; i++) {
    const u = i / totalPts;
    const px = cx + 28 + (cw - 56) * u;
    let val;
    if (u < 0.42) {
      val = 0.88 + Math.sin(u * 14) * 0.02;
    } else {
      const k = (u - 0.42) / 0.58;
      val = lerp(0.88, 0.14, easeOutQuart(k));
    }
    const py = cy + ch - 34 - val * (ch - 72);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = dropP > 0.25 ? COLORS.crimson : COLORS.emerald;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Tip dot
  const lastU = maxIdx / totalPts;
  const lastPx = cx + 28 + (cw - 56) * lastU;
  const lastVal = lastU < 0.42 ? 0.88 : lerp(0.88, 0.14, easeOutQuart((lastU - 0.42) / 0.58));
  const lastPy = cy + ch - 34 - lastVal * (ch - 72);
  ctx.beginPath();
  ctx.arc(lastPx, lastPy, 8, 0, Math.PI * 2);
  ctx.fillStyle = dropP > 0.25 ? COLORS.crimson : COLORS.emerald;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(lastPx, lastPy, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  // Chart axis labels
  ctx.font = fontSpec(600, 17, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = 'left';
  ctx.fillText('2023–2026', cx + 28, cy + ch - 14);
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.crimson;
  ctx.fillText('DEC 18 POLICY', cx + 28 + (cw - 56) * 0.42, cy + 28);
  ctx.textAlign = 'right';
  ctx.fillStyle = COLORS.slate;
  ctx.fillText('AFTER', cx + cw - 28, cy + ch - 14);

  // RIGHT CARD: Developer Workflows Rewritten Around Competitors
  const rx = 950;
  const ry = 155;
  const rw = 860;
  const rh = 750;

  drawCard(ctx, rx, ry, rw, rh, {
    r: 24,
    border: COLORS.borderStrong,
    shadowBlur: 36,
    shadowY: 16,
    lineWidth: 1.5,
  });

  drawPill(ctx, rx + 165, ry + 54, 'WORKFLOW MIGRATION', env, {
    bg: COLORS.emeraldSoft,
    color: COLORS.emerald,
    border: COLORS.emeraldBorder,
    size: 15,
    weight: 800,
    padX: 16,
    padY: 7,
    dot: true,
  });

  ctx.font = fontSpec(800, 32, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Rewritten Around Competitors', rx + 42, ry + 118);

  const migrations = [
    { pipe: 'API Client', target: 'OpenAI', logo: imgs.openai, delay: 0.0 },
    { pipe: 'Training Loop', target: 'PyTorch + HF', logo: imgs.pytorch, logo2: imgs.huggingface, delay: 0.25 },
    { pipe: 'Model Weights', target: 'Hugging Face', logo: imgs.huggingface, delay: 0.5 },
    { pipe: 'Frontier Evals', target: 'Google', logo: imgs.google, delay: 0.75 },
    { pipe: 'Open Repos', target: 'GitHub', logo: imgs.github, delay: 1.0 },
  ];

  migrations.forEach((m, idx) => {
    const rowY = ry + 186 + idx * 106;
    const rowH = 84;
    const mp = prog(t, 16.95 + m.delay * 0.72, 0.75, easeOutCubic);

    roundRectPath(ctx, rx + 36, rowY, rw - 72, rowH, 16);
    ctx.fillStyle = mp > 0.5 ? '#F6FEF9' : COLORS.bg;
    ctx.fill();
    ctx.strokeStyle = mp > 0.5 ? COLORS.emeraldBorder : COLORS.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Pipeline name
    ctx.font = fontSpec(700, 21, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(m.pipe, rx + 62, rowY + rowH / 2);

    // Old target: Claude (dims & gets strikethrough)
    const oldX = rx + 260;
    ctx.save();
    ctx.globalAlpha *= lerp(0.95, 0.32, mp);
    drawLogo(ctx, imgs.claude, oldX, rowY + rowH / 2, 32, 32);
    ctx.restore();

    if (mp > 0.25) {
      ctx.save();
      ctx.strokeStyle = COLORS.crimson;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(oldX - 22, rowY + rowH / 2 + 16);
      ctx.lineTo(oldX + 22, rowY + rowH / 2 - 16);
      ctx.stroke();
      ctx.restore();
    }

    // Animated arrow from Claude -> Rival
    const arrowX0 = oldX + 38;
    const arrowX1 = rx + 408;
    drawBezierPipe(ctx, arrowX0, rowY + rowH / 2, arrowX1, rowY + rowH / 2, {
      color: mp > 0.2 ? COLORS.emerald : COLORS.borderStrong,
      width: 3,
      progress: Math.max(0.15, mp),
    });
    if (mp > 0.6) {
      drawPipePacket(ctx, arrowX0, rowY + rowH / 2, arrowX1, rowY + rowH / 2, (t * 0.9 + idx * 0.2) % 1, COLORS.emerald, 4.5);
    }

    // New target rival logo(s) + label
    ctx.save();
    ctx.globalAlpha *= lerp(0.25, 1, mp);
    if (m.logo2) {
      drawLogo(ctx, m.logo, rx + 446, rowY + rowH / 2, 32, 32);
      drawLogo(ctx, m.logo2, rx + 486, rowY + rowH / 2, 32, 32);
      ctx.font = fontSpec(700, 19, env);
      ctx.fillStyle = COLORS.ink;
      ctx.fillText(m.target, rx + 518, rowY + rowH / 2);
    } else {
      drawLogo(ctx, m.logo, rx + 454, rowY + rowH / 2, 34, 34);
      ctx.font = fontSpec(700, 20, env);
      ctx.fillStyle = COLORS.ink;
      ctx.fillText(m.target, rx + 492, rowY + rowH / 2);
    }

    // Locked-in emerald badge
    if (mp > 0.65) {
      drawPill(ctx, rx + rw - 104, rowY + rowH / 2, 'SWITCHED', env, {
        bg: COLORS.emeraldSoft,
        color: COLORS.emerald,
        size: 13,
        weight: 800,
        padX: 12,
        padY: 5,
      });
    }
    ctx.restore();
  });

  ctx.restore();
}

/**
 * PHASE 4 / FINALE (19.60–22.814s):
 * Stark minimalist Theme A split card centered calmly on the alabaster paper grid:
 * "Built on Open Research" (indigo/emerald) vs "Closed for Customers" (crimson).
 */
export function renderFinaleSplitCard(ctx, t, env, imgs, alpha) {
  if (alpha <= 0.001) return;
  const W = env.width;
  const H = env.height;

  const enterP = prog(t, 19.65, 0.95, easeOutQuart);
  const scale = lerp(0.95, 1, enterP);
  const liftY = lerp(24, 0, enterP);

  ctx.save();
  ctx.globalAlpha = alpha * enterP;
  ctx.translate(W / 2, H / 2 + liftY);
  ctx.scale(scale, scale);

  const cardW = 1440;
  const cardH = 540;
  const x = -cardW / 2;
  const y = -cardH / 2;

  // Main architectural floating white split card
  drawCard(ctx, x, y, cardW, cardH, {
    r: 28,
    fill: '#FFFFFF',
    border: COLORS.borderStrong,
    shadowColor: 'rgba(17, 19, 24, 0.11)',
    shadowBlur: 56,
    shadowY: 22,
    lineWidth: 1.5,
  });

  // Top semantic split accent bar (left emerald->indigo, right crimson)
  ctx.save();
  roundRectPath(ctx, x, y, cardW, cardH, 28);
  ctx.clip();

  const leftGrad = ctx.createLinearGradient(x, y, 0, y);
  leftGrad.addColorStop(0, COLORS.emerald);
  leftGrad.addColorStop(1, COLORS.indigo);
  ctx.fillStyle = leftGrad;
  ctx.fillRect(x, y, cardW / 2, 8);

  ctx.fillStyle = COLORS.crimson;
  ctx.fillRect(0, y, cardW / 2, 8);

  // Subtle tinted background washes on each half
  ctx.fillStyle = 'rgba(238, 240, 255, 0.22)';
  ctx.fillRect(x, y + 8, cardW / 2, cardH - 8);

  ctx.fillStyle = 'rgba(255, 241, 242, 0.30)';
  ctx.fillRect(0, y + 8, cardW / 2, cardH - 8);
  ctx.restore();

  // Crisp center vertical divider
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, y + 48);
  ctx.lineTo(0, y + cardH - 48);
  ctx.stroke();

  // Center VS badge
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = COLORS.borderStrong;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.font = fontSpec(800, 16, env);
  ctx.fillStyle = COLORS.slate;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VS', 0, 1);

  // ================= LEFT HALF: Built on Open Research =================
  const leftCx = -cardW / 4;

  drawPill(ctx, leftCx, y + 86, 'FOUNDATION', env, {
    bg: COLORS.emeraldSoft,
    color: COLORS.emerald,
    border: COLORS.emeraldBorder,
    size: 15,
    weight: 800,
    padX: 18,
    padY: 7,
    dot: true,
  });

  ctx.font = fontSpec(800, 52, env);
  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Built on', leftCx, y + 188);

  ctx.font = fontSpec(800, 56, env);
  ctx.fillStyle = COLORS.indigo;
  ctx.fillText('Open Research', leftCx, y + 258);

  // Real open-research ecosystem logos row
  const openLogos = [imgs.google, imgs.pytorch, imgs.huggingface, imgs.github];
  const logoSpacing = 112;
  const startLX = leftCx - ((openLogos.length - 1) * logoSpacing) / 2;
  const logoY = y + 392;

  openLogos.forEach((lg, idx) => {
    const lx = startLX + idx * logoSpacing;
    roundRectPath(ctx, lx - 38, logoY - 38, 76, 76, 18);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    drawLogo(ctx, lg, lx, logoY, 44, 44);
  });

  ctx.font = fontSpec(500, 19, env);
  ctx.fillStyle = COLORS.slate;
  ctx.fillText('2017 Transformer · Open Weights · Open Tools', leftCx, y + 474);

  // ================= RIGHT HALF: Closed for Customers =================
  const rightCx = cardW / 4;

  drawPill(ctx, rightCx, y + 86, 'POLICY', env, {
    bg: COLORS.crimsonSoft,
    color: COLORS.crimson,
    border: COLORS.crimsonBorder,
    size: 15,
    weight: 800,
    padX: 18,
    padY: 7,
    dot: true,
  });

  ctx.font = fontSpec(800, 52, env);
  ctx.fillStyle = COLORS.crimson;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Closed', rightCx, y + 188);

  ctx.font = fontSpec(800, 56, env);
  ctx.fillStyle = COLORS.ink;
  ctx.fillText('for Customers', rightCx, y + 258);

  // Real Anthropic + Claude logos inside a crimson-bordered restricted pill
  const lockBoxW = 310;
  const lockBoxH = 88;
  roundRectPath(ctx, rightCx - lockBoxW / 2, logoY - lockBoxH / 2, lockBoxW, lockBoxH, 20);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = COLORS.crimsonBorder;
  ctx.lineWidth = 2;
  ctx.stroke();

  drawLogo(ctx, imgs.anthropic, rightCx - 86, logoY, 46, 46);
  drawLogo(ctx, imgs.claude, rightCx - 16, logoY, 48, 48);

  // Divider + Lock inside box
  ctx.strokeStyle = COLORS.crimsonBorder;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(rightCx + 34, logoY - 22);
  ctx.lineTo(rightCx + 34, logoY + 22);
  ctx.stroke();

  drawLockIcon(ctx, rightCx + 86, logoY, 34, COLORS.crimson);

  ctx.font = fontSpec(600, 19, env);
  ctx.fillStyle = COLORS.crimson;
  ctx.fillText('Pretraining Safeguards · Restricted Access', rightCx, y + 474);

  ctx.restore();
}
