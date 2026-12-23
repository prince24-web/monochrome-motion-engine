// Section 3 ("03 THE BACKLASH") - Act 1 Beats 1-6 (0.00s - 21.30s)
// Tactile dark-green cutting-mat evidence board: Two-tier $200/mo Claude Max trap.
import { V2, f, clamp, lerp, easeOutCubic, easeOutQuart, prog, wt } from '/shared/v2_theme.js';
import {
  rr, cam, withCamera, sceneWindow, drawScene,
  drawWord, drawStamp, drawSticky, drawPolaroid, drawTape,
  drawMarkerCircle, drawMarkerUnderline, drawMarkerArrow, drawHighlight,
  rollValue, drawRollingNumber,
} from '/shared/v2_ui.js';
import {
  MAT, drawLogoClean, drawThumbtack, drawRedString, drawPinnedCard, drawMarkerSlash, drawPillTag,
} from './ui.js';

// ============================================================================
// BEAT 1 (0.00s - 3.20s): HANDOFF FROM SEC02 — $200/MO CLAUDE MAX LOCKED PINNED
// ONTO THE CUTTING MAT AS EVERYDAY CODING & NON-LLM ML STAY OPEN
// ============================================================================
export function renderBeat1HandoffPin(ctx, t, env, imgs) {
  const st = sceneWindow(t, 0.0, 3.20, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;

  const tCoding = wt(env, 'b04', 0, 0.23);
  const tNonLLM = wt(env, 'b04', 3, 1.27);
  const c = cam(t, 0.0, 3.20, { x: 960, y: 500, zoom: 1.0, rot: -0.5 }, { x: 960, y: 500, zoom: 1.07, rot: 0.35 });

  drawScene(ctx, env, 'b1', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Chalk dashed partition line on cutting mat
      g.save();
      g.strokeStyle = 'rgba(244,239,230,0.32)';
      g.lineWidth = 4;
      g.setLineDash([18, 16]);
      g.beginPath();
      g.moveTo(960, 72);
      g.lineTo(960, 910);
      g.stroke();
      g.setLineDash([]);
      g.restore();

      // Red string linking the locked billing card to the right-side work cards
      drawRedString(g, 515, 222, 1390, 225, prog(t, 0.32, 0.55), { sag: 55 });
      drawRedString(g, 515, 222, 1410, 565, prog(t, 1.32, 0.55), { sag: 30 });

      // LEFT HERO CARD (Handoff from sec02): $200/MO CLAUDE MAX stamped LOCKED
      drawPinnedCard(g, {
        cx: 505, cy: 485, w: 760, h: 600, rot: -2.0,
        age: t + 0.35, slam: 0.14,
        bg: '#FAF7F0', stripeColor: MAT.crimson, stripeH: 22,
        tape: 'corners', pin: '#D7261E', pinY: 36, pinSize: 24,
      }, (cg, w) => {
        drawLogoClean(cg, 'claude-b1', imgs.claude, -210, -180, 112, 112, null);
        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(66, 900);
        cg.textAlign = 'left';
        cg.textBaseline = 'middle';
        cg.fillText('CLAUDE MAX', -130, -180);

        cg.fillStyle = '#3F444E';
        cg.font = f.heavy(44, 700);
        cg.textAlign = 'center';
        cg.fillText('AI PRETRAINING RESEARCH', 0, -76);

        // Big crisp price (cleanly unobstructed by stamp!)
        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(146, 900);
        cg.fillText('$200', -72, 46);
        cg.fillStyle = '#525866';
        cg.font = f.heavy(58, 800);
        cg.fillText('/MO', 175, 62);

        // Footer status strip (clean margin inside card!)
        cg.fillStyle = 'rgba(215,38,30,0.12)';
        rr(cg, -w / 2 + 44, 158, w - 88, 86, 12);
        cg.fill();
        cg.fillStyle = MAT.crimson;
        cg.font = f.heavy(46, 900);
        cg.fillText('PRETRAINING BLOCKED', 0, 202);
      });

      // Weathered LOCKED rubber stamp angled cleanly over top-right corner of the $200/MO card
      drawStamp(g, {
        text: 'LOCKED', cx: 695, cy: 365, size: 92, rot: -14,
        color: MAT.crimson, age: t + 0.12,
      });

      // Right column chalk header visible immediately at t=0 for balanced handoff frame
      drawWord(g, 'STILL ALLOWED:', 1400, 145, 56, t + 0.3, {
        font: 'serif', italic: true, color: 'rgba(244,239,230,0.88)', shadow: true, mode: 'fade',
      });

      // RIGHT TOP CARD: EVERYDAY CODING (already entering softly at t=0, snaps in on word "Everyday")
      drawPinnedCard(g, {
        cx: 1400, cy: 350, w: 660, h: 265, rot: 1.8,
        age: t - tCoding + 0.25, slam: 0.28,
        bg: '#F4EFE6', stripeColor: MAT.emerald, stripeH: 18,
        pin: '#16A34A', pinY: 28, pinSize: 20,
      }, (cg) => {
        drawHighlight(cg, 0, -18, 560, 72, prog(t, tCoding + 0.15, 0.38), 'rgba(124,255,107,0.45)', -1);
        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(64, 900);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('EVERYDAY CODING', 0, -18);

        cg.fillStyle = '#15803D';
        cg.font = f.heavy(48, 900);
        cg.fillText('✓  UNRESTRICTED', 0, 68);
      });

      // RIGHT BOTTOM CARD: NON-LANGUAGE ML (slaps at "non-language")
      drawPinnedCard(g, {
        cx: 1415, cy: 685, w: 660, h: 265, rot: -1.4,
        age: t - tNonLLM + 0.02, slam: 0.38,
        bg: '#F4EFE6', stripeColor: MAT.emerald, stripeH: 18,
        pin: '#16A34A', pinY: 28, pinSize: 20,
      }, (cg) => {
        drawHighlight(cg, 0, -18, 560, 72, prog(t, tNonLLM + 0.15, 0.38), 'rgba(124,255,107,0.45)', 1);
        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(60, 900);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('NON-LANGUAGE ML', 0, -18);

        cg.fillStyle = '#15803D';
        cg.font = f.heavy(48, 900);
        cg.fillText('✓  STILL OPEN', 0, 68);
      });

      // Bold emerald OPEN stamp over right column
      drawStamp(g, {
        text: 'OPEN', cx: 1645, cy: 520, size: 84, rot: 12,
        color: '#16A34A', age: t - (tNonLLM + 0.65),
      });
    });
  });
}

