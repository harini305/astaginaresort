// "String the lights": rope strings with bulbs, hung hook by hook across the garden. Canvas 2D.
const WIDE = [[0.43, 0.33], [0.53, 0.07], [0.645, 0.3], [0.75, 0.05], [0.86, 0.29], [0.965, 0.06], [0.9, 0.47], [0.6, 0.45]];
const TALL = [[0.05, 0.42], [0.2, 0.1], [0.36, 0.5], [0.53, 0.1], [0.7, 0.48], [0.94, 0.1], [0.9, 0.72], [0.35, 0.82]];
const K = 15;

export function lights(cv, handle, { onHang }) {
  const c = cv.getContext('2d'); let W = 0, H = 0, D = 1, hooks = [], strings = [], n = 0, raf = 0, run = false, drag = null, idle = 0, dead = false, tall = false, T = 0;
  const glow = document.createElement('canvas'); glow.width = glow.height = 96;
  { const g = glow.getContext('2d'), r = g.createRadialGradient(48, 48, 0, 48, 48, 48); r.addColorStop(0, 'rgba(255,244,214,1)'); r.addColorStop(0.1, 'rgba(255,222,160,.95)'); r.addColorStop(0.28, 'rgba(255,190,105,.3)'); r.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = r; g.fillRect(0, 0, 96, 96); }
  const at = (i) => ({ x: hooks[i][0] * W, y: hooks[i][1] * H });
  const rope = (a, b, lit) => {
    const pts = []; for (let k = 0; k <= K; k++) { const t = k / K, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t; pts.push({ x, y, ox: x, oy: y }); }
    return { pts, len: (Math.hypot(b.x - a.x, b.y - a.y) * 1.13) / K, born: lit ? -9 : T };
  };
  const loose = () => { const a = at(n), l = Math.min(W, H) * 0.2; const s = rope(a, { x: a.x + l * 0.5, y: a.y + l * 0.7 }, true); s.len = (l * 1.15) / K; s.free = true; return s; };
  const build = () => { strings = []; for (let i = 0; i < n; i++) strings.push(rope(at(i), at(i + 1), true)); if (n < 7) strings.push(loose()); for (let k = 0; k < 90; k++) step(); wake(); };
  const fit = () => { W = cv.clientWidth; H = cv.clientHeight; D = Math.min(devicePixelRatio || 1, 1.5); cv.width = W * D; cv.height = H * D; tall = innerWidth < 900; hooks = tall ? TALL : WIDE; build(); draw(); };
  function step() {
    strings.forEach((s, i) => {
      const P = s.pts, a = at(i);
      for (const p of P) { const vx = (p.x - p.ox) * 0.975, vy = (p.y - p.oy) * 0.975; p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + 0.32; }
      for (let it = 0; it < 14; it++) {
        P[0].x = a.x; P[0].y = a.y;
        if (!s.free) { const b = at(i + 1); P[K].x = b.x; P[K].y = b.y; } else if (drag) { P[K].x = drag.x; P[K].y = drag.y; }
        for (let k = 0; k < K; k++) { const p = P[k], q = P[k + 1], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, f = ((d - s.len) / d) * 0.5; if (s.free && drag && d < s.len) continue; p.x += dx * f; p.y += dy * f; q.x -= dx * f; q.y -= dy * f; }
      }
    });
  }
  function draw() {
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); c.lineWidth = 1.6; c.strokeStyle = 'rgba(20,14,24,.85)';
    for (const s of strings) { c.beginPath(); s.pts.forEach((p, k) => (k ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.stroke(); }
    for (let i = 0; i <= 7; i++) { const h = at(i); c.fillStyle = i <= n ? '#FFD79A' : 'rgba(255,215,154,.6)'; c.beginPath(); c.arc(h.x, h.y, i === n + 1 ? 5 : 3, 0, 7); c.fill(); }
    if (n < 7) { const h = at(n + 1), r = 15 + Math.sin(T * 3) * 4; c.strokeStyle = 'rgba(255,215,154,.9)'; c.lineWidth = 2; c.beginPath(); c.arc(h.x, h.y, r, 0, 7); c.stroke(); }
    c.globalCompositeOperation = 'lighter'; const z = tall ? 34 : Math.max(44, H * 0.07), st = tall ? 2 : 1;
    for (const s of strings) for (let k = 1; k < K + (s.free ? 1 : 0); k += st) {
      const on = Math.max(0, Math.min(1, (T - s.born - k * 0.055) * 5)), p = s.pts[k], f = 0.9 + 0.1 * Math.sin(T * 2 + k * 2.1);
      if (s.free) c.globalAlpha = 0.35; else c.globalAlpha = on * f;
      if (on) c.drawImage(glow, p.x - z / 2, p.y + 3 - z / 2, z, z);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (n < 7) { const e = strings[n]?.pts[K]; if (e) handle.style.transform = `translate(${e.x - 26}px,${e.y - 26}px)`; }
    handle.style.visibility = n < 7 ? 'visible' : 'hidden';
  }
  const frame = () => { raf = 0; if (!run || dead) return; T += 1 / 60; step(); draw(); if (drag) idle = 0; if (idle++ < 420) raf = requestAnimationFrame(frame); };
  const wake = () => { idle = 0; if (run && !raf && !dead) raf = requestAnimationFrame(frame); };
  const hang = (to, quiet) => {
    if (to < n) { n = to; strings.length = n; strings.push(loose()); }
    while (n < to) { const s = strings[n]; s.free = false; const b = at(n + 1); s.len = (Math.hypot(b.x - at(n).x, b.y - at(n).y) * 1.13) / K; s.born = T + 0.12 * (to - n > 1 ? n : 0); n++; if (n < 7) strings.push(loose()); }
    drag = null; wake(); if (!quiet) onHang(n);
  };
  const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const down = (e) => { drag = pos(e); handle.setPointerCapture(e.pointerId); wake(); };
  const move = (e) => {
    if (!drag) return; drag = pos(e);
    for (let i = n + 1; i <= 7; i++) { const h = at(i); if (Math.hypot(h.x - drag.x, h.y - drag.y) < (tall ? 30 : 40)) { hang(i); return; } }
  };
  const up = () => { drag = null; wake(); };
  handle.addEventListener('pointerdown', down); handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up);
  fit(); const ro = new ResizeObserver(() => { if (cv.clientWidth !== W || cv.clientHeight !== H) fit(); }); ro.observe(cv);
  return { set: (k) => hang(k, true), run(v) { run = v; if (v) wake(); }, stop() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); handle.removeEventListener('pointerdown', down); handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up); } };
}
