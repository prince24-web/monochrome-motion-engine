// Scene 3 (25.6–45.2s): Forbes AI 50 grid (78% / 39 tiles in electric indigo), OpenAI & Anthropic badges,
//                        AI revenue velocity chart & Global multi-currency billing tags (USD, EUR, GBP, JPY)
// Scene 4 (45.2–55.12s): Structural edge scan -> Animated $100.00 single-transaction card sliding forward for sec08
import { COLORS, fontSpec } from "/shared/theme.js";
import {
  clamp,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  easeOutBack,
  prog,
} from "/shared/ease.js";
import {
  roundRectPath,
  drawCard,
  drawPill,
  drawSourceTag,
  drawStripeWordmark,
  drawAIIcon,
} from "/shared/ui.js";
import {
  hash01,
  growthCurveY,
  drawAnthropicIcon,
  drawGlobeWireframe,
  drawLegendDot,
} from "./helpers.js";

// Build deterministic 50-tile order (10 cols x 5 rows) with exactly 39 illuminated tiles (78%)
// Top-left 39 tiles (plus a curated organic distribution so OpenAI & Anthropic sit nicely)
const TILE_COUNT = 50;
const COLS = 10;
const ROWS = 5;
const OPENAI_IDX = 12;    // row 1, col 2
const ANTHROPIC_IDX = 17; // row 1, col 7

// Deterministic 39 indices illuminated in electric indigo (exact 78%)
const ILLUMINATED = new Set();
{
  // Fill 39 tiles leaving 11 scattered mostly toward the bottom-right for clean visual readability
  const unlit = new Set([9, 19, 28, 29, 36, 38, 39, 44, 46, 48, 49]);
  for (let i = 0; i < TILE_COUNT; i++) {
    if (!unlit.has(i)) ILLUMINATED.add(i);
  }
}

// Stagger order for ripple illumination across the 39 indigo tiles
const LIT_ORDER = [];
for (let i = 0; i < TILE_COUNT; i++) {
  if (ILLUMINATED.has(i)) {
    const r = Math.floor(i / COLS);
    const c = i % COLS;
    LIT_ORDER.push({ idx: i, rank: c * 0.7 + r * 1.15 + hash01(i * 3.1) * 0.4 });
  }
}
LIT_ORDER.sort((a, b) => a.rank - b.rank);
const LIT_DELAY = new Map();
LIT_ORDER.forEach((item, pos) => {
  LIT_DELAY.set(item.idx, (pos / (LIT_ORDER.length - 1)) * 1.65);
});

const CURRENCIES = [
  { code: "USD", symbol: "$", region: "United States", xOff: -245, yOff: -98, delay: 0.0 },
  { code: "EUR", symbol: "€", region: "Europe", xOff: 245, yOff: -98, delay: 0.25 },
  { code: "GBP", symbol: "£", region: "United Kingdom", xOff: -245, yOff: 98, delay: 0.5 },
  { code: "JPY", symbol: "¥", region: "Japan", xOff: 245, yOff: 98, delay: 0.75 },
];

