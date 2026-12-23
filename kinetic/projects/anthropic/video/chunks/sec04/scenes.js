// Section 4 Scenes (0.00s - 55.44s): "04 THE RECEIPTS"
// V2 Dekosophy cinematic X-Dark world: sleek moody dark X feed, dramatic blue/rust spotlights,
// HUGE 3D-tilted phones & real tweet captures, taped Polaroid portraits, giant rolling counters,
// hand-drawn red marker circles/underlines/arrows, official logos, and the HUGE 6.6s Cat-Siren Meme!
import { V2, f, clamp, lerp, easeOutCubic, easeOutQuart, easeOutBack } from '/shared/v2_theme.js';
import {
  drawGlow, withCamera, cam, sceneWindow, drawScene,
  rr, makeCard, drawPerspective, drawPhoneFrame, drawTintedLogo,
  drawMarkerCircle, drawMarkerUnderline, drawMarkerArrow, drawHighlight,
  drawTape, drawStickyNote, drawPolaroid, drawStamp, drawWord, rollValue, drawRollingNumber,
} from '/shared/v2_ui.js';
import {
  X_BLUE, AMBER, CRIMSON,
  getMemeFrame, phonePt, drawImpactRing, drawDarkBadge, drawHazardBar,
  drawMarkerX, drawSirenBeacon, drawTerminalSweep,
} from './ui.js';

