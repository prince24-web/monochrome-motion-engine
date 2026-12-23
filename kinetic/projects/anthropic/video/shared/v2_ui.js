// V2 UI - paper-craft + hero-media toolkit. Reusable across V2 sections (read-only for sections 2-6).
//
// WORLD & CAMERA RE-EXPORTS (for zero import friction)
//   drawWorld, drawGlow, drawGrain, drawVignette, applyCamera, withCamera, cam, sceneWindow, drawScene, getCanvas
// MEDIA / 3D
//   rr(ctx,x,y,w,h,r)                          rounded-rect path
//   coverDraw(ctx,img,x,y,w,h,fx=.5,fy=.5)     aspect-correct cover fit (focus fx,fy)
//   drawPerspective(ctx,src,{cx,cy,w,h,yaw,roll,persp,crop,shadow,alpha,shade})
//   drawTiltedFrame(ctx,src,opts)              ergonomic 3D tilted hero frame (supports radius, border, crop)
//   makeCard(key,img,w,h,{radius,fx,fy})       img cover-fitted + rounded into a cached canvas
//   makePhone(key,img,{w,h})                   dark X phone mockup canvas with screenshot on screen
//   drawPhoneFrame(ctx,key,img,opts)           builds cached phone + draws in 3D perspective, returns {pt}
//   drawTintedLogo(ctx,key,img,cx,cy,size,color)  crisp tinted real SVG logo (cached offscreen canvas)
// ANNOTATIONS (hand-made)
//   markerCirclePts / markerLinePts / markerArrowPts / drawMarker
//   drawMarkerCircle(ctx,cx,cy,rx,ry,p,opts)
//   drawMarkerUnderline(ctx,x1,y1,x2,y2,p,opts)
//   drawMarkerArrow(ctx,x1,y1,x2,y2,p,opts)
//   drawHighlight(ctx,cx,cy,w,h,p,color,rot)
//   drawTape(ctx,cx,cy,w,h,rot)
//   drawSticky(ctx,opts) / drawStickyNote(ctx,opts)
//   drawPolaroid(ctx,{img,cx,cy,w,rot,label,labelSize,fx,fy,age,tape})
//   drawStamp(ctx,{text,cx,cy,size,rot,color,age,alpha})
// TYPE & COUNTERS
//   drawWord(ctx,text,cx,cy,size,age,opts)
//   rollValue(t,t0,t1,to)
//   drawRollingNumber(ctx,value,cx,cy,size,opts)
// CHROME
//   drawChapterBar(ctx,W,H,idx,p,{dark})
import { V2, f, CHAPTERS, clamp, easeOutCubic, rng } from '/shared/v2_theme.js';
import {
  getCanvas, drawGrain, drawVignette, drawGlow, drawWorld,
  applyCamera, withCamera, cam, sceneWindow, drawScene,
} from '/shared/v2_world.js';

export {
  getCanvas, drawGrain, drawVignette, drawGlow, drawWorld,
  applyCamera, withCamera, cam, sceneWindow, drawScene,
};

export function rr(ctx, x, y, w, h, r) {
  const k = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + k, y);
  ctx.arcTo(x + w, y, x + w, y + h, k);
  ctx.arcTo(x + w, y + h, x, y + h, k);
  ctx.arcTo(x, y + h, x, y, k);
  ctx.arcTo(x, y, x + w, y, k);
  ctx.closePath();
}

const iw = (img) => img.naturalWidth || img.width;
const ih = (img) => img.naturalHeight || img.height;

