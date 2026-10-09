'use client';

import { useEffect, useRef } from 'react';
import SiteHeader from './SiteHeader';
import Walkthrough from './Walkthrough';
import SystemExplorer from './SystemExplorer';
import CompanyTimeline from './CompanyTimeline';
import ClientEvidence from './ClientEvidence';
import ContactMap from './ContactMap';
import { withBasePath } from '@/lib/paths';

function UtilityIcon({ type }) {
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /></>,
    phone: <path d="M7 3 4 5c-1 1 0 5 4 9s8 5 9 4l2-3-4-3-2 2c-2-1-4-3-5-5l2-2-3-4Z" />,
    download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M4 20h16" /></>,
    line: <><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /><path d="M7 11h.01M12 11h.01M17 11h.01" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{paths[type]}</svg>;
}

export default function InteractiveProfile({ content }) {
  const heroRef = useRef(null);
  const pointerFrameRef = useRef(0);
  const pointerEventRef = useRef(null);

  useEffect(() => {
    document.documentElement.lang = content.lang;
  }, [content.lang]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--page-progress', String(max > 0 ? window.scrollY / max : 0));
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      if (pointerFrameRef.current) cancelAnimationFrame(pointerFrameRef.current);
    };
  }, []);

  const moveHero = (event) => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    pointerEventRef.current = { target: event.currentTarget, x: event.clientX, y: event.clientY };
    if (pointerFrameRef.current) return;
    pointerFrameRef.current = requestAnimationFrame(() => {
      const point = pointerEventRef.current;
      if (!point) return;
      const bounds = point.target.getBoundingClientRect();
      const x = ((point.x - bounds.left) / bounds.width - 0.5) * 2;
      const y = ((point.y - bounds.top) / bounds.height - 0.5) * 2;
      point.target.style.setProperty('--pointer-x', x.toFixed(3));
      point.target.style.setProperty('--pointer-y', y.toFixed(3));
      pointerFrameRef.current = 0;
    });
  };

  const resetHero = (event) => {
    pointerEventRef.current = null;
    if (pointerFrameRef.current) {
      cancelAnimationFrame(pointerFrameRef.current);
      pointerFrameRef.current = 0;
    }
    event.currentTarget.style.setProperty('--pointer-x', '0');
    event.currentTarget.style.setProperty('--pointer-y', '0');
  };

  return (
    <div className="site-shell" data-language={content.lang}>
      <a className="skip-link" href="#main-content">{content.lang === 'th' ? 'ข้ามไปยังเนื้อหา' : 'Skip to content'}</a>
      <div className="page-progress" aria-hidden="true"><span /></div>
      <SiteHeader content={content} />

      <main id="main-content">
        <section id="profile" ref={heroRef} className="profile-hero" onPointerMove={moveHero} onPointerLeave={resetHero} aria-labelledby="hero-title">
          <picture className="hero-media">
            <source media="(max-width: 720px)" srcSet={content.scenes[0].mobile} />
            <img src={content.scenes[0].desktop} alt="" width="1536" height="1024" fetchPriority="high" />
          </picture>
          <div className="hero-grade" aria-hidden="true" />
          <div className="hero-blueprint blueprint-grid" aria-hidden="true">
            <svg viewBox="0 0 620 440">
              <g className="blueprint-frame">
                <path d="M76 340V118l132-72 132 72v222M208 46v294M76 340h430M340 118h166v222" />
                <path d="M104 150h76v70h-76zM236 150h76v70h-76zM368 150h110v70H368zM104 250h76v60h-76zM236 250h76v60h-76zM368 250h110v60H368z" />
              </g>
              <g className="blueprint-route">
                <path d="M24 382h136v-84h112v-108h154V92h154" />
                <circle cx="160" cy="382" r="7" /><circle cx="272" cy="298" r="7" /><circle cx="426" cy="190" r="7" /><circle cx="580" cy="92" r="7" />
              </g>
            </svg>
          </div>

          <div className="hero-content sheet-width">
            <h1 id="hero-title">{content.hero.title}</h1>
            <p>{content.hero.body}</p>
            <div className="hero-actions">
              <a className="primary-action" href="#systems">{content.hero.primary}<UtilityIcon type="arrow" /></a>
              <a className="stamp-action" href="#contact">{content.hero.secondary}</a>
            </div>
          </div>

          <dl className="hero-facts sheet-width">
            {content.hero.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>

        <div className="engineering-rail" aria-hidden="true">
          <ol className="sheet-width">
            {content.motionSteps.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
        </div>

        <Walkthrough content={content} />
        <SystemExplorer content={content} />
        <CompanyTimeline content={content} />
        <ClientEvidence content={content} />

        <section id="contact" className="contact-section chapter-section" data-chapter="05" aria-labelledby="contact-title">
          <div className="contact-blueprint blueprint-grid" aria-hidden="true">
            <svg viewBox="0 0 420 260"><path d="M30 230h360M70 230V82l140-54 140 54v148M210 28v202M70 110h280M70 170h280" /><circle cx="210" cy="110" r="8" /><path className="contact-route" d="M20 200h96v-52h94v-58h190" /></svg>
          </div>
          <div className="contact-content sheet-width">
            <div>
              <h2 id="contact-title">{content.contact.title}</h2>
              <p>{content.contact.body}</p>
              <address>{content.contact.address}</address>
            </div>
            <div className="contact-actions">
              <a href="mailto:Estimate@ssintegration.co.th"><UtilityIcon type="mail" /><span>{content.contact.emailLabel}</span><UtilityIcon type="arrow" /></a>
              <a href="tel:+6627519100"><UtilityIcon type="phone" /><span>{content.contact.phoneLabel}</span><UtilityIcon type="arrow" /></a>
              <a href="https://lin.ee/ssintegration" target="_blank" rel="noreferrer"><UtilityIcon type="line" /><span>{content.contact.lineLabel}</span><UtilityIcon type="arrow" /></a>
              <a href={withBasePath('/downloads/ss-integration-company-profile.pdf')} download><UtilityIcon type="download" /><span>{content.contact.profileLabel}</span><UtilityIcon type="arrow" /></a>
            </div>
          </div>
          <ContactMap content={content} />
        </section>
      </main>

      <footer className="site-footer">
        <div className="sheet-width">
          <img src={withBasePath('/assets/ssi-logo.svg')} width="280" height="60" alt="SS Integration" />
          <p>{content.footerNote}</p>
          <div>
            <a href="https://www.ssintegration.co.th/">ssintegration.co.th</a>
            <span>© {new Date().getFullYear()} SS Integration Co., Ltd.</span>
          </div>
        </div>
      </footer>

      <div className="mobile-actions" aria-label={content.lang === 'th' ? 'ติดต่อด่วน' : 'Quick contact'}>
        <a href="tel:+6627519100"><UtilityIcon type="phone" />{content.lang === 'th' ? 'โทร' : 'Call'}</a>
        <a href="mailto:Estimate@ssintegration.co.th"><UtilityIcon type="mail" />{content.lang === 'th' ? 'ส่งอีเมล' : 'Email'}</a>
      </div>
    </div>
  );
}
