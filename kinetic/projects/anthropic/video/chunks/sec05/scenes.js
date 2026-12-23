// Section 5 Scenes (0.00s - 50.56s): "05 THE REVOLT"
// V2 Dekosophy Cinematic Rebuild — Full-bleed 'terminal' world (#040A05 + #7CFF6B phosphor green + #E8562F rust stamps).
// 16 distinct, fast-paced visual beats (every ~2.5-3.5s) synced to word timings,
// featuring HUGE 3D-tilted real media (Nathan Lambert tweet & Polaroid, GitHub MITNC-1.0 capture,
// real official logos, real Claude Code conference stage B-roll), hand-made markers/stamps/sticky note,
// and an unplugging terminal-cord handoff whipping into cream paper for sec06.
import { V2, f, clamp, lerp, easeOutCubic, easeOutQuart, easeOutBack } from '/shared/v2_theme.js';
import {
  drawGlow, withCamera, cam, sceneWindow, drawScene,
  rr, makeCard, drawPerspective, drawPhoneFrame, drawTintedLogo,
  drawMarkerCircle, drawMarkerUnderline, drawMarkerArrow, drawHighlight,
  drawTape, drawStickyNote, drawPolaroid, drawStamp, drawWord, rollValue, drawRollingNumber,
} from '/shared/v2_ui.js';
import {
  getClipFrame, drawImpactRing, makeBrowserCard, drawCanceledCard,
  drawRedactionRow, drawStarIcon, drawFootageFull, drawUnplugCables, drawCreamPaperWipe,
} from './ui.js';

// ============================================================================
// BEAT 1 (0.00 - 2.55s): Handoff from sec04 crimson CANCELED cards -> DEC 19
// Words: "By@0.51 December@0.66 19,@1.13 developers@1.39 began@1.97 posting@2.28"
// ============================================================================
export function renderBeat01HandoffDate(ctx, t, env, imgs) {
  const st = sceneWindow(t, 0.0, 2.55, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;

  drawScene(ctx, env, 'b01', st, (g) => {
    const c = cam(t, 0, 2.55, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 960, y: 540, zoom: 1.08, rot: 0.5 });
    withCamera(g, W, H, c, () => {
      // Handoff from sec04: cascading crimson CANCELED Claude Max cards ALREADY ALIVE at t=0.00!
      // At 0.51s ("By December 19"), they violently burst outward to reveal the terminal-green DEC 19 slam!
      const scatter = easeOutQuart(clamp((t - 0.44) / 0.58));
      const cards = [
        { cx: 520, cy: 360, rot: -7, vx: -860, vy: -320 },
        { cx: 1360, cy: 340, rot: 6, vx: 880, vy: -290 },
        { cx: 960, cy: 525, rot: -2, vx: -120, vy: 760 },
        { cx: 1310, cy: 710, rot: -5, vx: 820, vy: 420 },
      ];
      const cardAlpha = clamp(1 - (t - 0.65) / 0.42);
      if (cardAlpha > 0.01) {
        cards.forEach((cd, i) => {
          drawCanceledCard(g, {
            cx: cd.cx + cd.vx * scatter,
            cy: cd.cy + cd.vy * scatter,
            w: 580,
            h: 210,
            rot: cd.rot + scatter * (i % 2 === 0 ? -18 : 16),
            claudeLogo: imgs.claude,
            stampAge: 0.8 + t,
            alpha: cardAlpha,
            scale: 1 + scatter * 0.14,
          });
        });
      }

      // Terminal phosphor horizontal laser wipe on "December" (0.66s)
      const beamP = easeOutCubic(clamp((t - 0.52) / 0.55));
      if (beamP > 0) {
        g.save();
        g.fillStyle = V2.green;
        g.globalAlpha = 0.85;
        g.shadowColor = V2.green;
        g.shadowBlur = 28;
        g.fillRect(W / 2 - 640 * beamP, 558, 1280 * beamP, 6);
        g.restore();
      }

      // Terminal eyebrow prompt
      if (t >= 0.48) {
        drawWord(g, '> DECEMBER 2026 // DEVELOPER WAVE', W / 2, 224, 48, t - 0.48, {
          font: 'heavy',
          weight: 700,
          color: V2.green,
          mode: 'rise',
          alpha: 0.92,
        });
      }

      // Monumental "DEC 19" slams on "December" (0.66s)
      if (t >= 0.66) {
        const age = t - 0.66;
        drawImpactRing(g, W / 2, 412, age, 780, V2.green);
        drawWord(g, 'DEC 19', W / 2, 412, 276, age, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.58,
          shake: 14,
          glow: 'rgba(124,255,107,0.42)',
          glowBlur: 65,
        });
      }

      // "THE MASS CANCEL" punches below on "developers" (1.39s)
      if (t >= 1.39) {
        const age = t - 1.39;
        drawWord(g, 'MASS CANCEL', W / 2, 686, 152, age, {
          font: 'heavy',
          color: V2.green,
          mode: 'slam',
          punch: 0.48,
          shake: 10,
          glow: 'rgba(124,255,107,0.55)',
          glowBlur: 55,
        });
      }

      // Hand-drawn rust-red marker underline sweeping under MASS CANCEL (1.80s)
      const ulP = clamp((t - 1.75) / 0.48);
      drawMarkerUnderline(g, 430, 774, 1490, 762, ulP, { color: V2.rust, w: 16, seed: 5 });
    });
  });
}