// ============================================================================
// BEAT 2 (3.20s - 6.60s): RECOMMENDATION ENGINES & FRAUD DETECTION REMAIN OPEN
// ============================================================================
export function renderBeat2AllowedWork(ctx, t, env) {
  const st = sceneWindow(t, 3.20, 6.60, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;

  const tRec = wt(env, 'b04', 8, 3.46);
  const tFraud = wt(env, 'b04', 11, 4.82);
  const tOpen = wt(env, 'b04', 13, 5.77);

  const c = cam(t, 3.20, 6.60, { x: 940, y: 505, zoom: 1.01, rot: 0.4 }, { x: 980, y: 495, zoom: 1.08, rot: -0.4 });

  drawScene(ctx, env, 'b2', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Red yarn string connecting the two safe-workload evidence cards
      drawRedString(g, 520, 172, 1395, 185, prog(t, 3.55, 0.65), { sag: 65, color: '#22C55E' });

      // CARD A: RECOMMENDATION ENGINES
      drawPinnedCard(g, {
        cx: 520, cy: 405, w: 740, h: 505, rot: -2.2,
        age: t - (tRec - 0.18), slam: 0.40,
        bg: '#F6F1E4', stripeColor: MAT.emerald, stripeH: 20,
        tape: 'top', pin: '#16A34A', pinY: 36, pinSize: 22,
      }, (cg) => {
        // Bold tactile recommendation bars (graphic, zero tiny labels!)
        const bars = [0.92, 0.74, 0.58];
        bars.forEach((b, i) => {
          const y = -135 + i * 54;
          const bw = 420 * b * prog(t, tRec + 0.1 + i * 0.12, 0.35);
          cg.fillStyle = i === 0 ? '#16A34A' : '#1E293B';
          rr(cg, -255, y, Math.max(18, bw), 34, 8);
          cg.fill();
        });

        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(58, 900);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('RECOMMENDATION', 0, 82);
        cg.fillText('ENGINES', 0, 148);
      });

      // Green marker check circling top-right of Card A
      drawMarkerCircle(g, 775, 270, 62, 62, prog(t, tRec + 0.45, 0.38), { color: '#16A34A', w: 14, seed: 21 });
      if (t >= tRec + 0.55) {
        drawWord(g, '✓', 775, 272, 86, t - (tRec + 0.55), { color: '#16A34A', mode: 'slam', punch: 0.5 });
      }

      // CARD B: FRAUD DETECTION
      drawPinnedCard(g, {
        cx: 1395, cy: 415, w: 740, h: 505, rot: 2.3,
        age: t - (tFraud - 0.18), slam: 0.42,
        bg: '#F6F1E4', stripeColor: MAT.emerald, stripeH: 20,
        tape: 'top', pin: '#16A34A', pinY: 36, pinSize: 22,
      }, (cg) => {
        // Bold anomaly waveform line (clean graphic metaphor for fraud detection)
        const pLine = prog(t, tFraud + 0.08, 0.52);
        const pts = [
          [-260, -45], [-170, -48], [-100, -42], [-40, -148], [25, -20], [95, -52], [185, -45], [260, -48],
        ];
        cg.strokeStyle = '#1E293B';
        cg.lineWidth = 10;
        cg.lineCap = 'round';
        cg.lineJoin = 'round';
        cg.beginPath();
        const maxSeg = Math.max(1, Math.floor((pts.length - 1) * pLine));
        cg.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i <= maxSeg; i++) cg.lineTo(pts[i][0], pts[i][1]);
        cg.stroke();

        if (pLine > 0.48) {
          cg.fillStyle = MAT.crimson;
          cg.beginPath();
          cg.arc(-40, -148, 16, 0, Math.PI * 2);
          cg.fill();
        }

        cg.fillStyle = MAT.ink;
        cg.font = f.heavy(62, 900);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('FRAUD', 0, 82);
        cg.fillText('DETECTION', 0, 148);
      });

      // Green marker check on Card B
      drawMarkerCircle(g, 1650, 280, 62, 62, prog(t, tFraud + 0.42, 0.35), { color: '#16A34A', w: 14, seed: 29 });
      if (t >= tFraud + 0.50) {
        drawWord(g, '✓', 1650, 282, 86, t - (tFraud + 0.50), { color: '#16A34A', mode: 'slam', punch: 0.5 });
      }

      // Giant bottom kinetic punch phrase: REMAIN OPEN
      if (t >= tOpen - 0.08) {
        drawWord(g, 'REMAIN OPEN', 960, 792, 168, t - (tOpen - 0.08), {
          color: MAT.emeraldNeon, shadow: true, glow: 'rgba(124,255,107,0.38)', glowBlur: 48, punch: 0.55,
        });
        drawMarkerUnderline(g, 445, 868, 1475, 862, prog(t, tOpen + 0.14, 0.38), { color: MAT.emeraldNeon, w: 14, seed: 3 });
      }

      // Yellow sticky note tucked at top-center
      drawSticky(g, {
        cx: 960, cy: 190, w: 320, h: 175, rot: -4,
        lines: ['SAFE', 'WORKLOADS'], size: 58, age: t - (tFraud + 0.2),
      });
    });
  });
}

