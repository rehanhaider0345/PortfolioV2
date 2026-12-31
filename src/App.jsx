import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { projects } from './data.js';
import { calm } from './motion.js';
import Header from './components/Header.jsx';
import Bulb from './components/Bulb.jsx';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import Room from './components/Room.jsx';
import Stack from './components/Stack.jsx';
import Footer from './components/Footer.jsx';
import Story from './components/Story.jsx';
import Contact from './components/Contact.jsx';

const fromHash = () => projects.findIndex((p) => location.hash === `#project-${p.id}`);

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const [open, setOpen] = useState(fromHash); // index of the open project, or -1
  const work = useRef(null);
  const page = useRef(null);
  const burst = useRef(null);
  const busy = useRef(false);
  const openRef = useRef(open);
  openRef.current = open;

  /* The whole page snaps to the other light at once. A single burst from the bulb sells it. */
  const switchLight = useCallback((x, y) => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name=theme-color]').content = next === 'dark' ? '#080c15' : '#fdfaf3';
    try { localStorage.theme = next; } catch { /* private window */ }
    setTheme(next);
    if (calm()) return;
    // Only opacity and transform move here, so slow phones keep up.
    const el = burst.current;
    el.style.background = next === 'dark' ? '#000' : `radial-gradient(circle at ${x}px ${y}px, #fff 20%, #fff6dc)`;
    el.animate({ opacity: next === 'dark' ? [1, 0.85, 0] : [0.95, 0] }, { duration: next === 'dark' ? 420 : 520, easing: 'ease-out' });
  }, []);

  /* Projects live in the URL, so the browser's Back button closes them and links can be shared. */
  const sync = useCallback(async () => {
    const want = fromHash();
    const now = openRef.current;
    if (want === now || busy.current) return;
    busy.current = true;
    if (now < 0) { await work.current.enter(want); setOpen(want); }
    else if (want < 0) { flushSync(() => setOpen(-1)); /* the page must accept focus again */ await work.current.leave(now); }
    else setOpen(want);
    busy.current = false;
    if (fromHash() !== want) requestAnimationFrame(sync); // URL changed during the animation
  }, []);

  useEffect(() => {
    addEventListener('popstate', sync);
    return () => removeEventListener('popstate', sync);
  }, [sync]);

  const enter = (i) => {
    if (busy.current) return;
    history.pushState({ fromPage: true }, '', `#project-${projects[i].id}`);
    sync();
  };
  const swap = (i) => { history.replaceState(history.state, '', `#project-${projects[i].id}`); sync(); };
  const close = useCallback(() => {
    if (busy.current) return;
    if (history.state?.fromPage) history.back();
    else { history.replaceState(null, '', location.pathname + location.search); sync(); }
  }, [sync]);

  useEffect(() => {
    page.current.inert = open >= 0;
    document.body.classList.toggle('locked', open >= 0);
  }, [open]);

  return (
    <>
      <div id="page" ref={page}>
        <a className="skip" href="#work">Skip to projects</a>
        <Header />
        <Bulb lit={theme === 'dark'} onSwitch={switchLight} />
        <main>
          <Hero theme={theme} />
          <Work ref={work} onEnter={enter} />
          <Stack />
          <Story />
          <Contact />
        </main>
        <Footer />
      </div>
      <div id="burst" ref={burst} aria-hidden="true" />
      <Room index={open} onSwap={swap} onClose={close} />
    </>
  );
}
