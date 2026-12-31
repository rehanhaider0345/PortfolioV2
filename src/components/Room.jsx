import { useEffect, useRef, useState } from 'react';
import { projects } from '../data.js';
import { logoFor } from '../tech.js';
import Logo from './Logo.jsx';

/* The project page you see after walking through a door. */
export default function Room({ index, onSwap, onClose }) {
  const [shown, setShown] = useState(Math.max(index, 0)); // keeps content while fading out
  const box = useRef(null), title = useRef(null);
  const open = index >= 0;
  if (open && shown !== index) setShown(index);

  useEffect(() => {
    if (!open) return;
    box.current.scrollTop = 0;
    title.current.focus({ preventScroll: true });
  }, [open, index]);

  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const all = [...box.current.querySelectorAll('a, button')], at = document.activeElement;
      if (e.shiftKey && (at === all[0] || at === title.current)) { e.preventDefault(); all.at(-1).focus(); }
      else if (!e.shiftKey && at === all.at(-1)) { e.preventDefault(); all[0].focus(); }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open, onClose]);

  const p = projects[shown], next = (shown + 1) % projects.length;
  return (
    <div id="room" ref={box} className={open ? 'show' : ''} role="dialog" aria-modal="true" aria-labelledby="room-title" style={{ '--c': p.color, '--on-light': p.onLight, '--on-dark': p.onDark }}>
      <div className="bar"><div className="wrap"><button onClick={onClose}>&larr; Back to the doors</button><button onClick={() => onSwap(next)}>Next: {projects[next].name}</button></div></div>
      <div className="wrap" key={p.id}>
        <div className="top">
          <div>
            <h2 id="room-title" ref={title} tabIndex={-1}>{p.name}</h2>
            <p>{p.lead}</p>
            <ul className="badges" aria-label="Built with">
              {p.stack.split(', ').map((t) => { const icon = logoFor(t); return <li key={t}>{icon && <Logo icon={icon} />}{t}</li>; })}
            </ul>
            <div className="row">
              <a className="btn" href={p.live} target="_blank" rel="noopener">Open live site</a>
              {p.code.map(([label, url]) => <a key={url} className="btn line" href={url} target="_blank" rel="noopener">{label}</a>)}
            </div>
          </div>
          <div className="laptop"><img src={`./img/${p.id}.webp`} width="1440" height="900" alt={`Screenshot of ${p.name}`} /></div>
        </div>
        <div className="pile">
          {p.cards.map(([big, head, text], k) => (
            <article key={big} style={{ top: 84 + k * 16 }}><div className="big">{big}</div><div><h3>{head}</h3><p>{text}</p></div></article>
          ))}
        </div>
        <div className="next"><button className="btn" onClick={() => onSwap(next)}>Next door: {projects[next].name}</button></div>
      </div>
    </div>
  );
}
