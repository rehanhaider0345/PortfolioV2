import { useEffect, useState } from 'react';
import { links } from '../data.js';

const items = [['Projects', '#work'], ['Tech stack', '#stack'], ['My story', '#story'], ['Contact', '#contact']];

export default function Header() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const key = (e) => e.key === 'Escape' && setMenu(false);
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [menu]);

  return (
    <header className={menu ? 'menu-open' : ''}>
      <nav className="wrap" aria-label="Main">
        <a className="brand" href="#home">Rehan Shah</a>
        <div className="links" id="menu">
          {items.map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}
        </div>
        <a className="btn" href={links.cv} target="_blank" rel="noopener">CV</a>
        <button className="burger" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
      </nav>
    </header>
  );
}
