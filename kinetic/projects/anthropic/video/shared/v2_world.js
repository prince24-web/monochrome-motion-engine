// V2 WORLD - full-bleed colour worlds, vignette, film grain, camera, whip transitions.
// Reusable across all V2 chapters (read-only for sections 2-6).
//
// EXPORTS
//   getCanvas(key,w,h)  cached offscreen canvas
//   drawWorld(ctx,W,H,tOrKind,kindOrT,opts)
//        Accepts BOTH drawWorld(ctx,W,H,t,kind,opts) AND drawWorld(ctx,W,H,worldName,t,opts).
//        Worlds: 'ink'|'inkRust', 'paper'|'creamPaper', 'creamMarker', 'cork'|'corkboard',
//                'xdark'|'xDark', 'terminal'
//   drawGlow(ctx,W,H,x,y,r,rgb,a)    extra light leak / spotlight
//   applyCamera(ctx,W,H,{x,y,zoom,rot})   call between save()/restore(); x,y = look-at point
//   withCamera(ctx,W,H,camObj,fn)         save -> applyCamera -> fn(ctx) -> restore
//   cam(t,t0,t1,from,to,ease)             interpolate two camera objects
//   sceneWindow(t,s0,s1,{d,axis,dir})     -> null | {age,off,axis,blur,vel} whip in/out state
//   drawScene(ctx,env,key,state,fn)       draws fn(ctx) with whip offset + motion-blur ghosts
import { clamp, lerp, easeOutQuart, easeInQuart, easeOutCubic, rng } from '/shared/v2_theme.js';

const CACHE = {};
export function getCanvas(key, w, h) {
  let c = CACHE[key];
  if (!c || c.width !== w || c.height !== h) {
    c = document.createElement('canvas');
    c.width = w; c.height = h;
    CACHE[key] = c;
  }
  return c;
}

function noiseTile(key, size, fn) {
  if (CACHE[key]) return CACHE[key];
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const id = g.createImageData(size, size);
  const r = rng(99173);
  for (let i = 0; i < size * size; i++) {
    const [R, G, B, A] = fn(r);
    id.data[i * 4] = R; id.data[i * 4 + 1] = G; id.data[i * 4 + 2] = B; id.data[i * 4 + 3] = A;
  }
  g.putImageData(id, 0, 0);
  CACHE[key] = c;
  return c;
}

export function drawGrain(ctx, W, H, t, amount = 0.1) {
  if (amount <= 0) return;
  const tile = noiseTile('v2grain', 256, (r) => { const v = r() * 255; return [v, v, v, 255]; });
  const fr = Math.floor(t * 14);
  const rr = rng(fr * 7919 + 13);
  const ox = Math.floor(rr() * 256), oy = Math.floor(rr() * 256);
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = amount;
  ctx.translate(-ox, -oy);
  ctx.fillStyle = ctx.createPattern(tile, 'repeat');
  ctx.fillRect(0, 0, W + 256, H + 256);
  ctx.restore();
}

