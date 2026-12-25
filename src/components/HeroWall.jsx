'use client';
import { useEffect, useRef, useState } from 'react';

// The flat picture is what paints first. The tilted tile wall replaces it only on capable devices.
export default function HeroWall({ alt }) {
  const [on, setOn] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const weak = navigator.connection?.saveData || (navigator.deviceMemory || 8) < 4 || window.innerWidth < 900;
    if (calm || weak) return;
    const later = window.requestIdleCallback || ((f) => setTimeout(f, 1200));
    const id = later(() => setOn(true));
    return () => (window.cancelIdleCallback || clearTimeout)(id);
  }, []);
  useEffect(() => {
    if (!on) return;
    const el = box.current;
    const turn = (x, y) => { el.style.setProperty('--ry', `${-18 + x * 10}deg`); el.style.setProperty('--rx', `${8 - y * 8}deg`); };
    const move = (e) => turn(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
    const scroll = () => turn(Math.min(window.scrollY / 700, 1) * 0.8, 0);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('scroll', scroll); };
  }, [on]);
  return (
    <div className={`lk-wall${on ? ' lk-wall-live' : ''}`} ref={box}>
      <img className="lk-wall-flat" src="/img/ontario-channel-and-sport-tile-wall.webp" srcSet="/img/ontario-channel-and-sport-tile-wall-small.webp 420w, /img/ontario-channel-and-sport-tile-wall.webp 760w" sizes="(max-width: 900px) 420px, 560px" width="760" height="720" alt={alt} fetchPriority="high" />
      {on && (
        <div className="lk-wall-stage" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <div key={i} className="lk-wall-tile" style={{ backgroundImage: `url(/img/wall/tile-${i}.webp)`, '--i': i }} />)}
        </div>
      )}
    </div>
  );
}
