import { useRef, useState } from 'react';
import { links } from '../data.js';
import { calm, gsap, useGSAP } from '../motion.js';
import Door from './Door.jsx';

export default function Contact() {
  const root = useRef(null);
  const [state, setState] = useState('idle'); // idle, sending, sent, failed

  useGSAP(() => {
    if (calm()) return;
    gsap.from('.last .leaf', { rotateY: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.last', start: 'top 65%' } });
    gsap.from('.write > *', { y: 36, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: root.current, start: 'top 65%' } });
  }, { scope: root });

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const res = await fetch(links.form, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setState('sent');
    } catch {
      setState('failed');
    }
  }

  return (
    <section id="contact" ref={root}>
      <div className="sun" aria-hidden="true" />
      <div className="wrap">
        <div className="two">
          <div className="write">
            <h2>This door is <span>still open.</span></h2>
            <p>I'm looking for internships and interesting projects. Tell me what you're working on.</p>
            <form onSubmit={send}>
              <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
              <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
              <label className="wide">Message<textarea name="message" rows={4} required maxLength={5000} /></label>
              <input className="trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="row wide">
                <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
                <a className="btn line" href={`mailto:${links.email}`}>Email me instead</a>
              </div>
              <p className="wide status" role="status">
                {state === 'sent' && 'Message sent. Thank you, I will reply by email.'}
                {state === 'failed' && `Your message was not sent. Please try again, or write to ${links.email}.`}
              </p>
            </form>
          </div>
          <div className="last" aria-hidden="true"><Door name="Yours" kind="Next project" icon="plus" color="#56627c" curve="right"><span className="note">Your project here</span></Door></div>
        </div>
      </div>
    </section>
  );
}