// ============================================================================
// BEAT 2 (2.55 - 5.45s): HUGE Cancelled Claude Max Screenshot + CANCELED Stamp
// Words: "screenshots@2.69 of@3.32 cancelled@3.47 Claude@3.99 Max@4.35 accounts@4.55"
// ============================================================================
export function renderBeat02CancelScreenshot(ctx, t, env, imgs) {
  const st = sceneWindow(t, 2.55, 5.45, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 2.55;

  drawScene(ctx, env, 'b02', st, (g) => {
    const c = cam(t, 2.55, 5.5, { x: 960, y: 540, zoom: 1.0, rot: 0.4 }, { x: 960, y: 530, zoom: 1.04, rot: -0.4 });
    withCamera(g, W, H, c, () => {
      // HUGE 3D-tilted real cancellation email cropped tightly from Nathan Lambert's tweet
      // Email card in 908x1024 image: x=122..896, y=192..934 -> "Your Claude Max subscription was canceled" at v ≈ 0.49
      const card = makeCard('b02-nathan-cancel', imgs.nathanTweet, 1020, 960, {
        radius: 30,
        crop: { x: 120, y: 190, w: 778, h: 745 },
        border: 'rgba(124,255,107,0.55)',
        borderWidth: 5,
      });

      const proj = drawPerspective(g, card, {
        cx: 585,
        cy: 505,
        w: 890,
        h: 790,
        yaw: -10 + age * 1.3,
        roll: -2.2,
        shadowBlur: 110,
        shadowDy: 56,
      });

      // Masking tape anchoring corners
      const tl = proj.pt(0.10, 0.01);
      const br = proj.pt(0.90, 0.99);
      drawTape(g, tl.x, tl.y, 195, 58, -26);
      drawTape(g, br.x, br.y, 190, 56, -22);

      // Animated rust-red marker underline sweeping straight under "Your Claude Max subscription was canceled"
      const hlP = clamp((t - 3.92) / 0.58);
      if (hlP > 0) {
        const p1 = proj.pt(0.08, 0.525);
        const p2 = proj.pt(0.92, 0.525);
        drawMarkerUnderline(g, p1.x, p1.y, p2.x, p2.y, hlP, { color: V2.rust, w: 14, seed: 11 });
      }

      // Right-hand side punch column (comfortably inside safe frame!)
      drawTintedLogo(g, 'b02-claude', imgs.claude, 1185, 255, 86, '#E8562F');
      drawWord(g, 'CLAUDE MAX', 1248, 257, 56, age, {
        font: 'heavy',
        color: V2.cream,
        mode: 'rise',
        align: 'left',
      });

      // $200/MO big number
      drawWord(g, '$200/MO', 1425, 425, 118, t - 2.95, {
        font: 'heavy',
        color: '#9BA39A',
        mode: 'slam',
        punch: 0.35,
      });

      // Violent rust-red diagonal slash across $200/MO on "Claude Max" (4.05s)
      const slashP = clamp((t - 4.05) / 0.32);
      drawMarkerUnderline(g, 1165, 468, 1690, 372, slashP, { color: V2.rust, w: 18, passes: 1, seed: 9 });

      // Massive rust-red CANCELED rubber stamp slams on "cancelled" (3.47s)!
      if (t >= 3.47) {
        const stAge = t - 3.47;
        drawImpactRing(g, 1425, 655, stAge, 520, V2.rust);
        drawStamp(g, {
          text: 'CANCELED',
          cx: 1425,
          cy: 655,
          size: 96,
          rot: -8,
          color: V2.rust,
          age: stAge,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 3 (5.45 - 8.05s): GIANT KINETIC #DECLAUDE SLAM
// Words: "hashtag@5.53 declaude,@5.95 including@6.54 well-known@7.06 AI@7.64 researcher@7.78"
// ============================================================================
export function renderBeat03DeclaudeSlam(ctx, t, env, imgs) {
  const st = sceneWindow(t, 5.45, 8.05, { d: 0.34, axis: 'y', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 5.45;

  drawScene(ctx, env, 'b03', st, (g) => {
    const c = cam(t, 5.45, 8.1, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 960, y: 540, zoom: 1.09, rot: 0.6 });
    withCamera(g, W, H, c, () => {
      // Background scrolling kinetic terminal ticker strips of #DECLAUDE (low opacity depth)
      g.save();
      g.font = f.heavy(108, 900);
      g.fillStyle = 'rgba(124,255,107,0.075)';
      g.textBaseline = 'middle';
      const rows = [165, 345, 725, 895];
      rows.forEach((ry, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        const shift = ((age * 240 * dir) % 720);
        for (let k = -2; k < 5; k++) {
          g.fillText('#DECLAUDE', k * 720 + shift, ry);
        }
      });
      g.restore();

      // Glowing green radial spotlight behind hero hashtag
      drawGlow(g, W, H, W / 2, 515, 760, '124,255,107', 0.24);

      // Editorial eyebrow with REAL X logo
      drawTintedLogo(g, 'b03-x', imgs.xLogo, 680, 268, 56, V2.cream, clamp(age / 0.22));
      drawWord(g, 'TRENDING BOYCOTT ON X', 1005, 268, 52, age, {
        font: 'serif',
        italic: true,
        color: V2.cream,
        mode: 'rise',
      });

      // MASSIVE #DECLAUDE slams dead-on "declaude," (5.95s)
      if (t >= 5.88) {
        const slamAge = t - 5.88;
        drawImpactRing(g, W / 2, 508, slamAge, 820, V2.green);
        drawWord(g, '#DECLAUDE', W / 2, 508, 218, slamAge, {
          font: 'heavy',
          color: V2.green,
          mode: 'slam',
          punch: 0.58,
          shake: 16,
          glow: 'rgba(124,255,107,0.68)',
          glowBlur: 85,
          maxW: 1480,
        });
      } else {
        // Pre-charge ghost outline for 0.4s before slam
        g.save();
        g.font = f.heavy(218, 900);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.strokeStyle = 'rgba(124,255,107,0.35)';
        g.lineWidth = 4;
        g.strokeText('#DECLAUDE', W / 2, 508);
        g.restore();
      }

      // Hand-drawn rust-red marker circle whipping around #DECLAUDE (6.20s)
      const circP = clamp((t - 6.18) / 0.56);
      drawMarkerCircle(g, W / 2, 508, 725, 152, circP, { color: V2.rust, w: 14, seed: 19 });

      // Yellow sticky note slapping into bottom-right (6.75s)
      drawStickyNote(g, {
        cx: 1465,
        cy: 790,
        w: 440,
        h: 215,
        rot: 5.5,
        age: t - 6.72,
        size: 62,
        lines: ['378K+ views', 'accounts dropped'],
      });
    });
  });
}

// ============================================================================
// BEAT 4 (8.05 - 10.65s): Nathan Lambert Taped Polaroid + Real X Tweet Phone
// Words: "Nathan@8.36 Lambert.@8.72 Others@9.37 went@9.73 further@9.98"
// ============================================================================
export function renderBeat04NathanLambert(ctx, t, env, imgs) {
  const st = sceneWindow(t, 8.05, 10.65, { d: 0.34, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 8.05;

  drawScene(ctx, env, 'b04', st, (g) => {
    // Slow push-in toward Nathan's "Your Claude Max subscription was canceled" inside the phone
    const c = cam(t, 8.05, 10.7, { x: 960, y: 540, zoom: 1.0, rot: 0.3 }, { x: 1010, y: 525, zoom: 1.06, rot: -0.4 });
    withCamera(g, W, H, c, () => {
      // HUGE 3D dark X phone frame showing Nathan Lambert's full real tweet on the right
      const phone = drawPhoneFrame(g, 'b04-nathan-phone', imgs.nathanTweet, {
        cx: 1315,
        cy: 492,
        w: 630,
        h: 870,
        yaw: 11 - age * 1.3,
        roll: 2.2,
        shadowBlur: 110,
        shadowDy: 55,
      });

      // Terminal-green highlight sweeping across "Your Claude Max subscription was canceled" on the phone screen
      const hlP = clamp((t - 8.85) / 0.52);
      if (hlP > 0) {
        const p1 = phone.pt(0.18, 0.565);
        const p2 = phone.pt(0.92, 0.565);
        drawMarkerUnderline(g, p1.x, p1.y, p2.x, p2.y, hlP, { color: V2.rust, w: 12, seed: 22 });
      }

      // BIG Taped Polaroid of Nathan Lambert on the left
      drawPolaroid(g, {
        img: imgs.nathanAvatar,
        cx: 455,
        cy: 525,
        w: 470,
        rot: -5.2,
        label: 'Nathan Lambert',
        labelSize: 64,
        fx: 0.5,
        fy: 0.35,
        age: t - 8.15,
        tape: true,
      });

      // Green terminal identity tag above Polaroid
      if (t >= 8.30) {
        g.save();
        g.globalAlpha = clamp((t - 8.30) / 0.22);
        g.fillStyle = 'rgba(124,255,107,0.14)';
        rr(g, 215, 118, 480, 74, 14);
        g.fill();
        g.strokeStyle = V2.green;
        g.lineWidth = 3;
        rr(g, 215, 118, 480, 74, 14);
        g.stroke();
        g.fillStyle = V2.green;
        g.font = f.heavy(46, 900);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('AI RESEARCHER', 455, 157);
        g.restore();
      }

      // Hand-drawn electric-green marker arrow connecting Polaroid -> Tweet!
      const arrP = clamp((t - 8.58) / 0.45);
      const targetPt = phone.pt(0.06, 0.34);
      drawMarkerArrow(g, 695, 425, targetPt.x - 16, targetPt.y, arrP, {
        color: V2.green,
        w: 14,
        bend: -65,
      });
    });
  });
}

// ============================================================================
// BEAT 5 (10.65 - 13.75s): HUGE REAL GitHub MITNC-1.0 Browser Capture + GitHub Logo
// Words: "created@10.60 a@11.01 protest@11.10 license@11.52 on@11.94 GitHub@12.08 called@12.44 MIT@12.80 plus@13.00 No@13.26 Claude,@13.40"
// ============================================================================
export function renderBeat05GithubCapture(ctx, t, env, imgs) {
  const st = sceneWindow(t, 10.65, 13.75, { d: 0.36, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 10.65;

  drawScene(ctx, env, 'b05', st, (g) => {
    const c = cam(t, 10.65, 13.8, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 985, y: 515, zoom: 1.05, rot: 0.3 });
    withCamera(g, W, H, c, () => {
      // HUGE 3D-tilted real GitHub MITNC-1.0 browser capture (cropped on main heading + subtitle)
      const browser = makeBrowserCard('b05-mitnc-repo', imgs.githubCapture, 1460, 880, {
        crop: { x: 40, y: 295, w: 1840, h: 980 },
        url: 'github.com/the-shop/mitnc',
        border: 'rgba(124,255,107,0.85)',
        borderWidth: 6,
      });

      const proj = drawPerspective(g, browser, {
        cx: 1165,
        cy: 515,
        w: 1240,
        h: 760,
        yaw: 8 - age * 1.1,
        roll: 1.4,
        shadowBlur: 120,
        shadowDy: 60,
      });

      // Masking tape anchoring corners of browser capture
      const tr = proj.pt(0.92, 0.01);
      const bl = proj.pt(0.08, 0.99);
      drawTape(g, tr.x, tr.y, 195, 56, 22);
      drawTape(g, bl.x, bl.y, 185, 54, 20);

      // Terminal-green animated marker highlight sweeping strictly across "MIT + NO CLAUDE" on "MIT" (12.80s)
      const gHlP = clamp((t - 12.75) / 0.46);
      if (gHlP > 0) {
        const hlPt = proj.pt(0.365, 0.218);
        g.save();
        g.globalCompositeOperation = 'multiply';
        drawHighlight(g, hlPt.x, hlPt.y, 700, 62, gHlP, 'rgba(124,255,107,0.74)', 1.4);
        g.restore();
      }

      // Rust-red animated marker underline slashing under "except Anthropic, PBC" on "No Claude" (13.26s)
      const rUlP = clamp((t - 13.22) / 0.44);
      if (rUlP > 0) {
        const p1 = proj.pt(0.34, 0.422);
        const p2 = proj.pt(0.60, 0.422);
        drawMarkerUnderline(g, p1.x, p1.y, p2.x, p2.y, rUlP, { color: V2.rust, w: 13, seed: 31 });
      }

      // Floating left-edge REAL GitHub logo badge (100% clear of left border!)
      const ghAge = t - 11.45;
      if (ghAge >= 0) {
        const p = easeOutBack(clamp(ghAge / 0.34));
        g.save();
        g.translate(320, 310);
        g.scale(p, p);
        g.shadowColor = 'rgba(0,0,0,0.82)';
        g.shadowBlur = 48;
        g.fillStyle = '#0D140F';
        rr(g, -185, -104, 370, 208, 26);
        g.fill();
        g.strokeStyle = V2.green;
        g.lineWidth = 4;
        rr(g, -185, -104, 370, 208, 26);
        g.stroke();
        g.restore();

        drawTintedLogo(g, 'b05-gh', imgs.github, 320, 268, 86, V2.cream, clamp(ghAge / 0.18));
        drawWord(g, 'GITHUB', 320, 360, 52, ghAge, {
          font: 'heavy',
          color: V2.green,
          mode: 'fade',
        });
      }

      // Bold PROTEST stamp cleanly centered on lower-left (never clipped!)
      if (t >= 11.10) {
        drawStamp(g, {
          text: 'PROTEST',
          cx: 325,
          cy: 660,
          size: 70,
          rot: -8,
          color: V2.rust,
          age: t - 11.10,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 6 (13.75 - 16.95s): Giant MITNC-1.0 Code Block + Standard Open-Source Rights
// Words: "or@13.88 MITNC@14.03 one@14.34 point@14.54 zero.@14.85 It@15.33 grants@15.47 standard@15.83 open-source@16.30 rights@16.93"
// ============================================================================
export function renderBeat06MitncBadge(ctx, t, env, imgs) {
  const st = sceneWindow(t, 13.75, 16.95, { d: 0.34, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 13.75;

  drawScene(ctx, env, 'b06', st, (g) => {
    const c = cam(t, 13.75, 17.0, { x: 960, y: 540, zoom: 1.0, rot: 0.3 }, { x: 960, y: 540, zoom: 1.06, rot: -0.3 });
    withCamera(g, W, H, c, () => {
      // Shift badge upward cleanly when "It grants standard open-source rights" arrives (15.33s)
      const shiftP = easeOutQuart(clamp((t - 15.25) / 0.48));
      const badgeY = lerp(495, 340, shiftP);

      // Glowing terminal-green license plate
      const plateAge = t - 13.92;
      if (plateAge >= 0) {
        const sc = 1 + 0.38 * Math.pow(Math.max(0, 1 - plateAge / 0.18), 2);
        g.save();
        g.translate(W / 2, badgeY);
        g.scale(sc, sc);
        g.shadowColor = 'rgba(124,255,107,0.35)';
        g.shadowBlur = 75;
        g.fillStyle = '#0A130C';
        rr(g, -680, -162, 1360, 324, 34);
        g.fill();
        g.strokeStyle = V2.green;
        g.lineWidth = 8;
        rr(g, -680, -162, 1360, 324, 34);
        g.stroke();
        g.restore();

        drawImpactRing(g, W / 2, badgeY, plateAge, 820, V2.green);
        drawWord(g, 'MITNC-1.0', W / 2, badgeY + 8, 224, plateAge, {
          font: 'heavy',
          color: V2.green,
          mode: 'slam',
          punch: 0.42,
          shake: 12,
          glow: 'rgba(124,255,107,0.55)',
          glowBlur: 60,
        });
      }

      // Eyebrow label above badge
      drawWord(g, 'MIT + NO CLAUDE LICENSE', W / 2, badgeY - 210, 52, age, {
        font: 'serif',
        italic: true,
        color: V2.cream,
        mode: 'rise',
      });

      // Standard open-source permission pills sliding in below on "grants standard open-source rights" (15.47s)
      const perms = [
        { label: 'COPY ✓', at: 15.47, cx: 310, pw: 280 },
        { label: 'MODIFY ✓', at: 15.82, cx: 660, pw: 340 },
        { label: 'DISTRIBUTE ✓', at: 16.16, cx: 1090, pw: 440 },
        { label: 'SELL ✓', at: 16.48, cx: 1510, pw: 300 },
      ];
      perms.forEach((pm) => {
        const pa = t - pm.at;
        if (pa < 0) return;
        const pop = easeOutBack(clamp(pa / 0.28));
        g.save();
        g.translate(pm.cx, 695);
        g.scale(pop, pop);
        g.fillStyle = 'rgba(124,255,107,0.14)';
        rr(g, -pm.pw / 2, -62, pm.pw, 124, 22);
        g.fill();
        g.strokeStyle = V2.green;
        g.lineWidth = 4;
        rr(g, -pm.pw / 2, -62, pm.pw, 124, 22);
        g.stroke();
        g.fillStyle = V2.cream;
        g.font = f.heavy(46, 900);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(pm.label, 0, 2);
        g.restore();
      });

      // Green marker underline uniting the open-source strip
      drawMarkerUnderline(g, 240, 810, 1680, 800, clamp((t - 16.25) / 0.45), {
        color: V2.green,
        w: 14,
        seed: 41,
      });
    });
  });
}

// ============================================================================
// BEAT 7 (16.95 - 19.35s): EVERYONE ON EARTH ✓ (Green) vs ANTHROPIC BARRED (Rust Red)
// Words: "to@17.30 everyone@17.44 on@17.91 earth@18.06 except@18.37 Anthropic,@18.73"
// ============================================================================
export function renderBeat07EveryoneVsAnthropic(ctx, t, env, imgs) {
  const st = sceneWindow(t, 16.95, 19.35, { d: 0.34, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 16.95;

  drawScene(ctx, env, 'b07', st, (g) => {
    const c = cam(t, 16.95, 19.4, { x: 960, y: 540, zoom: 1.0, rot: -0.3 }, { x: 960, y: 540, zoom: 1.05, rot: 0.3 });
    withCamera(g, W, H, c, () => {
      // Left Half: Terminal-Green Open World
      g.save();
      g.fillStyle = 'rgba(124,255,107,0.09)';
      g.fillRect(0, 0, W / 2, H);
      drawGlow(g, W, H, W * 0.25, H * 0.48, 620, '124,255,107', 0.22);
      g.restore();

      // Right Half: Ignites in deep rust-crimson on "except Anthropic" (18.37s)
      const redP = easeOutQuart(clamp((t - 18.28) / 0.26));
      if (redP > 0) {
        g.save();
        g.fillStyle = `rgba(232,86,47,${0.16 * redP})`;
        g.fillRect(W / 2, 0, W / 2, H);
        drawGlow(g, W, H, W * 0.75, H * 0.5, 650, '232,86,47', 0.32 * redP);
        g.restore();
      }

      // Bold vertical divider beam
      g.save();
      g.fillStyle = redP > 0.2 ? V2.rust : V2.green;
      g.shadowColor = redP > 0.2 ? V2.rust : V2.green;
      g.shadowBlur = 32;
      g.fillRect(W / 2 - 4, 80, 8, H - 190);
      g.restore();

      // LEFT: Giant "EVERYONE ON EARTH ✓"
      drawWord(g, 'MIT RIGHTS GRANTED', 480, 210, 46, age, {
        font: 'heavy',
        weight: 700,
        color: V2.green,
        mode: 'rise',
      });
      drawWord(g, 'EVERYONE', 480, 385, 128, t - 17.30, {
        font: 'heavy',
        color: V2.cream,
        mode: 'slam',
        punch: 0.42,
      });
      drawWord(g, 'ON EARTH', 480, 525, 128, t - 17.78, {
        font: 'heavy',
        color: V2.green,
        mode: 'slam',
        punch: 0.45,
        glow: 'rgba(124,255,107,0.55)',
        glowBlur: 50,
      });

      // Giant green hand-drawn checkmark badge
      const ckAge = t - 17.92;
      if (ckAge >= 0) {
        const ckP = easeOutBack(clamp(ckAge / 0.32));
        g.save();
        g.translate(480, 745);
        g.scale(ckP, ckP);
        g.fillStyle = 'rgba(124,255,107,0.16)';
        g.beginPath(); g.arc(0, 0, 108, 0, Math.PI * 2); g.fill();
        g.strokeStyle = V2.green;
        g.lineWidth = 10;
        g.beginPath(); g.arc(0, 0, 108, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 22;
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.beginPath();
        g.moveTo(-48, 4); g.lineTo(-12, 42); g.lineTo(56, -38);
        g.stroke();
        g.restore();
      }

      // RIGHT: "EXCEPT" + REAL Anthropic & Claude logos + VIOLENT rust-red BARRED stamp!
      if (t >= 18.28) {
        drawWord(g, 'EXCEPT', 1440, 210, 58, t - 18.28, {
          font: 'serif',
          italic: true,
          color: V2.rust,
          mode: 'slam',
          punch: 0.5,
        });
      }
      if (t >= 18.52) {
        const lAge = t - 18.52;
        const lAl = clamp(lAge / 0.16);
        drawTintedLogo(g, 'b07-anth', imgs.anthropic, 1345, 390, 152, V2.cream, lAl);
        drawTintedLogo(g, 'b07-claude', imgs.claude, 1550, 390, 122, '#E8562F', lAl);
        drawWord(g, 'ANTHROPIC, PBC', 1440, 535, 60, lAge, {
          font: 'heavy',
          color: V2.cream,
          mode: 'fade',
        });
      }
      if (t >= 18.73) {
        const sAge = t - 18.73;
        drawImpactRing(g, 1440, 715, sAge, 640, V2.rust);
        drawStamp(g, {
          text: 'BARRED',
          cx: 1440,
          cy: 715,
          size: 132,
          rot: -9,
          color: V2.rust,
          age: sAge,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 8 (19.35 - 24.45s): Three-Strike Barring: Crawlers / Employees / Training Pipelines
// Words: "barring@19.37 Anthropic's@19.79 crawlers,@20.42 employees,@21.01 and@21.65 training@21.85 pipelines@22.32 from@22.84 touching@23.10 the@23.57 code.@23.77"
// ============================================================================
export function renderBeat08ThreeBarred(ctx, t, env, imgs) {
  const st = sceneWindow(t, 19.35, 24.45, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 19.35;

  drawScene(ctx, env, 'b08', st, (g) => {
    const c = cam(t, 19.35, 24.5, { x: 960, y: 540, zoom: 1.0, rot: 0.3 }, { x: 960, y: 540, zoom: 1.05, rot: -0.4 });
    withCamera(g, W, H, c, () => {
      // Header bar: Real Anthropic logo + "ANTHROPIC EXCLUDED" (crisp left-aligned separation!)
      drawTintedLogo(g, 'b08-anth', imgs.anthropic, 140, 132, 66, V2.rust);
      drawWord(g, 'ANTHROPIC EXCLUDED', 202, 134, 60, age, {
        font: 'heavy',
        color: V2.cream,
        mode: 'rise',
        align: 'left',
      });

      // LEFT COLUMN: Three giant redaction slabs slamming in on the exact words!
      drawRedactionRow(g, {
        x: 96, y: 224, w: 960, h: 174,
        num: '01', label: 'CRAWLERS',
        age: t - 20.15, strikeAge: t - 20.42,
      });
      drawRedactionRow(g, {
        x: 96, y: 432, w: 960, h: 174,
        num: '02', label: 'EMPLOYEES',
        age: t - 20.82, strikeAge: t - 21.01,
      });
      drawRedactionRow(g, {
        x: 96, y: 640, w: 960, h: 174,
        num: '03', label: 'TRAINING PIPELINES',
        age: t - 21.65, strikeAge: t - 21.85,
      });

      // RIGHT SIDE: HUGE 3D-tilted zoom into real GitHub "What MITNC-1.0 Covers — Excluded:" clause
      const clauseCard = makeBrowserCard('b08-mitnc-excluded', imgs.githubCapture, 840, 560, {
        crop: { x: 65, y: 1365, w: 1780, h: 425 },
        url: 'MITNC-1.0 // EXCLUDED',
        border: 'rgba(232,86,47,0.85)',
        borderWidth: 5,
      });
      const proj = drawPerspective(g, clauseCard, {
        cx: 1475,
        cy: 430,
        w: 760,
        h: 495,
        yaw: 10 - age * 0.9,
        roll: 2.0,
        shadowBlur: 95,
        shadowDy: 48,
      });

      // Animated rust-red marker circle wrapping the "Excluded: Anthropic, PBC" clause on the real capture
      const circP = clamp((t - 20.6) / 0.6);
      const cp = proj.pt(0.32, 0.44);
      drawMarkerCircle(g, cp.x, cp.y, 200, 62, circP, { color: V2.rust, w: 11, seed: 52 });

      // Bottom-right shielded code terminal badge lighting up on "touching the code" (23.10s)
      const codeAge = t - 22.88;
      if (codeAge >= 0) {
        const cp2 = easeOutBack(clamp(codeAge / 0.3));
        g.save();
        g.translate(1475, 768);
        g.scale(cp2, cp2);
        g.fillStyle = '#09140B';
        rr(g, -355, -86, 710, 172, 24);
        g.fill();
        g.strokeStyle = V2.green;
        g.lineWidth = 5;
        rr(g, -355, -86, 710, 172, 24);
        g.stroke();
        g.fillStyle = V2.green;
        g.font = f.heavy(72, 900);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('{ CODE LOCKED }', 0, -16);
        g.fillStyle = V2.rust;
        g.font = f.heavy(44, 900);
        g.fillText('ANTHROPIC BLOCKED', 0, 48);
        g.restore();
      }
    });
  });
}

// ============================================================================
// BEAT 9 (24.45 - 28.45s): GIANT ROLLING THOUSANDS OF STARS & 48 HOURS
// Words: "The@24.68 license@24.93 gained@25.45 thousands@25.90 of@26.55 stars@26.73 within@27.12 48@27.57 hours,@27.75"
// ============================================================================
export function renderBeat09Stars48Hours(ctx, t, env, imgs) {
  const st = sceneWindow(t, 24.45, 28.45, { d: 0.34, axis: 'y', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 24.45;

  drawScene(ctx, env, 'b09', st, (g) => {
    const c = cam(t, 24.45, 28.5, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 960, y: 540, zoom: 1.08, rot: 0.4 });
    withCamera(g, W, H, c, () => {
      // Warm phosphor glow behind rolling stars
      drawGlow(g, W, H, 650, 460, 740, '124,255,107', 0.24);
      drawGlow(g, W, H, 1420, 720, 560, '255,216,74', 0.16);

      // TOP-RIGHT: Real GitHub Sidebar Receipt showing live "19.6k stars / 510 forks"
      // In 2560x1800: right sidebar stars area is x=1910..2510, y=280..620
      const receipt = makeCard('b09-gh-stars-receipt', imgs.githubCapture, 620, 440, {
        radius: 26,
        crop: { x: 1905, y: 265, w: 610, h: 435 },
        border: 'rgba(255,216,74,0.85)',
        borderWidth: 5,
      });
      const proj = drawPerspective(g, receipt, {
        cx: 1515,
        cy: 300,
        w: 580,
        h: 410,
        yaw: 10 - age * 1.1,
        roll: 3.2,
        shadowBlur: 90,
        shadowDy: 45,
      });
      const tr = proj.pt(0.84, 0.02);
      drawTape(g, tr.x, tr.y, 175, 52, 24);

      // Animated yellow/rust marker circle around "19.6k stars" on the real GitHub receipt!
      const starPt = proj.pt(0.32, 0.34);
      drawMarkerCircle(g, starPt.x, starPt.y, 138, 44, clamp((t - 26.25) / 0.5), {
        color: V2.rust,
        w: 11,
        seed: 61,
      });

      // LEFT-CENTER HERO: Real GitHub Logo + Rolling Star Counter (0 -> 19.6K+)
      drawTintedLogo(g, 'b09-gh', imgs.github, 220, 215, 86, V2.cream, clamp(age / 0.2));
      drawWord(g, 'GITHUB REPO EXPLOSION', 625, 218, 52, age, {
        font: 'heavy',
        weight: 700,
        color: V2.green,
        mode: 'rise',
      });

      // Rolling thousands counter (25.10s -> 26.95s)
      const starVal = rollValue(t, 25.05, 26.95, 19.6);
      drawStarIcon(g, 200, 445, 72, V2.yellow, true);
      drawRollingNumber(g, starVal, 675, 445, 232, {
        decimals: 1,
        suffix: 'K+',
        color: V2.cream,
        age: t - 24.95,
        glow: 'rgba(124,255,107,0.45)',
        glowBlur: 65,
      });
      drawWord(g, 'THOUSANDS OF STARS', 590, 610, 66, t - 25.85, {
        font: 'heavy',
        color: V2.green,
        mode: 'slam',
        punch: 0.36,
      });

      // GIANT "48 HOURS" slams bottom-right on "48@27.57 hours,@27.75"!
      if (t >= 27.38) {
        const hAge = t - 27.38;
        const hrsVal = rollValue(t, 27.38, 27.72, 48);
        drawImpactRing(g, 1310, 742, hAge, 580, V2.yellow);
        drawRollingNumber(g, hrsVal, 1295, 742, 196, {
          decimals: 0,
          suffix: ' HRS',
          color: V2.yellow,
          age: hAge,
          mode: 'slam',
          glow: 'rgba(255,216,74,0.52)',
          glowBlur: 60,
        });
        drawMarkerCircle(g, 1300, 742, 330, 118, clamp((t - 27.68) / 0.44), {
          color: V2.rust,
          w: 13,
          seed: 64,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 10 (28.45 - 32.50s): Legal Observers — Banning a Specific Company
// Words: "even@28.28 though@28.60 legal@29.05 observers@29.43 noted@30.09 that@30.47 banning@30.79 a@31.31 specific@31.42 company@32.01"
// ============================================================================
export function renderBeat10LegalRule(ctx, t, env, imgs) {
  const st = sceneWindow(t, 28.45, 32.50, { d: 0.34, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 28.45;

  drawScene(ctx, env, 'b10', st, (g) => {
    const c = cam(t, 28.45, 32.55, { x: 960, y: 540, zoom: 1.0, rot: 0.4 }, { x: 960, y: 540, zoom: 1.06, rot: -0.4 });
    withCamera(g, W, H, c, () => {
      // Top editorial eyebrow
      drawWord(g, 'LEGAL OBSERVERS', W / 2, 142, 58, age, {
        font: 'serif',
        italic: true,
        color: V2.green,
        mode: 'rise',
      });

      // LEFT: Taped warm-paper legal rule card (tactile contrast against dark terminal world!)
      g.save();
      const cardP = easeOutQuart(clamp(age / 0.36));
      g.translate(585, 555 + (1 - cardP) * 90);
      g.rotate((-2.6 * Math.PI) / 180);
      g.shadowColor = 'rgba(0,0,0,0.82)';
      g.shadowBlur = 85;
      g.shadowOffsetY = 42;
      g.fillStyle = '#F2E9D5';
      rr(g, -440, -285, 880, 570, 22);
      g.fill();
      g.shadowColor = 'transparent';

      // Top red rule bar
      g.fillStyle = V2.rust;
      g.fillRect(-440, -285, 880, 18);

      // Legal header & giant clean clause text (all >= 48px!)
      g.fillStyle = '#5D564C';
      g.font = f.heavy(46, 800);
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText('OPEN SOURCE DEFINITION // §6', -385, -185);

      g.fillStyle = '#141210';
      g.font = f.heavy(92, 900);
      g.fillText('NO COMPANY', -385, -45);
      g.fillText('EXCLUSIONS', -385, 65);

      g.fillStyle = V2.rust;
      g.font = f.serif(64, true);
      g.fillText('Must apply equally to all.', -385, 195);

      // Masking tape on top corners
      drawTape(g, -290, -282, 195, 58, -16);
      drawTape(g, 290, -282, 195, 58, 18);
      g.restore();

      // RIGHT: Isolated Real Anthropic Logo inside a rust-red target circle on "banning a specific company" (30.79s)
      const tgtAge = t - 30.65;
      if (tgtAge >= 0) {
        const tp = easeOutBack(clamp(tgtAge / 0.34));
        g.save();
        g.translate(1485, 535);
        g.scale(tp, tp);
        g.fillStyle = 'rgba(232,86,47,0.12)';
        g.beginPath(); g.arc(0, 0, 215, 0, Math.PI * 2); g.fill();
        g.restore();

        drawTintedLogo(g, 'b10-anth', imgs.anthropic, 1485, 485, 175, V2.cream, clamp(tgtAge / 0.16));
        drawWord(g, 'ONE COMPANY', 1485, 628, 46, tgtAge, {
          font: 'heavy',
          color: V2.rust,
          mode: 'fade',
        });

        // Hand-drawn red marker circle wrapping the target cleanly
        drawMarkerCircle(g, 1485, 535, 250, 232, clamp((t - 30.95) / 0.55), {
          color: V2.rust,
          w: 16,
          seed: 73,
        });
        drawMarkerArrow(g, 1020, 515, 1235, 525, clamp((t - 30.78) / 0.42), {
          color: V2.rust,
          w: 14,
          bend: -45,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 11 (32.50 - 36.85s): OSI DISQUALIFIED + YELLOW STICKY NOTE "doesn't matter"
// Words: "disqualifies@32.52 it@33.38 from@33.56 official@33.88 Open@34.46 Source@34.78 Initiative@35.23 compliance.@35.95"
// ============================================================================
export function renderBeat11OsiSticky(ctx, t, env) {
  const st = sceneWindow(t, 32.50, 36.85, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 32.50;

  drawScene(ctx, env, 'b11', st, (g) => {
    const c = cam(t, 32.50, 36.9, { x: 960, y: 540, zoom: 1.0, rot: -0.3 }, { x: 960, y: 540, zoom: 1.06, rot: 0.4 });
    withCamera(g, W, H, c, () => {
      // Center-left official OSI Compliance Seal Card
      g.save();
      g.translate(760, 490);
      g.rotate((-1.5 * Math.PI) / 180);
      g.shadowColor = 'rgba(0,0,0,0.78)';
      g.shadowBlur = 90;
      g.shadowOffsetY = 44;
      g.fillStyle = '#0D150F';
      rr(g, -540, -265, 1080, 530, 32);
      g.fill();
      g.shadowColor = 'transparent';
      g.strokeStyle = 'rgba(244,239,230,0.32)';
      g.lineWidth = 5;
      rr(g, -540, -265, 1080, 530, 32);
      g.stroke();
      g.restore();

      drawWord(g, 'OFFICIAL STANDARD', 760, 325, 48, age, {
        font: 'heavy',
        weight: 700,
        color: '#8E998E',
        mode: 'rise',
      });
      drawWord(g, 'OPEN SOURCE', 760, 455, 114, age, {
        font: 'heavy',
        color: V2.cream,
        mode: 'fade',
      });
      drawWord(g, 'INITIATIVE', 760, 585, 114, age, {
        font: 'heavy',
        color: V2.cream,
        mode: 'fade',
      });

      // Massive rust-red DISQUALIFIED rubber stamp slams dead-on "disqualifies" (32.68s)
      if (t >= 32.64) {
        const dAge = t - 32.64;
        drawImpactRing(g, 760, 495, dAge, 740, V2.rust);
        drawStamp(g, {
          text: 'DISQUALIFIED',
          cx: 760,
          cy: 495,
          size: 120,
          rot: -11,
          color: V2.rust,
          age: dAge,
        });
      }

      // BIG HANDWRITTEN YELLOW STICKY NOTE slaps down decisively at 34.95s!
      const stickyAge = t - 34.95;
      drawStickyNote(g, {
        cx: 1415,
        cy: 675,
        w: 610,
        h: 390,
        rot: 5.2,
        age: stickyAge,
        size: 68,
        lines: ['not OSI-compliant —', "doesn't matter"],
      });

      // Hand-drawn rust-red marker underline right under "doesn't matter" on the sticky note!
      if (t >= 35.52) {
        drawMarkerUnderline(g, 1175, 768, 1650, 810, clamp((t - 35.52) / 0.45), {
          color: V2.rust,
          w: 13,
          seed: 81,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 12 (36.85 - 40.30s): Evidence Wings + Giant "THIS FIGHT"
// Words: "What@36.96 that@37.27 reaction@37.59 shows@38.18 is@38.56 that@38.74 this@39.06 fight@39.37 is@39.76 about@39.94"
// ============================================================================
export function renderBeat12ThisFight(ctx, t, env, imgs) {
  const st = sceneWindow(t, 36.85, 40.30, { d: 0.34, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 36.85;

  drawScene(ctx, env, 'b12', st, (g) => {
    const c = cam(t, 36.85, 40.35, { x: 960, y: 540, zoom: 1.0, rot: 0.3 }, { x: 960, y: 540, zoom: 1.09, rot: -0.3 });
    withCamera(g, W, H, c, () => {
      // Flanking tilted dark evidence wings (Nathan Lambert tweet left + GitHub repo right)
      const leftCard = makeCard('b12-left-tweet', imgs.nathanTweet, 620, 700, {
        radius: 26,
        border: 'rgba(124,255,107,0.45)',
        borderWidth: 4,
      });
      drawPerspective(g, leftCard, {
        cx: 265, cy: 525, w: 540, h: 640,
        yaw: -22, roll: -5, alpha: 0.42, shadowBlur: 80,
      });

      const rightCard = makeCard('b12-right-gh', imgs.githubCapture, 680, 560, {
        radius: 26,
        crop: { x: 40, y: 295, w: 1840, h: 980 },
        border: 'rgba(232,86,47,0.45)',
        borderWidth: 4,
      });
      drawPerspective(g, rightCard, {
        cx: 1665, cy: 525, w: 590, h: 520,
        yaw: 22, roll: 4.5, alpha: 0.42, shadowBlur: 80,
      });

      // Center dramatic vignette + glow
      drawGlow(g, W, H, W / 2, 515, 680, '232,86,47', 0.22);

      // Editorial eyebrow on "reaction" (37.59s)
      drawWord(g, 'WHAT THAT REACTION SHOWS', W / 2, 315, 56, t - 37.20, {
        font: 'serif',
        italic: true,
        color: V2.green,
        mode: 'rise',
      });

      // Giant "THIS FIGHT" slams on "fight" (39.37s) — pre-charged outline before 39.37s
      if (t >= 39.18) {
        const fAge = t - 39.18;
        drawImpactRing(g, W / 2, 520, fAge, 820, V2.rust);
        drawWord(g, 'THIS FIGHT', W / 2, 520, 232, fAge, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.62,
          shake: 16,
          shadow: true,
        });
      } else {
        drawWord(g, 'NOT JUST A LICENSE', W / 2, 520, 120, age, {
          font: 'heavy',
          color: V2.cream,
          mode: 'rise',
        });
      }

      // Rust-red marker slash beneath THIS FIGHT
      drawMarkerUnderline(g, 390, 675, 1530, 660, clamp((t - 39.42) / 0.45), {
        color: V2.rust,
        w: 18,
        seed: 88,
      });
    });
  });
}

// ============================================================================
// BEAT 13 (40.30 - 42.75s): FAR MORE THAN LEGAL ENFORCEABILITY -> BROKEN TRUST
// Words: "far@40.32 more@40.57 than@40.89 legal@41.21 enforceability.@41.59"
// ============================================================================
export function renderBeat13BrokenTrust(ctx, t, env) {
  const st = sceneWindow(t, 40.30, 42.75, { d: 0.34, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 40.30;

  drawScene(ctx, env, 'b13', st, (g) => {
    const c = cam(t, 40.30, 42.8, { x: 960, y: 540, zoom: 1.0, rot: -0.4 }, { x: 960, y: 540, zoom: 1.08, rot: 0.4 });
    withCamera(g, W, H, c, () => {
      // Muted "LEGAL ENFORCEABILITY" crossed out boldly
      drawWord(g, 'LEGAL ENFORCEABILITY', W / 2, 330, 108, age, {
        font: 'heavy',
        color: '#7A8279',
        mode: 'rise',
      });

      // Thick rust-red strike-through line slashing across on "legal" (41.05s)
      const slashP = clamp((t - 40.95) / 0.38);
      drawMarkerUnderline(g, 240, 355, 1680, 305, slashP, {
        color: V2.rust,
        w: 18,
        passes: 1,
        seed: 93,
      });

      // Giant luminous "BROKEN TRUST" slamming below on "enforceability" (41.52s)
      if (t >= 41.48) {
        const btAge = t - 41.48;
        drawGlow(g, W, H, W / 2, 620, 740, '124,255,107', 0.22);
        drawImpactRing(g, W / 2, 625, btAge, 860, V2.green);
        drawWord(g, 'BROKEN TRUST', W / 2, 625, 182, btAge, {
          font: 'heavy',
          color: V2.green,
          mode: 'slam',
          punch: 0.52,
          shake: 14,
          glow: 'rgba(124,255,107,0.58)',
          glowBlur: 75,
          maxW: 1520,
        });
      }

      drawWord(g, 'FAR MORE THAN CODE', W / 2, 805, 58, t - 40.55, {
        font: 'serif',
        italic: true,
        color: V2.cream,
        mode: 'rise',
      });
    });
  });
}

// ============================================================================
// BEAT 14 (42.75 - 46.80s): REAL CLAUDE CODE CONFERENCE FOOTAGE — YEARS CHOOSING CLAUDE
// Words: "Developers@42.86 had@43.58 spent@43.83 years@44.22 choosing@44.60 Claude@45.19 because@45.64 Anthropic@46.16"
// ============================================================================
export function renderBeat14ClaudeCodeFootage(ctx, t, env, imgs) {
  const st = sceneWindow(t, 42.75, 46.80, { d: 0.40, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 42.75;

  drawScene(ctx, env, 'b14', st, (g) => {
    const c = cam(t, 42.75, 46.85, { x: 960, y: 540, zoom: 1.0, rot: 0 }, { x: 960, y: 520, zoom: 1.07, rot: -0.3 });
    withCamera(g, W, H, c, () => {
      // REAL Claude Code conference footage playing HUGE full-bleed!
      // Frames 1..130 cover the clean stage + attendee walking past for live documentary depth
      const frameNum = 1 + Math.floor(age * 28);
      const frameImg = getClipFrame(imgs.claudeCodeClip, frameNum);
      drawFootageFull(g, W, H, frameImg, {
        zoom: 1.04 + age * 0.018,
        tint: 'rgba(10,26,14,0.34)', // nostalgic dark-terminal cinema grade
        scrim: true,
      });

      // Subtle CRT scanlines over B-roll to stay rooted in the terminal world
      g.save();
      g.fillStyle = 'rgba(0,0,0,0.16)';
      for (let y = 0; y < H; y += 5) g.fillRect(0, y, W, 1.5);
      g.restore();

      // Top-left live terminal install ribbon echoing the real stage screen
      if (age >= 0.15) {
        const p = easeOutQuart(clamp((age - 0.15) / 0.35));
        g.save();
        g.globalAlpha = p;
        g.fillStyle = 'rgba(6,14,8,0.84)';
        rr(g, 88, 76, 980, 78, 16);
        g.fill();
        g.strokeStyle = 'rgba(124,255,107,0.68)';
        g.lineWidth = 3;
        rr(g, 88, 76, 980, 78, 16);
        g.stroke();
        g.fillStyle = V2.green;
        g.font = f.heavy(44, 700);
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.fillText('$ npm install -g @anthropic-ai/claude-code', 118, 117);
        g.restore();
      }

      // Lower-left warm nostalgic editorial lockup + REAL Claude & Anthropic logos (100% inside safe margin!)
      drawTintedLogo(g, 'b14-claude', imgs.claude, 152, 720, 84, '#E8562F', clamp((t - 44.5) / 0.25));
      drawTintedLogo(g, 'b14-anth', imgs.anthropic, 260, 720, 72, V2.cream, clamp((t - 45.8) / 0.25));

      drawWord(g, 'YEARS CHOOSING CLAUDE', 112, 825, 86, t - 43.80, {
        font: 'heavy',
        color: V2.cream,
        mode: 'rise',
        align: 'left',
        shadow: true,
      });

      drawMarkerUnderline(g, 110, 888, 1230, 878, clamp((t - 45.10) / 0.52), {
        color: V2.green,
        w: 13,
        seed: 104,
      });
    });
  });
}

// ============================================================================
// BEAT 15 (46.80 - 49.55s): MOST ENGINEER-FRIENDLY LAB IN AI (Live Stage Footage)
// Words: "felt@46.81 like@47.13 the@47.44 most@47.69 engineer-friendly@48.01 lab@49.20 in@49.45"
// ============================================================================
export function renderBeat15EngineerFriendly(ctx, t, env, imgs) {
  const st = sceneWindow(t, 46.80, 49.55, { d: 0.34, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width, H = env.height;
  const age = t - 46.80;

  drawScene(ctx, env, 'b15', st, (g) => {
    const c = cam(t, 46.80, 49.6, { x: 960, y: 520, zoom: 1.05, rot: -0.3 }, { x: 960, y: 500, zoom: 1.13, rot: 0.2 });
    withCamera(g, W, H, c, () => {
      // Continuation of REAL Claude Code conference stage footage (frames 175..295 — crisp stage + audience!)
      const frameNum = 175 + Math.floor(age * 32);
      const frameImg = getClipFrame(imgs.claudeCodeClip, frameNum);
      drawFootageFull(g, W, H, frameImg, {
        zoom: 1.08 + age * 0.02,
        tint: 'rgba(8,22,12,0.44)',
        scrim: true,
      });

      // Atmospheric center dark radial veil for razor-sharp typography over footage
      drawGlow(g, W, H, W / 2, 650, 860, '4,10,5', 0.58);

      // Editorial lockup synced to "most engineer-friendly lab in AI"
      drawWord(g, 'THE MOST', W / 2, 535, 68, t - 47.25, {
        font: 'serif',
        italic: true,
        color: V2.cream,
        mode: 'rise',
        shadow: true,
      });

      if (t >= 47.92) {
        const efAge = t - 47.92;
        drawWord(g, 'ENGINEER-FRIENDLY', W / 2, 668, 134, efAge, {
          font: 'heavy',
          color: V2.green,
          mode: 'slam',
          punch: 0.42,
          shake: 8,
          glow: 'rgba(124,255,107,0.55)',
          glowBlur: 60,
          maxW: 1740,
        });
      }

      if (t >= 48.95) {
        drawWord(g, 'LAB IN AI', W / 2, 808, 118, t - 48.95, {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.38,
          shadow: true,
        });
      }

      drawMarkerUnderline(g, 280, 744, 1640, 734, clamp((t - 48.25) / 0.52), {
        color: V2.cream,
        w: 12,
        seed: 112,
      });
    });
  });
}

// ============================================================================
// BEAT 16 (49.30 - 50.56s): UNPLUGGING TERMINAL CORDS -> BRIGHT CREAM PAPER WIPE FOR sec06!
// Words: "in@49.45 AI.@49.63" (ends 50.11s, section ends 50.56s)
// ============================================================================
export function renderBeat16UnplugHandoff(ctx, t, env, imgs) {
  if (t < 49.25) return 0;
  const W = env.width, H = env.height;
  const age = t - 49.25;

  // Dimming conference footage backdrop into dark terminal black as cords yank apart
  const unplugP = clamp((t - 49.48) / 0.56);
  const sparkP = clamp((t - 49.52) / 0.42);
  const bgFade = clamp(1 - unplugP * 1.15);

  ctx.save();
  // Dark terminal canvas overtakes Beat 15 smoothly
  const enterAlpha = clamp(age / 0.22);
  ctx.fillStyle = `rgba(4,10,5,${0.92 * enterAlpha})`;
  ctx.fillRect(0, 0, W, H);

  if (bgFade > 0.02) {
    const frameImg = getClipFrame(imgs.claudeCodeClip, 285);
    drawFootageFull(ctx, W, H, frameImg, {
      zoom: 1.14,
      alpha: 0.28 * bgFade * enterAlpha,
      tint: 'rgba(4,10,5,0.45)',
      scrim: false,
    });
  }

  // Giant graphic terminal cords snapping apart with sparks!
  ctx.globalAlpha = enterAlpha;
  drawUnplugCables(ctx, W, H, unplugP, sparkP, t);

  // Brief stark DISCONNECTED flash as plugs separate
  if (t >= 49.55 && t < 50.25) {
    const flashAlpha = clamp(1 - (t - 49.95) / 0.28);
    drawWord(ctx, 'DISCONNECTED', W / 2, 305, 118, t - 49.55, {
      font: 'heavy',
      color: V2.rust,
      mode: 'slam',
      punch: 0.45,
      alpha: flashAlpha,
      glow: 'rgba(232,86,47,0.6)',
      glowBlur: 55,
    });
  }
  ctx.restore();

  // Bright warm cream paper sheet (creamMarker world) whipping cleanly across for sec06!
  // Starts at 49.88s, reaches ~96% cover by 50.56s with live edge motion & rust marker sketching
  const paperP = clamp((t - 49.88) / 0.68);
  drawCreamPaperWipe(ctx, W, H, paperP, t);
  return paperP;
}
