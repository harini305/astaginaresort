'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Pic } from './Pic';
import { Rise } from './Rise';
import { ROOMS } from '@/lib/data';
import { calm, rest } from '@/lib/motion';

export default function Stay({ go }) {
  const [i, setI] = useState(5), [max, setMax] = useState(2), [pool, setPool] = useState(false), [step, setStep] = useState(null);
  const house = useRef(null), front = useRef(null), big = useRef(null), from = useRef(''), tabs = useRef(null);
  const fit = (r, m = max, p = pool) => r.max >= m && (!p || r.pool), R = ROOMS[i];
  const pick = (k) => { setStep(null); setI(k); };
  const filter = (m, p) => { setMax(m); setPool(p); if (!fit(ROOMS[i], m, p)) pick(ROOMS.findIndex((r) => fit(r, m, p))); };
  useEffect(() => { // the villa's front swings open like a doll's house
    const f = front.current; if (calm()) { f.style.visibility = 'hidden'; return; }
    let tl;
    gsap.set(f, { rotationY: 0, opacity: 1, visibility: 'visible' });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      tl = gsap.timeline().to(f, { rotationY: -104, duration: 1.35, ease: 'power2.inOut', delay: 0.6 }).to(f, { opacity: 0, duration: 0.25 }, '-=.25').set(f, { visibility: 'hidden' });
    }, { threshold: 0.45 });
    io.observe(house.current);
    return () => { io.disconnect(); tl?.kill(); };
  }, [i]);
  const enter = (k, e) => {
    const a = e.currentTarget.getBoundingClientRect(), b = house.current.getBoundingClientRect();
    from.current = `inset(${a.top - b.top}px ${b.right - a.right}px ${b.bottom - a.bottom}px ${a.left - b.left}px round 4px)`; setStep(k);
  };
  useEffect(() => {
    if (step === null) return; if (house.current.contains(document.activeElement)) big.current.focus({ preventScroll: true });
    if (!calm()) gsap.fromTo(big.current, { clipPath: from.current }, { clipPath: 'inset(0px 0px 0px 0px round 4px)', duration: 0.65, ease: 'power3.inOut' });
  }, [step]);
  const leave = () => {
    const done = () => { const c = house.current?.querySelectorAll('.cell')[step]; setStep(null); c?.focus({ preventScroll: true }); };
    if (calm()) done(); else gsap.to(big.current, { clipPath: from.current, duration: 0.45, ease: 'power3.inOut', onComplete: done });
  };
  const key = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault();
    let k = i; do k = (k + d + ROOMS.length) % ROOMS.length; while (!fit(ROOMS[k]) && k !== i);
    pick(k); tabs.current.children[k].focus();
  };
  return (
    <section id="stay" className="stay" data-reveal>
      <div className="info">
        <Rise>Open the door to your villa</Rise>
        <div className="asks late">
          <div role="group" aria-label="How many of you?"><span>Guests</span>{[2, 4, 6].map((n) => <button key={n} aria-pressed={max === n} onClick={() => filter(n, pool)}>{n}</button>)}</div>
          <button aria-pressed={pool} onClick={() => filter(max, !pool)}>Private pool</button>
        </div>
        <div className="room late" aria-live="polite"><h3>{R.id}</h3><p className="fact">{R.kind ? R.kind + ', ' : ''}{R.size} m²</p><p>{R.text}</p></div>
        <div className="late"><button className="btn" {...rest(() => { from.current = 'inset(50% 50% 50% 50% round 4px)'; setStep((v) => ((v ?? -1) + 1) % R.rooms.length); })} onClick={() => go('Stay', R.id)}>Ask about {R.id}</button></div>
      </div>
      <div className="house" ref={house}>
        <div className={'cells c' + R.rooms.length} key={i}>
          {R.rooms.map(([n, l], k) => <button className="cell" key={n} onClick={(e) => enter(k, e)} aria-label={`Step into the ${l.toLowerCase()}`}><Pic n={n} alt="" sizes="(max-width:899px) 100vw, 45vw" /><span>{l}</span></button>)}
        </div>
        {step !== null && <button className="big" ref={big} onClick={leave} aria-label="Step back out"><Pic n={R.rooms[step][0]} alt={`${R.id}, ${R.rooms[step][1].toLowerCase()}`} sizes="(max-width:899px) 100vw, 62vw" eager /><span>{R.rooms[step][1]}, step back out</span></button>}
        <div className="front" ref={front} aria-hidden="true"><Pic n={R.front} sizes="(max-width:899px) 100vw, 62vw" /></div>
      </div>
      <div className="names late" role="tablist" aria-label="Rooms and villas" ref={tabs} onKeyDown={key}>
        {ROOMS.map((r, k) => <button key={r.id} role="tab" aria-selected={i === k} tabIndex={i === k ? 0 : -1} disabled={!fit(r)} onClick={() => pick(k)}>{r.id}<small>{r.size} m²</small></button>)}
      </div>
    </section>
  );
}
