import { useEffect, useRef } from 'react';
import { groups } from '../tech.js';
import { calm } from '../motion.js';
import Logo from './Logo.jsx';

/* One push on a hanging logo: it swings and settles. Pushes add up, so a second one never jumps. */
function push(el, angle, delay = 0) {
  const frames = Array.from({ length: 37 }, (_, i) => {
    const t = i / 36;
    return { transform: `rotate(${(angle * Math.exp(-4.2 * t) * Math.sin(t * Math.PI * 6) * (1 - t)).toFixed(2)}deg)` };
  });
  el.animate(frames, { duration: 2600, delay, composite: 'add' });
}

/* The tech stack hangs from brass rails, like the bulb. */
export default function Stack() {
  const root = useRef(null);

  useEffect(() => {
    if (calm()) return;
    const shelves = [...root.current.querySelectorAll('.shelf')];
    shelves.forEach((s) => s.classList.add('wait'));
    const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      target.classList.toggle('live', isIntersecting); // the idle sway only runs on screen
      if (!isIntersecting || !target.classList.contains('wait')) return;
      target.classList.remove('wait');
      target.querySelectorAll('.hang').forEach((el, i) => {
        el.animate([{ opacity: 0, translate: '0 -70px' }, { opacity: 1, translate: '0 0' }], { duration: 620, delay: i * 80, easing: 'cubic-bezier(.3, 1.5, .5, 1)', fill: 'backwards' });
        push(el, i % 2 ? -20 : 20, i * 80 + 160);
      });
    }), { threshold: 0.3 });
    shelves.forEach((s) => seen.observe(s));
    return () => { seen.disconnect(); shelves.forEach((s) => s.classList.remove('wait')); };
  }, []);

  /* Passing the cursor through pushes each logo the way the cursor is moving. */
  const nudge = (e) => {
    if (calm()) return;
    const speed = Math.max(-26, Math.min(26, (e.movementX || 6) * 1.6));
    push(e.currentTarget, -(Math.sign(speed) * Math.max(9, Math.abs(speed))));
  };

  return (
    <section id="stack" ref={root}>
      <div className="wrap">
        <h2>My tech stack</h2>
        <div className="shelves">
          {groups.map((g) => (
            <div className="shelf" key={g.name} style={{ '--n': g.items.length }}>
              <h3>{g.name}</h3>
              <ul>
                {g.items.map(([name, icon, light, dark, size = 1], i) => (
                  <li className="hang" key={name} onPointerEnter={nudge} style={{ '--kl': light, '--kd': dark, '--size': size, '--i': i }}>
                    <span className="sway"><i className="string" /><span className="charm"><Logo icon={icon} /></span><b>{name}</b></span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