// ============================================================================
// BEAT 1 (0.00 - 2.52s): Handoff whip-in from sec03 -> Giant X Flash + "TECH LEADERS"
// "Even broader tech leaders questioned how aggressively..."
// ============================================================================
export function renderBeat1XFeedOpen(ctx, t, env, imgs) {
  const st = sceneWindow(t, 0.0, 2.52, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;

  drawScene(ctx, env, 'b01', st, (g) => {
    const c = cam(t, 0, 2.6, { x: 960, y: 540, zoom: 1.0, rot: -0.7 }, { x: 960, y: 540, zoom: 1.08, rot: 0.5 });
    withCamera(g, W, H, c, () => {
      // Ambient dark parallax real X tweet cards scrolling behind (already alive at t=0.0!)
      const bgTweets = [
        { img: imgs.elonTweet, key: 'bg-elon', x: 260, y: 560 - t * 42, w: 480, h: 488, yaw: 14, roll: -5 },
        { img: imgs.edwinTweet, key: 'bg-edwin', x: 1650, y: 460 + t * 38, w: 540, h: 344, yaw: -15, roll: 4.5 },
      ];
      for (const b of bgTweets) {
        if (!b.img) continue;
        const card = makeCard(b.key, b.img, Math.round(b.w), Math.round(b.h), { radius: 22, border: 'rgba(29,155,240,0.3)', borderWidth: 3 });
        drawPerspective(g, card, { cx: b.x, cy: b.y, w: b.w, h: b.h, yaw: b.yaw, roll: b.roll, alpha: 0.32, shadowAlpha: 0.65 });
      }

      // Giant electric X logo flash sliding from center -> upper-left anchor
      const slideP = easeOutQuart(clamp((t - 0.12) / 0.72));
      const xCx = lerp(W / 2, 345, slideP);
      const xCy = lerp(H * 0.48, 250, slideP);
      const xSz = lerp(340, 145, slideP);
      drawGlow(g, W, H, xCx, xCy, 420, '29,155,240', 0.34 * (1 - 0.35 * slideP));
      drawImpactRing(g, W / 2, H * 0.48, t + 0.05, 720, X_BLUE);
      drawTintedLogo(g, 'x-open', imgs.xLogo, xCx, xCy, xSz, V2.cream, 0.96);

      // Editorial eyebrow alive early
      drawWord(g, 'LIVE ON X  ·  THE RECEIPTS', W / 2 + 70, 248, 50, t + 0.15, {
        font: 'serif', italic: true, color: '#9BD2F8', mode: 'rise', alpha: 0.94,
      });

      // "TECH LEADERS" slams at 0.86s ("tech leaders")
      if (t >= 0.75) {
        const age1 = t - 0.75;
        drawImpactRing(g, W / 2, 470, age1, 680, V2.cream);
        drawWord(g, 'TECH LEADERS', W / 2, 470, 210, age1, {
          font: 'heavy', color: V2.cream, mode: 'slam', punch: 0.52, shake: 12, shadow: true, maxW: 1620,
        });
      }

      // "QUESTIONED IT" slams at 1.49s ("questioned")
      if (t >= 1.45) {
        const age2 = t - 1.45;
        drawImpactRing(g, W / 2, 685, age2, 620, V2.rust);
        drawWord(g, 'PUSHED BACK', W / 2, 685, 186, age2, {
          font: 'heavy', color: V2.rust, mode: 'slam', punch: 0.62, shake: 14,
          glow: 'rgba(232,86,47,0.55)', glowBlur: 70, maxW: 1560,
        });
      }

      // Animated red marker underline sweeping under PUSHED BACK
      const ulP = clamp((t - 1.62) / 0.42);
      drawMarkerUnderline(g, 390, 796, 1530, 782, ulP, { color: V2.cream, w: 15, seed: 4 });
    });
  });
}

// ============================================================================
// BEAT 2 (2.52 - 4.82s): "how aggressively Anthropic enforces these boundaries"
// Huge dark Anthropic + Claude emblem wall + hazard barrier + OVERREACH stamp
// ============================================================================
export function renderBeat2Boundaries(ctx, t, env, imgs) {
  const st = sceneWindow(t, 2.52, 4.82, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 2.52;

  drawScene(ctx, env, 'b02', st, (g) => {
    const c = cam(t, 2.52, 4.9, { x: 960, y: 540, zoom: 1.0, rot: 0.5 }, { x: 960, y: 530, zoom: 1.07, rot: -0.6 });
    withCamera(g, W, H, c, () => {
      // Dramatic rust spotlight behind giant Anthropic monolith badge on left
      drawGlow(g, W, H, 470, 500, 560, '232,86,47', 0.36);

      // Huge tilted dark monolith card carrying REAL Anthropic & Claude logos
      const monP = easeOutQuart(clamp(age / 0.38));
      g.save();
      g.translate(455, 500);
      g.rotate((-3.5 * Math.PI) / 180);
      g.scale(lerp(0.88, 1, monP), lerp(0.88, 1, monP));
      g.shadowColor = 'rgba(0,0,0,0.85)';
      g.shadowBlur = 90;
      g.shadowOffsetY = 45;
      g.fillStyle = '#131419';
      rr(g, -295, -310, 590, 620, 34);
      g.fill();
      g.shadowColor = 'transparent';
      g.strokeStyle = 'rgba(232,86,47,0.58)';
      g.lineWidth = 5;
      g.stroke();
      drawTintedLogo(g, 'anth-b2', imgs.anthropic, 0, -90, 210, V2.cream, 0.96);
      drawTintedLogo(g, 'claude-b2', imgs.claude, 0, 120, 130, V2.rust, 0.96);
      g.fillStyle = V2.cream;
      g.font = f.heavy(54, 900);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('ANTHROPIC', 0, 236);
      g.restore();

      // Masking tape anchoring top-left of monolith
      drawTape(g, 240, 200, 210, 62, -26);

      // Diagonal red/black hazard barrier framing the lower edge of right half on "enforces" (3.36s)
      drawHazardBar(g, 1315, 792, 1080, 56, -3, clamp((t - 3.15) / 0.45), V2.rust);

      // Right-side bold kinetic typography with crisp separation
      drawWord(g, 'AGGRESSIVE', 1310, 275, 134, t - 2.62, {
        font: 'heavy', color: V2.cream, mode: 'slam', punch: 0.45, shadow: true, maxW: 900,
      });
      if (t >= 3.36) {
        drawWord(g, 'BOUNDARIES', 1310, 625, 142, t - 3.36, {
          font: 'heavy', color: V2.rust, mode: 'slam', punch: 0.58, shake: 12,
          glow: 'rgba(232,86,47,0.45)', glowBlur: 60, maxW: 900,
        });
      }

      // Massive weathered crimson stamp in clean dark negative space between AGGRESSIVE and BOUNDARIES (4.02s)
      if (t >= 4.02) {
        drawImpactRing(g, 1310, 452, t - 4.02, 540, CRIMSON);
        drawStamp(g, {
          text: 'ENFORCED', cx: 1310, cy: 452, size: 112, rot: -7, color: CRIMSON, age: t - 4.02,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 3 (4.82 - 7.38s): "Elon Musk posted to over two million viewers..."
// Taped Polaroid of REAL Elon Musk + Giant rolling 2.2M VIEWS counter + red arrow
// ============================================================================
export function renderBeat3ElonPolaroid(ctx, t, env, imgs) {
  const st = sceneWindow(t, 4.82, 7.38, { d: 0.36, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 4.82;

  drawScene(ctx, env, 'b03', st, (g) => {
    const c = cam(t, 4.82, 7.45, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 950, y: 530, zoom: 1.07, rot: 0.5 });
    withCamera(g, W, H, c, () => {
      drawGlow(g, W, H, 1380, 480, 650, '29,155,240', 0.28);
      drawGlow(g, W, H, 440, 520, 520, '232,86,47', 0.22);

      // HUGE taped Polaroid portrait of REAL Elon Musk on the left
      drawPolaroid(g, {
        img: imgs.elonPhoto,
        cx: 485,
        cy: 515,
        w: 545,
        rot: -5.5 + age * 0.4,
        label: 'Elon Musk · xAI / X',
        labelSize: 54,
        fx: 0.5,
        fy: 0.22,
        photoZoom: 1.03 + age * 0.02,
        age: t - 4.85,
        tape: true,
      });

      // Real X logo floating badge pinned near Elon's Polaroid top-right corner
      if (t >= 5.20) {
        drawDarkBadge(g, 765, 225, 136, 136, { radius: 34, border: X_BLUE, borderWidth: 4, age: t - 5.20 });
        drawTintedLogo(g, 'x-b3', imgs.xLogo, 765, 225, 76, V2.cream, clamp((t - 5.20) / 0.2));
      }

      // Giant rolling 2.2M VIEWS counter on the right (synced to "over two million viewers" 5.80-6.85s)
      const rollVal = rollValue(t, 5.55, 6.72, 2.2);
      const countAge = t - 5.35;
      if (countAge >= 0) {
        drawWord(g, 'POSTED TO OVER', 1335, 290, 54, countAge, {
          font: 'serif', italic: true, color: '#9BD2F8', mode: 'rise', alpha: 0.94,
        });
        drawRollingNumber(g, rollVal, 1335, 500, 275, {
          decimals: 1,
          suffix: 'M',
          color: V2.cream,
          age: countAge,
          glow: 'rgba(29,155,240,0.48)',
          glowBlur: 75,
          shake: t >= 6.68 ? 10 : 0,
        });
        drawWord(g, 'VIEWS', 1335, 705, 118, t - 6.18, {
          font: 'heavy', color: X_BLUE, mode: 'slam', punch: 0.55, shadow: true,
        });
        if (t >= 6.68) {
          drawImpactRing(g, 1335, 500, t - 6.68, 620, X_BLUE);
        }
      }

      // Hand-drawn red marker arrow shooting from Elon's Polaroid into the giant 2.2M counter
      const arrP = clamp((t - 5.85) / 0.55);
      drawMarkerArrow(g, 770, 555, 1025, 505, arrP, { color: V2.rust, w: 16, bend: -65 });
    });
  });
}

// ============================================================================
// BEAT 4 (7.38 - 11.15s): HUGE REAL Elon Musk Tweet in 3D Tilted Phone
// "...that the blast radius of Anthropic's safeguards has been way too large..."
// Red marker circle on "blast radius" + red underline on "way too large" + sticky note
// ============================================================================
export function renderBeat4ElonTweetPhone(ctx, t, env, imgs) {
  const st = sceneWindow(t, 7.38, 11.15, { d: 0.36, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 7.38;

  drawScene(ctx, env, 'b04', st, (g) => {
    // Camera slowly pushes into Elon's tweet inside the tilted phone (keeping right side 100% unclipped!)
    const c = cam(
      t, 7.38, 11.2,
      { x: 960, y: 540, zoom: 1.0, rot: 0.4 },
      { x: 940, y: 525, zoom: 1.06, rot: -0.4 }
    );
    withCamera(g, W, H, c, () => {
      drawGlow(g, W, H, 650, 500, 620, '232,86,47', 0.25);

      // HUGE 3D-tilted dark X phone carrying Elon's REAL 2.2M-view tweet
      const proj = drawPhoneFrame(g, 'elon-phone-b4', imgs.elonTweet, {
        cx: 625,
        cy: 535,
        w: 675,
        h: 968,
        yaw: -10 + age * 1.1,
        roll: -2.0,
        shadowBlur: 110,
        shadowDy: 56,
      });

      // Exact screen position of "blast radius" (u ~ 0.455, v ~ 0.240) & "way too large" (u: 0.43..0.74, v ~ 0.304)
      const brCenter = phonePt(proj, 0.455, 0.240, imgs.elonTweet);
      const wtStart = phonePt(proj, 0.43, 0.304, imgs.elonTweet);
      const wtEnd = phonePt(proj, 0.74, 0.304, imgs.elonTweet);

      // Red marker circle hand-drawn directly around "blast radius" at 7.48s!
      drawMarkerCircle(g, brCenter.x, brCenter.y, 122, 32, clamp((t - 7.46) / 0.58), {
        color: CRIMSON, w: 11, seed: 9,
      });

      // Red marker underline slashing dead-on under "way too large" at 9.60s!
      drawMarkerUnderline(g, wtStart.x, wtStart.y, wtEnd.x, wtEnd.y, clamp((t - 9.60) / 0.48), {
        color: V2.yellow, w: 10, seed: 12, passes: 2,
      });

      // Right-hand kinetic punch typography: "BLAST RADIUS" (safely inside frame!)
      drawWord(g, 'BLAST', 1390, 315, 168, t - 7.48, {
        font: 'heavy', color: V2.rust, mode: 'slam', punch: 0.58, shake: 12,
        glow: 'rgba(232,86,47,0.5)', glowBlur: 65, maxW: 720,
      });
      drawWord(g, 'RADIUS', 1390, 472, 160, t - 7.75, {
        font: 'heavy', color: V2.cream, mode: 'slam', punch: 0.52, shadow: true, maxW: 720,
      });

      // Red marker arrow connecting BLAST RADIUS directly to the circled words on the phone!
      drawMarkerArrow(g, 1085, 365, brCenter.x + 126, brCenter.y, clamp((t - 8.15) / 0.52), {
        color: V2.rust, w: 14, bend: -50,
      });

      // Handwritten yellow sticky note slapping in on "way too large" (9.75s)
      drawStickyNote(g, {
        cx: 1410,
        cy: 735,
        w: 425,
        h: 235,
        rot: 5.0,
        lines: ['"way too', 'large!"'],
        size: 72,
        age: t - 9.75,
      });
    });
  });
}

// ============================================================================
// BEAT 5 (11.15 - 14.22s): "Epic Games CEO Tim Sweeney once had his account suspended..."
// REAL Tim Sweeney Polaroid + REAL Official Epic Games Logo + MASSIVE RUST-RED SUSPENDED STAMP!
// ============================================================================
export function renderBeat5TimSweeney(ctx, t, env, imgs) {
  const st = sceneWindow(t, 11.15, 14.22, { d: 0.36, axis: 'y', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 11.15;

  drawScene(ctx, env, 'b05', st, (g) => {
    // Camera shakes slightly when SUSPENDED slams at 13.68s!
    const stampAge = t - 13.65;
    const shake = stampAge >= 0 && stampAge < 0.35 ? (1 - stampAge / 0.35) * 14 : 0;
    const c = cam(
      t, 11.15, 14.25,
      { x: 960, y: 540, zoom: 1.0, rot: -0.4 },
      { x: 960 + Math.sin(t * 90) * shake, y: 535 + Math.cos(t * 77) * shake, zoom: 1.08, rot: 0.5 }
    );
    withCamera(g, W, H, c, () => {
      drawGlow(g, W, H, 540, 520, 620, '232,86,47', 0.28);
      drawGlow(g, W, H, 1380, 420, 540, '29,155,240', 0.22);

      // HUGE taped Polaroid of REAL Tim Sweeney on the left
      drawPolaroid(g, {
        img: imgs.timPhoto,
        cx: 520,
        cy: 525,
        w: 540,
        rot: -4.2,
        label: 'Tim Sweeney · Epic CEO',
        labelSize: 52,
        fx: 0.5,
        fy: 0.25,
        photoZoom: 1.02 + age * 0.025,
        age: t - 11.20,
        tape: true,
      });

      // Official REAL Epic Games Logo badge + bold title on upper-right
      if (t >= 11.38) {
        drawDarkBadge(g, 1345, 285, 670, 178, { radius: 28, border: 'rgba(244,239,230,0.34)', borderWidth: 4, age: t - 11.38 });
        drawTintedLogo(g, 'epic-b5', imgs.epicLogo, 1110, 285, 112, V2.cream, clamp((t - 11.38) / 0.2));
        drawWord(g, 'EPIC GAMES', 1410, 258, 66, t - 11.42, {
          font: 'heavy', color: V2.cream, mode: 'rise', align: 'center',
        });
        drawWord(g, 'CEO · TIM SWEENEY', 1410, 324, 46, t - 11.55, {
          font: 'serif', italic: true, color: '#B8C4D4', mode: 'rise', align: 'center',
        });
      }

      // Tilted dark tweet excerpt card on lower-right showing the @TimSweeneyEpic mention!
      if (t >= 12.10) {
        const iw = imgs.elonTweet.naturalWidth || 1009;
        const ih = imgs.elonTweet.naturalHeight || 1024;
        const card = makeCard('elon-tim-crop', imgs.elonTweet, 760, 300, {
          radius: 22,
          border: 'rgba(29,155,240,0.55)',
          borderWidth: 4,
          crop: { x: 0, y: ih * 0.37, w: iw, h: ih * 0.24 },
        });
        const pCard = drawPerspective(g, card, {
          cx: 1345, cy: 615, w: 740, h: 292, yaw: 10, roll: 2.2, shadowBlur: 80, shadowDy: 38,
        });
        drawTape(g, 1660, 480, 180, 56, 28);

        // Red marker circle dead-on around "@TimSweeneyEpic" inside the excerpt!
        const tsPt = pCard.pt(0.21, 0.415);
        drawMarkerCircle(g, tsPt.x, tsPt.y, 148, 36, clamp((t - 12.35) / 0.52), {
          color: CRIMSON, w: 12, seed: 15,
        });
      }

      // MASSIVE weathered rust-red SUSPENDED rubber stamp slamming across Tim Sweeney's Polaroid at 13.65s!
      if (stampAge >= 0) {
        drawImpactRing(g, 790, 565, stampAge, 740, CRIMSON);
        drawStamp(g, {
          text: 'SUSPENDED',
          cx: 790,
          cy: 565,
          size: 138,
          rot: -10,
          color: V2.rust,
          age: stampAge,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 6 (14.22 - 16.62s): "...just for doing math research."
// Extreme macro zoom of Elon's tweet + red highlight + yellow sticky note "for doing math research!"
// ============================================================================
export function renderBeat6MathResearch(ctx, t, env, imgs) {
  const st = sceneWindow(t, 14.22, 16.62, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 14.22;

  drawScene(ctx, env, 'b06', st, (g) => {
    const c = cam(t, 14.22, 16.7, { x: 960, y: 540, zoom: 1.0, rot: 0.3 }, { x: 945, y: 525, zoom: 1.05, rot: -0.5 });
    withCamera(g, W, H, c, () => {
      drawGlow(g, W, H, 720, 540, 740, '232,86,47', 0.26);

      // HUGE 3D-tilted macro crop of Elon's tweet focused on Tim Sweeney + math research
      const iw = imgs.elonTweet.naturalWidth || 1009;
      const ih = imgs.elonTweet.naturalHeight || 1024;
      const card = makeCard('elon-math-macro', imgs.elonTweet, 1200, 580, {
        radius: 28,
        border: 'rgba(244,239,230,0.22)',
        borderWidth: 4,
        crop: { x: 0, y: ih * 0.21, w: iw, h: ih * 0.42 },
      });
      const proj = drawPerspective(g, card, {
        cx: 725,
        cy: 515,
        w: 1130,
        h: 546,
        yaw: -8 + age * 1.2,
        roll: -1.8,
        shadowBlur: 110,
        shadowDy: 56,
      });

      // Tape strips anchoring the huge tweet cutout
      const tl = proj.pt(0.08, 0.02);
      const br = proj.pt(0.92, 0.98);
      drawTape(g, tl.x, tl.y, 200, 58, -24);
      drawTape(g, br.x, br.y, 200, 58, -20);

      // Bright red highlight + underline sweeping cleanly over "for doing math research!"
      const hlCenter = proj.pt(0.265, 0.80);
      const hlLeft = proj.pt(0.025, 0.855);
      const hlRight = proj.pt(0.50, 0.855);
      g.save();
      g.globalAlpha = 0.34;
      drawHighlight(g, hlCenter.x, hlCenter.y, 520, 62, clamp((t - 14.42) / 0.48), V2.rust, -1.8);
      g.restore();
      drawMarkerUnderline(g, hlLeft.x, hlLeft.y, hlRight.x, hlRight.y, clamp((t - 14.78) / 0.45), {
        color: V2.yellow, w: 12, seed: 21,
      });

      // HUGE handwritten yellow sticky note safely inside right margin at 14.88s!
      drawStickyNote(g, {
        cx: 1475,
        cy: 520,
        w: 430,
        h: 365,
        rot: 5.0,
        lines: ['for doing', 'math', 'research!'],
        size: 78,
        age: t - 14.88,
      });

      // Red marker arrow pointing from sticky note straight into the highlighted line
      drawMarkerArrow(g, 1265, 645, hlRight.x + 14, hlRight.y - 10, clamp((t - 15.25) / 0.48), {
        color: CRIMSON, w: 14, bend: 55,
      });
    });
  });
}

// ============================================================================
// BEAT 7 (16.62 - 20.02s): "Musk warned that because almost every future software product will involve AI..."
// Real Elon tweet bottom paragraph card + monumental EVERY SOFTWARE + AI kinetic equation
// ============================================================================
export function renderBeat7FutureSoftwareAI(ctx, t, env, imgs) {
  const st = sceneWindow(t, 16.62, 20.02, { d: 0.36, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 16.62;

  drawScene(ctx, env, 'b07', st, (g) => {
    const c = cam(t, 16.62, 20.1, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 960, y: 530, zoom: 1.07, rot: 0.5 });
    withCamera(g, W, H, c, () => {
      drawGlow(g, W, H, 1340, 560, 640, '29,155,240', 0.30);

      // Top-left huge tilted crop of the second paragraph of Elon's tweet ("Pretty much anything in the future...")
      const iw = imgs.elonTweet.naturalWidth || 1009;
      const ih = imgs.elonTweet.naturalHeight || 1024;
      const card = makeCard('elon-future-p2', imgs.elonTweet, 980, 440, {
        radius: 26,
        border: 'rgba(29,155,240,0.45)',
        borderWidth: 4,
        crop: { x: 0, y: ih * 0.59, w: iw, h: ih * 0.38 },
      });
      const proj = drawPerspective(g, card, {
        cx: 585,
        cy: 495,
        w: 920,
        h: 414,
        yaw: -11 + age * 1.1,
        roll: -2.4,
        shadowBlur: 95,
        shadowDy: 48,
      });
      drawTape(g, proj.pt(0.14, 0.02).x, proj.pt(0.14, 0.02).y, 190, 56, -22);
      drawTape(g, proj.pt(0.86, 0.98).x, proj.pt(0.86, 0.98).y, 190, 56, -18);

      // Electric blue marker underline dead-on under "software will also use AI" (v: 0.305)
      const u1 = proj.pt(0.03, 0.305);
      const u2 = proj.pt(0.55, 0.305);
      drawMarkerUnderline(g, u1.x, u1.y, u2.x, u2.y, clamp((t - 17.85) / 0.55), {
        color: X_BLUE, w: 11, seed: 31,
      });

      // Right-side giant kinetic statement: EVERY / FUTURE / SOFTWARE / + AI
      drawWord(g, 'ALMOST EVERY', 1435, 255, 62, t - 16.95, {
        font: 'serif', italic: true, color: '#9BD2F8', mode: 'rise',
      });
      drawWord(g, 'SOFTWARE', 1435, 415, 134, t - 17.75, {
        font: 'heavy', color: V2.cream, mode: 'slam', punch: 0.48, shadow: true, maxW: 780,
      });

      if (t >= 18.88) {
        const aiAge = t - 18.88;
        drawImpactRing(g, 1435, 665, aiAge, 520, X_BLUE);
        drawWord(g, '+ AI', 1435, 665, 240, aiAge, {
          font: 'heavy', color: X_BLUE, mode: 'slam', punch: 0.65, shake: 12,
          glow: 'rgba(29,155,240,0.58)', glowBlur: 80,
        });
        drawMarkerCircle(g, 1475, 665, 225, 132, clamp((t - 19.22) / 0.52), {
          color: V2.rust, w: 14, seed: 33,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 8 (20.02 - 24.30s): "...overly broad blocks risk disrupting legitimate technology work across the industry."
// Expanding blast-radius shockwaves hitting 4 taped tech sector tags + giant INDUSTRY-WIDE slam
// ============================================================================
export function renderBeat8BroadBlocks(ctx, t, env) {
  const st = sceneWindow(t, 20.02, 24.30, { d: 0.36, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 20.02;

  drawScene(ctx, env, 'b08', st, (g) => {
    const c = cam(t, 20.02, 24.35, { x: 960, y: 540, zoom: 1.0, rot: 0.3 }, { x: 960, y: 540, zoom: 1.09, rot: -0.5 });
    withCamera(g, W, H, c, () => {
      // Concentric pulsing crimson blast-radius rings radiating from center
      const cx = W / 2, cy = 490;
      drawGlow(g, W, H, cx, cy, 780, '232,86,47', 0.34);
      g.save();
      for (let i = 0; i < 4; i++) {
        const phase = ((age * 0.65 + i * 0.25) % 1);
        const r = lerp(120, 960, easeOutCubic(phase));
        g.strokeStyle = i % 2 === 0 ? V2.rust : CRIMSON;
        g.globalAlpha = (1 - phase) * 0.55;
        g.lineWidth = lerp(12, 2, phase);
        g.beginPath();
        g.arc(cx, cy, r, 0, Math.PI * 2);
        g.stroke();
      }
      g.restore();

      // Four bold taped dark tech sector cards struck sequentially by red marker X slashes!
      const tags = [
        { label: 'MATH', x: 375, y: 220, rot: -5, hitAt: 20.38 },
        { label: 'GAMES', x: 1535, y: 230, rot: 4.5, hitAt: 21.02 },
        { label: 'DEV TOOLS', x: 375, y: 785, rot: 3.5, hitAt: 21.75 },
        { label: 'OPEN RESEARCH', x: 1515, y: 780, rot: -4, hitAt: 22.45 },
      ];
      for (const tg of tags) {
        const cardW = tg.label.length > 9 ? 470 : 340;
        const struck = t >= tg.hitAt;
        drawDarkBadge(g, tg.x, tg.y, cardW, 120, {
          rot: tg.rot,
          border: struck ? CRIMSON : 'rgba(244,239,230,0.34)',
          borderWidth: struck ? 5 : 3,
          age: age + 0.15,
        });
        drawTape(g, tg.x, tg.y - 58, 148, 40, tg.rot - 4);
        drawWord(g, tg.label, tg.x, tg.y + 2, 52, age + 0.2, {
          font: 'heavy', color: struck ? '#9A958E' : V2.cream, mode: 'fade', rot: tg.rot,
        });
        if (struck) {
          drawMarkerX(g, tg.x, tg.y, cardW * 0.36, 48, clamp((t - tg.hitAt) / 0.34), {
            color: CRIMSON, w: 16,
          });
        }
      }

      // Center monumental punch: "OVERLY BROAD" -> "INDUSTRY-WIDE" (cleanly separated from corner tags!)
      if (t < 22.88) {
        drawWord(g, 'OVERLY BROAD', cx, 435, 134, t - 20.08, {
          font: 'heavy', color: V2.cream, mode: 'slam', punch: 0.45, shadow: true,
        });
        drawWord(g, 'BLOCKS', cx, 570, 162, t - 20.33, {
          font: 'heavy', color: V2.rust, mode: 'slam', punch: 0.58, shake: 12,
          glow: 'rgba(232,86,47,0.55)', glowBlur: 70,
        });
      } else {
        const indAge = t - 22.88;
        drawImpactRing(g, cx, 495, indAge, 740, V2.rust);
        drawWord(g, 'DISRUPTING', cx, 408, 112, indAge, {
          font: 'serif', italic: true, color: '#F2B8A4', mode: 'rise',
        });
        drawWord(g, 'THE INDUSTRY', cx, 542, 174, indAge, {
          font: 'heavy', color: V2.cream, mode: 'slam', punch: 0.62, shake: 14, shadow: true, maxW: 1520,
        });
        drawMarkerUnderline(g, 370, 646, 1550, 634, clamp((t - 23.22) / 0.45), {
          color: V2.rust, w: 15, seed: 41,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 9 (24.30 - 27.36s): "One exchange on X made the frustration even worse."
// Giant glowing X flash + dramatic kinetic EVEN WORSE punch
// ============================================================================
export function renderBeat9ExchangeOnX(ctx, t, env, imgs) {
  const st = sceneWindow(t, 24.30, 27.36, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;

  drawScene(ctx, env, 'b09', st, (g) => {
    const c = cam(t, 24.30, 27.4, { x: 960, y: 540, zoom: 1.0, rot: -0.5 }, { x: 960, y: 540, zoom: 1.10, rot: 0.6 });
    withCamera(g, W, H, c, () => {
      // Dramatic dual blue + rust rim lighting behind giant X mark
      drawGlow(g, W, H, W * 0.45, H * 0.44, 620, '29,155,240', 0.30);
      drawGlow(g, W, H, W * 0.58, H * 0.60, 560, '232,86,47', 0.28);

      // Giant real X emblem slamming on "X" (25.18s), pre-glowing softly from 24.30s
      const xAge = t - 25.12;
      const xScale = xAge >= 0 ? 1 + 0.45 * Math.pow(Math.max(0, 1 - xAge / 0.20), 2) : lerp(0.85, 0.96, clamp((t - 24.30) / 0.8));
      g.save();
      g.translate(W / 2, 345);
      g.scale(xScale, xScale);
      drawTintedLogo(g, 'x-b9', imgs.xLogo, 0, 0, 270, V2.cream, xAge >= 0 ? 0.96 : 0.45);
      g.restore();
      if (xAge >= 0) {
        drawImpactRing(g, W / 2, 345, xAge, 680, X_BLUE);
      }

      // Editorial serif lead-in
      drawWord(g, 'One exchange on X', W / 2, 162, 68, t - 24.38, {
        font: 'serif', italic: true, color: '#9BD2F8', mode: 'rise',
      });

      // "FRUSTRATION" -> "EVEN WORSE" kinetic slam synced to 25.85s / 26.52s
      if (t >= 25.78 && t < 26.50) {
        drawWord(g, 'FRUSTRATION', W / 2, 650, 178, t - 25.78, {
          font: 'heavy', color: V2.cream, mode: 'slam', punch: 0.50, shadow: true, maxW: 1580,
        });
      }
      if (t >= 26.50) {
        const wAge = t - 26.50;
        drawImpactRing(g, W / 2, 665, wAge, 740, V2.rust);
        drawWord(g, 'EVEN WORSE', W / 2, 665, 224, wAge, {
          font: 'heavy', color: V2.rust, mode: 'slam', punch: 0.65, shake: 16,
          glow: 'rgba(232,86,47,0.58)', glowBlur: 80, maxW: 1620,
        });
        drawMarkerUnderline(g, 370, 792, 1550, 778, clamp((t - 26.72) / 0.36), {
          color: V2.cream, w: 16, seed: 51,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 10 (27.36 - 30.65s): "When AI Toolkit creator Ostris announced he was cancelling..."
// REAL Ostris Avatar Polaroid + HUGE 3D-tilted REAL Ostris Tweet + CANCELLING stamp
// ============================================================================
export function renderBeat10OstrisTweet(ctx, t, env, imgs) {
  const st = sceneWindow(t, 27.36, 30.65, { d: 0.36, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 27.36;

  drawScene(ctx, env, 'b10', st, (g) => {
    const c = cam(t, 27.36, 30.7, { x: 960, y: 540, zoom: 1.0, rot: 0.3 }, { x: 1010, y: 525, zoom: 1.07, rot: -0.4 });
    withCamera(g, W, H, c, () => {
      drawGlow(g, W, H, 1220, 500, 680, '29,155,240', 0.22);
      drawGlow(g, W, H, 380, 540, 520, '232,86,47', 0.24);

      // Left: Taped Polaroid of REAL Ostris avatar + bold AI TOOLKIT label
      drawPolaroid(g, {
        img: imgs.ostrisAvatar,
        cx: 390,
        cy: 452,
        w: 430,
        rot: -5.8,
        label: 'Ostris · AI Toolkit',
        labelSize: 52,
        fx: 0.5,
        fy: 0.5,
        age: t - 27.42,
        tape: true,
      });

      drawDarkBadge(g, 390, 785, 450, 92, {
        radius: 20, border: X_BLUE, borderWidth: 3, age: t - 27.72, rot: -2,
      });
      drawWord(g, 'AI TOOLKIT CREATOR', 390, 787, 44, t - 27.76, {
        font: 'heavy', color: V2.cream, mode: 'fade', rot: -2,
      });

      // Right (filling 62% width!): HUGE 3D-tilted REAL Ostris tweet card
      const card = makeCard('ostris-full-b10', imgs.ostrisTweet, 1120, 890, {
        radius: 28,
        border: 'rgba(244,239,230,0.22)',
        borderWidth: 4,
      });
      const proj = drawPerspective(g, card, {
        cx: 1245,
        cy: 510,
        w: 1040,
        h: 826,
        yaw: 10 - age * 1.1,
        roll: 1.6,
        shadowBlur: 110,
        shadowDy: 54,
      });
      drawTape(g, proj.pt(0.90, 0.02).x, proj.pt(0.90, 0.02).y, 200, 58, 22);
      drawTape(g, proj.pt(0.10, 0.98).x, proj.pt(0.10, 0.98).y, 200, 58, 19);

      // Red marker arrow connecting Ostris's Polaroid to his tweet handle
      const handlePt = proj.pt(0.18, 0.08);
      drawMarkerArrow(g, 595, 345, handlePt.x - 18, handlePt.y + 8, clamp((t - 28.45) / 0.48), {
        color: V2.rust, w: 14, bend: -55,
      });

      // Rust-red CANCELLING stamp slams at 29.95s ("cancelling")
      if (t >= 29.95) {
        drawImpactRing(g, 1180, 620, t - 29.95, 580, CRIMSON);
        drawStamp(g, {
          text: 'CANCELLING', cx: 1180, cy: 620, size: 118, rot: -9, color: CRIMSON, age: t - 29.95,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 11 (30.65 - 33.18s): "...his $200-a-month Claude subscription"
// Zoomed Ostris tweet with red underline on "$200/month paperweight" + GIANT $200/MO slam + Claude logo
// ============================================================================
export function renderBeat11Paperweight200(ctx, t, env, imgs) {
  const st = sceneWindow(t, 30.65, 33.18, { d: 0.34, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 30.65;

  drawScene(ctx, env, 'b11', st, (g) => {
    const c = cam(t, 30.65, 33.2, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 960, y: 530, zoom: 1.05, rot: 0.4 });
    withCamera(g, W, H, c, () => {
      drawGlow(g, W, H, 1340, 690, 640, '232,86,47', 0.34);

      // TOP-LEFT: HUGE zoomed 3D-tilted crop of Ostris's top paragraph ("$200/month paperweight")
      const iw = imgs.ostrisTweet.naturalWidth || 1024;
      const ih = imgs.ostrisTweet.naturalHeight || 813;
      const card = makeCard('ostris-paperweight-crop', imgs.ostrisTweet, 1240, 452, {
        radius: 26,
        border: 'rgba(232,86,47,0.52)',
        borderWidth: 5,
        crop: { x: 0, y: 0, w: iw, h: ih * 0.41 },
      });
      const proj = drawPerspective(g, card, {
        cx: 775,
        cy: 335,
        w: 1170,
        h: 426,
        yaw: -7 + age * 1.1,
        roll: -1.6,
        shadowBlur: 100,
        shadowDy: 48,
      });
      drawTape(g, proj.pt(0.08, 0.02).x, proj.pt(0.08, 0.02).y, 195, 54, -24);
      drawTape(g, proj.pt(0.92, 0.03).x, proj.pt(0.92, 0.03).y, 195, 54, 22);

      // Exact red marker underline slashing DEAD-ON under "$200/month paperweight" (v = 0.470 inside top 41% crop!)
      const ulL = proj.pt(0.37, 0.470);
      const ulR = proj.pt(0.84, 0.470);
      drawMarkerUnderline(g, ulL.x, ulL.y, ulR.x, ulR.y, clamp((t - 31.12) / 0.52), {
        color: CRIMSON, w: 14, seed: 61, passes: 2,
      });

      // BOTTOM-LEFT: Real Claude logo + plan badge
      if (t >= 31.35) {
        drawDarkBadge(g, 330, 740, 390, 175, { radius: 28, border: V2.rust, borderWidth: 4, age: t - 31.35, rot: -3 });
        drawTintedLogo(g, 'claude-b11', imgs.claude, 222, 740, 102, V2.rust, clamp((t - 31.35) / 0.2));
        drawWord(g, 'CLAUDE', 392, 718, 54, t - 31.40, { font: 'heavy', color: V2.cream, mode: 'fade', rot: -3 });
        drawWord(g, 'MAX PLAN', 392, 774, 44, t - 31.45, { font: 'serif', italic: true, color: '#E6B8A6', mode: 'fade', rot: -3 });
      }

      // Handwritten sticky note safely inside right margin on "Claude subscription" (31.85s)
      drawStickyNote(g, {
        cx: 1555,
        cy: 345,
        w: 375,
        h: 210,
        rot: 6,
        lines: ['"paperweight"'],
        size: 64,
        age: t - 31.85,
      });

      // BOTTOM-RIGHT: Monumental $200/MO kinetic slam at 30.80s ("200-dollar-a-month")
      if (t >= 30.80) {
        const pAge = t - 30.80;
        drawImpactRing(g, 1180, 748, pAge, 640, V2.rust);
        drawWord(g, '$200/MO', 1180, 748, 232, pAge, {
          font: 'heavy', color: V2.yellow, mode: 'slam', punch: 0.62, shake: 15,
          glow: 'rgba(255,216,74,0.45)', glowBlur: 75,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 12 (33.18 - 38.22s): "an Anthropic staff member named Edwin Arbus replied that he had looked at Ostris's website..."
// REAL Edwin Arbus Avatar Polaroid + Anthropic Logo + HUGE 3D-tilted REAL Edwin Reply Tweet!
// ============================================================================
export function renderBeat12EdwinReply(ctx, t, env, imgs) {
  const st = sceneWindow(t, 33.18, 38.22, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 33.18;

  drawScene(ctx, env, 'b12', st, (g) => {
    const c = cam(t, 33.18, 38.25, { x: 960, y: 540, zoom: 1.0, rot: 0.3 }, { x: 920, y: 525, zoom: 1.07, rot: -0.5 });
    withCamera(g, W, H, c, () => {
      drawGlow(g, W, H, 1480, 480, 560, '232,86,47', 0.28);
      drawGlow(g, W, H, 640, 520, 620, '29,155,240', 0.22);

      // Right: REAL Edwin Arbus Polaroid + official Anthropic badge (starts centered, shifts right with generous margin)
      const shiftP = easeOutQuart(clamp((t - 35.30) / 0.55));
      const polX = lerp(960, 1465, shiftP);
      const polY = lerp(495, 480, shiftP);
      const polW = lerp(520, 425, shiftP);

      drawPolaroid(g, {
        img: imgs.edwinAvatar,
        cx: polX,
        cy: polY,
        w: polW,
        rot: lerp(-2.5, 5.2, shiftP),
        label: 'Edwin Arbus · Staff',
        labelSize: 50,
        fx: 0.5,
        fy: 0.45,
        age: t - 33.30,
        tape: true,
      });

      // Official REAL Anthropic Staff badge underneath Polaroid
      if (t >= 33.34) {
        drawDarkBadge(g, polX, polY + polW * 0.74, 465, 108, {
          radius: 22, border: V2.rust, borderWidth: 4, age: t - 33.34, rot: lerp(-1, 2, shiftP),
        });
        drawTintedLogo(g, 'anth-b12', imgs.anthropic, polX - 165, polY + polW * 0.74, 68, V2.cream, clamp((t - 33.34) / 0.2));
        drawWord(g, 'ANTHROPIC STAFF', polX + 35, polY + polW * 0.74 + 2, 44, t - 33.42, {
          font: 'heavy', color: V2.cream, mode: 'fade', rot: lerp(-1, 2, shiftP),
        });
      }

      // HUGE 3D-tilted REAL Edwin Arbus Reply Tweet sliding in on left at 35.42s ("replied")!
      if (t >= 35.38) {
        const twP = easeOutQuart(clamp((t - 35.38) / 0.52));
        const card = makeCard('edwin-full-b12', imgs.edwinTweet, 1180, 750, {
          radius: 28,
          border: 'rgba(244,239,230,0.24)',
          borderWidth: 4,
        });
        const proj = drawPerspective(g, card, {
          cx: lerp(-380, 685, twP),
          cy: 505,
          w: 1110,
          h: 706,
          yaw: -10 + (t - 35.38) * 0.8,
          roll: -1.6,
          shadowBlur: 110,
          shadowDy: 56,
        });
        drawTape(g, proj.pt(0.10, 0.02).x, proj.pt(0.10, 0.02).y, 200, 58, -22);
        drawTape(g, proj.pt(0.90, 0.98).x, proj.pt(0.90, 0.98).y, 200, 58, -18);

        // Red marker underline under "took a peek at your site" at 36.70s ("looked at Ostris's website")
        const pkL = proj.pt(0.55, 0.268);
        const pkR = proj.pt(0.93, 0.268);
        drawMarkerUnderline(g, pkL.x, pkL.y, pkR.x, pkR.y, clamp((t - 36.68) / 0.52), {
          color: V2.yellow, w: 12, seed: 71, passes: 2,
        });

        // Red marker arrow shooting from Edwin's Polaroid straight to the reply
        drawMarkerArrow(g, polX - 220, 360, proj.pt(0.95, 0.23).x + 12, proj.pt(0.95, 0.23).y, clamp((t - 36.15) / 0.45), {
          color: V2.rust, w: 14, bend: -50,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 13 (38.22 - 44.68s): "...would need to inspect the exact methods behind his image tokenizer work before confirming whether it was allowed."
// Dramatic macro push-in on REAL Edwin Arbus tweet + red marker circle on "exact methods for your"
// + red marker underline on "image tokenizer" + sticky note + PERMISSION? stamp!
// ============================================================================
export function renderBeat13InspectMethods(ctx, t, env, imgs) {
  const st = sceneWindow(t, 38.22, 44.68, { d: 0.36, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 38.22;

  drawScene(ctx, env, 'b13', st, (g) => {
    // Controlled two-stage camera push-in keeping 100% of Edwin's tweet + sticky note + stamp unclipped!
    const c1 = cam(t, 38.22, 41.20, { x: 960, y: 540, zoom: 1.0, rot: -0.3 }, { x: 950, y: 545, zoom: 1.04, rot: 0.3 });
    const c2 = cam(t, 41.20, 44.70, { x: 950, y: 545, zoom: 1.04, rot: 0.3 }, { x: 940, y: 552, zoom: 1.08, rot: -0.4 });
    const c = t < 41.20 ? c1 : c2;

    withCamera(g, W, H, c, () => {
      drawGlow(g, W, H, 720, 620, 740, '232,86,47', 0.32);

      // HUGE 3D-tilted Edwin Arbus tweet filling left/center 64% of the frame!
      const card = makeCard('edwin-macro-b13', imgs.edwinTweet, 1220, 776, {
        radius: 28,
        border: 'rgba(232,86,47,0.48)',
        borderWidth: 5,
      });
      const proj = drawPerspective(g, card, {
        cx: 725,
        cy: 512,
        w: 1165,
        h: 740,
        yaw: -7 + age * 0.6,
        roll: -1.4,
        shadowBlur: 120,
        shadowDy: 60,
      });
      drawTape(g, proj.pt(0.08, 0.01).x, proj.pt(0.08, 0.01).y, 195, 56, -24);
      drawTape(g, proj.pt(0.92, 0.99).x, proj.pt(0.92, 0.99).y, 195, 56, -18);

      // Red marker circle directly around "exact methods for your" (u ~ 0.66, v ~ 0.686) at 39.75s!
      const emCenter = proj.pt(0.66, 0.686);
      drawMarkerCircle(g, emCenter.x, emCenter.y, 252, 44, clamp((t - 39.75) / 0.62), {
        color: CRIMSON, w: 13, seed: 81,
      });

      // Red marker underline + subtle highlight cleanly on "image tokenizer" (v: 0.788, clear of line below!)
      const itCenter = proj.pt(0.31, 0.758);
      const itL = proj.pt(0.145, 0.788);
      const itR = proj.pt(0.475, 0.788);
      g.save();
      g.globalAlpha = 0.30;
      drawHighlight(g, itCenter.x, itCenter.y, 385, 54, clamp((t - 41.15) / 0.45), V2.rust, -1.4);
      g.restore();
      drawMarkerUnderline(g, itL.x, itL.y, itR.x, itR.y, clamp((t - 41.22) / 0.52), {
        color: V2.yellow, w: 12, seed: 83, passes: 2,
      });

      // Right-hand yellow sticky note safely inside right margin (40.35s)
      drawStickyNote(g, {
        cx: 1520,
        cy: 390,
        w: 405,
        h: 285,
        rot: 4.8,
        lines: ['"need to see', 'your exact', 'methods?!"'],
        size: 62,
        age: t - 40.35,
      });

      // Heavy crimson ALLOWED? stamp slamming cleanly below sticky note (43.82s)
      if (t >= 43.82) {
        drawImpactRing(g, 1510, 725, t - 43.82, 540, CRIMSON);
        drawStamp(g, {
          text: 'ALLOWED?', cx: 1510, cy: 725, size: 104, rot: -9, color: CRIMSON, age: t - 43.82,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 14 (44.68 - 47.46s): "That reply passed two million views and hardened..."
// Real Edwin Arbus 2.3M footer receipt circled in red + GIANT rolling 2.3M VIEWS counter!
// ============================================================================
export function renderBeat14Viral23M(ctx, t, env, imgs) {
  const st = sceneWindow(t, 44.68, 47.46, { d: 0.34, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 44.68;

  drawScene(ctx, env, 'b14', st, (g) => {
    const c = cam(t, 44.68, 47.5, { x: 960, y: 540, zoom: 1.0, rot: 0.4 }, { x: 960, y: 535, zoom: 1.09, rot: -0.5 });
    withCamera(g, W, H, c, () => {
      drawGlow(g, W, H, 1340, 480, 680, '232,86,47', 0.34);
      drawGlow(g, W, H, 470, 560, 560, '29,155,240', 0.22);

      // Left: HUGE tilted receipt crop of Edwin's reply focusing on the bottom + 2.3M views metric!
      const iw = imgs.edwinTweet.naturalWidth || 1024;
      const ih = imgs.edwinTweet.naturalHeight || 651;
      const card = makeCard('edwin-23m-receipt', imgs.edwinTweet, 840, 470, {
        radius: 26,
        border: 'rgba(244,239,230,0.28)',
        borderWidth: 4,
        crop: { x: 0, y: ih * 0.56, w: iw, h: ih * 0.44 },
      });
      const proj = drawPerspective(g, card, {
        cx: 505,
        cy: 530,
        w: 790,
        h: 442,
        yaw: -11 + age * 1.1,
        roll: -3.2,
        shadowBlur: 100,
        shadowDy: 50,
      });
      drawTape(g, proj.pt(0.14, 0.02).x, proj.pt(0.14, 0.02).y, 190, 56, -24);

      // Red marker circle directly on the real "2.3M" metric inside the screenshot!
      const m23 = proj.pt(0.755, 0.855);
      drawMarkerCircle(g, m23.x, m23.y, 95, 42, clamp((t - 45.22) / 0.50), {
        color: CRIMSON, w: 13, seed: 91,
      });

      // Right: GIANT rolling 2.3M VIEWS counter (280px!)
      const val = rollValue(t, 44.88, 46.32, 2.3);
      drawWord(g, 'THAT REPLY PASSED', 1365, 270, 54, t - 44.75, {
        font: 'serif', italic: true, color: '#F2B8A4', mode: 'rise',
      });
      drawRollingNumber(g, val, 1365, 485, 285, {
        decimals: 1,
        suffix: 'M',
        color: V2.cream,
        age: t - 44.75,
        glow: 'rgba(232,86,47,0.52)',
        glowBlur: 80,
        shake: t >= 46.28 ? 14 : 0,
      });
      drawWord(g, 'VIEWS', 1365, 695, 126, t - 45.85, {
        font: 'heavy', color: V2.rust, mode: 'slam', punch: 0.60, shadow: true,
      });
      if (t >= 46.28) {
        drawImpactRing(g, 1365, 485, t - 46.28, 680, V2.rust);
      }

      // Red marker arrow linking the circled "2.3M" receipt straight into the giant counter!
      drawMarkerArrow(g, m23.x + 88, m23.y - 12, 1035, 525, clamp((t - 45.62) / 0.48), {
        color: V2.rust, w: 15, bend: 75,
      });
    });
  });
}

// ============================================================================
// BEAT 15 (47.46 - 52.32s): HUGE REAL 6.6s CAT-SIREN MEME VIDEO ("anthropic hq when i try to learn 'matrix multiplication'")
// "...hardened the backlash, because paying developers do not want to submit their private code..."
// Plays HUGE (68% of frame!) in a tilted taped dark frame with pulsing amber emergency siren glow!
// ============================================================================
export function renderBeat15CatSirenMeme(ctx, t, env, imgs) {
  const st = sceneWindow(t, 47.46, 52.32, { d: 0.36, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 47.46;

  drawScene(ctx, env, 'b15', st, (g) => {
    const c = cam(t, 47.46, 52.35, { x: 960, y: 540, zoom: 1.0, rot: -0.5 }, { x: 940, y: 525, zoom: 1.07, rot: 0.4 });
    withCamera(g, W, H, c, () => {
      // Rotating amber/rust emergency siren light sweep across the dark X world!
      drawSirenBeacon(g, W, H, t, 1.0);

      // Live playback of REAL 197-frame Cat-Siren Meme Video (~1.25x speed so almost all 197 frames play across 4.86s!)
      const frameNum = 1 + Math.floor(age * 36) % 197;
      const memeImg = getMemeFrame(imgs.memeFrames, frameNum);

      if (memeImg) {
        const iw = memeImg.naturalWidth || 720;
        const ih = memeImg.naturalHeight || 864;
        const ar = iw / ih;
        const drawH = 850;
        const drawW = Math.round(drawH * ar);

        // Pulsing amber border around the tilted taped dark meme frame
        const pulse = 0.55 + 0.45 * Math.sin(t * 11.5);
        const card = makeCard('cat-siren-live', memeImg, drawW, drawH, {
          radius: 26,
          border: `rgba(255,184,46,${0.55 + 0.40 * pulse})`,
          borderWidth: 6,
        });
        const proj = drawPerspective(g, card, {
          cx: 655,
          cy: 515,
          w: drawW,
          h: drawH,
          yaw: -8 + Math.sin(age * 1.4) * 2.5,
          roll: -2.0 + Math.cos(age * 1.1) * 0.8,
          shadowBlur: 120,
          shadowDy: 56,
        });

        // Masking tape strips holding the meme frame
        const tl = proj.pt(0.08, 0.01);
        const br = proj.pt(0.92, 0.99);
        drawTape(g, tl.x, tl.y, 210, 62, -26);
        drawTape(g, br.x, br.y, 210, 62, -22);
      }

      // Right-hand kinetic editorial overlays synced to narration (47.79s backlash -> 50.67s submit private code)
      if (t < 49.95) {
        drawWord(g, 'THE INTERNET', 1435, 255, 56, t - 47.55, {
          font: 'serif', italic: true, color: AMBER, mode: 'rise',
        });
        drawWord(g, 'BACKLASH', 1435, 410, 146, t - 47.72, {
          font: 'heavy', color: V2.rust, mode: 'slam', punch: 0.58, shake: 12,
          glow: 'rgba(232,86,47,0.52)', glowBlur: 70, maxW: 760,
        });
        drawStickyNote(g, {
          cx: 1455,
          cy: 695,
          w: 470,
          h: 270,
          rot: 4.5,
          lines: ['"matrix', 'multiplication"'],
          size: 70,
          age: t - 48.20,
        });
      } else {
        // 49.95s - 52.32s: "do not want to submit their private code"
        const pAge = t - 49.95;
        drawWord(g, 'SUBMIT', 1435, 315, 142, pAge, {
          font: 'heavy', color: '#8C877E', mode: 'slam', punch: 0.40,
        });
        // Bold crimson marker X slashing through SUBMIT at 50.35s!
        drawMarkerX(g, 1435, 315, 275, 86, clamp((t - 50.35) / 0.36), {
          color: CRIMSON, w: 20,
        });
        drawWord(g, 'PRIVATE', 1435, 545, 162, t - 51.18, {
          font: 'heavy', color: V2.cream, mode: 'slam', punch: 0.56, shadow: true, maxW: 760,
        });
        drawWord(g, 'CODE', 1435, 710, 178, t - 51.62, {
          font: 'heavy', color: AMBER, mode: 'slam', punch: 0.62, shake: 14,
          glow: 'rgba(255,184,46,0.52)', glowBlur: 70,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 16 (52.32 - 55.44s): Closing Handoff for sec05 ("05 THE REVOLT", terminal green)
// "...to a vendor for permission just to keep working."
// Rapid-fire crimson CANCELED stamps slamming across frame + terminal green (#7CFF6B) scanline sweep from bottom!
// ============================================================================
export function renderBeat16CanceledHandoff(ctx, t, env, imgs) {
  const st = sceneWindow(t, 52.32, null, { d: 0.34, axis: 'y', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 52.32;

  drawScene(ctx, env, 'b16', st, (g) => {
    // Punchy camera push + recoil micro-shakes on each CANCELED stamp!
    const stampTimes = [53.28, 53.60, 53.90, 54.18, 54.45];
    let shake = 0;
    for (const stT of stampTimes) {
      const da = t - stT;
      if (da >= 0 && da < 0.22) shake = Math.max(shake, (1 - da / 0.22) * 14);
    }
    const c = cam(
      t, 52.32, 55.44,
      { x: 960, y: 540, zoom: 1.0, rot: -0.3 },
      { x: 960 + Math.sin(t * 95) * shake, y: 540 + Math.cos(t * 82) * shake, zoom: 1.08, rot: 0.4 }
    );

    withCamera(g, W, H, c, () => {
      // Dimmed tilted receipts collage behind the rapid-fire CANCELED barrage
      const bgReceipts = [
        { key: 'fin-ostris', img: imgs.ostrisTweet, cx: 480, cy: 495, w: 720, h: 572, yaw: -12, roll: -4 },
        { key: 'fin-edwin', img: imgs.edwinTweet, cx: 1435, cy: 475, w: 740, h: 470, yaw: 12, roll: 3.5 },
      ];
      for (const r of bgReceipts) {
        if (!r.img) continue;
        const card = makeCard(r.key, r.img, Math.round(r.w), Math.round(r.h), { radius: 24, border: 'rgba(244,239,230,0.18)', borderWidth: 3 });
        drawPerspective(g, card, { cx: r.cx, cy: r.cy, w: r.w, h: r.h, yaw: r.yaw, roll: r.roll, alpha: 0.44, shadowAlpha: 0.72 });
      }

      // Giant center headline on "permission just to keep working"
      drawWord(g, 'NO VENDOR', W / 2, 365, 148, t - 52.36, {
        font: 'heavy', color: V2.cream, mode: 'slam', punch: 0.50, shadow: true,
      });
      drawWord(g, 'PERMISSION', W / 2, 540, 186, t - 52.88, {
        font: 'heavy', color: V2.rust, mode: 'slam', punch: 0.62, shake: 12,
        glow: 'rgba(232,86,47,0.55)', glowBlur: 75, maxW: 1620,
      });

      // Five rapid-fire crimson CANCELED stamps slamming across the frame (with clean bottom-left space for terminal prompt!)
      const stamps = [
        { at: 53.28, cx: 420, cy: 265, size: 108, rot: -12, color: CRIMSON },
        { at: 53.60, cx: 1485, cy: 280, size: 112, rot: 9, color: V2.rust },
        { at: 53.90, cx: 430, cy: 690, size: 110, rot: 7, color: CRIMSON },
        { at: 54.18, cx: 1470, cy: 710, size: 112, rot: -9, color: CRIMSON },
        { at: 54.45, cx: 960, cy: 505, size: 162, rot: -6, color: CRIMSON },
      ];
      for (const s of stamps) {
        if (t >= s.at) {
          drawImpactRing(g, s.cx, s.cy, t - s.at, 520, s.color);
          drawStamp(g, {
            text: 'CANCELED',
            cx: s.cx,
            cy: s.cy,
            size: s.size,
            rot: s.rot,
            color: s.color,
            age: t - s.at,
          });
        }
      }
    });

    // Terminal green (#7CFF6B) CRT scanline + phosphor grid sweeping upward from the bottom for sec05 handoff!
    const sweepP = clamp((t - 54.10) / 1.34);
    drawTerminalSweep(g, W, H, sweepP, t);
  });
}
