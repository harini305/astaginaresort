'use client';
import { useRef, useState } from 'react';
import { Pic } from './Pic';
import { Rise } from './Rise';
import { TABLE } from '@/lib/data';

// Four photos threaded on one skewer. Drag to roll them all; hover, tap or Enter turns one.
function Skewer({ items, go }) {
  const row = useRef(null), g = useRef(null), moved = useRef(false), [turn, setTurn] = useState(0), [own, setOwn] = useState({});
  const put = (k, v) => setOwn((o) => ({ ...o, [k]: v === undefined ? !o[k] : v }));
  const down = (e) => { moved.current = false; if (!e.target.closest('.btn')) g.current = { x: e.clientX, y: e.clientY, d: 0 }; };
  const move = (e) => {
    if (!g.current) return;
    const d = (e.pointerType === 'mouse' ? g.current.y - e.clientY : 0) + (e.clientX - g.current.x) * 0.6; g.current.d = d;
    if (Math.abs(d) > 8 && !moved.current) { moved.current = true; row.current.setPointerCapture(e.pointerId); }
    if (moved.current) { row.current.dataset.drag = ''; row.current.style.setProperty('--turn', turn + d * 0.9 + 'deg'); }
  };
  const up = () => {
    if (!g.current) return; const a = g.current.d * 0.9; g.current = null; delete row.current.dataset.drag;
    if (!moved.current) return;
    const t = turn + (Math.abs(a) > 40 ? Math.sign(a) * 180 : 0); row.current.style.setProperty('--turn', t + 'deg'); setTurn(t); setOwn({});
  };
  return (
    <div className="skewer" ref={row} style={{ '--turn': turn + 'deg' }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <span className="stick" aria-hidden="true" />
      {items.map((t, k) => {
        const back = (Math.abs(turn / 180) % 2 === 1) !== !!own[k];
        return (
          <div className="piece" key={t.n} onPointerEnter={(e) => e.pointerType === 'mouse' && !g.current && put(k, true)} onPointerLeave={(e) => e.pointerType === 'mouse' && !g.current && put(k, false)}>
            <div className="roll" style={{ '--own': own[k] ? '180deg' : '0deg' }}>
              <button className="face" inert={back} aria-label={`${t.name}, show details`} onClick={() => !moved.current && put(k)}><Pic n={t.n} sizes="(max-width:899px) 50vw, 25vw" /><span>{t.name}</span></button>
              <div className="face info" inert={!back} onClick={(e) => !moved.current && !e.target.closest('.btn') && put(k)}><h3>{t.name}</h3><p>{t.text}</p><p className="fact">{t.when}<br />{t.price}</p><button className="btn small" onClick={() => go('Table', t.name)}>Reserve</button></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Table({ go }) {
  return (
    <section id="table" className="table" data-reveal>
      <div className="head">
        <Rise>Dinner, drinks and long evenings</Rise>
        <p className="late">Turn the skewers like a cook at the grill to see days, times and prices. Pangi Bistro is open to everyone, with free parking and no minimum spend. Prices with ++ exclude 21% tax and service.</p>
      </div>
      <Skewer items={TABLE.slice(0, 4)} go={go} /><Skewer items={TABLE.slice(4)} go={go} />
    </section>
  );
}
