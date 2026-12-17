'use client';
import { useEffect, useRef, useState } from 'react';
import { Full, full } from './Pic';
import { HERO } from '@/lib/data';
import { calm, rest } from '@/lib/motion';

const ALT = ['The long main pool with white cabana drapes', 'White cabanas beside the turquoise pool', 'The garden lawn under a big tree', 'A candlelit table under strings of lights at dusk'];

export default function Hero({ go }) {
  const [i, setI] = useState(0), [old, setOld] = useState(null);
  const cv = useRef(null), box = useRef(null), api = useRef({});
  useEffect(() => {
    let d = null, cur = 0, busy = false, dead = false, timer = 0, seen = true, grab = null;
    const el = box.current, still = calm();
    const wait = () => { clearTimeout(timer); timer = setTimeout(next, 6500); };
    const wide = () => full(HERO[(cur + 1) % HERO.length]);
    async function land() {
      const n = (cur + 1) % HERO.length;
      const im = new Image(); im.src = wide(); await im.decode().catch(() => {});
      if (dead) return;
      setOld(cur); cur = n; setI(n);
      setTimeout(async () => { if (dead) return; if (d) await d.load(wide(), cur).catch(() => {}); setOld(null); busy = false; wait(); }, d ? 120 : 650);
    }
    function next() {
      if (busy || dead) return;
      if (!seen || document.hidden) { wait(); return; }
      if (d && !d.ready) { wait(); return; }
      busy = true; clearTimeout(timer);
      if (d) d.draw(land); else land();
    }
    api.current.next = next;
    if (!still) {
      import('@/lib/drapes').then(({ drapes }) => {
        if (dead) return;
        d = drapes(cv.current);
        if (d) { d.load(wide(), 0).then(() => { if (!dead) cv.current.dataset.on = ''; }); d.run(true); }
      });
    }
    wait();
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; d?.run(seen && !document.hidden); }); io.observe(el);
    const vis = () => d?.run(seen && !document.hidden);
    const move = (e) => {
      const r = el.getBoundingClientRect();
      d?.stir((e.clientX - r.left) / r.width, Math.min(0.25, Math.hypot(e.movementX, e.movementY) / 90));
      if (grab && d && !busy) { const dx = (grab.x - e.clientX) * d.side; grab.m = Math.max(grab.m, Math.abs(dx)); if (grab.m > 6) d.pull(Math.max(0, dx / r.width) * 0.8); }
    };
    const down = (e) => { if (!e.target.closest('a,button') && !busy && d?.ready) { grab = { x: e.clientX, m: 0 }; clearTimeout(timer); } };
    const up = () => { if (!grab) return; const g = grab; grab = null; if (g.m < 6 || d.p > 0.14) next(); else { d.back(); wait(); } };
    const drop = () => { if (grab) { grab = null; d?.back(); wait(); } };
    document.addEventListener('visibilitychange', vis);
    el.addEventListener('pointermove', move); el.addEventListener('pointerdown', down); addEventListener('pointerup', up); addEventListener('pointercancel', drop);
    return () => { dead = true; clearTimeout(timer); io.disconnect(); d?.stop(); document.removeEventListener('visibilitychange', vis); el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', down); removeEventListener('pointerup', up); removeEventListener('pointercancel', drop); };
  }, []);
  const r = rest(() => api.current.next?.());
  return (
    <section id="home" className="hero" ref={box}>
      {old !== null && <div className="slide" key={'o' + old}><Full n={HERO[old]} /></div>}
      <div className={'slide zoom' + (old !== null && calm() ? ' fade' : '')} key={i}><Full n={HERO[i]} alt={ALT[i]} fetchPriority={i ? 'auto' : 'high'} /></div>
      <canvas ref={cv} aria-hidden="true" />
      <div className="shade" />
      <div className="copy">
        <h1>A garden stay near Double Six Beach</h1>
        <p>Astagina has 61 rooms and 13 private villas around a green lawn in Legian, Bali, 450 metres from the sand.</p>
        <div className="row"><button className="btn" {...r} onClick={() => go('Stay')}>Plan your stay</button><button className="btn ghost" {...r} onClick={() => api.current.next?.()}>Draw the drapes</button></div>
      </div>
    </section>
  );
}
