import gsap from 'gsap';

export const calm = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// A pointed leaf, centred on x, y
const leaf = (x, y, a, s) => {
  const c = Math.cos(a), q = Math.sin(a), h = s / 2, b = s * 0.78, f = (v) => v.toFixed(1);
  return `M${f(x - c * h)} ${f(y - q * h)}Q${f(x - q * b)} ${f(y + c * b)} ${f(x + c * h)} ${f(y + q * h)}Q${f(x + q * b)} ${f(y - c * b)} ${f(x - c * h)} ${f(y - q * h)}Z`;
};
export const leafClip = (x, y, a, s) => `path("${leaf(x, y, a, s)}")`;

// "The crest grows": a gold vine climbs across the photo, its leaves open and the photo shows through them.
function grow(el, i) {
  const w = el.clientWidth, h = el.clientHeight;
  if (!w || !h) { el.style.clipPath = ''; return; }
  const fx = i % 2, fy = (i >> 1) % 2, N = 9, big = Math.max(w, h) * 1.7, P = [];
  for (let k = 0; k < N; k++) {
    const t = (k + 0.5) / N, x = t, y = 1 - t + Math.sin(t * 9) * 0.22;
    P.push([(fx ? 1 - x : x) * w, (fy ? 1 - y : y) * h, t * 7 + (k % 2 ? 0.9 : -0.9)]);
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'vine'); svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('aria-hidden', 'true');
  let d = `M${P[0][0]} ${P[0][1]}`;
  for (let k = 1; k < N; k++) { const a = P[k - 1], b = P[k]; d += ` Q${a[0] + (b[0] - a[0]) * 0.2} ${a[1] + (b[1] - a[1]) * 0.9} ${b[0]} ${b[1]}`; }
  svg.innerHTML = `<path d="${d}" pathLength="1"/>`;
  const host = el.parentElement; host.append(svg);
  svg.style.cssText = `left:${el.offsetLeft}px;top:${el.offsetTop}px;width:${w}px;height:${h}px`;
  const o = { t: 0 };
  const draw = () => {
    el.style.clipPath = `path("${P.map((p, k) => { const t = Math.max(0, Math.min(1, (o.t - k * 0.055) / 0.56)); return leaf(p[0], p[1], p[2], t * t * t * big + Math.min(1, t * 5) * 54); }).join('')}")`;
  };
  draw();
  gsap.timeline({ onComplete: () => { el.style.clipPath = ''; svg.remove(); } })
    .to(svg.firstChild, { strokeDashoffset: 0, duration: 0.9, ease: 'power1.inOut' }, 0)
    .to(o, { t: 1, duration: 1.9, ease: 'none', onUpdate: draw }, 0.2)
    .to(svg, { opacity: 0, duration: 0.5 }, 1.1);
}

// Waits for each section to arrive, then plays its reveal once. Without scripts everything is simply visible.
export function reveals(root) {
  if (calm()) return () => {};
  const S = [...root.querySelectorAll('[data-reveal]')];
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const s = e.target; io.unobserve(s); s.removeAttribute('data-wait');
    s.querySelectorAll('[data-vine]').forEach((el, k) => setTimeout(() => grow(el, S.indexOf(s) + k), k * 110));
  }), { threshold: 0.22 });
  S.forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.5) return;
    s.setAttribute('data-wait', '');
    s.querySelectorAll('[data-vine]').forEach((el) => { el.style.clipPath = 'inset(50%)'; });
    io.observe(s);
  });
  return () => { io.disconnect(); S.forEach((s) => { s.removeAttribute('data-wait'); s.querySelectorAll('[data-vine]').forEach((e) => { e.style.clipPath = ''; }); }); };
}

// Runs fn when a moving cursor rests on a button. Scrolling under a still cursor does nothing.
export function rest(fn, ms = 150) {
  let t = 0;
  return {
    onPointerMove: (e) => { if (e.pointerType === 'mouse' && !t) t = setTimeout(fn, ms); },
    onPointerLeave: () => { clearTimeout(t); t = 0; },
  };
}
