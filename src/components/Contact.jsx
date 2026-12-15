import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { profile } from '../data.js';

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for pages opened without https
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(ta);
  if (!ok) throw new Error('copy failed');
}

const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState('');
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    try {
      await copyText(profile.email);
      setCopied(true);
      setToast('Email copied to clipboard');
    } catch {
      setToast(profile.email);
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setCopied(false); setToast(''); }, 1800);
  };

  const items = [
    { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    profile.phone && { icon: 'phone', label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { icon: 'pin', label: 'Location', value: profile.location },
    profile.github && { icon: 'github', label: 'GitHub', value: shortUrl(profile.github), href: profile.github, external: true },
    profile.linkedin && { icon: 'linkedin', label: 'LinkedIn', value: shortUrl(profile.linkedin), href: profile.linkedin, external: true },
  ].filter(Boolean);

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-card">
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p className="eyebrow">06 — Contact</p>
            <h2>Let's work together.</h2>
            <p>I'm currently open to junior developer and full-stack roles. If you have an opportunity or just want to say hello, my inbox is open.</p>
            <div className="email-row">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}><Icon name="mail" /> Send an email</a>
              <button className="btn btn-ghost" type="button" onClick={handleCopy}>
                <Icon name="copy" /> <span>{copied ? 'Copied!' : 'Copy email'}</span>
              </button>
            </div>
          </div>
          <ul className="contact-list">
            {items.map((it) => {
              const inner = (
                <>
                  <span className="ci"><Icon name={it.icon} /></span>
                  <span><small>{it.label}</small><strong>{it.value}</strong></span>
                </>
              );
              return (
                <li key={it.label}>
                  {it.href ? (
                    <a href={it.href} {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
                  ) : (
                    <div className="row">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </section>
  );
}
