'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Hero from './Hero';
import Resort from './Resort';
import Stay from './Stay';
import Table from './Table';
import Spa from './Spa';
import Weddings from './Weddings';
import Book from './Book';
import { reveals, calm } from '@/lib/motion';
import { WA } from '@/lib/data';

const NAV = ['Resort', 'Stay', 'Table', 'Spa', 'Weddings'];

export default function Site() {
  const [solid, setSolid] = useState(false), [end, setEnd] = useState(false), [menu, setMenu] = useState(false);
  const [topic, setTopic] = useState('Stay'), [picks, setPicks] = useState({});
  const root = useRef(null), check = useRef(null);
  const go = useCallback((t, pick) => {
    setTopic(t); if (pick) setPicks((p) => ({ ...p, [t]: pick }));
    document.getElementById('book').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' });
  }, []);
  useEffect(() => {
    const off = reveals(root.current), book = document.getElementById('book');
    let q = 0;
    const f = () => { q = 0; setSolid(scrollY > innerHeight * 0.6); setEnd(book.getBoundingClientRect().top < innerHeight * 0.35); };
    const s = () => { if (!q) q = requestAnimationFrame(f); };
    addEventListener('scroll', s, { passive: true }); f();
    return () => { off(); removeEventListener('scroll', s); cancelAnimationFrame(q); };
  }, []);
  useEffect(() => { const k = (e) => e.key === 'Escape' && setMenu(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  const shut = () => setMenu(false);
  return (
    <div ref={root}>
      <a className="skip" href="#resort">Skip to content</a>
      <header className={(solid || menu ? 'solid ' : '') + (end && !menu ? 'gone' : '')} inert={end && !menu}>
        <a href="#home" className="logo" aria-label="Astagina, back to the top" onClick={shut}><img className={solid || menu ? undefined : 'white'} src="/img/logo.png" alt="Astagina Resort, Villa, Spa" width="200" height="139" /></a>
        <button className="burger" aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
        <nav id="nav" className={menu ? 'open' : ''} aria-label="Main">
          {NAV.map((n) => <a key={n} href={'#' + n.toLowerCase()} onClick={shut}>{n}</a>)}
          <a className="btn" href="#book" onClick={shut}>Book</a>
        </nav>
      </header>
      <main>
        <Hero go={go} /><Resort go={go} /><Stay go={go} /><Table go={go} /><Spa go={go} /><Weddings go={go} />
        <Book topic={topic} setTopic={setTopic} picks={picks} setPicks={setPicks} />
      </main>
      <footer>
        <img className="white" src="/img/logo.png" alt="Astagina Resort, Villa, Spa" width="200" height="139" loading="lazy" />
        <p>Jalan Werkudara Gang Bulan No. 8, Legian, Bali 80361</p>
        <nav aria-label="Footer">
          <button className="link" onClick={() => check.current.showModal()}>Before you arrive</button>
          <a href="/terms">Terms</a>
          <a href="https://www.instagram.com/astaginaresort" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.tiktok.com/@astaginaresortbali" target="_blank" rel="noreferrer">TikTok</a>
          <a href="https://www.youtube.com/@astaginaresort" target="_blank" rel="noreferrer">YouTube</a>
        </nav>
        <small>© 2026 PT Nanditama</small>
      </footer>
      <a className={'wa' + (end ? ' gone' : '')} inert={end} href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" aria-label="Message us on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3.500 20.500l1.200-4.300a8.700 8.700 0 1 1 3.200 3.100z" /><path d="M8.700 8.300c-.5 3.600 3.400 7.500 7 7l.6-1.900-2.200-1.100-1 1c-1.100-.5-1.900-1.300-2.400-2.400l1-1-1.100-2.200z" fill="currentColor" strokeWidth=".6" /></svg>
      </a>
      <dialog ref={check} aria-labelledby="chk" onClick={(e) => e.target === e.currentTarget && e.target.close()}>
        <div><h2 id="chk">Before you arrive</h2>
          <h3>Mobile check-in</h3><p>It opens 48 hours before you arrive and closes at 3 PM on the day. Have your booking reference, family name, check-in date and passport or ID ready. Then collect your key from the front office.</p>
          <h3>Arrival card</h3><p>Every international traveller fills in Indonesia’s online arrival card, up to two days ahead. Save the QR code and show it after immigration.</p>
          <div className="row"><a className="btn" href={`https://wa.me/${WA}?text=${encodeURIComponent('Hello Astagina, please send me the mobile check-in and arrival card links.')}`} target="_blank" rel="noreferrer">Ask for the links</a><button className="btn line" onClick={() => check.current.close()}>Close</button></div>
        </div>
      </dialog>
    </div>
  );
}
