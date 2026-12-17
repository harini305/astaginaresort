'use client';
import { useState } from 'react';
import { Pic, Swap } from './Pic';
import { Rise } from './Rise';
import { SPA } from '@/lib/data';

const price = (v) => (v ? `IDR ${v.toLocaleString('en-US')}K` : '90 minutes only');

export default function Spa({ go }) {
  const [long, setLong] = useState(0), [i, setI] = useState(2), [tap, setTap] = useState(null);
  return (
    <section id="spa" className="spa" data-reveal>
      <div className="tall"><div className="fill" data-vine><Swap n={SPA[i].n} alt={`${SPA[i].name} massage at Anjali Spa`} sizes="(max-width:899px) 100vw, 60vw" /></div></div>
      <div className="side">
        <div className="head"><Rise>Anjali means an offering</Rise>
          <p className="late">It is a Sanskrit word for a gift and a greeting. The therapists work with local herbs, Balinese rice and sea salt, every day from 9 AM to 9 PM.</p>
          <div className="switch late" role="group" aria-label="Length of massage">{[60, 90].map((m, k) => <button key={m} aria-pressed={long === k} onClick={() => setLong(k)}>{m} minutes</button>)}<span className="note">Plus 10% service and 11% tax</span></div>
        </div>
        <div className="cards">
          {SPA.map((s, k) => (
            <div className={'flip' + (tap === k ? ' on' : '')} key={s.n} onPointerEnter={(e) => { if (e.pointerType === 'mouse') { setI(k); setTap(k); } }} onPointerLeave={(e) => e.pointerType === 'mouse' && setTap(null)}>
              <div className="turn">
                <button className="face" inert={tap === k} onClick={() => { setI(k); setTap(k); }} aria-label={`${s.name}, ${price(s.p[long])}. Show details`}><Pic n={s.n} sizes="(max-width:899px) 50vw, 24vw" /><span><b>{s.name}</b><span className="price" key={long}>{price(s.p[long])}</span></span></button>
                <div className="face info" inert={tap !== k} onClick={(e) => !e.target.closest('.btn') && setTap(null)}><p>{s.text}</p><button className="btn small" onClick={() => go('Spa', `${s.name}, ${s.p[long] ? [60, 90][long] : 90} minutes`)}>Book this</button></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