// ============================================================================
// BEAT 3 (6.60s - 9.30s): "STILL..." — INDEPENDENT AI RESEARCHERS & STARTUPS
// ============================================================================
export function renderBeat3Researchers(ctx, t, env, imgs) {
  const st = sceneWindow(t, 6.60, 9.30, { d: 0.34, axis: 'y', dir: -1 });
  if (!st) return;

  const tStill = wt(env, 'b04', 15, 6.61);
  const tIndep = wt(env, 'b04', 17, 7.24);
  const tStartups = wt(env, 'b04', 20, 8.64);
  const c = cam(t, 6.60, 9.30, { x: 960, y: 500, zoom: 1.0, rot: -0.4 }, { x: 960, y: 500, zoom: 1.08, rot: 0.3 });

  drawScene(ctx, env, 'b3', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Big editorial serif punch top-center
      drawWord(g, 'STILL.', 960, 155, 176, t - tStill, {
        font: 'serif', italic: true, color: V2.cream, shadow: true, punch: 0.55,
      });
      drawMarkerUnderline(g, 740, 224, 1180, 218, prog(t, tStill + 0.18, 0.35), { color: MAT.rust, w: 14, seed: 8 });

      // Red yarn connecting the two researcher Polaroids
      drawRedString(g, 560, 325, 1360, 335, prog(t, tStartups - 0.15, 0.45), { sag: 55 });

      // Left Polaroid: Nathan Lambert (Independent AI Researcher)
      drawPolaroid(g, {
        img: imgs.nathanAvatar, cx: 525, cy: 555, w: 450, rot: -4.0,
        label: 'Nathan Lambert', labelSize: 48, age: t - (tIndep - 0.1), tape: true,
      });
      drawThumbtack(g, 525, 290, '#D7261E', 20, t - tIndep);

      // Right Polaroid: Ostris (AI Startups & Open Builders)
      drawPolaroid(g, {
        img: imgs.ostrisAvatar, cx: 1395, cy: 560, w: 450, rot: 3.6,
        label: 'Ostris · Startups', labelSize: 48, age: t - (tStartups - 0.55), tape: true,
      });
      drawThumbtack(g, 1395, 295, '#D7261E', 20, t - (tStartups - 0.45));

      // Center sticky note & red marker arrows pointing cleanly to Polaroid side edges (zero label overlap!)
      drawSticky(g, {
        cx: 960, cy: 525, w: 330, h: 245, rot: 2.2,
        color: '#FFD84A', lines: ['PAYING', 'CUSTOMERS', 'CUT OFF'], size: 52,
        age: t - (tIndep + 0.45),
      });

      drawMarkerArrow(g, 835, 675, 745, 625, prog(t, tIndep + 0.65, 0.32), { color: MAT.rust, w: 12, bend: -18 });
      drawMarkerArrow(g, 1085, 675, 1175, 625, prog(t, tStartups - 0.15, 0.32), { color: MAT.rust, w: 12, bend: 18 });
    });
  });
}

