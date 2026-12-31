import { useRef } from 'react';
import { links } from '../data.js';
import { calm, gsap, useGSAP } from '../motion.js';
import LabelMaker from './LabelMaker.jsx';

export default function Hero({ theme }) {
  const root = useRef(null);

  useGSAP(() => {
    if (calm()) return;
    gsap.from('.intro > *', { y: 34, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 });
    gsap.from('.me img', { yPercent: 9, duration: 1.1, ease: 'power3.out' });
  }, { scope: root });

  return (
    <section id="home" ref={root}>
      <div className="sun" aria-hidden="true" />
      <div className="wrap stage">
        <div className="intro">
          <h1>Hi, I'm Rehan&nbsp;Shah. <span>I work as a</span></h1>
          <LabelMaker />
          <p>Software Engineering student at FAST NUCES. I build web apps and AI tools, then put them online for people to use.</p>
          <div className="row">
            <a className="btn" href="#work">See my projects</a>
            <a className="btn line" href={links.cv} target="_blank" rel="noopener">Download CV</a>
          </div>
        </div>
        <div className="figure">
        <div className="smoke" aria-hidden="true"><i /><i /></div>
        <div className="me">
          {['day', 'night'].map((time) => {
            const on = (time === 'night') === (theme === 'dark');
            return (
              <img key={time} className={on ? 'on' : ''} src={`./img/rehan-${time}-1100.webp`} srcSet={`./img/rehan-${time}-600.webp 600w, ./img/rehan-${time}-1100.webp 1024w`} sizes="(max-width: 820px) 100vw, 680px"
                width="1024" height="1536" alt={on ? 'Portrait of Rehan Shah' : ''} draggable="false" decoding={on ? 'auto' : 'async'} fetchPriority={on ? 'high' : 'low'} />
            );
          })}
        </div>
        </div>
      </div>
      <div className="facts"><ul className="wrap"><li>Open to internships</li><li>Four projects live</li><li>Graduating June 2027</li></ul></div>
    </section>
  );
}
