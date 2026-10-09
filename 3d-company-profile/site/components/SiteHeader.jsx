'use client';

import { useEffect, useState } from 'react';
import { withBasePath } from '@/lib/paths';

export default function SiteHeader({ content }) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');

  useEffect(() => {
    const close = () => setOpen(false);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const sections = content.nav
      .map(([id]) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-22% 0px -62% 0px', threshold: [0, 0.15, 0.4, 0.7] });
    sections.forEach((section) => observer.observe(section));
    window.addEventListener('resize', close, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', close);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [content.nav]);

  return (
    <header className="site-header">
      <a className="brand-link" href={content.lang === 'th' ? withBasePath('/') : withBasePath('/en/')} aria-label="SS Integration home">
        <img src={withBasePath('/assets/ssi-logo.svg')} width="280" height="60" alt="SS Integration" />
      </a>

      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="primary-navigation"
        aria-label={open
          ? (content.lang === 'th' ? 'ปิดเมนูหลัก' : 'Close navigation')
          : (content.lang === 'th' ? 'เปิดเมนูหลัก' : 'Open navigation')}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav id="primary-navigation" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label={content.lang === 'th' ? 'เมนูหลัก' : 'Primary navigation'}>
        {content.nav.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className={activeSection === id ? 'is-active' : ''}
            aria-current={activeSection === id ? 'location' : undefined}
            onClick={() => {
              setActiveSection(id);
              setOpen(false);
            }}
          >{label}</a>
        ))}
        <a className="language-link" href={content.languageHref} hrefLang={content.lang === 'th' ? 'en' : 'th'}>{content.languageLabel}</a>
      </nav>

      <a className="header-cta" href="#contact">{content.headerCta}</a>
    </header>
  );
}