// ============================================================================
// BEAT 4 (9.30s - 13.05s): HERO ROLLING COUNTER — $200/MONTH CLAUDE MAX
// ============================================================================
export function renderBeat4PriceCounter(ctx, t, env, imgs) {
  const st = sceneWindow(t, 9.30, 13.05, { d: 0.36, axis: 'x', dir: -1 });
  if (!st) return;

  const t200 = wt(env, 'b04', 23, 9.68);
  const tClaude = wt(env, 'b04', 27, 10.69);
  const tMsg = wt(env, 'b04', 31, 11.77);

  const shake = t >= t200 + 0.52 && t < t200 + 0.92 ? Math.sin(t * 78) * 10 * (1 - (t - t200 - 0.52) / 0.4) : 0;
  const c = cam(t, 9.30, 13.05, { x: 960 + shake, y: 500, zoom: 1.0, rot: 0.4 }, { x: 960 + shake, y: 490, zoom: 1.10, rot: -0.4 });

  drawScene(ctx, env, 'b4', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Big dark charcoal receipt / invoice backing pinned on cutting mat
      drawPinnedCard(g, {
        cx: 960, cy: 485, w: 1380, h: 660, rot: -1.1,
        age: t - 9.30, slam: 0.25,
        bg: '#111419', border: 'rgba(244,239,230,0.22)', borderWidth: 4,
        stripeColor: MAT.rust, stripeH: 18, tape: 'corners', pin: '#D7261E', pinY: 36, pinSize: 24,
      }, (cg) => {
        // Real Claude SVG logo + CLAUDE MAX title row
        drawLogoClean(cg, 'claude-max-hero', imgs.claude, -255, -205, 116, 116, null);
        cg.fillStyle = V2.cream;
        cg.font = f.heavy(74, 900);
        cg.textAlign = 'left';
        cg.textBaseline = 'middle';
        cg.fillText('CLAUDE MAX', -168, -205);

        // Dashed billing line
        cg.strokeStyle = 'rgba(244,239,230,0.20)';
        cg.lineWidth = 3;
        cg.setLineDash([12, 12]);
        cg.beginPath();
        cg.moveTo(-580, -118);
        cg.lineTo(580, -118);
        cg.stroke();
        cg.setLineDash([]);
      });

      // MASSIVE 260px rolling counter: $0 -> $200 (clean clearance from / MONTH!)
      const val = rollValue(t, 9.35, t200 + 0.55, 200);
      drawRollingNumber(g, val, 725, 530, 260, {
        prefix: '$', color: V2.cream, age: t - 9.32,
        glow: 'rgba(232,86,47,0.45)', glowBlur: 65, shadow: true,
      });
      drawWord(g, '/ MONTH', 1365, 560, 92, t - (t200 + 0.42), {
        color: MAT.rust, mode: 'slam', punch: 0.55, shadow: true,
      });

      // Red marker circle aggressively loops around $200 without colliding with / MONTH
      drawMarkerCircle(g, 725, 525, 320, 152, prog(t, tClaude + 0.2, 0.55), { color: MAT.crimson, w: 16, seed: 44 });

      // Sticky note slamming cleanly inside cutting mat at "the message landed clearly"
      drawSticky(g, {
        cx: 1465, cy: 710, w: 430, h: 210, rot: -5.2,
        lines: ['THE MESSAGE', 'LANDED CLEARLY'], size: 52, age: t - (tMsg - 0.15),
      });
    });
  });
}

