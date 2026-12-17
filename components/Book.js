'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { Swap } from './Pic';
import { Rise } from './Rise';
import { FAQ, MAIL, OFFERS, WA } from '@/lib/data';
import { calm, rest } from '@/lib/motion';

const TOPICS = ['Stay', 'Table', 'Spa', 'Wedding'];

export default function Book({ topic, setTopic, picks, setPicks }) {
  const [photo, setPhoto] = useState('honeymoon'), [offer, setOffer] = useState(null), [err, setErr] = useState('');
  const dlg = useRef(null), form = useRef(null), slot = useRef(null);
  const tear = (o, e) => { // the gift tears off along its perforation and lands on the form
    if (offer === o.id) { setOffer(null); return; }
    const stub = e.currentTarget.querySelector('.stub'), a = stub.getBoundingClientRect();
    setPhoto(o.n); setTopic('Stay');
    if (calm()) { setOffer(o.id); return; }
    const c = stub.cloneNode(true); c.className = 'stub flying'; c.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; document.body.append(c);
    const b = slot.current.getBoundingClientRect();
    gsap.timeline({ onComplete: () => c.remove() }).to(c, { rotation: 9, x: 14, duration: 0.28, ease: 'power2.in', transformOrigin: '0% 100%' }).call(() => setOffer(o.id), null, 0.2)
      .to(c, { x: b.left - a.left + 12, y: b.top - a.top, rotation: -3, duration: 0.6, ease: 'power2.inOut' }).to(c, { opacity: 0, duration: 0.2 }, '-=.12');
  };
  const list = [picks[topic], topic === 'Stay' && offer].filter(Boolean);
  const send = (how) => {
    const d = new FormData(form.current), v = (k) => String(d.get(k) || '').trim();
    if (!v('name')) { setErr('Please add your name, so we know who to reply to.'); form.current.elements.name.focus(); return; }
    setErr('');
    const t = [`Hello Astagina, I'd like to ask about: ${topic}.`, list.length && `My choice: ${list.join(', ')}`, `Name: ${v('name')}`, v('date') && `Date: ${v('date')}`, v('guests') && `Guests: ${v('guests')}`, v('note') && `Note: ${v('note')}`].filter(Boolean).join('\n');
    if (how === 'wa') window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
    else location.href = `mailto:${MAIL}?subject=${encodeURIComponent(topic + ' enquiry')}&body=${encodeURIComponent(t)}`;
  };
  const nextPhoto = () => setPhoto((p) => OFFERS[(OFFERS.findIndex((o) => o.n === p) + 1) % 4].n);
  return (
    <section id="book" className="book" data-reveal>
      <div className="left">
        <Rise>Stay longer, tear off a treat</Rise>
        <div className="view"><div className="fill" data-vine><Swap n={photo} alt="Guests enjoying a stay at Astagina" sizes="(max-width:899px) 100vw, 50vw" /></div></div>
        <div className="vouchers late">{OFFERS.map((o) => <button key={o.id} className={'voucher' + (offer === o.id ? ' torn' : '')} aria-pressed={offer === o.id} {...rest(() => setPhoto(o.n))} onClick={(e) => tear(o, e)}><span className="keep">{o.id}</span><span className="stub">{o.gift}</span></button>)}</div>
      </div>
      <form ref={form} className="late" onSubmit={(e) => { e.preventDefault(); send('wa'); }} noValidate>
        <div className="topics" role="group" aria-label="What is it about?">{TOPICS.map((t) => <button type="button" key={t} aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>)}</div>
        <div className="slot" ref={slot} aria-live="polite">{list.length ? list.map((l) => <button type="button" key={l} onClick={() => { if (l === offer) setOffer(null); else setPicks((p) => ({ ...p, [topic]: null })); }} aria-label={`Remove ${l}`}>{l}<span aria-hidden="true">×</span></button>) : <span>Your choices from the page land here.</span>}</div>
        <label className="wide">Your name<input name="name" autoComplete="name" aria-invalid={!!err} aria-describedby="err" /></label>
        <label>Date<input name="date" type="date" /></label>
        <label>Guests<input name="guests" type="number" min="1" max="250" inputMode="numeric" /></label>
        <label className="wide">Anything else?<textarea name="note" rows="2" /></label>
        <p id="err" className="err" role="alert">{err}</p>
        <div className="row wide"><button className="btn" type="submit" {...rest(nextPhoto)}>Write on WhatsApp</button><button className="btn line" type="button" {...rest(nextPhoto)} onClick={() => send('mail')}>Send by email</button></div>
        <div className="wide reach"><a href="tel:+623614741000">+62 361 474 1000</a><a href={'mailto:' + MAIL}>{MAIL}</a><button type="button" className="link" onClick={() => dlg.current.showModal()}>Common questions</button></div>
      </form>
      <dialog ref={dlg} aria-labelledby="fq" onClick={(e) => e.target === e.currentTarget && e.target.close()}><div><h2 id="fq">Common questions</h2>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}<button className="btn" onClick={() => dlg.current.close()}>Close</button></div></dialog>
    </section>
  );
}