export function drawVignette(ctx, W, H, strength = 0.75) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(0,0,0,${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function drawGlow(ctx, W, H, x, y, r, rgb, a) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`);
  g.addColorStop(0.45, `rgba(${rgb},${a * 0.35})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

const WORLD_ALIAS = {
  inkRust: 'ink',
  ink: 'ink',
  creamPaper: 'paper',
  paper: 'paper',
  creamMarker: 'creamMarker',
  corkboard: 'cork',
  cork: 'cork',
  xDark: 'xdark',
  xdark: 'xdark',
  terminal: 'terminal',
};

export function drawWorld(ctx, W, H, arg4 = 0, arg5 = 'ink', o = {}) {
  // Support both (ctx, W, H, t, kind, opts) and (ctx, W, H, worldName, t, opts)
  let t, rawKind;
  if (typeof arg4 === 'string') {
    rawKind = arg4;
    t = typeof arg5 === 'number' ? arg5 : 0;
  } else {
    t = typeof arg4 === 'number' ? arg4 : 0;
    rawKind = typeof arg5 === 'string' ? arg5 : 'ink';
  }
  const kind = WORLD_ALIAS[rawKind] || 'ink';

  ctx.save();
  if (kind === 'ink') {
    ctx.fillStyle = '#0B0B0D';
    ctx.fillRect(0, 0, W, H);
    const gl = o.glow ?? 0.38;
    const green = o.hue === 'green';
    const rgb = green ? '124,255,107' : '232,86,47';
    const rgb2 = green ? '20,110,40' : '138,36,16';
    const gx = (o.gx ?? 0.76) * W + Math.sin(t * 0.45) * 90;
    const gy = (o.gy ?? 0.24) * H + Math.cos(t * 0.35) * 50;
    drawGlow(ctx, W, H, gx, gy, W * 0.82, rgb, gl * 0.88 * (0.94 + 0.06 * Math.sin(t * 2.1)));
    drawGlow(ctx, W, H, W * 0.12, H * 0.98, W * 0.58, rgb2, gl * 0.82);
    // diagonal film light leak
    ctx.globalCompositeOperation = 'screen';
    const lx = ((t * 42) % (W * 2)) - W * 0.4;
    const lg = ctx.createLinearGradient(lx, 0, lx + W * 0.5, H);
    lg.addColorStop(0, `rgba(${rgb},0)`);
    lg.addColorStop(0.5, `rgba(${rgb},${0.08 * gl / 0.35})`);
    lg.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, W, H);
  } else if (kind === 'paper' || kind === 'creamMarker') {
    ctx.fillStyle = '#EFE6D2';
    ctx.fillRect(0, 0, W, H);
    const fib = noiseTile('v2fiber', 256, (r) => { const v = 200 + r() * 55; return [v, v - 8, v - 30, r() < 0.5 ? 18 : 0]; });
    ctx.fillStyle = ctx.createPattern(fib, 'repeat');
    ctx.fillRect(0, 0, W, H);
    drawGlow(ctx, W, H, W * 0.3, H * 0.2, W * 0.7, '255,250,235', 0.5);
    if (kind === 'creamMarker') {
      drawGlow(ctx, W, H, W * 0.86, H * 0.85, W * 0.55, '232,86,47', 0.14);
    }
  } else if (kind === 'cork') {
    ctx.fillStyle = '#B58555';
    ctx.fillRect(0, 0, W, H);
    const ck = noiseTile('v2cork', 256, (r) => {
      const a = r();
      if (a < 0.28) return [90, 55, 28, 90 + r() * 80];
      if (a < 0.5) return [225, 175, 120, 60 + r() * 60];
      return [0, 0, 0, 0];
    });
    ctx.fillStyle = ctx.createPattern(ck, 'repeat');
    ctx.fillRect(0, 0, W, H);
    drawGlow(ctx, W, H, W * 0.5, H * 0.3, W * 0.8, '255,225,170', 0.28);
  } else if (kind === 'xdark') {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, W, H);
    drawGlow(ctx, W, H, W * 0.2, H * 0.1, W * 0.7, '29,155,240', 0.16);
    drawGlow(ctx, W, H, W * 0.9, H * 1.0, W * 0.6, '232,86,47', 0.12);
  } else if (kind === 'terminal') {
    ctx.fillStyle = '#040A05';
    ctx.fillRect(0, 0, W, H);
    drawGlow(ctx, W, H, W * 0.5, H * 0.45, W * 0.75, '124,255,107', o.glow ?? 0.16);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1.5);
  }
  ctx.restore();
  drawVignette(ctx, W, H, o.vig ?? (kind === 'paper' || kind === 'creamMarker' || kind === 'cork' ? 0.45 : 0.78));
  drawGrain(ctx, W, H, t, o.grain ?? (kind === 'ink' ? 0.13 : 0.09));
}

export function applyCamera(ctx, W, H, c) {
  const z = c.zoom ?? 1;
  ctx.translate(W / 2, H / 2);
  if (c.rot) ctx.rotate((c.rot * Math.PI) / 180);
  ctx.scale(z, z);
  ctx.translate(-(c.x ?? W / 2), -(c.y ?? H / 2));
}

export function withCamera(ctx, W, H, camObj, fn) {
  ctx.save();
  applyCamera(ctx, W, H, camObj || {});
  fn(ctx);
  ctx.restore();
}

export function cam(t, t0, t1, a, b, ease = easeOutCubic) {
  const p = ease(clamp((t - t0) / (t1 - t0)));
  return {
    x: lerp(a.x ?? 960, b.x ?? 960, p), y: lerp(a.y ?? 540, b.y ?? 540, p),
    zoom: lerp(a.zoom ?? 1, b.zoom ?? 1, p), rot: lerp(a.rot ?? 0, b.rot ?? 0, p),
  };
}

// --- whip transitions -------------------------------------------------------
export function sceneWindow(t, s0, s1, o = {}) {
  const d = o.d ?? 0.40;
  const axis = o.axis ?? 'x';
  const dir = o.dir ?? 1;
  if (t < s0 || (s1 != null && t >= s1 + d)) return null;
  const offAt = (tt) => {
    const inP = s0 <= 0 ? 1 : clamp((tt - s0) / d);
    const outP = s1 == null ? 0 : clamp((tt - s1) / d);
    return dir * (1 - easeOutQuart(inP)) - dir * easeInQuart(outP);
  };
  const dist = axis === 'y' ? 1080 : 1920;
  const off = offAt(t) * dist;
  const vel = (offAt(t) - offAt(t - 0.03)) * dist / 0.03;
  return { age: t - s0, off, axis, vel, blur: clamp(Math.abs(vel) / 7000) };
}

export function drawScene(ctx, env, key, st, fn) {
  if (!st) return;
  const W = env.width, H = env.height;
  const ox = st.axis === 'y' ? 0 : st.off;
  const oy = st.axis === 'y' ? st.off : 0;
  if (st.blur < 0.05) {
    ctx.save(); ctx.translate(ox, oy); fn(ctx); ctx.restore();
    return;
  }
  const cv = getCanvas('whip:' + key, W, H);
  const g = cv.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, W, H);
  g.save(); fn(g); g.restore();
  const n = 7;
  const spread = 30 + st.blur * 260;
  const sgn = st.vel >= 0 ? 1 : -1;
  for (let k = n; k >= 0; k--) {
    const dd = -sgn * (k / n) * spread;
    ctx.save();
    ctx.globalAlpha = k === 0 ? 1 : 0.2 + 0.1 * (1 - k / n);
    ctx.drawImage(cv, ox + (st.axis === 'y' ? 0 : dd), oy + (st.axis === 'y' ? dd : 0));
    ctx.restore();
  }
}