// ============================================================================
// BEAT 5 (13.05s - 17.10s): "ANTHROPIC TRUSTS THEMSELVES" — INTERNAL UNCAPPED
// ============================================================================
export function renderBeat5InternalUncapped(ctx, t, env, imgs) {
  const st = sceneWindow(t, 13.05, 17.10, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;

  const tAnth = wt(env, 'b04', 34, 13.08);
  const tTrust = wt(env, 'b04', 35, 13.61);
  const tFrontier = wt(env, 'b04', 38, 15.00);
  const tUncapped = wt(env, 'b04', 41, 16.08);
  const c = cam(t, 13.05, 17.10, { x: 960, y: 500, zoom: 1.0, rot: -0.3 }, { x: 970, y: 495, zoom: 1.08, rot: 0.35 });

  drawScene(ctx, env, 'b5', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Left HUGE Polaroid of Dario Amodei pinned to the cutting mat
      drawPolaroid(g, {
        img: imgs.dario, cx: 475, cy: 495, w: 545, rot: -3.2,
        label: 'Dario Amodei · Anthropic CEO', labelSize: 48, age: t - (tAnth - 0.05), tape: true, fx: 0.5, fy: 0.22,
      });
      drawThumbtack(g, 475, 185, '#16A34A', 22, t - tAnth);

      // Pinned official Anthropic logo badge overlapping Dario's top-left corner (well inside safe area)
      drawPinnedCard(g, {
        cx: 270, cy: 230, w: 270, h: 116, rot: -5,
        age: t - (tAnth + 0.12), bg: '#FAF7F0', pin: '#16A34A', pinY: 20, pinSize: 16,
      }, (cg) => {
        drawLogoClean(cg, 'anth-b5', imgs.anthropic, 0, 12, 205, 60, '#111318');
      });

      // Right giant stacked kinetic typography
      drawWord(g, 'TRUSTS', 1315, 225, 144, t - tTrust, {
        color: V2.cream, shadow: true, punch: 0.6,
      });
      drawWord(g, 'THEMSELVES', 1315, 360, 130, t - (tTrust + 0.25), {
        color: MAT.rust, shadow: true, punch: 0.55,
      });

      // Frontier models evidence card on right-bottom (clean top title + dedicated stamp zone below!)
      drawPinnedCard(g, {
        cx: 1315, cy: 655, w: 780, h: 315, rot: 1.2,
        age: t - (tFrontier - 0.15), slam: 0.35,
        bg: '#111419', border: 'rgba(124,255,107,0.45)', borderWidth: 4,
        pin: '#16A34A', pinY: 28, pinSize: 20,
      }, (cg) => {
        cg.fillStyle = V2.cream;
        cg.font = f.heavy(52, 900);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('INTERNAL FRONTIER MODELS', 0, -82);

        cg.strokeStyle = 'rgba(124,255,107,0.22)';
        cg.lineWidth = 3;
        cg.beginPath();
        cg.moveTo(-320, -34);
        cg.lineTo(320, -34);
        cg.stroke();
      });

      // Animated marker arrow from Dario pointing cleanly to the card left edge
      drawMarkerArrow(g, 748, 565, 912, 655, prog(t, tFrontier + 0.2, 0.45), { color: MAT.emeraldNeon, w: 14, bend: -28 });

      // Giant UNCAPPED rubber stamp landing cleanly inside the dedicated lower stamp bay (ZERO overlap!)
      drawStamp(g, {
        text: 'UNCAPPED', cx: 1315, cy: 710, size: 108, rot: -5,
        color: MAT.emeraldNeon, age: t - tUncapped,
      });
    });
  });
}

