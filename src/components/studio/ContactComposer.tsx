import { useState } from 'react';
import { profile } from '../../data/profile';
import SectionHead from '../home/SectionHead';

/**
 * Contact: one primary action (email), a copy button, and the other ways to reach me beside it.
 * There is no form: nothing on this site collects input. Email opens the visitor's own mail app.
 */
export default function ContactComposer() {
  const [note, setNote] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setNote('Address copied.'); }
    catch { setNote('Copy is blocked here. Select the address in the list instead.'); }
  };

  return (
    <section className="contact sec band band--ink band--wipe" id="contact" aria-labelledby="contact-h">
      <div className="contact__in">
        <SectionHead id="contact-h" title="Get in touch.">
          Open to roles, projects, or a conversation about design systems.
        </SectionHead>
        <div className="contact__grid">
          <div className="contact__main">
            <a className="btn-c btn-c--lg" href={`mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}`}>Email me</a>
            <button type="button" className="contact__copy" onClick={copy}>Copy address</button>
            <p className="contact__note" role="status">{note}</p>
          </div>
          <div className="contact__side">
            <h3 className="contact__or">Or reach me directly</h3>
            <ul className="contact__links">
              <li><a href={`mailto:${profile.email}`}><b>Email</b><span>{profile.email}</span></a></li>
              <li><a href="/Vijaya_Chandra_Jonnadula.pdf" download="Vijaya_Chandra_Jonnadula.pdf"><b>Resume</b><span>PDF download</span></a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><b>LinkedIn</b><span>vijaya-chandra</span></a></li>
              <li><a href={profile.github} target="_blank" rel="noopener noreferrer"><b>GitHub</b><span>vijayachandrajonnadula-byte</span></a></li>
            </ul>
            <p className="contact__loc">{profile.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
