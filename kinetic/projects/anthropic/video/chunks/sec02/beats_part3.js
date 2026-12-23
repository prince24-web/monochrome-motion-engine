// sec02 PART 3 (42.05 - 56.67s): Beats 13 to 16 (Final third of b03 + closing handoff to sec03!)
// Rival States closing gap -> Real Blog "we support laws" + GOVERNMENT RULES -> Giant 60-90 DAYS -> $200/MO CLAUDE MAX LOCKED handoff
import {
  V2, f, clamp, lerp, easeOutCubic, easeOutQuart, easeInOutCubic, easeOutBack, wt,
} from '/shared/v2_theme.js';
import {
  rr, drawTiltedFrame, drawTintedLogo,
  drawMarkerCircle, drawMarkerUnderline, drawMarkerArrow, drawHighlight,
  drawTape, drawStickyNote, drawStamp, drawWord, rollValue, drawRollingNumber,
  withCamera, cam, sceneWindow, drawScene,
} from '/shared/v2_ui.js';
import {
  drawImpactRing, drawClaudeMaxBillCard, drawEditorialRule,
} from '/chunk/ui.js';

// ============================================================================
// BEAT 13 (42.05 - 45.50s): "...or help rival states close the capability gap."
// Tactile Cream Paper clash: US FRONTIER vs RIVAL STATES slabs violently sliding shut to crush the CAPABILITY GAP!
// ============================================================================
export function renderBeat13RivalStates(ctx, t, env) {
  const tRival = wt(env, 'b03', 51, 42.63);
  const tClose = wt(env, 'b03', 53, 43.53);
  const tGap = wt(env, 'b03', 56, 44.99);
  const st = sceneWindow(t, 42.05, 45.50, { d: 0.34, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 42.05;

  drawScene(ctx, env, 's2-b13', st, (g) => {
    const closeP = easeInOutCubic(clamp((t - tClose) / 0.85));
    const impactAge = t - (tClose + 0.82);
    const jolt = impactAge >= 0 && impactAge < 0.35 ? Math.sin(impactAge * 90) * 14 * (1 - impactAge / 0.35) : 0;

    const c = cam(t, 42.05, 45.55, { x: 960, y: 540, zoom: 1.0, rot: 0.3 }, { x: 960 + jolt, y: 535, zoom: 1.06, rot: -0.25 });
    withCamera(g, W, H, c, () => {
      drawWord(g, 'GEOPOLITICAL ARGUMENT', W / 2, 132, 48, age, {
        font: 'heavy',
        color: '#6B645A',
        mode: 'rise',
      });

      const slabW = 580;
      const slabH = 490;
      const slabY = 535;
      // Slabs start wide apart (gap of 420px) and slam together on "close the capability gap"!
      const leftCx = lerp(420, 665, closeP);
      const rightCx = lerp(1500, 1255, closeP);

      // Center gap dimension indicator BEFORE it gets crushed shut
      if (closeP < 0.92) {
        g.save();
        g.globalAlpha = 1 - closeP;
        drawWord(g, 'CAPABILITY', W / 2, 495, 56, age, {
          font: 'serif',
          italic: true,
          color: V2.ink,
          mode: 'fade',
        });
        drawWord(g, 'GAP', W / 2, 575, 92, age, {
          font: 'heavy',
          color: V2.rust,
          mode: 'fade',
        });
        drawMarkerUnderline(g, leftCx + slabW / 2 + 24, 650, rightCx - slabW / 2 - 24, 650, clamp(age / 0.5), {
          color: V2.rust,
          w: 11,
          passes: 1,
          seed: 6,
        });
        g.restore();
      }

      // LEFT SLAB: FRONTIER LABS (deep ink — text dims gently on collision so GAP CLOSED pops razor-sharp!)
      const slabTextAlpha = lerp(1, 0.22, easeOutQuart(clamp((t - (tClose + 0.72)) / 0.25)));
      g.save();
      g.translate(leftCx, slabY);
      g.rotate((lerp(-2.2, -0.5, closeP) * Math.PI) / 180);
      g.shadowColor = 'rgba(11,11,13,0.36)';
      g.shadowBlur = 55;
      g.shadowOffsetY = 26;
      g.fillStyle = V2.ink;
      rr(g, -slabW / 2, -slabH / 2, slabW, slabH, 24);
      g.fill();
      g.shadowColor = 'transparent';
      drawWord(g, 'US', 0, -96, 86, age, { font: 'serif', italic: true, color: '#C6BFB2', mode: 'fade', alpha: slabTextAlpha });
      drawWord(g, 'FRONTIER', 0, 18, 84, age, { font: 'heavy', color: V2.cream, mode: 'fade', alpha: slabTextAlpha });
      drawWord(g, 'LEAD', 0, 124, 68, age, { font: 'heavy', color: V2.rust, mode: 'fade', alpha: slabTextAlpha });
      drawTape(g, -110, -slabH / 2 + 4, 185, 54, -14);
      g.restore();

      // RIGHT SLAB: RIVAL STATES (rust red — slams in and crushes gap!)
      const rivAge = t - (tRival - 0.35);
      if (rivAge >= 0) {
        g.save();
        g.translate(rightCx, slabY);
        g.rotate((lerp(3.2, 0.5, closeP) * Math.PI) / 180);
        g.shadowColor = 'rgba(232,86,47,0.40)';
        g.shadowBlur = 55;
        g.shadowOffsetY = 26;
        g.fillStyle = V2.rust;
        rr(g, -slabW / 2, -slabH / 2, slabW, slabH, 24);
        g.fill();
        g.shadowColor = 'transparent';
        g.strokeStyle = V2.ink;
        g.lineWidth = 5;
        g.stroke();
        drawWord(g, 'RIVAL', 0, -56, 108, rivAge, { font: 'heavy', color: V2.cream, mode: 'slam', punch: 0.45, alpha: slabTextAlpha });
        drawWord(g, 'STATES', 0, 70, 108, rivAge - 0.15, { font: 'heavy', color: V2.ink, mode: 'slam', punch: 0.45, alpha: slabTextAlpha });
        drawTape(g, 110, -slabH / 2 + 4, 185, 54, 14);
        g.restore();
      }

      // GAP CLOSED impact stamp over dimmed slabs with crisp dark badge backing!
      if (impactAge >= 0) {
        drawImpactRing(g, W / 2, slabY, impactAge, 760, V2.rust);
        drawHighlight(g, W / 2, slabY, 840, 195, clamp(impactAge / 0.18), 'rgba(11,11,13,0.92)', -5);
        drawStamp(g, {
          text: 'GAP CLOSED',
          cx: W / 2,
          cy: slabY,
          size: 98,
          rot: -5,
          color: V2.cream,
          age: impactAge,
        });
      }

      // Bottom tagline
      drawWord(g, 'closing the capability gap', W / 2, 868, 62, t - (tGap - 0.8), {
        font: 'serif',
        italic: true,
        color: '#463F37',
        mode: 'rise',
      });
    });
  });
}

// ============================================================================
// BEAT 14 (45.50 - 51.50s): "In the same post, Anthropic even voiced support for government rules that would impose..."
// HUGE taped REAL Anthropic Dec 18 blog Paragraph 4 cutout ("we support laws... government power to block") + GOVERNMENT RULES!
// ============================================================================
export function renderBeat14GovRules(ctx, t, env, imgs) {
  const tSupport = wt(env, 'b03', 64, 48.40);
  const tGov = wt(env, 'b03', 66, 49.23);
  const tImpose = wt(env, 'b03', 70, 51.17);
  const st = sceneWindow(t, 45.50, 51.50, { d: 0.34, axis: 'y', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 45.50;

  drawScene(ctx, env, 's2-b14', st, (g) => {
    const c = cam(t, 45.50, 51.55, { x: 960, y: 540, zoom: 1.0, rot: -0.35 }, { x: 960, y: 525, zoom: 1.07, rot: 0.35 });
    withCamera(g, W, H, c, () => {
      // Top editorial band: transitions from "IN THE SAME POST" -> giant "GOVERNMENT RULES" on 49.23s!
      if (t < tGov - 0.15) {
        drawTintedLogo(g, 'b14-anth', imgs.anthropic, 540, 175, 76, V2.ink);
        drawWord(g, 'IN THE SAME POST', 610, 175, 86, age, {
          font: 'serif',
          italic: true,
          color: V2.ink,
          mode: 'rise',
          align: 'left',
        });
      } else {
        const gAge = t - (tGov - 0.15);
        drawHighlight(g, W / 2, 180, 1280, 134, clamp(gAge / 0.32), V2.ink, -1.1);
        drawWord(g, 'GOVERNMENT RULES', W / 2, 180, 108, gAge, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.55,
          rot: -1.1,
        });
      }

      // CENTER: MASSIVE real Anthropic Dec 18 blog Paragraph 4 cutout!
      // "These steps are voluntary. We would prefer them not to be: we support laws that would apply to every frontier developer, including us, with waiting periods of perhaps 60-90 days and government power to block training runs or model releases."
      const doc = drawTiltedFrame(g, imgs.blogPost, {
        key: 'b14-blog-para4',
        cx: 960,
        cy: 565,
        w: 1460,
        h: 495,
        cardW: 1480,
        cardH: 500,
        crop: { x: 660, y: 1010, w: 1220, h: 265 },
        yaw: 6 - age * 0.85,
        roll: 1.1,
        radius: 18,
        bg: '#F7F5EE',
        border: 'rgba(11,11,13,0.20)',
        borderWidth: 5,
        shadowAlpha: 0.48,
        shadowBlur: 88,
        shadowDy: 44,
      });

      const tl = doc.pt(0.08, 0.01);
      const tr = doc.pt(0.92, 0.01);
      drawTape(g, tl.x, tl.y, 215, 58, -22);
      drawTape(g, tr.x, tr.y, 215, 58, 20);

      // Red marker underline under "we support" + "laws" at 48.0s ("voiced support")
      const s1 = doc.pt(0.76, 0.27);
      const s2 = doc.pt(0.95, 0.27);
      drawMarkerUnderline(g, s1.x, s1.y, s2.x, s2.y, clamp((t - (tSupport - 0.45)) / 0.48), {
        color: V2.rust,
        w: 15,
        seed: 5,
        passes: 1,
      });
      const s3 = doc.pt(0.04, 0.47);
      const s4 = doc.pt(0.14, 0.47);
      drawMarkerUnderline(g, s3.x, s3.y, s4.x, s4.y, clamp((t - tSupport) / 0.32), {
        color: V2.rust,
        w: 15,
        seed: 9,
        passes: 1,
      });

      // Red marker underline under "government power to block" at 49.6s ("government rules")
      const g1 = doc.pt(0.64, 0.67);
      const g2 = doc.pt(0.95, 0.67);
      drawMarkerUnderline(g, g1.x, g1.y, g2.x, g2.y, clamp((t - (tGov + 0.35)) / 0.62), {
        color: V2.rust,
        w: 16,
        seed: 14,
      });

      // Yellow sticky note slapping onto bottom-right corner at 50.35s
      drawStickyNote(g, {
        cx: 1555,
        cy: 805,
        w: 380,
        h: 225,
        rot: -5,
        lines: ['power to block', 'training runs!'],
        size: 58,
        age: t - 50.35,
      });

      // MANDATED stamp at 51.05s ("impose")
      const impAge = t - (tImpose - 0.12);
      if (impAge >= 0) {
        drawStamp(g, {
          text: 'MANDATED',
          cx: 350,
          cy: 825,
          size: 74,
          rot: -7,
          color: V2.rust,
          age: impAge,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 15 (51.50 - 54.15s): "...60 to 90 day waiting periods..."
// GIANT 260px rolling 60–90 counter + animated marker circle + zoomed real blog receipt strip with red arrow!
// ============================================================================
export function renderBeat15WaitingPeriods(ctx, t, env, imgs) {
  const t60 = wt(env, 'b03', 71, 51.66);
  const t90 = wt(env, 'b03', 73, 52.05);
  const tWait = wt(env, 'b03', 75, 52.51);
  const st = sceneWindow(t, 51.50, 54.15, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 51.50;

  drawScene(ctx, env, 's2-b15', st, (g) => {
    const c = cam(t, 51.50, 54.2, { x: 960, y: 540, zoom: 1.0, rot: 0.35 }, { x: 985, y: 530, zoom: 1.07, rot: -0.35 });
    withCamera(g, W, H, c, () => {
      // LEFT/CENTER HERO: GIANT 60-90 rolling counter!
      drawWord(g, 'PROPOSED MANDATORY DELAY', 670, 195, 48, age, {
        font: 'heavy',
        color: '#6C645A',
        mode: 'rise',
      });

      const v60 = Math.round(rollValue(t, 51.52, t60 + 0.18, 60));
      const v90 = Math.round(rollValue(t, t90 - 0.12, t90 + 0.28, 90));
      const showRange = t >= t90 - 0.12;
      const heroTxt = showRange ? `${v60}–${v90}` : `${v60}`;

      if (t >= t90) {
        drawImpactRing(g, 670, 445, t - t90, 740, V2.rust);
      }

      drawWord(g, heroTxt, 670, 445, 274, age + 0.3, {
        font: 'heavy',
        color: V2.rust,
        mode: 'fade',
        shake: t >= t90 ? 12 : 0,
        maxW: 1020,
      });

      // Animated ink marker circle drawn around giant 60-90!
      drawMarkerCircle(g, 670, 445, 445, 165, clamp((t - (t90 + 0.22)) / 0.52), {
        color: V2.ink,
        w: 14,
        seed: 33,
      });

      drawWord(g, 'DAY WAITING PERIODS', 670, 718, 76, t - (tWait - 0.2), {
        font: 'heavy',
        color: V2.ink,
        mode: 'slam',
        punch: 0.45,
      });

      drawEditorialRule(g, 200, 792, 1140, 'rgba(11,11,13,0.16)', 3);
      drawWord(g, 'before major training runs can begin', 670, 845, 58, t - (tWait + 0.25), {
        font: 'serif',
        italic: true,
        color: '#4D463E',
        mode: 'rise',
      });

      // RIGHT: Taped zoomed clipping of the REAL blog receipt — TRUE aspect ratio (zero vertical stretch!)
      // Crop 920x315 (~2.92:1) drawn into 700x260 (~2.69:1) for razor-sharp natural serif typography!
      const doc = drawTiltedFrame(g, imgs.blogPost, {
        key: 'b15-blog-6090-v2',
        cx: 1510,
        cy: 475,
        w: 690,
        h: 265,
        cardW: 920,
        cardH: 350,
        crop: { x: 685, y: 1045, w: 920, h: 270 },
        yaw: 10,
        roll: 2.8,
        radius: 16,
        bg: '#F7F5EE',
        border: 'rgba(232,86,47,0.65)',
        borderWidth: 5,
        shadowAlpha: 0.46,
        shadowBlur: 70,
        shadowDy: 34,
      });

      const topPt = doc.pt(0.50, 0.01);
      drawTape(g, topPt.x, topPt.y, 185, 52, -4);

      // Red marker circle directly on "60–90 days" inside the crisp unstretched blog snippet!
      const c60 = doc.pt(0.67, 0.47);
      drawMarkerCircle(g, c60.x, c60.y, 108, 34, clamp((t - (t90 + 0.35)) / 0.48), {
        color: V2.rust,
        w: 11,
        seed: 41,
      });

      // Red marker arrow connecting the real 60-90 receipt straight to the giant 60-90!
      drawMarkerArrow(g, c60.x - 115, c60.y + 12, 1110, 475, clamp((t - (tWait + 0.15)) / 0.48), {
        color: V2.rust,
        w: 13,
        bend: -36,
      });
    });
  });
}

// ============================================================================
// BEAT 16 (54.15 - 56.67s): "...before major training runs can begin." -> CLOSING HANDOFF TO sec03!
// HUGE $200/MO CLAUDE MAX subscription card/bill stamped LOCKED in rust-red while EVERYDAY CODING stays green,
// ready to pin directly onto sec03's corkboard evidence wall! Keeps moving gently right through 56.67s.
// ============================================================================
export function renderBeat16MaxLockedHandoff(ctx, t, env, imgs) {
  const tTrain = wt(env, 'b03', 79, 54.53);
  const tBegin = wt(env, 'b03', 82, 55.77);
  const st = sceneWindow(t, 54.15, null, { d: 0.34, axis: 'y', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 54.15;

  drawScene(ctx, env, 's2-b16', st, (g) => {
    // Living continuous push-in so final frame at 56.67s is mid-motion and ready for sec03!
    const liveZoom = 1.0 + clamp(age / 2.6) * 0.055;
    const liveRot = lerp(0.5, -0.4, clamp(age / 2.6));
    withCamera(g, W, H, { x: W / 2, y: H / 2, zoom: liveZoom, rot: liveRot }, () => {
      // Subtle top eyebrow above card
      drawWord(g, 'THE PAYING DEVELOPER REALITY', W / 2, 108, 48, age, {
        font: 'heavy',
        color: '#6C645A',
        mode: 'rise',
      });

      // HUGE centered $200/MO CLAUDE MAX receipt card with real logos, green coding row, red AI training row, and massive LOCKED stamp!
      drawClaudeMaxBillCard(g, {
        cx: 915,
        cy: 530,
        w: 1060,
        h: 690,
        rot: -2.0 + Math.sin(age * 1.4) * 0.35,
        claudeLogo: imgs.claude,
        anthropicLogo: imgs.anthropic,
        greenRowP: clamp((age - 0.18) / 0.38),
        redRowP: clamp((t - tTrain) / 0.36),
        stampAge: t - (tBegin - 0.55),
        age,
      });

      // Yellow sticky note pinned cleanly to right edge (teasing sec03's backlash corkboard!)
      drawStickyNote(g, {
        cx: 1630,
        cy: 685,
        w: 345,
        h: 230,
        rot: 6.0,
        lines: ['still $200/mo', 'for less...'],
        size: 60,
        age: t - (tBegin - 0.30),
      });

      // Handwritten red arrow curving cleanly from sticky note to the $200 price above LOCKED!
      drawMarkerArrow(g, 1555, 560, 1285, 410, clamp((t - (tBegin - 0.15)) / 0.45), {
        color: V2.rust,
        w: 13,
        bend: 45,
      });
    });
  });
}
