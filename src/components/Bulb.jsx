import { useEffect, useRef } from 'react';
import { calm } from '../motion.js';

/* A bulb on a cord, moved by a small spring simulation. Pull it or press it to change the light. */
export default function Bulb({ lit, onSwitch }) {
  const button = useRef(null), cord = useRef(null), head = useRef(null), halo = useRef(null);
  const switchRef = useRef(onSwitch);
  switchRef.current = onSwitch;

  useEffect(() => {
    const el = button.current;
    const rest = matchMedia('(max-width: 820px)').matches ? 62 : 118;
    let x = 0, y = rest, vx = 2, vy = 0, drag = null, moved = 0, raf = 0;

    const paint = () => {
      cord.current.setAttribute('d', `M35 0Q${35 + x * 0.2} ${y * 0.55} ${35 + x} ${y - 8}`);
      head.current.setAttribute('transform', `translate(${35 + x} ${y}) rotate(${-x * 0.45})`);
      halo.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    /* Fixed 60 steps a second, so the swing looks the same on 60 Hz and 120 Hz screens. */
    let last = 0;
    const tick = (now) => {
      let steps = last ? Math.min(4, Math.round((now - last) / 16.7)) : 1;
      if (steps) last = now;
      while (steps-- > 0 && !drag) { vx = (vx - x * 0.03) * 0.962; vy = (vy + (rest - y) * 0.14) * 0.82; x += vx; y += vy; }
      paint();
      const moving = drag || Math.abs(vx) + Math.abs(vy) + Math.abs(x) + Math.abs(rest - y) > 0.3;
      raf = moving ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    };
    const go = () => {
      if (calm()) { x = 0; y = rest; paint(); } else if (!raf) raf = requestAnimationFrame(tick);
    };
    const flip = () => { const r = el.getBoundingClientRect(); switchRef.current(r.left + 35 + x, r.top + y + 34); };

    el.onpointerdown = (e) => { drag = { x: e.clientX - x, y: e.clientY - y }; moved = 0; el.setPointerCapture(e.pointerId); go(); };
    el.onpointermove = (e) => {
      if (!drag) return;
      x = Math.max(-170, Math.min(40, e.clientX - drag.x));
      y = Math.max(40, Math.min(rest + 140, e.clientY - drag.y));
      moved = Math.max(moved, Math.hypot(x, y - rest));
    };
    el.onpointerup = el.onpointercancel = (e) => {
      if (!drag) return;
      const pulled = y - rest > 25;
      drag = null;
      if (e.type === 'pointerup' && pulled) flip();
      go();
    };
    el.onclick = () => { if (moved < 6) { flip(); vy = 11; vx = 2; go(); } moved = 0; };
    paint(); go();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <button id="bulb" ref={button} role="switch" aria-checked={lit} aria-label="Hanging lamp">
      <span className="halo" ref={halo}><i /></span>
      <svg viewBox="0 0 70 210" aria-hidden="true">
        <defs>
          <radialGradient id="glass-off" cx=".38" cy=".35"><stop stopColor="#fff" /><stop offset="1" stopColor="#d9d2c4" stopOpacity=".75" /></radialGradient>
          <radialGradient id="glass-on" cy=".55"><stop stopColor="#fffdf2" /><stop offset=".5" stopColor="#ffe39b" /><stop offset="1" stopColor="#ffb648" /></radialGradient>
          <linearGradient id="brass"><stop stopColor="#7a5a22" /><stop offset=".4" stopColor="#f1cf86" /><stop offset="1" stopColor="#6e4f1b" /></linearGradient>
        </defs>
        <path className="cord" ref={cord} />
        <g ref={head}>
          <rect x="-9" y="-9" width="18" height="21" rx="3" fill="url(#brass)" />
          <path d="M-9-3H9M-9 3H9M-9 8H9" stroke="#0004" strokeWidth="1.4" />
          <path className="glass" d="M-8 12C-8 20-21 25-21 41A21 21 0 0 0 21 41C21 25 8 20 8 12Z" />
          <path className="wire" d="M-4 13-7 38-3 32 0 39 3 32 7 38 4 13" />
        </g>
      </svg>
    </button>
  );
}
