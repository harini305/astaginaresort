'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import W from '@/lib/img.json';
import { calm, leafClip } from '@/lib/motion';

const file = (n, w) => `/img/${n}-${w}.webp`;
export const src = (n) => file(n, W[n][1] ?? W[n][0]);
export const set = (n) => W[n].map((w) => `${file(n, w)} ${w}w`).join(', ');

// Full-screen photos: one file per screen, so the picture and the drapes share a single download.
export const TALL = '(max-width:699px) and (max-aspect-ratio:3/5)';
export const full = (n) => file(n, matchMedia(TALL).matches ? 'tall' : 1920);
export function Full({ n, alt = '', ...r }) {
  return <picture><source media={TALL} srcSet={file(n, 'tall')} /><img src={file(n, 1920)} alt={alt} decoding="async" draggable={false} {...r} /></picture>;
}

export function Pic({ n, alt = '', sizes = '50vw', eager, ...r }) {
  return <img src={src(n)} srcSet={set(n)} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} {...r} />;
}

// One frame whose photo changes: the new one opens out of a leaf from the logo's crest.
export function Swap({ n, alt = '', sizes = '60vw', className = '' }) {
  const [layers, setLayers] = useState([{ n, alt, k: 0 }]);
  const box = useRef(null), key = useRef(0), last = useRef(n);
  useEffect(() => {
    if (n === last.current) return;
    let live = true;
    const im = new Image(); im.sizes = sizes; im.srcset = set(n); im.src = src(n);
    im.decode().catch(() => {}).then(() => {
      if (!live) return;
      last.current = n; key.current += 1;
      setLayers((l) => [...l.slice(-1), { n, alt, k: key.current }]);
    });
    return () => { live = false; };
  }, [n, alt, sizes]);
  useLayoutEffect(() => {
    if (layers.length < 2) return;
    const top = box.current.lastElementChild, drop = () => setLayers((l) => l.slice(-1));
    if (calm()) { drop(); return; }
    const w = box.current.clientWidth, h = box.current.clientHeight, i = layers[1].k;
    const at = [[0, 1], [1, 0], [0.5, 1], [0, 0], [1, 1]][i % 5], o = { s: 0 };
    top.style.clipPath = leafClip(at[0] * w, at[1] * h, i * 1.1, 0);
    const tw = gsap.to(o, { s: Math.hypot(w, h) * 3, duration: 1, ease: 'power2.in',
      onUpdate: () => { top.style.clipPath = leafClip(at[0] * w, at[1] * h, i * 1.1, o.s); },
      onComplete: () => { top.style.clipPath = ''; drop(); } });
    return () => { tw.kill(); top.style.clipPath = ''; };
  }, [layers]);
  return <div ref={box} className={'swap ' + className}>{layers.map((l) => <Pic key={l.k} n={l.n} alt={l.alt} sizes={sizes} />)}</div>;
}
