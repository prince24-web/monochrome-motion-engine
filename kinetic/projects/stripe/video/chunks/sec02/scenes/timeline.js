// Scene 3 (~21.9s -> 31.12s): Horizontal Precision Timeline Dial Rewinding 2026 -> 2009
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  prog,
  easeOutCubic,
  easeOutQuart,
  easeInOutQuart,
  easeOutBack,
} from "/shared/ease.js";
import {
  drawCard,
  drawPill,
  drawStripeWordmark,
  roundRectPath,
} from "/shared/ui.js";

const MILESTONES = {
  2026: "$159B Valuation",
  2025: "$1.9T Volume",
  2021: "$95B Peak",
  2016: "Global Scale",
  2011: "Public Launch",
  2009: "Broken Payments",
};

export function renderTimelineScene(ctx, t, env, cues) {
  const W = env.width;
  const H = env.height;
  const { scene3Start, wBrothers, wIreland, wModern, scrubStart, wBroken, w2009 } = cues;

  const enterP = prog(t, scene3Start + 0.12, 0.75, easeOutQuart);
  if (enterP <= 0.001) return;

  // Timeline year value: holds at 2026 while introducing the two Irish brothers & modern internet,
  // then scrubs rapidly backward from 2026 to 2009 right on "broken online payments were in 2009"
  const scrubP = prog(t, scrubStart, Math.max(1.8, w2009 - scrubStart + 0.12), easeInOutQuart);
  const currentYear = lerp(2026, 2009, scrubP);

  // Color transition from electric indigo (modern era) to tense crimson (2009 broken payments era)
  const crimsonP = prog(t, wBroken - 0.35, 1.35, easeInOutQuart);
  const lock2009P = prog(t, w2009 - 0.12, 0.48, easeOutBack);

  const activeColor = crimsonP > 0.5 ? COLORS.crimson : COLORS.indigo;
  const activeSoft = crimsonP > 0.5 ? COLORS.crimsonSoft : COLORS.indigoSoft;
  const activeBorder = crimsonP > 0.5 ? COLORS.crimsonBorder : COLORS.indigoBorder;

  ctx.save();
  ctx.globalAlpha = enterP;

  // ==================== TOP CONTEXT: TWO BROTHERS FROM IRELAND (22.6s -> 27.6s) ====================
  const brothersIn = prog(t, wBrothers - 0.35, 0.65, easeOutBack);
  const brothersOut = prog(t, scrubStart + 0.15, 0.65, easeOutCubic);
  const brothersAlpha = clamp(brothersIn) * clamp(1 - brothersOut);

  if (brothersAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = enterP * brothersAlpha;
    const cardW = 540;
    const cardH = 108;
    const cardX = (W - cardW) / 2;
    const cardY = lerp(84, 96, brothersIn);

    drawCard(ctx, cardX, cardY, cardW, cardH, {
      radius: 22,
      fill: "#FFFFFF",
      border: COLORS.indigoBorder,
      borderWidth: 1.5,
      elevation: 1.0,
    });

    // Two clean circular brother monograms (Patrick & John)
    const cx1 = cardX + 68;
    const cx2 = cardX + 124;
    const cy = cardY + cardH / 2;

    // Patrick node
    ctx.fillStyle = COLORS.indigoSoft;
    ctx.beginPath();
    ctx.arc(cx1, cy, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.font = fontSpec(800, 22, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("P", cx1, cy + 1);

    // John node
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(cx2, cy, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText("J", cx2, cy + 1);

    // Crisp editorial label + subtle Irish tricolor micro-bar
    ctx.font = fontSpec(700, 24, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.fillText("Collison Brothers", cardX + 178, cy - 15);

    // Minimal Irish tricolor accent bar (emerald · white · amber)
    const flagX = cardX + 178;
    const flagY = cy + 11;
    ctx.fillStyle = "#16A34A";
    ctx.fillRect(flagX, flagY, 12, 8);
    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(flagX + 12, flagY, 12, 8);
    ctx.fillStyle = "#F97316";
    ctx.fillRect(flagX + 24, flagY, 12, 8);
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1;
    ctx.strokeRect(flagX, flagY, 36, 8);

    ctx.font = fontSpec(600, 17, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("Limerick, Ireland → Silicon Valley", flagX + 48, flagY + 4);
    ctx.restore();
  }

  // ==================== TOP REWIND STATUS PILL (27.4s -> 31.12s) ====================
  const rewindPillP = prog(t, scrubStart + 0.2, 0.5, easeOutCubic);
  if (rewindPillP > 0.01) {
    ctx.save();
    ctx.globalAlpha = enterP * rewindPillP;
    const pillText = lock2009P > 0.35 ? "LEGACY PAYMENTS ERA · PRE-STRIPE" : "◄◄  REWINDING TO 2009";
    drawPill(ctx, W / 2, 168, pillText, env, {
      align: "center",
      bg: activeSoft,
      fg: activeColor,
      border: activeBorder,
      fontSize: 18,
      dotColor: activeColor,
    });
    ctx.restore();
  }

  // ==================== HERO YEAR READOUT CARD ABOVE PLAYHEAD ====================
  const heroYear = Math.round(currentYear);
  const heroBoxW = lerp(380, 440, clamp(lock2009P));
  const heroBoxH = lerp(176, 206, clamp(lock2009P));
  const heroBoxX = (W - heroBoxW) / 2;
  const heroBoxY = 264;

  // Expanding crimson sonar ring when 2009 locks in (keeps ending alive for sec03!)
  if (lock2009P > 0.1) {
    const pulsePhase = (t * 0.95) % 1;
    ctx.save();
    ctx.strokeStyle = `rgba(225, 29, 72, ${(1 - pulsePhase) * 0.36 * clamp(lock2009P)})`;
    ctx.lineWidth = 3;
    roundRectPath(
      ctx,
      heroBoxX - pulsePhase * 36,
      heroBoxY - pulsePhase * 26,
      heroBoxW + pulsePhase * 72,
      heroBoxH + pulsePhase * 52,
      30 + pulsePhase * 12
    );
    ctx.stroke();
    ctx.restore();
  }

  drawCard(ctx, heroBoxX, heroBoxY, heroBoxW, heroBoxH, {
    radius: 28,
    fill: "#FFFFFF",
    border: activeBorder,
    borderWidth: lerp(2, 3, clamp(lock2009P)),
    elevation: 1.35,
    accentGlow: crimsonP < 0.5,
  });

  ctx.save();
  ctx.font = fontSpec(800, lerp(116, 138, clamp(lock2009P)), env);
  ctx.fillStyle = activeColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(heroYear), W / 2, heroBoxY + heroBoxH / 2 + 4);
  ctx.restore();

  // ==================== HORIZONTAL PRECISION TIMELINE DIAL ====================
  const railY = 588;
  const pxPerYear = 195;
  const centerX = W / 2;

  // Crisp dial card track container
  const trackX = 100;
  const trackW = W - 200;
  const trackH = 228;
  const trackY = railY - 76;

  drawCard(ctx, trackX, trackY, trackW, trackH, {
    radius: 24,
    fill: "#FFFFFF",
    border: COLORS.border,
    borderWidth: 1.5,
    elevation: 0.95,
  });

  // Clip ruler ticks & year markers cleanly inside the dial track
  ctx.save();
  roundRectPath(ctx, trackX + 2, trackY + 2, trackW - 4, trackH - 4, 22);
  ctx.clip();

  // Horizontal base axis line
  ctx.strokeStyle = COLORS.borderStrong;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackX, railY);
  ctx.lineTo(trackX + trackW, railY);
  ctx.stroke();

  // Colored progress rail from 2009 up to currentYear
  const x2009 = centerX + (2009 - currentYear) * pxPerYear;
  ctx.strokeStyle = activeColor;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(Math.max(trackX, x2009), railY);
  ctx.lineTo(centerX, railY);
  ctx.stroke();

  // Render year ticks from 2005 to 2029
  for (let yr = 2005; yr <= 2029; yr++) {
    const x = centerX + (yr - currentYear) * pxPerYear;
    if (x < trackX - 100 || x > trackX + trackW + 100) continue;

    const isMajor = yr === 2009 || yr === 2026 || yr % 5 === 0 || MILESTONES[yr];
    const distFromCenter = Math.abs(x - centerX);
    const focus = clamp(1 - distFromCenter / 220);

    // Quarter sub-ticks between years
    for (let q = 1; q <= 3; q++) {
      const qx = x + (pxPerYear * q) / 4;
      ctx.strokeStyle = COLORS.border;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(qx, railY - 8);
      ctx.lineTo(qx, railY + 8);
      ctx.stroke();
    }

    // Main year tick
    const tickH = isMajor ? 28 : 16;
    ctx.strokeStyle = yr === 2009 ? COLORS.crimson : focus > 0.4 ? activeColor : COLORS.slateLight;
    ctx.lineWidth = yr === 2009 ? 3.5 : isMajor ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.moveTo(x, railY - tickH);
    ctx.lineTo(x, railY + tickH);
    ctx.stroke();

    // Year label below tick
    ctx.font = fontSpec(yr === 2009 || focus > 0.5 ? 800 : 600, yr === 2009 ? 26 : 20, env);
    ctx.fillStyle = yr === 2009 ? COLORS.crimson : focus > 0.5 ? COLORS.ink : COLORS.slateLight;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(String(yr), x, railY + 38);

    // Milestone tag above tick (with clean white halo pill so playhead never clashes)
    if (MILESTONES[yr]) {
      const mText = MILESTONES[yr];
      ctx.font = fontSpec(600, 15, env);
      const mw = ctx.measureText(mText).width + 20;
      const my = railY - 46;
      roundRectPath(ctx, x - mw / 2, my - 12, mw, 24, 12);
      ctx.fillStyle = yr === 2009 ? COLORS.crimsonSoft : "#FFFFFF";
      ctx.fill();
      if (yr === 2009) {
        ctx.strokeStyle = COLORS.crimsonBorder;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.fillStyle = yr === 2009 ? COLORS.crimson : COLORS.slate;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(mText, x, my);
    }
  }

  // Soft edge fade gradients inside track so ticks glide in/out smoothly
  const leftFade = ctx.createLinearGradient(trackX, 0, trackX + 110, 0);
  leftFade.addColorStop(0, "#FFFFFF");
  leftFade.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = leftFade;
  ctx.fillRect(trackX, trackY, 110, trackH);

  const rightFade = ctx.createLinearGradient(trackX + trackW - 110, 0, trackX + trackW, 0);
  rightFade.addColorStop(0, "rgba(255, 255, 255, 0)");
  rightFade.addColorStop(1, "#FFFFFF");
  ctx.fillStyle = rightFade;
  ctx.fillRect(trackX + trackW - 110, trackY, 110, trackH);

  ctx.restore(); // end track clip

  // Fixed center vertical playhead needle connecting Hero Year Card cleanly to top of Timeline Track
  ctx.save();
  ctx.strokeStyle = activeColor;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(centerX, heroBoxY + heroBoxH);
  ctx.lineTo(centerX, trackY);
  ctx.stroke();

  // Subtle downward indicator pointer at top edge of track
  ctx.fillStyle = activeColor;
  ctx.beginPath();
  ctx.moveTo(centerX - 8, trackY);
  ctx.lineTo(centerX + 8, trackY);
  ctx.lineTo(centerX, trackY + 10);
  ctx.closePath();
  ctx.fill();

  // Playhead reticle right on the rail
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(centerX, railY, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = activeColor;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = activeColor;
  ctx.beginPath();
  ctx.arc(centerX, railY, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ==================== BOTTOM ERA STATUS BAR (MODERN RAIL -> 2009 BROKEN SIGNAL) ====================
  const footerY = 852;
  const footerW = 780;
  const footerX = (W - footerW) / 2;

  ctx.save();
  if (crimsonP < 0.5) {
    // Clean modern internet payment rail pulsing smoothly
    ctx.globalAlpha = enterP * (1 - crimsonP * 2);
    roundRectPath(ctx, footerX, footerY, footerW, 64, 18);
    ctx.fillStyle = COLORS.indigoSoft;
    ctx.fill();
    ctx.strokeStyle = COLORS.indigoBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    drawStripeWordmark(ctx, footerX + 82, footerY + 32, 26, env, COLORS.indigo);

    // Smooth flowing line
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(footerX + 150, footerY + 32);
    ctx.lineTo(footerX + footerW - 210, footerY + 32);
    ctx.stroke();

    const pktX = footerX + 150 + ((t * 240) % (footerW - 360));
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(pktX, footerY + 32, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = fontSpec(700, 17, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("DEFAULT LAYER", footerX + footerW - 28, footerY + 32);
  } else {
    // 2009 broken/fragmented legacy payment signal (hands off smoothly to sec03's 2009 obstacle course!)
    const fAlpha = clamp((crimsonP - 0.5) * 2);
    ctx.globalAlpha = enterP * fAlpha;
    roundRectPath(ctx, footerX, footerY, footerW, 64, 18);
    ctx.fillStyle = COLORS.crimsonSoft;
    ctx.fill();
    ctx.strokeStyle = COLORS.crimsonBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Fragmented jittering crimson waveform / broken hops
    ctx.strokeStyle = COLORS.crimson;
    ctx.lineWidth = 3;
    ctx.setLineDash([14, 12]);
    ctx.lineDashOffset = t * 28;
    ctx.beginPath();
    const startX = footerX + 42;
    const endX = footerX + footerW - 335;
    for (let x = startX; x <= endX; x += 18) {
      const jitter = Math.sin(x * 0.14 + t * 8.5) * 7;
      if (x === startX) ctx.moveTo(x, footerY + 32 + jitter);
      else ctx.lineTo(x, footerY + 32 + jitter);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = fontSpec(700, 18, env);
    ctx.fillStyle = COLORS.crimson;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("BROKEN ONLINE PAYMENTS", footerX + footerW - 28, footerY + 33);
  }
  ctx.restore();

  ctx.restore();
}
