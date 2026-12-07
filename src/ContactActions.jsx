import { useEffect, useRef, useState } from 'react';
import { assetHref } from './ProjectMedia';

export default function ContactActions({ email, resume, resumeDetailed, linkedin, github }) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState('');
  const resetTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyEmail() {
    window.clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setMessage('Email address copied.');
      resetTimer.current = window.setTimeout(() => {
        setCopied(false);
        setMessage('');
      }, 2000);
    } catch {
      setCopied(false);
      setMessage(`Could not copy automatically. Email me at ${email}.`);
    }
  }

  const profiles = [
    { title: 'LinkedIn', subtitle: 'Work history, recommendations & network', href: linkedin },
    { title: 'GitHub', subtitle: 'Open-source projects & code repositories', href: github },
    { title: 'Detailed CV', subtitle: 'Full project breakdown & technical stack', href: assetHref(resumeDetailed) },
  ];

  return <div className="contact-action-card">
    <div className="contact-action-card__direct">
      <h2>Direct contact</h2>
      <div className="contact-action-card__buttons">
        <a className="button button--primary" href={`mailto:${email}`}>Email Diego <span aria-hidden="true">↗</span></a>
        <a className="button button--secondary" href={assetHref(resume)} download>Download résumé <span aria-hidden="true">↓</span></a>
      </div>
      <p className="contact-action-card__copy-label">Or copy email address</p>
      <button type="button" className="contact-action-card__copy" onClick={copyEmail} aria-label={`${email} ${copied ? "Copied ✓" : "Copy"} email address`}>
        <span className="contact-action-card__email">{email}</span>
        <span className={copied ? 'contact-action-card__copied' : ''} aria-hidden="true">{copied ? 'Copied ✓' : 'Copy'}</span>
      </button>
      <p className="contact-action-card__note">Usually responds within 24 hours.</p>
      <p className="contact-action-card__status sr-only" role="status" aria-live="polite">{message}</p>
    </div>
    <div className="contact-action-card__profiles">
      <h2>Profiles &amp; credentials</h2>
      <ul>{profiles.map(profile => <li key={profile.title}><a href={profile.href}>
        <span><strong>{profile.title}</strong><small>{profile.subtitle}</small></span>
        <span className="contact-action-card__arrow" aria-hidden="true">↗</span>
      </a></li>)}</ul>
    </div>
  </div>;
}