export function coverDraw(ctx, img, x, y, w, h, fx = 0.5, fy = 0.5) {
  const s = Math.max(w / iw(img), h / ih(img));
  const sw = w / s, sh = h / s;
  const sx = (iw(img) - sw) * fx, sy = (ih(img) - sh) * fy;
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

export function makeCard(key, img, w, h, o = {}) {
  const c = getCanvas('card:' + key, w, h);
  const g = c.getContext('2d');
  g.clearRect(0, 0, w, h);
  g.save();
  rr(g, 0, 0, w, h, o.radius ?? 28);
  g.clip();
  g.fillStyle = o.bg ?? '#000';
  g.fillRect(0, 0, w, h);
  if (o.crop) {
    const cr = o.crop;
    g.drawImage(img, cr.x, cr.y, cr.w, cr.h, 0, 0, w, h);
  } else {
    coverDraw(g, img, 0, 0, w, h, o.fx ?? 0.5, o.fy ?? 0.5);
  }
  g.restore();
  if (o.border) {
    g.save();
    rr(g, o.borderWidth ? o.borderWidth / 2 : 1.5, o.borderWidth ? o.borderWidth / 2 : 1.5, w - (o.borderWidth ?? 3), h - (o.borderWidth ?? 3), o.radius ?? 28);
    g.strokeStyle = o.border;
    g.lineWidth = o.borderWidth ?? 3;
    g.stroke();
    g.restore();
  }
  return c;
}

export function makePhone(key, img, o = {}) {
  const w = o.w ?? 760, h = o.h ?? 1090;
  const c = getCanvas('phone:' + key, w, h);
  const g = c.getContext('2d');
  g.clearRect(0, 0, w, h);
  // outer metallic bezel
  g.fillStyle = '#33333C'; rr(g, 0, 0, w, h, 104); g.fill();
  g.fillStyle = '#141418'; rr(g, 8, 8, w - 16, h - 16, 96); g.fill();
  const m = 22;
  g.save();
  rr(g, m, m, w - 2 * m, h - 2 * m, 82); g.clip();
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  // X Post header
  g.fillStyle = '#F4F4F5'; g.font = f.heavy(50, 800); g.textBaseline = 'middle'; g.textAlign = 'left';
  g.fillText('Post', 120, 114);
  g.strokeStyle = '#F4F4F5'; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(88, 92); g.lineTo(62, 114); g.lineTo(88, 136); g.stroke();
  g.fillStyle = '#2F3336'; g.fillRect(m, 160, w - 2 * m, 2);
  const iwid = w - 2 * m;
  const ihei = iwid * ih(img) / iw(img);
  g.drawImage(img, m, 164, iwid, ihei);
  g.restore();
  // dynamic island
  g.fillStyle = '#000'; rr(g, w / 2 - 80, 40, 160, 46, 23); g.fill();
  // glass sheen
  const gl = g.createLinearGradient(0, 0, w, h);
  gl.addColorStop(0, 'rgba(255,255,255,0.11)'); gl.addColorStop(0.35, 'rgba(255,255,255,0)');
  g.fillStyle = gl; rr(g, m, m, w - 2 * m, h - 2 * m, 82); g.fill();
  return c;
}

export function drawPerspective(ctx, src, o) {
  const sw = o.sw ?? iw(src), sh = o.sh ?? ih(src);
  const cr = o.crop ?? { x: 0, y: 0, w: sw, h: sh };
  const { cx, cy, w, h } = o;
  const yaw = ((o.yaw ?? 0) * Math.PI) / 180, roll = ((o.roll ?? 0) * Math.PI) / 180;
  const P = o.persp ?? 2400, N = o.strips ?? 56;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, x3 = (u - 0.5) * w;
    const X = x3 * Math.cos(yaw), Z = x3 * Math.sin(yaw);
    const s = P / (P - Z);
    pts.push({ x: X * s, hh: (h * s) / 2, u });
  }
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(roll);
  const poly = () => {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, -pts[0].hh);
    for (let i = 1; i <= N; i++) ctx.lineTo(pts[i].x, -pts[i].hh);
    for (let i = N; i >= 0; i--) ctx.lineTo(pts[i].x, pts[i].hh);
    ctx.closePath();
  };
  if (o.shadow !== false) {
    ctx.save();
    poly();
    ctx.shadowColor = `rgba(0,0,0,${o.shadowAlpha ?? 0.85})`;
    ctx.shadowBlur = o.shadowBlur ?? 100;
    ctx.shadowOffsetY = o.shadowDy ?? 60;
    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = o.alpha ?? 1;
  for (let i = 0; i < N; i++) {
    const a = pts[i], b = pts[i + 1];
    ctx.drawImage(src, cr.x + a.u * cr.w, cr.y, (b.u - a.u) * cr.w + 0.5, cr.h, a.x, -a.hh, b.x - a.x + 0.8, a.hh * 2);
  }
  if (o.shade !== false && Math.abs(yaw) > 0.01) {
    poly();
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
    const far = 'rgba(0,0,0,0.34)', near = 'rgba(255,255,255,0.05)';
    g.addColorStop(0, yaw < 0 ? near : far);
    g.addColorStop(1, yaw < 0 ? far : near);
    ctx.fillStyle = g;
    ctx.fill();
  }
  ctx.restore();
  const pt = (u, v) => {
    const x3 = (u - 0.5) * w, X = x3 * Math.cos(yaw), Z = x3 * Math.sin(yaw);
    const s = P / (P - Z);
    const lx = X * s, ly = (v - 0.5) * h * s;
    return { x: cx + lx * Math.cos(roll) - ly * Math.sin(roll), y: cy + lx * Math.sin(roll) + ly * Math.cos(roll) };
  };
  return { pt };
}

