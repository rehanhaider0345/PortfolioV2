import { useEffect, useState } from 'react';
import { roles } from '../data.js';
import { calm } from '../motion.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* Prints each role on a strip of tape, cuts it off, then prints the next one. */
export default function LabelMaker() {
  const [text, setText] = useState(roles[0]);
  const [state, setState] = useState('');

  useEffect(() => {
    if (calm()) return;
    let live = true;
    (async () => {
      for (let i = 1; live; i = (i + 1) % roles.length) {
        await wait(1500);
        while (live && (document.hidden || scrollY > innerHeight || document.body.classList.contains('locked'))) await wait(400);
        if (!live) return;
        setState('cut'); await wait(300);
        if (!live) return;
        setText(''); setState('printing');
        for (let n = 1; live && n <= roles[i].length; n++) { setText(roles[i].slice(0, n)); await wait(26); }
        if (live) setState('');
      }
    })();
    return () => { live = false; };
  }, []);

  return (
    <div className={`maker ${state}`} role="img" aria-label="Full-stack developer, AI app builder, software engineer">
      <div className="machine" />
      <div className="tape"><span>{text}</span></div>
    </div>
  );
}
