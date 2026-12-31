import { useEffect, useRef, useState } from 'react';
import { story } from '../data.js';

export default function Story() {
  const items = useRef([]);
  const [on, setOn] = useState(0);

  /* The event crossing a line 60% down the screen is the current one. */
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      const hit = entries.filter((e) => e.isIntersecting).at(-1);
      if (hit) setOn(items.current.indexOf(hit.target));
    }, { rootMargin: '-59% 0px -40% 0px' });
    items.current.forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  return (
    <section id="story">
      <div className="glows" aria-hidden="true"><div>{story.map((s, i) => <i key={s.year} className={i === on ? 'on' : ''} style={{ '--g': s.glow }} />)}</div></div>
      <div className="wrap">
        <div className="pin">
          <h2>How I got here</h2>
          <div className="year" aria-hidden="true">
            {[...story[on].year].map((n, i) => (
              <div key={i} style={{ transform: `translateY(${-n}em)` }}>{[...'0123456789'].map((d) => <span key={d}>{d}</span>)}</div>
            ))}
          </div>
        </div>
        <ol className="events">
          {story.map((s, i) => (
            <li key={s.year} className={i === on ? 'on' : ''} ref={(el) => { items.current[i] = el; }}><small>{s.when}</small><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