export function drawTiltedFrame(ctx, src, o) {
  let target = src;
  let drawOpts = o;
  if (o.key && (o.radius || o.border || o.crop)) {
    target = makeCard(o.key, src, Math.round(o.cardW ?? o.w), Math.round(o.cardH ?? o.h), {
      radius: o.radius ?? 24,
      bg: o.bg ?? '#0B0B0D',
      fx: o.fx ?? 0.5,
      fy: o.fy ?? 0.5,
      crop: o.crop,
      border: o.border,
      borderWidth: o.borderWidth,
    });
    drawOpts = { ...o, crop: undefined };
  }
  return drawPerspective(ctx, target, drawOpts);
}

export function drawPhoneFrame(ctx, key, img, o = {}) {
  const phone = makePhone(key, img, { w: o.phoneW ?? 760, h: o.phoneH ?? 1090 });
  return drawPerspective(ctx, phone, {
    cx: o.cx ?? 960,
    cy: o.cy ?? 540,
    w: o.w ?? 640,
    h: o.h ?? 918,
    yaw: o.yaw ?? -10,
    roll: o.roll ?? -2.5,
    persp: o.persp ?? 2400,
    shadow: o.shadow,
    shadowAlpha: o.shadowAlpha,
    shadowBlur: o.shadowBlur,
    shadowDy: o.shadowDy,
    alpha: o.alpha,
    shade: o.shade,
  });
}

export function drawTintedLogo(ctx, key, img, cx, cy, size, color = V2.cream, alpha = 1) {
  if (!img) return;
  const s = Math.ceil(size);
  const c = getCanvas(`logo:${key}:${s}:${color}`, s, s);
  const g = c.getContext('2d');
  g.clearRect(0, 0, s, s);
  const ar = iw(img) / (ih(img) || 1);
  let dw = s, dh = s;
  if (ar > 1) dh = s / ar;
  else dw = s * ar;
  g.drawImage(img, (s - dw) / 2, (s - dh) / 2, dw, dh);
  if (color) {
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = color;
    g.fillRect(0, 0, s, s);
    g.globalCompositeOperation = 'source-over';
  }
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(c, cx - s / 2, cy - s / 2);
  ctx.restore();
}

