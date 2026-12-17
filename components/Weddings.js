'use client';
import { useEffect, useRef, useState } from 'react';
import { Pic, Swap } from './Pic';
import { Rise } from './Rise';
import { WED } from '@/lib/data';
import { calm, rest } from '@/lib/motion';

export default function Weddings({ go }) {
  const [k, setK] = useState(1), sec = useRef(null), cv = useRef(null), hd = useRef(null), api = useRef(null), num = useRef(null), dlg = useRef(null), was = useRef(2);
  const W = WED[k - 1];
  useEffect(() => {
    let L, io, dead = false;
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; near.disconnect();
      import('@/lib/lights').then(({ lights }) => {
        if (dead) return;
        L = lights(cv.current, hd.current, { onHang: setK }); api.current = L; L.set(calm() ? 7 : 1);
        if (calm()) { L.run(true); setTimeout(() => L.run(false), 900); return; }
        io = new IntersectionObserver(([v]) => L.run(v.isIntersecting)); io.observe(sec.current);
      });
    }, { rootMargin: '600px' });
    near.observe(sec.current);
    return () => { dead = true; near.disconnect(); io?.disconnect(); L?.stop(); };
  }, []);
  useEffect(() => { // the guest count climbs
    const a = was.current, b = W.g; was.current = b;
    if (a === b || calm()) { num.current.textContent = b; return; }
    let r; const t0 = performance.now();
    const f = (n) => { const t = Math.min(1, Math.max(0, (n - t0) / 800)); num.current.textContent = Math.round(a + (b - a) * (1 - (1 - t) ** 3)); if (t < 1) r = requestAnimationFrame(f); };
    r = requestAnimationFrame(f); return () => cancelAnimationFrame(r);
  }, [W]);
  const pick = (n) => { setK(n); if (!calm()) api.current?.set(n); };
  return (
    <section id="weddings" className="weddings" data-reveal ref={sec} style={{ '--lit': k / 7 }}>
      <div className="night" aria-hidden="true"><Pic n="purana0" sizes="max(100vw, 240svh)" /></div>
      <div className="copy">
        <Rise>Hang the lights for your garden wedding</Rise>
        <p className="late">Pull the glowing end to the next hook. Every string makes room for more guests on the lawn, from just the two of you to 250. Each package comes with flowers, an in-house planner and two nights in a villa.</p>
        <div className="pack late"><strong ref={num}>2</strong><div aria-live="polite"><h3>{W.name}</h3><p>{W.who}<br />{W.stay}</p></div></div>
        <div className="row late"><button className="btn lamp" {...rest(() => pick((k % 7) + 1), 260)} onClick={() => go('Wedding', W.name)}>Ask about {W.name}</button><button className="btn ghost" onClick={() => dlg.current.showModal()}>What’s included</button></div>
      </div>
      <div className="stringing"><canvas ref={cv} aria-hidden="true" /><button className="end" ref={hd} aria-label="Hang the next string of lights" onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && k < 7) { e.preventDefault(); pick(k + 1); } }} /></div>
      <div className="shot"><div className="fill" data-vine><Swap n={W.n} alt={`A ${W.name} wedding at Astagina`} sizes="(max-width:899px) 100vw, 40vw" /></div></div>
      <div className="packs late" role="group" aria-label="Wedding packages">{WED.map((w, n) => <button key={w.n} aria-pressed={k === n + 1} onClick={() => pick(n + 1)}>{w.name}</button>)}</div>
      <dialog ref={dlg} aria-labelledby="wd" onClick={(e) => e.target === e.currentTarget && e.target.close()}><div><h2 id="wd">{W.name}</h2><p>{W.who}</p><ul>{W.inc.map((x) => <li key={x}>{x}</li>)}<li>Two nights: {W.stay}</li></ul><p>This is a short summary. Ask us for the full list and the price. Some dates are closed: 24 and 31 December, 1 January and Nyepi Day.</p><button className="btn" onClick={() => dlg.current.close()}>Close</button></div></dialog>
    </section>
  );
}
