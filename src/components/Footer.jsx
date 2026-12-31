import { links } from '../data.js';

const out = { target: '_blank', rel: 'noopener' };

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="who"><b>Syed Muhammad Rehan Haider</b><p>Software Engineering student at FAST NUCES. Open to internships.</p></div>
        <nav aria-label="Footer"><a href="#work">Projects</a><a href="#stack">Tech stack</a><a href="#story">My story</a><a href="#contact">Contact</a></nav>
        <nav aria-label="Profiles"><a href={links.github} {...out}>GitHub</a><a href={links.linkedin} {...out}>LinkedIn</a><a href={links.instagram} {...out}>Instagram</a><a href={links.cv} {...out}>Download CV</a></nav>
        <div className="end"><a href={`mailto:${links.email}`}>{links.email}</a><a href="#home">Back to top</a></div>
      </div>
    </footer>
  );
}
