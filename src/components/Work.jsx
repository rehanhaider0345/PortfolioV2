import { useImperativeHandle, useRef, useState } from 'react';
import { projects, smaller } from '../data.js';
import { calm, gsap, useGSAP } from '../motion.js';
import Door from './Door.jsx';

export default function Work({ ref, onEnter }) {
  const root = useRef(null), stage = useRef(null), hall = useRef(null), doors = useRef([]);
  const [near, setNear] = useState(-1);

  useImperativeHandle(ref, () => ({
    /* Open the door, then move the camera through it. */
    async enter(i) {
      const door = doors.current[i];
      door.classList.add('open');
      if (calm()) return;
      door.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      await gsap.to({}, { duration: 0.5 });
      document.body.classList.add('locked');
      stage.current.classList.add('zoom');
      door.classList.add('through');
      const d = door.querySelector('.opening').getBoundingClientRect(), h = hall.current.getBoundingClientRect();
      const x = d.left + d.width / 2, y = d.top + d.height * 0.42;
      gsap.set(hall.current, { transformOrigin: `${x - h.left}px ${y - h.top}px` });
      gsap.to(hall.current, { x: innerWidth / 2 - x, y: innerHeight / 2 - y, scale: Math.max(innerWidth / d.width, innerHeight / d.height) * 1.12, duration: 0.95, ease: 'power3.inOut' });
      await gsap.to({}, { duration: 0.62 });
    },
    async leave(i) {
      const door = doors.current[i];
      if (stage.current.classList.contains('zoom')) {
        document.body.classList.add('locked');
        await gsap.to(hall.current, { x: 0, y: 0, scale: 1, duration: calm() ? 0 : 0.85, ease: 'power3.inOut', overwrite: true });
        gsap.set(hall.current, { clearProps: 'all' });
        stage.current.classList.remove('zoom');
        document.body.classList.remove('locked');
      }
      door.classList.remove('open', 'through');
      setNear(-1);
      door.focus({ preventScroll: stageVisible(stage.current) });
    },
  }), []);

  useGSAP(() => {
    if (calm()) return;
    gsap.from('.title > *', { y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: root.current, start: 'top 70%' } });
    gsap.from('.smaller li', { y: 40, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.smaller', start: 'top 80%' } });
  }, { scope: root });

  const p = projects[near];
  return (
    <section id="work" ref={root}>
      <div className="sun" aria-hidden="true" />
      <div className="wrap title"><h2>Four doors. Four real projects.</h2><p>Each one is live. Open any door to walk in.</p></div>
      <div id="stage" ref={stage}>
        <div id="hall" ref={hall}>
          <div className="wrap doors" data-near={near}>
            {projects.map((q, i) => (
              <button key={q.id} className={`entry ${near < 0 || near === i ? '' : (near < 2) === (i < 2) ? 'away' : 'under'}`} ref={(el) => { doors.current[i] = el; }}
                aria-label={`Open ${q.name}, ${q.kind}`} onClick={() => onEnter(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setNear(i)} onPointerLeave={() => setNear(-1)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && setNear(i)} onBlur={() => setNear(-1)}>
                <Door {...q} curve={i % 2 ? 'right' : 'left'}><img src={`./img/${q.id}.webp`} alt="" loading="lazy" /></Door>
              </button>
            ))}
            {p && (
              <div className={`about ${near < 2 ? 'after' : 'before'}`} key={p.id} aria-hidden="true">
                <h3>{p.name}</h3><p>{p.lead}</p>
                <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="wrap smaller">
        <h3>Smaller things I built</h3>
        <ul>{smaller.map((s) => (
          <li key={s.name} style={{ '--k': s.color }}><b>{s.name}</b><p>{s.text}</p>{s.code && <a href={s.code} target="_blank" rel="noopener" aria-label={`Code for ${s.name}`}>Read the code</a>}</li>
        ))}</ul>
      </div>
    </section>
  );
}

function stageVisible(el) {
  const r = el.getBoundingClientRect();
  return r.top < innerHeight && r.bottom > 0;
}