// --- markers ---------------------------------------------------------------
export function markerCirclePts(cx, cy, rx, ry, seed = 1) {
  const r = rng(seed * 31 + 7);
  const ph = r() * 6, a0 = -2.2 + r() * 0.4, turns = 1.18;
  const pts = [];
  const n = 90;
  for (let i = 0; i <= n; i++) {
    const k = i / n, th = a0 + k * turns * Math.PI * 2;
    const grow = 1 + 0.07 * k + 0.03 * Math.sin(3 * th + ph);
    pts.push({ x: cx + Math.cos(th) * rx * grow, y: cy + Math.sin(th) * ry * grow });
  }
  return pts;
}
export function markerLinePts(x1, y1, x2, y2, seed = 1, passes = 2) {
  const r = rng(seed * 17 + 3);
  const pts = [];
  const n = 34;
  const sw = Math.max(5, Math.hypot(x2 - x1, y2 - y1) * 0.012);
  for (let p = 0; p < passes; p++) {
    const fwd = p % 2 === 0;
    const off = (p === 0 ? 0 : 1) * (10 + r() * 5);
    for (let i = 0; i <= n; i++) {
      const k = fwd ? i / n : 1 - i / n;
      pts.push({ x: x1 + (x2 - x1) * k, y: y1 + (y2 - y1) * k + off + Math.sin(k * 9 + p) * sw });
    }
  }
  return pts;
}
export function markerArrowPts(x1, y1, x2, y2, bend = 120) {
  const mx = (x1 + x2) / 2 + bend, my = (y1 + y2) / 2 - bend * 0.4;
  const pts = [];
  const n = 40;
  for (let i = 0; i <= n; i++) {
    const k = i / n, a = (1 - k) * (1 - k), b = 2 * (1 - k) * k, c = k * k;
    pts.push({ x: a * x1 + b * mx + c * x2, y: a * y1 + b * my + c * y2 });
  }
  const dx = x2 - mx, dy = y2 - my, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  const hx = 46, s = 0.5;
  pts.push({ x: x2 - ux * hx + -uy * hx * s, y: y2 - uy * hx + ux * hx * s });
  pts.push({ x: x2, y: y2 });
  pts.push({ x: x2 - ux * hx - -uy * hx * s, y: y2 - uy * hx - ux * hx * s });
  return pts;
}
export function drawMarker(ctx, pts, p, o = {}) {
  if (p <= 0 || !pts.length) return;
  const n = Math.max(1, Math.floor((pts.length - 1) * clamp(p)));
  const frac = (pts.length - 1) * clamp(p) - n;
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const w = o.w ?? 16;
  for (let pass = 0; pass < 2; pass++) {
    ctx.strokeStyle = pass === 0 ? (o.shadowColor ?? 'rgba(0,0,0,0.38)') : (o.color ?? V2.rust);
    ctx.lineWidth = pass === 0 ? w + 6 : w;
    ctx.globalAlpha = pass === 0 ? 0.6 : (o.alpha ?? 0.96);
    ctx.beginPath();
    ctx.moveTo(pts[0].x + (pass === 0 ? 3 : 0), pts[0].y + (pass === 0 ? 5 : 0));
    for (let i = 1; i <= n; i++) ctx.lineTo(pts[i].x + (pass === 0 ? 3 : 0), pts[i].y + (pass === 0 ? 5 : 0));
    if (n < pts.length - 1) {
      const a = pts[n], b = pts[n + 1];
      ctx.lineTo(a.x + (b.x - a.x) * frac + (pass === 0 ? 3 : 0), a.y + (b.y - a.y) * frac + (pass === 0 ? 5 : 0));
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function drawMarkerCircle(ctx, cx, cy, rx, ry, p, o = {}) {
  drawMarker(ctx, markerCirclePts(cx, cy, rx, ry, o.seed ?? 1), p, o);
}
export function drawMarkerUnderline(ctx, x1, y1, x2, y2, p, o = {}) {
  drawMarker(ctx, markerLinePts(x1, y1, x2, y2, o.seed ?? 1, o.passes ?? 2), p, o);
}
export function drawMarkerArrow(ctx, x1, y1, x2, y2, p, o = {}) {
  drawMarker(ctx, markerArrowPts(x1, y1, x2, y2, o.bend ?? 120), p, o);
}

export function drawHighlight(ctx, cx, cy, w, h, p, color = V2.rust, rot = 0) {
  if (p <= 0) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.fillStyle = color;
  const ww = w * easeOutCubic(clamp(p));
  ctx.beginPath();
  ctx.moveTo(-w / 2 - 10, -h / 2 + 6);
  ctx.lineTo(-w / 2 + ww + 10, -h / 2 - 4);
  ctx.lineTo(-w / 2 + ww, h / 2 + 2);
  ctx.lineTo(-w / 2 - 14, h / 2 - 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawTape(ctx, cx, cy, w = 220, h = 70, rot = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
  ctx.fillStyle = 'rgba(236,226,196,0.82)';
  ctx.beginPath();
  const z = 8, nz = Math.floor(h / z);
  ctx.moveTo(-w / 2, -h / 2);
  ctx.lineTo(w / 2, -h / 2);
  for (let i = 0; i < nz; i++) ctx.lineTo(w / 2 + (i % 2 ? 7 : -3), -h / 2 + (i + 1) * z);
  ctx.lineTo(w / 2, h / 2);
  ctx.lineTo(-w / 2, h / 2);
  for (let i = nz; i > 0; i--) ctx.lineTo(-w / 2 + (i % 2 ? -7 : 3), -h / 2 + (i - 1) * z);
  ctx.closePath();
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(-w / 2 + 14, -h / 2 + 6, w - 28, 8);
  ctx.restore();
}

export function drawSticky(ctx, o) {
  const age = o.age ?? 1;
  if (age < 0) return;
  const { cx, cy, w, h } = o;
  const k = Math.max(0, 1 - age / 0.18);
  const sc = 1 + 0.5 * k * k;
  ctx.save();
  ctx.globalAlpha = clamp(age / 0.05);
  ctx.translate(cx, cy);
  ctx.rotate(((o.rot ?? 0) * Math.PI) / 180 + k * 0.2);
  ctx.scale(sc, sc);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 24;
  const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
  g.addColorStop(0, o.color ?? V2.yellow);
  g.addColorStop(1, o.color2 ?? '#F2C418');
  ctx.fillStyle = g;
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath();
  ctx.moveTo(w / 2, h / 2 - 50); ctx.lineTo(w / 2 - 50, h / 2); ctx.lineTo(w / 2, h / 2); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = o.textColor ?? '#16120A';
  ctx.font = f.hand(o.size ?? 72);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const ls = o.lines ?? [];
  const lh = (o.size ?? 72) * 1.02;
  ls.forEach((l, i) => ctx.fillText(l, 0, (i - (ls.length - 1) / 2) * lh));
  ctx.restore();
}
export const drawStickyNote = drawSticky;

export function drawPolaroid(ctx, o) {
  const age = o.age ?? 1;
  if (age < 0) return;
  const w = o.w, h = w * 1.24;
  const k = Math.max(0, 1 - age / 0.22);
  ctx.save();
  ctx.globalAlpha = clamp(age / 0.06);
  ctx.translate(o.cx, o.cy);
  ctx.rotate(((o.rot ?? 0) * Math.PI) / 180 + k * 0.25);
  const sc = 1 + 0.45 * k * k;
  ctx.scale(sc, sc);
  ctx.shadowColor = 'rgba(0,0,0,0.72)'; ctx.shadowBlur = 70; ctx.shadowOffsetY = 40;
  ctx.fillStyle = '#F6F1E4';
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.shadowColor = 'transparent';
  const m = w * 0.06, pw = w - 2 * m;
  ctx.save();
  ctx.beginPath(); ctx.rect(-w / 2 + m, -h / 2 + m, pw, pw); ctx.clip();
  const pz = o.photoZoom ?? 1;
  const dw = pw * pz;
  coverDraw(ctx, o.img, -dw / 2, -h / 2 + m - (dw - pw) / 2, dw, dw, o.fx ?? 0.5, o.fy ?? 0.3);
  const vg = ctx.createLinearGradient(0, -h / 2 + m, 0, -h / 2 + m + pw);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = vg; ctx.fillRect(-w / 2 + m, -h / 2 + m, pw, pw);
  ctx.restore();
  if (o.label) {
    ctx.fillStyle = '#1A1712';
    ctx.font = f.hand(o.labelSize ?? 64);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(o.label, 0, h / 2 - (h - m - pw) / 2 + 4);
  }
  if (o.tape !== false) drawTape(ctx, 0, -h / 2 + 6, w * 0.42, 62, -3);
  ctx.restore();
}

const STAMPS = {};
function stampCanvas(text, size, color) {
  const key = `${text}|${size}|${color}`;
  if (STAMPS[key]) return STAMPS[key];
  const m = document.createElement('canvas');
  const g0 = m.getContext('2d');
  g0.font = f.heavy(size, 900);
  g0.letterSpacing = `${Math.round(size * 0.04)}px`;
  const tw = g0.measureText(text).width;
  const pad = size * 0.32;
  const w = Math.ceil(tw + pad * 2), h = Math.ceil(size * 1.0 + pad * 1.2);
  m.width = w; m.height = h;
  const g = m.getContext('2d');
  g.strokeStyle = color; g.fillStyle = color;
  g.lineWidth = Math.max(6, size * 0.075);
  rr(g, g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth, size * 0.1); g.stroke();
  g.lineWidth = Math.max(2, size * 0.025);
  rr(g, size * 0.12, size * 0.12, w - size * 0.24, h - size * 0.24, size * 0.06); g.stroke();
  g.font = f.heavy(size, 900);
  g.letterSpacing = `${Math.round(size * 0.04)}px`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2 + size * 0.04);
  // weathered rubber wear
  const r = rng(text.length * 131 + size);
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 240; i++) {
    g.globalAlpha = 0.32 + r() * 0.6;
    g.beginPath(); g.arc(r() * w, r() * h, 0.8 + r() * (size * 0.032), 0, Math.PI * 2); g.fill();
  }
  for (let i = 0; i < 5; i++) {
    g.globalAlpha = 0.55; g.lineWidth = 1 + r() * 2;
    g.beginPath(); const y = r() * h; g.moveTo(r() * w * 0.3, y); g.lineTo(w * (0.5 + r() * 0.5), y + (r() - 0.5) * 30); g.stroke();
  }
  STAMPS[key] = m;
  return m;
}

export function drawStamp(ctx, o) {
  const age = o.age ?? 1;
  if (age < 0) return;
  const c = stampCanvas(o.text, o.size ?? 90, o.color ?? V2.rust);
  const k = Math.max(0, 1 - age / 0.14);
  const sc = 1 + 1.2 * k * k;
  ctx.save();
  ctx.globalAlpha = clamp(age / 0.04) * (o.alpha ?? 0.96);
  ctx.translate(o.cx, o.cy);
  ctx.rotate(((o.rot ?? -6) * Math.PI) / 180);
  ctx.scale(sc, sc);
  if (age < 0.5) {
    ctx.strokeStyle = o.color ?? V2.rust;
    ctx.globalAlpha *= (1 - age / 0.5) * 0.55;
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(0, 0, c.width * (0.5 + age * 0.9), c.height * (0.5 + age * 1.2), 0, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = clamp(age / 0.04) * (o.alpha ?? 0.96);
  }
  ctx.drawImage(c, -c.width / 2, -c.height / 2);
  ctx.restore();
}

// --- type & counters --------------------------------------------------------
export function drawWord(ctx, text, cx, cy, size, age, o = {}) {
  if (age < 0) return 0;
  const font = o.font ?? 'heavy';
  const mk = (s) => (font === 'serif' ? f.serif(s, o.italic ?? true) : font === 'hand' ? f.hand(s) : f.heavy(s, o.weight ?? 900));
  ctx.save();
  ctx.font = mk(size);
  let w = ctx.measureText(text).width;
  if (o.maxW && w > o.maxW) { size *= o.maxW / w; ctx.font = mk(size); w = o.maxW; }
  const mode = o.mode ?? 'slam';
  let sc = 1, al = 1, dy = 0;
  if (mode === 'slam') { const k = Math.max(0, 1 - age / 0.16); sc = 1 + (o.punch ?? 0.85) * k * k; al = clamp(age / 0.05); }
  else if (mode === 'rise') { const p = easeOutCubic(clamp(age / 0.55)); dy = (1 - p) * size * 0.45; al = p; }
  else { al = clamp(age / 0.4); }
  const amp = o.shake ?? 0;
  const dec = Math.max(0, 1 - age / 0.6);
  const sx = Math.sin(age * 83) * amp * dec, sy = Math.cos(age * 71) * amp * dec;
  ctx.translate(cx + sx, cy + dy + sy);
  if (o.rot) ctx.rotate((o.rot * Math.PI) / 180);
  ctx.scale(sc, sc);
  ctx.globalAlpha = al * (o.alpha ?? 1);
  ctx.textAlign = o.align ?? 'center';
  ctx.textBaseline = 'middle';
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = o.glowBlur ?? 60; }
  if (o.shadow) { ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 32; ctx.shadowOffsetY = 12; }
  ctx.fillStyle = o.color ?? V2.cream;
  ctx.fillText(text, 0, 0);
  ctx.restore();
  return w * sc;
}

export function rollValue(t, t0, t1, to) {
  return to * easeOutCubic(clamp((t - t0) / (t1 - t0)));
}

export function drawRollingNumber(ctx, value, cx, cy, size, o = {}) {
  const decimals = o.decimals ?? 0;
  const numStr = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  const txt = `${o.prefix ?? ''}${numStr}${o.suffix ?? ''}`;
  return drawWord(ctx, txt, cx, cy, size, o.age ?? 1, {
    font: 'heavy',
    weight: 900,
    color: o.color ?? V2.cream,
    mode: o.mode ?? 'fade',
    rot: o.rot ?? 0,
    glow: o.glow,
    glowBlur: o.glowBlur,
    shadow: o.shadow ?? true,
    shake: o.shake ?? 0,
    maxW: o.maxW,
    alpha: o.alpha ?? 1,
  });
}

// --- chapter bar ------------------------------------------------------------
export function drawChapterBar(ctx, W, H, idx, p, o = {}) {
  const x0 = 100, x1 = W - 100, y = H - 44, gap = 10, n = CHAPTERS.length;
  const sw = (x1 - x0 - gap * (n - 1)) / n;
  const base = o.dark ? '17,19,24' : '244,239,230';
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (sw + gap);
    ctx.fillStyle = `rgba(${base},0.22)`;
    rr(ctx, x, y, sw, 7, 3.5); ctx.fill();
    if (i < idx) { ctx.fillStyle = `rgba(${base},0.9)`; rr(ctx, x, y, sw, 7, 3.5); ctx.fill(); }
    else if (i === idx) { ctx.fillStyle = V2.rust; rr(ctx, x, y, Math.max(7, sw * clamp(p)), 7, 3.5); ctx.fill(); }
  }
  ctx.font = `700 22px "Archivo", sans-serif`;
  ctx.letterSpacing = '5px';
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = `rgba(${base},0.88)`;
  ctx.fillText(`0${idx + 1}  ${CHAPTERS[idx]}`, x0, y - 18);
  ctx.restore();
}
