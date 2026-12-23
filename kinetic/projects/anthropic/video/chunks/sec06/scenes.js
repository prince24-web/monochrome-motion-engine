// sec06/scenes.js — V2 Dekosophy Cream-Paper & Red-Marker Finale (8 tight visual beats, 22.81s)
import {
  V2,
  f,
  clamp,
  lerp,
  easeOutCubic,
  easeOutBack,
  wt,
} from '/shared/v2_theme.js';
import {
  rr,
  cam,
  withCamera,
  sceneWindow,
  drawScene,
  drawGlow,
  drawTiltedFrame,
  drawTape,
  drawPolaroid,
  drawSticky,
  drawStamp,
  drawWord,
  drawMarkerCircle,
  drawMarkerUnderline,
  drawMarkerArrow,
  drawHighlight,
} from '/shared/v2_ui.js';
import {
  drawEditorialSheet,
  drawHandoffWireExit,
  drawRealLogo,
  drawMarkerCross,
  drawMarkerStrike,
  drawPaperCard,
  drawImpactRing,
  drawEvaporateParticles,
} from './ui.js';

// ============================================================================
// BEAT 1 (0.00 - 3.92s): PUBLIC: CAPPED vs INTERNAL: UNCAPPED
// Narration: "By@0.51 capping@0.66 public@1.07 models@1.43 while@1.79 keeping@2.10 internal@2.51 research@2.98 uncapped,@3.45"
// ============================================================================
export function renderBeat1Split(ctx, t, env, imgs) {
  const st = sceneWindow(t, 0, 3.92, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width;
  const H = env.height;

  const tCap = wt(env, 'b10', 1, 0.66);
  const tPublic = wt(env, 'b10', 2, 1.07);
  const tInternal = wt(env, 'b10', 6, 2.51);
  const tUncapped = wt(env, 'b10', 8, 3.45);

  drawScene(ctx, env, 's6b1', st, (g) => {
    const c = cam(
      t,
      0,
      3.92,
      { x: 960, y: 530, zoom: 1.0, rot: 0 },
      { x: 960, y: 520, zoom: 1.045, rot: -0.35 }
    );

    withCamera(g, W, H, c, () => {
      drawEditorialSheet(g, W, H, {
        leftHeader: 'TWO-TIER ACCESS',
        rightHeader: 'Dec 18, 2026',
      });

      // Center vertical editorial divider rule
      const divP = easeOutCubic(clamp((t + 0.15) / 0.55));
      g.save();
      g.strokeStyle = 'rgba(17, 19, 24, 0.28)';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(W / 2, 130);
      g.lineTo(W / 2, lerp(130, 915, divP));
      g.stroke();
      g.restore();

      // ---------------- LEFT COLUMN: PUBLIC -> CAPPED ----------------
      const leftCx = 490;

      // Real Claude logo + PUBLIC header (already present at t=0 for bold frame 0!)
      drawRealLogo(g, 'b1-claude', imgs.claude, leftCx - 210, 208, 86);
      drawWord(g, 'PUBLIC', leftCx + 48, 208, 92, t + 0.35, {
        font: 'heavy',
        color: '#111318',
        mode: 'rise',
      });

      // Real Opus 5.6 "* Claude" MRI brain-scan frame taped below PUBLIC
      if (imgs.opusMri) {
        drawTiltedFrame(g, imgs.opusMri, {
          key: 'b1-mri',
          cx: leftCx,
          cy: 602,
          w: 625,
          h: 352,
          yaw: -7,
          roll: -1.8,
          radius: 18,
          border: 'rgba(17,19,24,0.35)',
          borderWidth: 4,
          shadowAlpha: 0.42,
          shadowBlur: 52,
          shadowDy: 26,
        });
        drawTape(g, leftCx - 215, 434, 165, 46, -22);
        drawTape(g, leftCx + 220, 444, 165, 46, 20);
      }

      // Red marker X slashing across the public Claude MRI frame on "public@1.07"
      const xP = clamp((t - (tPublic - 0.04)) / 0.50);
      drawMarkerCross(g, leftCx, 602, 250, 138, xP, {
        color: V2.rust,
        w: 22,
        seed: 14,
      });

      // Massive rust-red CAPPED stamp slamming on "capping@0.66"
      if (t >= tCap - 0.04) {
        const capAge = t - (tCap - 0.04);
        drawImpactRing(g, leftCx, 332, capAge, 360, V2.rust);
        drawStamp(g, {
          text: 'CAPPED',
          cx: leftCx,
          cy: 332,
          size: 94,
          rot: -6,
          color: V2.rust,
          age: capAge,
        });
      }

      // Bottom left handwritten annotation
      if (t >= tPublic + 0.15) {
        drawWord(g, 'paying customers blocked', leftCx, 850, 56, t - (tPublic + 0.15), {
          font: 'hand',
          color: V2.rustDeep,
          mode: 'rise',
          rot: -1.5,
        });
      }

      // ---------------- RIGHT COLUMN: INTERNAL -> UNCAPPED ----------------
      const rightCx = 1430;

      // Anthropic mark + INTERNAL header entering smoothly on "while keeping internal"
      if (t >= 1.55) {
        const iAlpha = clamp((t - 1.55) / 0.25);
        drawRealLogo(g, 'b1-anth', imgs.anthropic, rightCx - 285, 208, 76, { alpha: iAlpha });
      }
      drawWord(g, 'INTERNAL', rightCx + 62, 208, 86, t - 1.65, {
        font: 'heavy',
        color: '#111318',
        mode: 'rise',
      });

      // Taped Polaroid of Dario Amodei slapping down on "internal@2.51"
      if (imgs.dario && t >= tInternal - 0.35) {
        drawPolaroid(g, {
          img: imgs.dario,
          cx: rightCx - 165,
          cy: 495,
          w: 312,
          rot: -3.2,
          label: 'Dario Amodei',
          labelSize: 48,
          fx: 0.5,
          fy: 0.24,
          age: t - (tInternal - 0.35),
          tape: true,
        });
      }

      // Handwritten sticky note beside Dario
      if (t >= tInternal + 0.15) {
        drawSticky(g, {
          cx: rightCx + 195,
          cy: 465,
          w: 300,
          h: 220,
          rot: 4.5,
          lines: ['no limits', 'inside'],
          size: 60,
          age: t - (tInternal + 0.15),
        });
      }

      // Giant UNCAPPED editorial punch on "uncapped@3.45"
      if (t >= tUncapped - 0.08) {
        const uAge = t - (tUncapped - 0.08);
        drawHighlight(g, rightCx + 20, 792, 650, 102, clamp(uAge / 0.26), 'rgba(232,86,47,0.16)', -1);
        drawWord(g, 'UNCAPPED', rightCx + 20, 792, 112, uAge, {
          font: 'heavy',
          color: '#111318',
          mode: 'slam',
          punch: 0.42,
          shake: 6,
        });
        drawMarkerUnderline(g, rightCx - 300, 862, rightCx + 340, 854, clamp((t - tUncapped) / 0.36), {
          color: '#111318',
          w: 14,
          passes: 2,
          seed: 31,
        });
      }
    });

    // Seamless handoff from sec05's unplugged cables wiping out of frame
    drawHandoffWireExit(g, W, H, t);
  });
}

// ============================================================================
// BEAT 2 (3.92 - 6.90s): HANDED TO OPEN-WEIGHT LABS & RIVAL MODEL MAKERS
// Narration: "Anthropic@4.04 handed@4.56 open-weight@4.92 labs@5.55 and@5.80 rival@6.00 model@6.31 makers@6.62"
// ============================================================================
export function renderBeat2Rivals(ctx, t, env, imgs) {
  const st = sceneWindow(t, 3.92, 6.90, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width;
  const H = env.height;

  const tHanded = wt(env, 'b10', 10, 4.56);
  const tOpen = wt(env, 'b10', 11, 4.92);
  const tLabs = wt(env, 'b10', 12, 5.55);
  const tRival = wt(env, 'b10', 14, 6.00);
  const tMakers = wt(env, 'b10', 16, 6.62);

  drawScene(ctx, env, 's6b2', st, (g) => {
    const c = cam(
      t,
      3.92,
      6.90,
      { x: 960, y: 540, zoom: 1.0, rot: 0.3 },
      { x: 960, y: 545, zoom: 1.055, rot: -0.35 }
    );

    withCamera(g, W, H, c, () => {
      drawEditorialSheet(g, W, H, {
        leftHeader: 'THE GIFT TO RIVALS',
        rightHeader: 'Open-Weight & Frontier',
      });

      // Top-left Anthropic sender stamp (wide enough so ANTHROPIC fits with generous margin)
      drawPaperCard(g, {
        cx: 365,
        cy: 232,
        w: 515,
        h: 132,
        rot: -2.0,
        age: t - 3.96,
        tape: true,
        content: (cg) => {
          drawRealLogo(cg, 'b2-anth', imgs.anthropic, -188, 0, 66);
          cg.fillStyle = '#111318';
          cg.font = f.heavy(48, 900);
          cg.textAlign = 'left';
          cg.textBaseline = 'middle';
          cg.fillText('ANTHROPIC', -132, 3);
        },
      });

      // Sweeping hand-drawn rust-red arrow arcing from Anthropic over to all 5 rival logos
      const arrP = clamp((t - (tHanded - 0.05)) / 0.56);
      drawMarkerArrow(g, 645, 224, 1470, 276, arrP, {
        color: V2.rust,
        w: 16,
        bend: -92,
      });

      if (t >= tHanded) {
        drawWord(g, 'handed straight over', 1060, 178, 60, t - tHanded, {
          font: 'hand',
          color: V2.rust,
          mode: 'rise',
          rot: -1.6,
        });
      }

      // FIVE HUGE REAL LOGO INDEX CARDS fanned cleanly across the center stage!
      const cards = [
        {
          key: 'hf',
          img: imgs.huggingface,
          label: 'Hugging Face',
          at: tOpen - 0.04,
          cx: 266,
          cy: 562,
          rot: -3.8,
          medallion: true,
          medallionBg: '#16171C',
        },
        {
          key: 'pt',
          img: imgs.pytorch,
          label: 'PyTorch',
          at: tOpen + 0.30,
          cx: 613,
          cy: 538,
          rot: -1.6,
        },
        {
          key: 'gh',
          img: imgs.github,
          label: 'GitHub',
          at: tLabs - 0.04,
          cx: 960,
          cy: 526,
          rot: 0.4,
        },
        {
          key: 'go',
          img: imgs.google,
          label: 'Google',
          at: tRival - 0.04,
          cx: 1307,
          cy: 540,
          rot: 1.9,
        },
        {
          key: 'oa',
          img: imgs.openai,
          label: 'OpenAI',
          at: tMakers - 0.25,
          cx: 1654,
          cy: 562,
          rot: 3.6,
          scaleFix: 1.24,
        },
      ];

      for (const item of cards) {
        if (t < item.at) continue;
        drawPaperCard(g, {
          cx: item.cx,
          cy: item.cy,
          w: 328,
          h: 356,
          rot: item.rot,
          age: t - item.at,
          tape: true,
          tapeRot: -item.rot * 0.7,
          content: (cg) => {
            drawRealLogo(cg, `b2-${item.key}`, item.img, 0, -40, 144, {
              medallion: item.medallion,
              medallionBg: item.medallionBg,
              scaleFix: item.scaleFix ?? 1,
            });
            cg.fillStyle = '#111318';
            cg.font = f.heavy(44, 900);
            cg.textAlign = 'center';
            cg.textBaseline = 'middle';
            cg.fillText(item.label, 0, 114, 296);
          },
        });
      }

      // Bottom category labels with red marker circle safely inside right margin
      if (t >= tOpen + 0.1) {
        drawWord(g, 'OPEN-WEIGHT LABS', 540, 845, 54, t - (tOpen + 0.1), {
          font: 'heavy',
          color: '#111318',
          mode: 'rise',
        });
        drawMarkerUnderline(g, 240, 886, 840, 880, clamp((t - (tLabs - 0.1)) / 0.42), {
          color: '#111318',
          w: 11,
          passes: 1,
          seed: 44,
        });
      }

      if (t >= tRival - 0.05) {
        drawWord(g, 'RIVAL MODEL MAKERS', 1350, 845, 52, t - (tRival - 0.05), {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.35,
        });
        drawMarkerCircle(g, 1350, 845, 342, 54, clamp((t - (tRival + 0.12)) / 0.48), {
          color: V2.rust,
          w: 12,
          seed: 48,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 3 (6.90 - 9.20s): HUGE GLOWING RECRUITING PITCH BANNER
// Narration: "their@6.98 best@7.29 recruiting@7.54 pitch@8.12 of@8.42 the@8.57 year@8.77"
// ============================================================================
export function renderBeat3RecruitingBanner(ctx, t, env, imgs) {
  const st = sceneWindow(t, 6.90, 9.20, { d: 0.34, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width;
  const H = env.height;

  const tBest = wt(env, 'b10', 18, 7.29);
  const tRecruit = wt(env, 'b10', 19, 7.54);
  const tPitch = wt(env, 'b10', 20, 8.12);
  const tYear = wt(env, 'b10', 23, 8.77);

  drawScene(ctx, env, 's6b3', st, (g) => {
    const c = cam(
      t,
      6.90,
      9.20,
      { x: 960, y: 540, zoom: 0.99, rot: -0.4 },
      { x: 960, y: 530, zoom: 1.07, rot: 0.3 }
    );

    withCamera(g, W, H, c, () => {
      // Warm glowing halo behind the giant recruiting poster
      drawGlow(g, W, H, W / 2, 535, 860, '232,86,47', 0.24);

      // Top seal strip of all 5 REAL rival/open-weight logos perched above the banner
      const logos = [
        { k: 'hf', img: imgs.huggingface, x: 480, med: true },
        { k: 'pt', img: imgs.pytorch, x: 720 },
        { k: 'gh', img: imgs.github, x: 960 },
        { k: 'go', img: imgs.google, x: 1200 },
        { k: 'oa', img: imgs.openai, x: 1440, fix: 1.22 },
      ];
      for (const lg of logos) {
        drawRealLogo(g, `b3-${lg.k}`, lg.img, lg.x, 140, 74, {
          medallion: lg.med,
          medallionBg: '#14151A',
          scaleFix: lg.fix ?? 1,
        });
      }

      // HUGE dark-ink taped Recruiting Banner dominating 62% of the frame!
      const bw = 1600;
      const bh = 600;
      g.save();
      g.translate(W / 2, 535);
      g.rotate((-1.3 * Math.PI) / 180);

      // Deep elevation shadow
      g.shadowColor = 'rgba(17, 19, 24, 0.50)';
      g.shadowBlur = 72;
      g.shadowOffsetY = 38;
      g.fillStyle = '#111318';
      rr(g, -bw / 2, -bh / 2, bw, bh, 22);
      g.fill();

      // Inner warm rust-red hairline frame + glowing gradient rim
      g.shadowColor = 'transparent';
      const rim = g.createLinearGradient(-bw / 2, -bh / 2, bw / 2, bh / 2);
      rim.addColorStop(0, 'rgba(232,86,47,0.85)');
      rim.addColorStop(0.5, 'rgba(255,216,74,0.45)');
      rim.addColorStop(1, 'rgba(232,86,47,0.85)');
      g.strokeStyle = rim;
      g.lineWidth = 6;
      rr(g, -bw / 2 + 16, -bh / 2 + 16, bw - 32, bh - 32, 14);
      g.stroke();

      // Subtle inner spotlight inside poster
      const ig = g.createRadialGradient(0, -10, 40, 0, -10, 680);
      ig.addColorStop(0, 'rgba(232,86,47,0.22)');
      ig.addColorStop(1, 'rgba(232,86,47,0)');
      g.fillStyle = ig;
      rr(g, -bw / 2 + 16, -bh / 2 + 16, bw - 32, bh - 32, 14);
      g.fill();

      // BEST (italic serif cream)
      drawWord(g, 'THEIR BEST', 0, -172, 86, t - (tBest - 0.25), {
        font: 'serif',
        italic: true,
        color: V2.cream,
        mode: 'rise',
      });

      // RECRUITING PITCH (massive glowing rust-red slam!)
      if (t >= tRecruit - 0.1) {
        const rAge = t - (tRecruit - 0.1);
        drawImpactRing(g, 0, 8, rAge, 640, V2.rust);
        drawWord(g, 'RECRUITING PITCH', 0, 8, 152, rAge, {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.45,
          shake: 10,
          glow: 'rgba(232,86,47,0.58)',
          glowBlur: 55,
          maxW: 1470,
        });
      }

      // OF THE YEAR (slams cleanly below)
      if (t >= tPitch - 0.05) {
        drawWord(g, 'OF THE YEAR', 0, 174, 96, t - (tYear - 0.55), {
          font: 'heavy',
          color: V2.cream,
          mode: 'slam',
          punch: 0.34,
        });
        drawMarkerUnderline(g, -350, 236, 350, 228, clamp((t - (tYear - 0.18)) / 0.36), {
          color: V2.yellow,
          w: 12,
          passes: 2,
          seed: 57,
        });
      }

      // Masking tape strips pinning all 4 corners of the banner onto the cream paper
      drawTape(g, -bw / 2 + 44, -bh / 2 + 14, 190, 54, -36);
      drawTape(g, bw / 2 - 44, -bh / 2 + 14, 190, 54, 34);
      drawTape(g, -bw / 2 + 44, bh / 2 - 14, 190, 54, 32);
      drawTape(g, bw / 2 - 44, bh / 2 - 14, 190, 54, -34);
      g.restore();

      // Yellow sticky note slapping onto bottom-right corner on "pitch@8.12"
      if (t >= tPitch) {
        drawSticky(g, {
          cx: 1620,
          cy: 790,
          w: 330,
          h: 205,
          rot: -6.5,
          lines: ['free', 'marketing!'],
          size: 62,
          age: t - tPitch,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 4 (9.20 - 12.22s): REAL 2017 arXiv "Attention Is All You Need" PAPER CALLBACK
// Narration: "When@9.28 a@9.54 company@9.63 built@10.04 on@10.35 decades@10.50 of@10.91 open@11.06 scientific@11.31 papers@11.89"
// ============================================================================
export function renderBeat4ArxivPaper(ctx, t, env, imgs) {
  const st = sceneWindow(t, 9.20, 12.22, { d: 0.36, axis: 'x', dir: -1 });
  if (!st) return;
  const W = env.width;
  const H = env.height;

  const tBuilt = wt(env, 'b10', 28, 10.04);
  const tOpen = wt(env, 'b10', 32, 11.06);
  const tPapers = wt(env, 'b10', 34, 11.89);

  drawScene(ctx, env, 's6b4', st, (g) => {
    const c = cam(
      t,
      9.20,
      12.22,
      { x: 960, y: 540, zoom: 1.0, rot: -0.3 },
      { x: 960, y: 525, zoom: 1.04, rot: 0.2 }
    );

    withCamera(g, W, H, c, () => {
      drawEditorialSheet(g, W, H, {
        leftHeader: 'ARXIV:1706.03762',
        rightHeader: 'June 12, 2017',
      });

      // HUGE REAL 2017 arXiv "Attention Is All You Need" capture taped prominently onto the cream sheet!
      // Cropped cleanly to { x: 0, y: 0, w: 2020, h: 1120 } so header + title + Vaswani authors + abstract fill 60% of frame!
      let paperFrame = null;
      if (imgs.arxivPaper) {
        paperFrame = drawTiltedFrame(g, imgs.arxivPaper, {
          key: 'b4-arxiv',
          cx: 685,
          cy: 525,
          w: 1130,
          h: 632,
          yaw: -6.0,
          roll: -1.5,
          radius: 16,
          crop: { x: 0, y: 0, w: 2020, h: 1120 },
          border: 'rgba(17,19,24,0.28)',
          borderWidth: 4,
          shadowAlpha: 0.42,
          shadowBlur: 64,
          shadowDy: 34,
        });

        // Masking tape strips holding the arXiv paper onto the cream desk
        const tl = paperFrame.pt(0.06, 0.02);
        const tr = paperFrame.pt(0.94, 0.02);
        drawTape(g, tl.x, tl.y, 185, 50, -26);
        drawTape(g, tr.x, tr.y, 185, 50, 22);

        // Animated highlighter + bold hand-drawn marker circle centered dead-on "Attention Is All You Need"
        const titlePt = paperFrame.pt(0.16, 0.22);
        const hlP = clamp((t - (tBuilt + 0.25)) / 0.48);
        drawHighlight(g, titlePt.x + 115, titlePt.y + 4, 415, 54, hlP, 'rgba(255,216,74,0.46)', -1.5);

        const circP = clamp((t - (tOpen - 0.16)) / 0.56);
        drawMarkerCircle(g, titlePt.x + 115, titlePt.y + 4, 240, 48, circP, {
          color: V2.rust,
          w: 13,
          seed: 64,
        });
      }

      // RIGHT MARGIN: Editorial typography + handwritten "built on open papers" + arrow pointing to title!
      const rx = 1525;

      drawWord(g, '2017', rx, 250, 134, t - 9.35, {
        font: 'heavy',
        color: V2.rust,
        mode: 'slam',
        punch: 0.36,
      });

      drawWord(g, 'OPEN', rx, 382, 86, t - (tBuilt - 0.08), {
        font: 'serif',
        italic: true,
        color: '#111318',
        mode: 'rise',
      });
      drawWord(g, 'SCIENCE', rx, 476, 80, t - (tOpen - 0.25), {
        font: 'heavy',
        color: '#111318',
        mode: 'rise',
      });

      // Handwritten annotation + marker arrow pointing smoothly to the circled paper title!
      if (t >= tBuilt) {
        drawWord(g, 'built on', rx, 622, 64, t - tBuilt, {
          font: 'hand',
          color: V2.rust,
          mode: 'rise',
          rot: -2.2,
        });
        drawWord(g, 'open papers', rx, 692, 66, t - (tBuilt + 0.18), {
          font: 'hand',
          color: V2.rust,
          mode: 'rise',
          rot: -1.8,
        });
        drawMarkerUnderline(g, rx - 175, 736, rx + 175, 728, clamp((t - (tPapers - 0.28)) / 0.42), {
          color: V2.rust,
          w: 11,
          passes: 2,
          seed: 68,
        });
      }

      // Clean marker arrow curving neatly from right note to right edge of the circled title
      drawMarkerArrow(g, rx - 180, 625, 685, 365, clamp((t - (tOpen - 0.05)) / 0.50), {
        color: V2.rust,
        w: 12,
        bend: 85,
      });

      // Small real Google badge taped bottom-right ("shared freely")
      if (t >= tOpen + 0.15) {
        drawPaperCard(g, {
          cx: rx,
          cy: 830,
          w: 336,
          h: 94,
          rot: 2.0,
          age: t - (tOpen + 0.15),
          tape: false,
          content: (cg) => {
            drawRealLogo(cg, 'b4-google', imgs.google, -112, 0, 50);
            cg.fillStyle = '#111318';
            cg.font = f.hand(46);
            cg.textAlign = 'left';
            cg.textBaseline = 'middle';
            cg.fillText('shared freely', -70, 2);
          },
        });
      }
    });
  });
}

// ============================================================================
// BEAT 5 (12.22 - 14.62s): RED MARKER GATE SLAM — "WHO IS ALLOWED?"
// Narration: "starts@12.25 deciding@12.61 who@13.08 is@13.28 allowed@13.42 to@13.84 do@13.98 research,@14.13"
// ============================================================================
export function renderBeat5Gatekeeper(ctx, t, env, imgs) {
  const st = sceneWindow(t, 12.22, 14.62, { d: 0.30, axis: 'y', dir: -1 });
  if (!st) return;
  const W = env.width;
  const H = env.height;

  const tWho = wt(env, 'b10', 37, 13.08);
  const tAllowed = wt(env, 'b10', 39, 13.42);
  const tResearch = wt(env, 'b10', 42, 14.13);

  drawScene(ctx, env, 's6b5', st, (g) => {
    const c = cam(
      t,
      12.22,
      14.62,
      { x: 960, y: 540, zoom: 1.0, rot: 0.4 },
      { x: 960, y: 530, zoom: 1.08, rot: -0.3 }
    );

    withCamera(g, W, H, c, () => {
      // Ghosted arXiv paper zoomed behind the red gate bars so the irony lands physically!
      if (imgs.arxivPaper) {
        drawTiltedFrame(g, imgs.arxivPaper, {
          key: 'b5-arxiv-bg',
          cx: 960,
          cy: 540,
          w: 1520,
          h: 840,
          yaw: 4,
          roll: 1.5,
          radius: 16,
          crop: { x: 0, y: 0, w: 2020, h: 1120 },
          alpha: 0.22,
          shadow: false,
        });
      }

      // Dramatic vertical rust-red marker GATE BARS slamming inward on left & right!
      const gateP = easeOutCubic(clamp((t - 12.28) / 0.42));
      const barY1 = 110;
      const barY2 = lerp(110, 915, gateP);
      drawMarkerStrike(g, 225, barY1, 215, barY2, gateP, { color: V2.rust, w: 24, passes: 1, seed: 71 });
      drawMarkerStrike(g, W - 225, barY1, W - 215, barY2, gateP, { color: V2.rust, w: 24, passes: 1, seed: 73 });

      // Top center real Anthropic logo + "DECIDING" eyebrow
      drawRealLogo(g, 'b5-anth', imgs.anthropic, W / 2 - 225, 198, 86);
      drawWord(g, 'DECIDING', W / 2 + 58, 198, 84, t - 12.40, {
        font: 'serif',
        italic: true,
        color: '#111318',
        mode: 'rise',
      });

      // Giant "WHO IS" slamming on "who@13.08"
      drawWord(g, 'WHO IS', W / 2, 392, 168, t - (tWho - 0.14), {
        font: 'heavy',
        color: '#111318',
        mode: 'slam',
        punch: 0.48,
        shake: 8,
      });

      // Colossal rust-red "ALLOWED?" slamming on "allowed@13.42"
      if (t >= tAllowed - 0.08) {
        const aAge = t - (tAllowed - 0.08);
        drawImpactRing(g, W / 2, 588, aAge, 680, V2.rust);
        drawWord(g, 'ALLOWED?', W / 2, 588, 214, aAge, {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.56,
          shake: 14,
          maxW: 1380,
        });
      }

      // Handwritten "to do research" underlined in red + angled GATEKEPT rubber stamp!
      if (t >= tResearch - 0.35) {
        drawWord(g, 'to do research', 690, 795, 76, t - (tResearch - 0.35), {
          font: 'hand',
          color: '#111318',
          mode: 'rise',
          rot: -1.8,
        });
        drawMarkerUnderline(g, 435, 846, 945, 838, clamp((t - (tResearch - 0.15)) / 0.38), {
          color: V2.rust,
          w: 13,
          passes: 2,
          seed: 78,
        });
      }

      if (t >= tResearch - 0.04) {
        const gAge = t - (tResearch - 0.04);
        drawImpactRing(g, 1340, 785, gAge, 340, V2.rust);
        drawStamp(g, {
          text: 'GATEKEPT',
          cx: 1340,
          cy: 785,
          size: 86,
          rot: -9,
          color: V2.rust,
          age: gAge,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 6 (14.62 - 17.18s): ICONIC BOOK-PAGE STRIKE-THROUGH — "TRUST" / "EVAPORATES QUICKLY"
// Narration: "trust@14.71 evaporates@15.02 quickly—and@15.60 in@16.29 software,@16.44"
// ============================================================================
export function renderBeat6TrustStrike(ctx, t, env) {
  const st = sceneWindow(t, 14.62, 17.18, { d: 0.30, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width;
  const H = env.height;

  const tTrust = wt(env, 'b10', 43, 14.71);
  const tEvap = wt(env, 'b10', 44, 15.02);
  const tQuick = wt(env, 'b10', 45, 15.60);

  drawScene(ctx, env, 's6b6', st, (g) => {
    const c = cam(
      t,
      14.62,
      17.18,
      { x: 960, y: 530, zoom: 0.98, rot: -0.3 },
      { x: 960, y: 520, zoom: 1.08, rot: 0.4 }
    );

    withCamera(g, W, H, c, () => {
      // Vintage editorial book-page header & folio (Dekosophy Goldfinger homage!)
      drawEditorialSheet(g, W, H, {
        leftHeader: 'THE REAL COST',
        rightHeader: 'Page 06',
      });

      // Subtle book-page printed marginal lines flanking TRUST
      g.save();
      g.strokeStyle = 'rgba(17, 19, 24, 0.14)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(210, 245);
      g.lineTo(1710, 245);
      g.moveTo(210, 610);
      g.lineTo(1710, 610);
      g.stroke();
      g.restore();

      // Strike-through progress starting right on "evaporates@15.02"
      const strikeP = clamp((t - (tEvap - 0.04)) / 0.52);
      const trustAlpha = lerp(1.0, 0.46, easeOutCubic(clamp((t - tEvap) / 0.72)));

      // Rising ink/ash flecks floating off TRUST as it evaporates
      if (t >= tEvap) {
        drawEvaporateParticles(g, W / 2, 425, 1080, t - tEvap, 91);
      }

      // MONUMENTAL 310px Instrument Serif "TRUST"
      drawWord(g, 'TRUST', W / 2, 430, 310, t - (tTrust - 0.09), {
        font: 'serif',
        italic: false,
        color: '#0B0B0D',
        mode: 'slam',
        punch: 0.34,
        alpha: trustAlpha,
      });

      // VIOLENT MULTI-PASS HAND-DRAWN RUST-RED MARKER STRIKE-THROUGH RIGHT ACROSS "TRUST"!
      drawMarkerStrike(g, 330, 445, 1590, 408, strikeP, {
        color: V2.rust,
        w: 30,
        passes: 2,
        seed: 85,
      });

      // Second fierce diagonal slash for tactile marker aggression
      const slash2P = clamp((t - (tEvap + 0.34)) / 0.30);
      drawMarkerStrike(g, 415, 488, 1510, 365, slash2P, {
        color: V2.rust,
        w: 18,
        passes: 1,
        seed: 89,
      });

      // "EVAPORATES" slamming beneath on "evaporates@15.02"
      if (t >= tEvap + 0.05) {
        drawWord(g, 'EVAPORATES', W / 2, 725, 148, t - (tEvap + 0.05), {
          font: 'heavy',
          color: V2.rust,
          mode: 'slam',
          punch: 0.42,
          shake: 8,
        });
      }

      // Handwritten "quickly" underlined twice on "quickly@15.60"
      if (t >= tQuick - 0.06) {
        drawWord(g, 'quickly.', W / 2, 858, 96, t - (tQuick - 0.06), {
          font: 'hand',
          color: '#111318',
          mode: 'rise',
          rot: -2.0,
        });
        drawMarkerUnderline(g, 770, 904, 1155, 894, clamp((t - tQuick) / 0.36), {
          color: V2.rust,
          w: 12,
          passes: 2,
          seed: 95,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 7 (17.18 - 20.15s): DEVELOPER WORKFLOW CARDS — CROSS OUT CLAUDE, CIRCLE RIVALS
// Narration: "once@17.02 developers@17.28 rewrite@17.85 their@18.27 workflows@18.57 around@19.10 a@19.46 competitor,@19.55"
// ============================================================================
export function renderBeat7WorkflowRewrite(ctx, t, env, imgs) {
  const st = sceneWindow(t, 17.18, 20.15, { d: 0.34, axis: 'x', dir: 1 });
  if (!st) return;
  const W = env.width;
  const H = env.height;

  const tRewrite = wt(env, 'b10', 50, 17.85);
  const tWorkflows = wt(env, 'b10', 52, 18.57);
  const tComp = wt(env, 'b10', 55, 19.55);

  drawScene(ctx, env, 's6b7', st, (g) => {
    const c = cam(
      t,
      17.18,
      20.15,
      { x: 960, y: 535, zoom: 1.0, rot: 0.25 },
      { x: 995, y: 535, zoom: 1.06, rot: -0.25 }
    );

    withCamera(g, W, H, c, () => {
      drawEditorialSheet(g, W, H, {
        leftHeader: 'DEVELOPER WORKFLOWS',
        rightHeader: 'Stack Migration',
      });

      // Top headline
      drawWord(g, 'REWRITING THE WORKFLOW', W / 2, 178, 72, t - 17.22, {
        font: 'heavy',
        color: '#111318',
        mode: 'rise',
      });

      // ---------------- LEFT CARD: CLAUDE WORKFLOW -> CROSSED OUT ----------------
      const leftCx = 465;
      const cardCy = 528;
      const cardW = 660;
      const cardH = 515;

      drawPaperCard(g, {
        cx: leftCx,
        cy: cardCy,
        w: cardW,
        h: cardH,
        rot: -2.2,
        age: t - 17.20,
        tape: true,
        tapeRot: 2.8,
        content: (cg) => {
          cg.fillStyle = 'rgba(17,19,24,0.45)';
          cg.font = f.heavy(44, 800);
          cg.textAlign = 'center';
          cg.textBaseline = 'middle';
          cg.fillText('OLD STACK', 0, -196);

          drawRealLogo(cg, 'b7-claude', imgs.claude, 0, -24, 192);

          cg.fillStyle = '#111318';
          cg.font = f.heavy(62, 900);
          cg.fillText('CLAUDE', 0, 126);

          cg.fillStyle = 'rgba(17,19,24,0.62)';
          cg.font = f.serif(44, true);
          cg.fillText('API · Agents · Pipelines', 0, 192);
        },
      });

      // Huge red marker X crossing out Claude on "rewrite@17.85"
      const xP = clamp((t - (tRewrite - 0.05)) / 0.54);
      drawMarkerCross(g, leftCx, cardCy - 22, 210, 138, xP, {
        color: V2.rust,
        w: 24,
        seed: 103,
      });

      // DROPPED rubber stamp slamming right over the crossed-out logo — keeps CLAUDE legible underneath!
      if (t >= tRewrite + 0.22) {
        drawStamp(g, {
          text: 'DROPPED',
          cx: leftCx,
          cy: cardCy - 22,
          size: 74,
          rot: -9,
          color: V2.rust,
          age: t - (tRewrite + 0.22),
        });
      }

      // ---------------- CENTER HAND-DRAWN REWRITE ARROW ----------------
      const arrP = clamp((t - (tWorkflows - 0.22)) / 0.48);
      drawMarkerArrow(g, 825, cardCy, 1085, cardCy, arrP, {
        color: V2.rust,
        w: 16,
        bend: -45,
      });
      if (t >= tWorkflows - 0.15) {
        drawWord(g, 'rewrite', 955, cardCy - 84, 62, t - (tWorkflows - 0.15), {
          font: 'hand',
          color: V2.rust,
          mode: 'rise',
          rot: -4,
        });
      }

      // ---------------- RIGHT CARD: RIVAL / OPEN-WEIGHT STACK -> CIRCLED ----------------
      const rightCx = 1455;
      drawPaperCard(g, {
        cx: rightCx,
        cy: cardCy,
        w: 685,
        h: cardH,
        rot: 1.9,
        age: t - 17.55,
        tape: true,
        tapeRot: -3.2,
        border: 'rgba(17,19,24,0.34)',
        borderWidth: 4,
        content: (cg) => {
          cg.fillStyle = V2.rust;
          cg.font = f.heavy(44, 900);
          cg.textAlign = 'center';
          cg.textBaseline = 'middle';
          cg.fillText('NEW STACK', 0, -196);

          // 2x2 grid of REAL rival/open-weight logos + centered GitHub bottom badge
          drawRealLogo(cg, 'b7-oa', imgs.openai, -145, -72, 124, { scaleFix: 1.22 });
          drawRealLogo(cg, 'b7-go', imgs.google, 145, -72, 114);
          drawRealLogo(cg, 'b7-hf', imgs.huggingface, -145, 76, 102, {
            medallion: true,
            medallionBg: '#14151A',
          });
          drawRealLogo(cg, 'b7-pt', imgs.pytorch, 145, 76, 114);

          // Centered GitHub open-weight badge safely inside card bounds
          drawRealLogo(cg, 'b7-gh', imgs.github, -196, 198, 46);
          cg.fillStyle = '#111318';
          cg.font = f.heavy(44, 800);
          cg.textAlign = 'left';
          cg.fillText('OPEN WEIGHTS', -154, 200);
        },
      });

      // Bold animated red marker circle wrapping the competitor stack on "competitor@19.55"
      const circP = clamp((t - (tComp - 0.34)) / 0.56);
      drawMarkerCircle(g, rightCx, cardCy, 360, 266, circP, {
        color: V2.rust,
        w: 15,
        seed: 109,
      });

      if (t >= tComp - 0.1) {
        drawWord(g, 'locked into rivals', rightCx, 876, 58, t - (tComp - 0.1), {
          font: 'hand',
          color: V2.rust,
          mode: 'rise',
          rot: -1.5,
        });
      }
    });
  });
}

// ============================================================================
// BEAT 8 (20.15 - 22.814s): ICONIC RESOLVED CLOSING SHEET
// Narration: "they@20.25 rarely@20.50 come@20.86 back.@21.11" -> clean iconic resolve hold
// ============================================================================
export function renderBeat8FinaleSheet(ctx, t, env, imgs) {
  const st = sceneWindow(t, 20.15, null, { d: 0.36, axis: 'y', dir: 1 });
  if (!st) return;
  const W = env.width;
  const H = env.height;

  const tRarely = wt(env, 'b10', 57, 20.50);
  const tBack = wt(env, 'b10', 59, 21.11);

  drawScene(ctx, env, 's6b8', st, (g) => {
    const c = cam(
      t,
      20.15,
      22.81,
      { x: 960, y: 530, zoom: 0.99, rot: 0 },
      { x: 960, y: 525, zoom: 1.03, rot: 0 }
    );

    withCamera(g, W, H, c, () => {
      drawEditorialSheet(g, W, H, {
        leftHeader: '06 · THE COST',
        rightHeader: 'December 2026',
      });

      // Subtle vertical editorial rule separating the left visual anchor & right closing statement
      g.save();
      g.strokeStyle = 'rgba(17, 19, 24, 0.20)';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(645, 175);
      g.lineTo(645, 885);
      g.stroke();
      g.restore();

      // ---------------- LEFT ANCHOR: REAL ANTHROPIC + CLAUDE + TAPED MRI CALLBACK ----------------
      const leftCx = 365;

      // Real Anthropic & Claude marks side by side
      drawRealLogo(g, 'b8-anth', imgs.anthropic, leftCx - 115, 290, 114);
      drawRealLogo(g, 'b8-claude', imgs.claude, leftCx + 115, 290, 122);

      // Animated rust-red marker circle & slash over Claude
      const markP = clamp((t - (tRarely + 0.10)) / 0.50);
      drawMarkerCircle(g, leftCx + 115, 290, 86, 86, markP, {
        color: V2.rust,
        w: 11,
        seed: 121,
      });

      // Taped tilted "* Claude" MRI brain-scan callback keepsake
      if (imgs.opusMri) {
        drawTiltedFrame(g, imgs.opusMri, {
          key: 'b8-mri',
          cx: leftCx,
          cy: 615,
          w: 465,
          h: 262,
          yaw: -6,
          roll: -2.4,
          radius: 14,
          border: 'rgba(17,19,24,0.34)',
          borderWidth: 4,
          shadowAlpha: 0.38,
          shadowBlur: 46,
          shadowDy: 24,
        });
        drawTape(g, leftCx, 486, 176, 48, -3);
      }

      // Handwritten caption beneath MRI frame
      drawWord(g, 'they rarely come back.', leftCx, 825, 56, t - (tRarely - 0.12), {
        font: 'hand',
        color: '#111318',
        mode: 'rise',
        rot: -1.6,
      });

      // ---------------- RIGHT HERO EDITORIAL MANIFESTO ----------------
      const rx = 720;

      // Line 1: "Built on open research." (clean editorial italic serif)
      drawWord(g, 'Built on open research.', rx, 286, 94, t - 20.18, {
        font: 'serif',
        italic: true,
        color: '#111318',
        align: 'left',
        mode: 'rise',
        maxW: 1090,
      });

      // Line 2: "Open for everyone." -> violently STRUCK THROUGH dead-center in animated rust-red marker!
      const strikeP = clamp((t - (tRarely + 0.12)) / 0.48);
      const openAlpha = lerp(1.0, 0.48, easeOutCubic(strikeP));
      const line2W = drawWord(g, 'Open for everyone.', rx, 456, 94, t - 20.36, {
        font: 'serif',
        italic: false,
        color: '#111318',
        align: 'left',
        mode: 'rise',
        alpha: openAlpha,
        maxW: 1090,
      });

      const strikeLen = Math.min(820, line2W || 580);
      drawMarkerStrike(g, rx - 14, 444, rx + strikeLen + 14, 434, strikeP, {
        color: V2.rust,
        w: 22,
        passes: 2,
        seed: 127,
      });

      // Handwritten red edit caret / replacement tag floating cleanly into Line 3!
      if (t >= tBack - 0.10) {
        const cAge = t - (tBack - 0.10);
        // Subtle warm highlight behind the closing punchline
        drawHighlight(g, rx + 495, 646, 1020, 120, clamp(cAge / 0.30), 'rgba(232,86,47,0.13)', -0.6);

        const line3W = drawWord(g, 'Closed for customers.', rx, 646, 94, cAge, {
          font: 'heavy',
          color: V2.rust,
          align: 'left',
          mode: 'slam',
          punch: 0.24,
          maxW: 1090,
        });

        // Bold animated red marker underline resolving the entire video!
        const ulLen = Math.min(1040, line3W || 960);
        drawMarkerUnderline(g, rx - 6, 720, rx + ulLen + 4, 710, clamp((t - (tBack + 0.14)) / 0.52), {
          color: V2.rust,
          w: 14,
          passes: 2,
          seed: 133,
        });

        // Quiet handwritten closing signature note bottom-right
        drawWord(g, '— once trust breaks, code moves on.', rx + 12, 825, 58, t - (tBack + 0.28), {
          font: 'hand',
          color: 'rgba(17,19,24,0.78)',
          align: 'left',
          mode: 'rise',
          rot: -0.8,
        });
      }
    });
  });
}