export function renderAIGridAndHandoff(ctx, t, env, alpha = 1) {
  if (alpha <= 0.005) return;
  const { width: w, height: h } = env;

  ctx.save();
  ctx.globalAlpha = clamp(alpha);

  // Timeline phases within Scene 3 & 4
  const gridIn = prog(t, 25.8, 1.35, easeOutQuart);
  const litStart = 30.35; // "powers seventy-eight percent of the Forbes AI fifty"
  const kpiIn = prog(t, 30.7, 0.75, easeOutBack);
  const openAIIn = prog(t, 33.75, 0.65, easeOutBack);
  const anthropicIn = prog(t, 34.35, 0.65, easeOutBack);

  // Dock grid to left during AI velocity & global currency phase (35.3s – 45.2s), then expand back center (45.2s+)
  const dockLeft = prog(t, 35.3, 1.15, easeInOutCubic) * (1 - prog(t, 45.2, 1.15, easeInOutCubic));

  // Final handoff: $100.00 card slides forward out of the AI grid (52.4s – 55.12s)
  const handoffP = prog(t, 52.35, 1.65, easeOutQuart);
  const gridRecede = prog(t, 52.35, 1.25, easeInOutCubic);

  // Grid geometry: centered (large) vs left-docked (compact)
  const gridW = lerp(1280, 760, dockLeft);
  const gridH = lerp(610, 420, dockLeft);
  const gridX = lerp((w - gridW) / 2, 100, dockLeft);
  const gridY = lerp(290, 355, dockLeft);

  const gap = lerp(18, 11, dockLeft);
  const tileW = (gridW - gap * (COLS - 1)) / COLS;
  const tileH = (gridH - gap * (ROWS - 1)) / ROWS;

  // --- 1. Top Editorial Header & 78% KPI Readout ---
  ctx.save();
  ctx.globalAlpha *= gridIn * (1 - gridRecede * 0.72);

  // Eyebrow pill
  drawPill(ctx, gridX, lerp(112, 112, dockLeft), "FORBES AI 50", env, {
    dotColor: COLORS.indigo,
    fontSize: 16,
    padX: 16,
    padY: 8,
  });

  // 78% Hero KPI Counter (appears cleanly as tiles light up)
  if (kpiIn > 0.01) {
    const pctVal = Math.round(lerp(0, 78, prog(t, 30.55, 1.75, easeOutQuart)));
    const countVal = Math.round(lerp(0, 39, prog(t, 30.55, 1.75, easeOutQuart)));

    ctx.save();
    ctx.globalAlpha *= clamp(kpiIn);
    const kpiY = lerp(202, 224, dockLeft);

    ctx.font = fontSpec(800, lerp(86, 74, dockLeft), env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`${pctVal}%`, gridX, kpiY);

    const pctWidth = ctx.measureText(`${pctVal}%`).width;
    ctx.font = fontSpec(700, lerp(26, 22, dockLeft), env);
    ctx.fillStyle = COLORS.ink;
    ctx.fillText("Powered by Stripe", gridX + pctWidth + 24, kpiY - 12);

    ctx.font = fontSpec(600, lerp(17, 15, dockLeft), env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText(`${countVal} of 50 top AI companies`, gridX + pctWidth + 24, kpiY + 18);
    ctx.restore();
  }

  // Right-side legend when centered (shows indigo = Stripe vs muted = Other)
  if (dockLeft < 0.75 && kpiIn > 0.1) {
    ctx.save();
    ctx.globalAlpha *= (1 - dockLeft / 0.75) * clamp(kpiIn);
    drawLegendDot(ctx, gridX + gridW - 265, 206, COLORS.indigo, "Stripe (39)", env, 16);
    drawLegendDot(ctx, gridX + gridW - 115, 206, COLORS.borderStrong, "Other (11)", env, 16);
    ctx.restore();
  }
  ctx.restore();

  // --- 2. The 50-Tile Forbes AI 50 Grid ---
  ctx.save();
  // Slight scale-down & soften when $100 card slides forward for sec08
  if (gridRecede > 0.005) {
    const sc = lerp(1, 0.92, gridRecede);
    ctx.translate(w / 2, h / 2);
    ctx.scale(sc, sc);
    ctx.translate(-w / 2, -h / 2);
    ctx.globalAlpha *= lerp(1, 0.28, gridRecede);
  }

  // Subtle scanning highlight during "they do not need to guess which startup..." (47.5s – 51.4s)
  const scanActive = prog(t, 47.4, 0.45) * (1 - prog(t, 51.3, 0.55));
  const scanIdx = Math.floor(((t - 47.4) * 3.4) % 39);
  const allCollectP = prog(t, 51.5, 0.9, easeOutCubic);

  for (let i = 0; i < TILE_COUNT; i++) {
    const r = Math.floor(i / COLS);
    const c = i % COLS;
    const tx = gridX + c * (tileW + gap);
    const ty = gridY + r * (tileH + gap);

    // Staggered entrance of each tile
    const tileIn = prog(t, 25.8 + (c * 0.035 + r * 0.055), 0.55, easeOutBack);
    if (tileIn <= 0.01) continue;

    const isLit = ILLUMINATED.has(i);
    const litP = isLit ? prog(t, litStart + (LIT_DELAY.get(i) || 0), 0.42, easeOutCubic) : 0;

    // Gentle living pulse on lit tiles
    const shimmer = isLit ? 0.5 + 0.5 * Math.sin(t * 2.6 + c * 0.6 + r * 0.9) : 0;
    const isHero = i === OPENAI_IDX || i === ANTHROPIC_IDX;
    const isScanned = scanActive > 0.1 && isLit && LIT_ORDER[scanIdx] && LIT_ORDER[scanIdx].idx === i;

    ctx.save();
    const cx = tx + tileW / 2;
    const cy = ty + tileH / 2;
    ctx.translate(cx, cy);
    const sc = lerp(0.55, 1, clamp(tileIn)) * (isScanned ? 1.07 : 1);
    ctx.scale(sc, sc);
    ctx.translate(-cx, -cy);

    const tileFill = litP > 0.5 ? COLORS.indigo : "#FFFFFF";
    const tileBorder = isScanned
      ? COLORS.amber
      : litP > 0.5
        ? (allCollectP > 0.3 ? "#7C6FFF" : COLORS.indigoHover)
        : COLORS.border;

    drawCard(ctx, tx, ty, tileW, tileH, {
      radius: lerp(16, 11, dockLeft),
      fill: tileFill,
      border: tileBorder,
      borderWidth: isScanned ? 3 : isHero && openAIIn > 0.3 ? 2.5 : 1.5,
      elevation: litP > 0.5 ? 0.65 : 0.3,
      accentGlow: litP > 0.5,
    });

    // Subtle inner AI node glyph on each tile
    const iconR = Math.min(tileW, tileH) * 0.22;
    if (i === OPENAI_IDX && openAIIn > 0.05) {
      drawAIIcon(ctx, cx, cy, iconR * 1.15, "#FFFFFF");
    } else if (i === ANTHROPIC_IDX && anthropicIn > 0.05) {
      drawAnthropicIcon(ctx, cx, cy, iconR * 1.05, "#FFFFFF");
    } else if (litP > 0.5) {
      // Crisp subtle geometric spark dot inside lit indigo tile
      ctx.fillStyle = `rgba(255, 255, 255, ${0.28 + 0.24 * shimmer})`;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(3, iconR * 0.32), 0, Math.PI * 2);
      ctx.fill();

      if (isScanned) {
        ctx.font = fontSpec(800, lerp(24, 16, dockLeft), env);
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("?", cx, cy);
      }
    } else {
      // Unlit slate dot
      ctx.fillStyle = COLORS.borderStrong;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(2.5, iconR * 0.24), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // --- 3. OpenAI & Anthropic Hero Spotlight Badges anchored to their illuminated tiles ---
  const drawHeroBadge = (tileIdx, label, sub, iconType, animP, offsetX, offsetY) => {
    if (animP <= 0.01) return;
    const r = Math.floor(tileIdx / COLS);
    const c = tileIdx % COLS;
    const anchorX = gridX + c * (tileW + gap) + tileW / 2;
    const anchorY = gridY + r * (tileH + gap) + tileH / 2;

    const bw = lerp(226, 174, dockLeft);
    const bh = lerp(74, 56, dockLeft);
    const bx = clamp(
      anchorX + offsetX * lerp(1, 0, dockLeft) - bw / 2,
      gridX + 4,
      gridX + gridW - bw - 4
    );
    const by = anchorY + offsetY * lerp(1, 0.72, dockLeft) - bh / 2;

    ctx.save();
    ctx.globalAlpha *= clamp(animP);

    // Crisp leader line from badge to tile
    ctx.strokeStyle = COLORS.indigo;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY - tileH * 0.42);
    ctx.lineTo(bx + bw / 2, by + bh);
    ctx.stroke();

    ctx.translate(bx + bw / 2, by + bh / 2);
    ctx.scale(lerp(0.82, 1, animP), lerp(0.82, 1, animP));
    ctx.translate(-(bx + bw / 2), -(by + bh / 2));

    drawCard(ctx, bx, by, bw, bh, {
      radius: 16,
      fill: "#FFFFFF",
      border: COLORS.indigo,
      borderWidth: 2,
      elevation: 1.1,
      accentGlow: true,
    });

    const icx = bx + lerp(36, 28, dockLeft);
    const icy = by + bh / 2;
    ctx.fillStyle = COLORS.indigoSoft;
    ctx.beginPath();
    ctx.arc(icx, icy, lerp(20, 15, dockLeft), 0, Math.PI * 2);
    ctx.fill();

    if (iconType === "openai") {
      drawAIIcon(ctx, icx, icy, lerp(13, 10, dockLeft), COLORS.ink);
    } else {
      drawAnthropicIcon(ctx, icx, icy, lerp(13, 10, dockLeft), COLORS.ink);
    }

    ctx.font = fontSpec(800, lerp(22, 17, dockLeft), env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(label, icx + lerp(28, 22, dockLeft), icy - lerp(8, 6, dockLeft));

    ctx.font = fontSpec(600, lerp(12, 10, dockLeft), env);
    ctx.fillStyle = COLORS.indigo;
    ctx.fillText(sub, icx + lerp(28, 22, dockLeft), icy + lerp(12, 10, dockLeft));
    ctx.restore();
  };

  drawHeroBadge(OPENAI_IDX, "OpenAI", "STRIPE BILLING", "openai", openAIIn, -28, -112);
  drawHeroBadge(ANTHROPIC_IDX, "Anthropic", "STRIPE BILLING", "anthropic", anthropicIn, 28, -112);

  // Structural edge banner below grid when recentered (46.1s – 52.3s)
  const edgeBannerP = prog(t, 46.1, 0.75, easeOutCubic) * (1 - prog(t, 52.1, 0.65));
  if (edgeBannerP > 0.01) {
    ctx.save();
    ctx.globalAlpha *= edgeBannerP;
    const text = t > 51.5 ? "COLLECTS FEES FROM ALMOST ALL OF THEM" : "STRUCTURAL EDGE · NO NEED TO PICK WINNERS";
    drawPill(ctx, w / 2, gridY + gridH + 54, text, env, {
      align: "center",
      bg: "#FFFFFF",
      fg: COLORS.indigo,
      border: COLORS.indigoBorder,
      dotColor: t > 51.5 ? COLORS.emerald : COLORS.indigo,
      fontSize: 17,
      padX: 20,
      padY: 10,
    });
    ctx.restore();
  }

  // Fee-collection particles streaming from all 39 lit tiles toward center (51.9s – 54.0s)
  const feeStreamP = prog(t, 51.9, 1.45, easeInOutCubic);
  if (feeStreamP > 0.01 && feeStreamP < 0.99) {
    ctx.save();
    ctx.globalAlpha *= Math.sin(feeStreamP * Math.PI) * 0.9;
    for (const item of LIT_ORDER) {
      const i = item.idx;
      const r = Math.floor(i / COLS);
      const c = i % COLS;
      const sx = gridX + c * (tileW + gap) + tileW / 2;
      const sy = gridY + r * (tileH + gap) + tileH / 2;
      const px = lerp(sx, w / 2, feeStreamP);
      const py = lerp(sy, h / 2, feeStreamP);

      ctx.fillStyle = COLORS.indigo;
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore(); // end grid container

  // --- 4. Right Panel during Scene 3b & 3c: Velocity Chart (35.5–40.6s) -> Global Multi-Currency (40.6–45.4s) ---
  if (dockLeft > 0.02) {
    const px = lerp(w + 80, 920, dockLeft);
    const py = 148;
    const pw = 900;
    const ph = 778;

    const currencyMorph = prog(t, 40.55, 0.95, easeInOutCubic);
    const velAlpha = 1 - currencyMorph;
    const curAlpha = currencyMorph;

    ctx.save();
    ctx.globalAlpha *= dockLeft;

    drawCard(ctx, px, py, pw, ph, {
      radius: 26,
      fill: "#FFFFFF",
      border: curAlpha > 0.5 ? COLORS.indigoBorder : COLORS.border,
      borderWidth: 1.75,
      elevation: 1.05,
      accentGlow: curAlpha > 0.5,
    });

    // --- Panel A: AI Revenue Velocity Chart (35.5s – 41.2s) ---
    if (velAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha *= velAlpha;

      drawPill(ctx, px + 38, py + 50, "TIME TO $10M+ ARR", env, {
        dotColor: COLORS.emerald,
        bg: COLORS.emeraldSoft,
        fg: COLORS.emerald,
        border: COLORS.emeraldBorder,
        fontSize: 15,
        padX: 14,
        padY: 7,
      });

      drawPill(ctx, px + pw - 38, py + 50, "5× FASTER SCALE", env, {
        align: "right",
        bg: COLORS.indigoSoft,
        fg: COLORS.indigo,
        border: COLORS.indigoBorder,
        fontSize: 15,
        padX: 14,
        padY: 7,
      });

      // Chart plot area
      const cl = px + 68;
      const cr = px + pw - 56;
      const cb = py + ph - 98;
      const ct = py + 148;
      const cw = cr - cl;
      const ch = cb - ct;

      // Axes & horizontal milestone line ($10M+)
      ctx.strokeStyle = COLORS.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cl, ct);
      ctx.lineTo(cl, cb);
      ctx.lineTo(cr, cb);
      ctx.stroke();

      ctx.strokeStyle = "rgba(16, 185, 129, 0.25)";
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(cl, ct + ch * 0.22);
      ctx.lineTo(cr, ct + ch * 0.22);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = fontSpec(700, 14, env);
      ctx.fillStyle = COLORS.emerald;
      ctx.textAlign = "left";
      ctx.fillText("$10M–$50M+ REVENUE", cl + 12, ct + ch * 0.22 - 12);

      // X-axis labels
      ctx.font = fontSpec(600, 14, env);
      ctx.fillStyle = COLORS.slateLight;
      ctx.textAlign = "center";
      ctx.fillText("MONTH 1", cl + 30, cb + 28);
      ctx.fillText("YEAR 1", cl + cw * 0.34, cb + 28);
      ctx.fillText("YEAR 4+", cr - 30, cb + 28);

      const curveDraw = prog(t, 36.1, 2.2, easeOutQuart);

      // Traditional SaaS curve (slow slate dashed)
      ctx.save();
      ctx.strokeStyle = COLORS.bankSlate;
      ctx.lineWidth = 3.5;
      ctx.setLineDash([9, 7]);
      ctx.beginPath();
      for (let s = 0; s <= 32; s++) {
        const u = (s / 32) * curveDraw;
        const xx = cl + u * cw;
        const yy = cb - growthCurveY(u, 1.45) * ch * 0.56;
        if (s === 0) ctx.moveTo(xx, yy);
        else ctx.lineTo(xx, yy);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // AI Startups curve (steep electric indigo rocket)
      const aiMaxU = clamp(curveDraw * 1.15, 0, 1);
      ctx.save();
      ctx.strokeStyle = COLORS.indigo;
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let s = 0; s <= 32; s++) {
        const u = (s / 32) * aiMaxU;
        const xx = cl + u * cw * 0.44;
        const yy = cb - growthCurveY(u, 2.15) * ch * 0.88;
        if (s === 0) ctx.moveTo(xx, yy);
        else ctx.lineTo(xx, yy);
      }
      ctx.stroke();
      ctx.restore();

      // Endpoint labels once drawn
      if (curveDraw > 0.55) {
        const lp = clamp((curveDraw - 0.55) / 0.45);
        ctx.save();
        ctx.globalAlpha *= lp;

        // AI Startups pill at steep peak
        const aiEndX = cl + cw * 0.44;
        const aiEndY = cb - ch * 0.88;
        ctx.fillStyle = COLORS.indigo;
        ctx.beginPath();
        ctx.arc(aiEndX, aiEndY, 7, 0, Math.PI * 2);
        ctx.fill();
        drawPill(ctx, aiEndX + 16, aiEndY, "AI STARTUPS", env, {
          bg: COLORS.indigo,
          fg: "#FFFFFF",
          border: null,
          fontSize: 15,
          padX: 14,
          padY: 7,
        });

        // Traditional SaaS label
        const saasEndX = cl + cw;
        const saasEndY = cb - ch * 0.56;
        drawPill(ctx, saasEndX - 12, saasEndY - 30, "EARLIER SAAS", env, {
          align: "right",
          bg: COLORS.bgSubtle,
          fg: COLORS.slate,
          border: COLORS.borderStrong,
          fontSize: 14,
          padX: 12,
          padY: 6,
        });

        ctx.restore();
      }
      ctx.restore();
    }

    // --- Panel B: Global Multi-Currency Billing (40.55s – 45.5s) ---
    if (curAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha *= curAlpha;

      drawPill(ctx, px + 38, py + 50, "GLOBAL FROM WEEK ONE", env, {
        dotColor: COLORS.indigo,
        fontSize: 15,
        padX: 14,
        padY: 7,
      });

      drawPill(ctx, px + pw - 38, py + 50, "135+ CURRENCIES", env, {
        align: "right",
        bg: COLORS.emeraldSoft,
        fg: COLORS.emerald,
        border: COLORS.emeraldBorder,
        fontSize: 15,
        padX: 14,
        padY: 7,
      });

      const gcx = px + pw / 2;
      const gcy = py + ph * 0.50;
      const globeR = 112;

      // Connecting indigo arcs from globe to each currency tag
      for (let i = 0; i < CURRENCIES.length; i++) {
        const cur = CURRENCIES[i];
        const tagP = prog(t, 41.35 + cur.delay, 0.58, easeOutBack);
        if (tagP <= 0.01) continue;

        const tx = gcx + cur.xOff;
        const ty = gcy + cur.yOff;

        ctx.save();
        ctx.globalAlpha *= clamp(tagP);
        ctx.strokeStyle = COLORS.indigoBorder;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(gcx, gcy);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated pulse traveling along currency arc
        const pu = (t * 0.9 + i * 0.27) % 1;
        ctx.fillStyle = COLORS.indigo;
        ctx.beginPath();
        ctx.arc(lerp(gcx, tx, pu), lerp(gcy, ty, pu), 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Floating currency card tag
        const tw = 196;
        const th = 78;
        ctx.translate(tx, ty);
        ctx.scale(lerp(0.8, 1, tagP), lerp(0.8, 1, tagP));
        ctx.translate(-tx, -ty);

        drawCard(ctx, tx - tw / 2, ty - th / 2, tw, th, {
          radius: 16,
          fill: "#FFFFFF",
          border: COLORS.indigoBorder,
          borderWidth: 1.75,
          elevation: 0.75,
          accentGlow: true,
        });

        // Symbol badge
        ctx.fillStyle = COLORS.indigoSoft;
        ctx.beginPath();
        ctx.arc(tx - tw / 2 + 36, ty, 22, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = fontSpec(800, 24, env);
        ctx.fillStyle = COLORS.indigo;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(cur.symbol, tx - tw / 2 + 36, ty + 1);

        ctx.font = fontSpec(800, 24, env);
        ctx.fillStyle = COLORS.ink;
        ctx.textAlign = "left";
        ctx.fillText(cur.code, tx - tw / 2 + 68, ty - 10);

        ctx.font = fontSpec(500, 13, env);
        ctx.fillStyle = COLORS.slate;
        ctx.fillText(cur.region, tx - tw / 2 + 68, ty + 14);

        ctx.restore();
      }

      // Draw central rotating globe on top of dashed connectors
      drawGlobeWireframe(ctx, gcx, gcy, globeR, t - 40.5, COLORS.indigo);

      // Bottom footer caption inside card
      ctx.font = fontSpec(700, 18, env);
      ctx.fillStyle = COLORS.slate;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Multi-Currency Billing  ·  Instant FX", gcx, py + ph - 64);

      ctx.restore();
    }

    ctx.restore();
  }

  // --- 5. SCENE 4 HANDOFF: Single-Transaction Card ($100.00) sliding forward for sec08 ---
  if (handoffP > 0.01) {
    const cw = 820;
    const ch = 430;
    const cx = (w - cw) / 2;
    const cy = lerp(h * 0.56, (h - ch) / 2, handoffP);
    const sc = lerp(0.76, 1.0, handoffP);

    // Subtle alive breathing glint at the end of the section (t = 54.0–55.12s)
    const livePulse = 0.5 + 0.5 * Math.sin(t * 4.2);

    ctx.save();
    ctx.globalAlpha *= clamp(handoffP * 1.4);
    ctx.translate(w / 2, cy + ch / 2);
    ctx.scale(sc, sc);
    ctx.translate(-w / 2, -(cy + ch / 2));

    drawCard(ctx, cx, cy, cw, ch, {
      radius: 28,
      fill: "#FFFFFF",
      border: COLORS.indigo,
      borderWidth: 2.2,
      elevation: 1.55,
      accentGlow: true,
    });

    // Top row: Stripe wordmark + Authorized pill
    drawStripeWordmark(ctx, cx + 88, cy + 52, 34, env, COLORS.indigo);

    drawPill(ctx, cx + cw - 38, cy + 52, "LIVE TRANSACTION", env, {
      align: "right",
      bg: COLORS.emeraldSoft,
      fg: COLORS.emerald,
      border: COLORS.emeraldBorder,
      dotColor: COLORS.emerald,
      fontSize: 15,
      padX: 16,
      padY: 7,
    });

    // Subtle hairline divider
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(cx + 38, cy + 92);
    ctx.lineTo(cx + cw - 38, cy + 92);
    ctx.stroke();

    // Hero $100.00 figure (ready for sec08 fee dissection!)
    ctx.font = fontSpec(800, 112, env);
    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("$100.00", cx + cw / 2, cy + 196);

    ctx.font = fontSpec(600, 17, env);
    ctx.fillStyle = COLORS.slate;
    ctx.fillText("SINGLE CARD PAYMENT  ·  USD", cx + cw / 2, cy + 266);

    // Full-width transaction bar at bottom of card (ready to be sliced into 2.9% + 30¢ in sec08)
    const barX = cx + 52;
    const barY = cy + 318;
    const barW = cw - 104;
    const barH = 54;

    roundRectPath(ctx, barX, barY, barW, barH, 14);
    ctx.fillStyle = COLORS.indigoSoft;
    ctx.fill();
    ctx.strokeStyle = COLORS.indigoBorder;
    ctx.lineWidth = 1.75;
    ctx.stroke();

    // Animated sheen sweep across the $100 bar so final frame stays in motion
    ctx.save();
    roundRectPath(ctx, barX, barY, barW, barH, 14);
    ctx.clip();
    const sheenX = barX + (((t - 52.0) * 0.45) % 1.4 - 0.2) * barW;
    const sheenGrad = ctx.createLinearGradient(sheenX - 90, barY, sheenX + 90, barY);
    sheenGrad.addColorStop(0, "rgba(91, 75, 255, 0)");
    sheenGrad.addColorStop(0.5, "rgba(91, 75, 255, 0.22)");
    sheenGrad.addColorStop(1, "rgba(91, 75, 255, 0)");
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(barX, barY, barW, barH);
    ctx.restore();

    // Bar labels
    ctx.font = fontSpec(700, 16, env);
    ctx.fillStyle = COLORS.indigo;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("GROSS VOLUME", barX + 20, barY + barH / 2 + 1);

    ctx.textAlign = "right";
    ctx.fillStyle = COLORS.ink;
    ctx.fillText("100.0%  ·  FEE BREAKDOWN →", barX + barW - 20, barY + barH / 2 + 1);

    // Subtle pulsing indicator dot at right end of bar
    ctx.fillStyle = COLORS.indigo;
    ctx.beginPath();
    ctx.arc(barX + barW - 252, barY + barH / 2, 4 + livePulse * 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Subtle source attribution for Forbes AI 50 / Stripe Annual Letter
  const srcAlpha = prog(t, 30.0, 0.8) * (1 - gridRecede);
  drawSourceTag(ctx, w, h, "Source: Stripe 2024 Annual Letter · Forbes AI 50", env, srcAlpha);

  ctx.restore();
}