// ============================================================================
// BEAT 6 (17.10s - 21.30s): "WHILE RESTRICTING THE REST OF THE FIELD"
// ============================================================================
export function renderBeat6RestrictingField(ctx, t, env, imgs) {
  const st = sceneWindow(t, 17.10, 21.30, { d: 0.38, axis: 'y', dir: 1 });
  if (!st) return;

  const tRestrict = wt(env, 'b04', 46, 17.43);
  const tRest = wt(env, 'b04', 48, 18.26);
  const tField = wt(env, 'b04', 51, 18.86);

  const shake = t >= tRestrict && t < tRestrict + 0.42 ? Math.sin(t * 85) * 14 * (1 - (t - tRestrict) / 0.42) : 0;
  const c = cam(t, 17.10, 21.30, { x: 960 + shake, y: 500, zoom: 1.09, rot: 0.5 }, { x: 960 + shake, y: 500, zoom: 1.01, rot: -0.3 });

  drawScene(ctx, env, 'b6', st, (g) => {
    withCamera(g, env.width, env.height, c, () => {
      // Left pinned card: ANTHROPIC (small, privileged, glowing green)
      drawPinnedCard(g, {
        cx: 335, cy: 465, w: 460, h: 520, rot: -2.0,
        age: t - 17.10, bg: '#111419', border: MAT.emeraldNeon, borderWidth: 5,
        pin: '#16A34A', pinY: 32, pinSize: 22,
      }, (cg) => {
        drawLogoClean(cg, 'anth-b6', imgs.anthropic, 0, -105, 320, 90, V2.cream);
        cg.fillStyle = MAT.emeraldNeon;
        cg.font = f.heavy(54, 900);
        cg.textAlign = 'center';
        cg.textBaseline = 'middle';
        cg.fillText('INTERNAL', 0, 28);
        cg.fillText('UNCAPPED', 0, 96);
      });

      // Right sprawling grid of 3 pinned community cards being VIOLENTLY RESTRICTED
      const groups = [
        { cx: 1015, cy: 280, title: 'OPEN LABS', rot: 2.1 },
        { cx: 1515, cy: 295, title: 'STARTUPS', rot: -1.8 },
        { cx: 1265, cy: 575, title: 'INDEPENDENT AI', rot: 1.2 },
      ];
      groups.forEach((grp, idx) => {
        drawPinnedCard(g, {
          cx: grp.cx, cy: grp.cy, w: 455, h: 235, rot: grp.rot,
          age: t - (17.15 + idx * 0.08), bg: '#EFE7D6', stripeColor: MAT.crimson, stripeH: 18,
          pin: '#D7261E', pinY: 26, pinSize: 20,
        }, (cg) => {
          cg.fillStyle = MAT.ink;
          cg.font = f.heavy(50, 900);
          cg.textAlign = 'center';
          cg.textBaseline = 'middle';
          cg.fillText(grp.title, 0, 12);
        });
      });

      // Red string crisscrossing & locking down the entire right cluster
      const pLock = prog(t, tRestrict, 0.55);
      drawRedString(g, 790, 175, 1740, 685, pLock, { sag: 8, width: 9 });
      drawRedString(g, 1740, 180, 790, 685, prog(t, tRestrict + 0.14, 0.55), { sag: -8, width: 9 });

      // Aggressive red marker slashes crossing through the field
      drawMarkerSlash(g, 785, 205, 1720, 650, prog(t, tRestrict + 0.08, 0.34), { w: 24 });
      drawMarkerSlash(g, 1715, 210, 795, 655, prog(t, tRestrict + 0.24, 0.34), { w: 24 });

      // Massive RESTRICTED stamp slamming right over the field
      drawStamp(g, {
        text: 'RESTRICTED', cx: 1265, cy: 435, size: 124, rot: -8,
        color: MAT.crimson, age: t - (tRest - 0.1),
      });

      // Giant bottom kinetic phrase cleanly above the bottom cutting-mat bevel!
      drawWord(g, 'THE REST OF THE FIELD', 960, 822, 114, t - (tField - 0.15), {
        color: V2.cream, shadow: true, punch: 0.45,
      });
      drawMarkerUnderline(g, 285, 882, 1635, 876, prog(t, tField + 0.12, 0.42), { color: MAT.crimson, w: 13, seed: 19 });
    });
  });
}
