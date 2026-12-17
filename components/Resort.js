'use client';
import { useEffect, useRef, useState } from 'react';
import { Pic, Swap } from './Pic';
import { Rise } from './Rise';
import { PLACES } from '@/lib/data';
import { calm, rest } from '@/lib/motion';

export default function Resort({ go }) {
  const [i, setI] = useState(0), [trail, setTrail] = useState(false), box = useRef(null);
  useEffect(() => { // Photo Trail: five reused prints follow the path of the pointer and fade
    const el = box.current; if (calm()) return;
    let last = null, k = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (last && Math.hypot(x - last.x, y - last.y) < r.width * 0.11) return;
      const first = !last; last = { x, y }; if (first) return;
      const P = el.querySelectorAll('.print'), p = P[k % P.length]; if (!p?.firstChild.complete) return;
      const a = ((k * 37) % 17) - 8; k++;
      p.getAnimations().forEach((q) => q.cancel());
      const at = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      p.animate([{ opacity: 0, transform: `${at} rotate(${a * 2}deg) scale(.6)` }, { opacity: 1, transform: `${at} rotate(${a}deg) scale(1)`, offset: 0.2 }, { opacity: 1, transform: `${at} rotate(${a}deg) scale(1)`, offset: 0.65 }, { opacity: 0, transform: `${at} rotate(${a}deg) scale(.94)` }], { duration: 1500, easing: 'cubic-bezier(.2,.8,.2,1)' });
    };
    const out = () => { last = null; };
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', out);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', out); };
  }, []);
  const next = () => setI((v) => (v + 1) % PLACES.length);
  return (
    <section id="resort" className="resort" data-reveal onPointerMove={(e) => e.pointerType === 'mouse' && setTrail(true)}>
      <div className="text">
        <Rise>A green hideaway in the heart of Legian</Rise>
        <p className="late">The buildings gather round one wide lawn, although the art market is only 200 metres away. Adults have the long main pool, with white cabanas and a bar from 11 AM to 7 PM. Children have their own family pool, with a gentle depth. In the afternoon the Lagoon Lounge sits among the trees, and Double Six Beach is 450 metres from the resort.</p>
        <div className="places late" role="group" aria-label="Places at the resort">
          {PLACES.map((p, k) => <button key={p.n} aria-pressed={i === k} {...rest(() => setI(k))} onClick={() => setI(k)}>{p.name}</button>)}
        </div>
        <div className="late"><button className="btn" {...rest(next)} onClick={() => go('Stay')}>Ask about dates</button></div>
      </div>
      <div className="stage" ref={box}>
        <div data-vine className="fill"><Swap n={PLACES[i].n} alt={PLACES[i].alt} sizes="(max-width:899px) 100vw, 66vw" /></div>
        {trail && ['family', 'poolbar', 'lounger', 'surf', 'gate'].map((n) => <div className="print" key={n} aria-hidden="true"><Pic n={n} sizes="20vw" eager /></div>)}
      </div>
    </section>
  );
}
