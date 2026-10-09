'use client';

import { useState } from 'react';

function StepArrow({ direction = 'next' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={direction === 'next' ? 'M5 12h14m-6-6 6 6-6 6' : 'M19 12H5m6-6-6 6 6 6'} />
    </svg>
  );
}

export default function Walkthrough({ content }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = content.scenes[activeIndex];
  const lastIndex = content.scenes.length - 1;

  const selectStep = (index) => setActiveIndex(Math.max(0, Math.min(lastIndex, index)));

  return (
    <section id="journey" className="journey-section chapter-section" data-chapter="01" aria-labelledby="journey-title">
      <div className="section-intro sheet-width">
        <h2 id="journey-title">{content.journeyTitle}</h2>
        <p>{content.journeyIntro}</p>
      </div>

      <div className="process-console sheet-width">
        <div className="process-viewport">
          <picture key={active.id} className="process-picture">
            <source media="(max-width: 720px)" srcSet={active.mobile} />
            <img src={active.desktop} alt="" width="1536" height="1024" loading="lazy" decoding="async" />
          </picture>
          <div className="process-shade" aria-hidden="true" />
          <div className="process-route" aria-hidden="true">
            <span style={{ '--route-progress': activeIndex / lastIndex }} />
          </div>

          <article id="process-active-panel" className="process-glass" aria-live="polite">
            <p className="process-index">{String(activeIndex + 1).padStart(2, '0')} / {String(content.scenes.length).padStart(2, '0')}</p>
            <h3>{active.title}</h3>
            <p>{active.body}</p>
            <ul>
              {active.proof.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </div>

        <div className="process-steps" role="group" aria-label={content.lang === 'th' ? 'ขั้นตอนการทำงาน' : 'Engineering work stages'}>
          {content.scenes.map((scene, index) => (
            <button
              type="button"
              key={scene.id}
              className={activeIndex === index ? 'is-active' : ''}
              onClick={() => selectStep(index)}
              aria-pressed={activeIndex === index}
              aria-controls="process-active-panel"
            >
              <span className="process-step-number">{String(index + 1).padStart(2, '0')}</span>
              <span>{scene.label}</span>
            </button>
          ))}
        </div>

        <div className="process-pager">
          <button type="button" onClick={() => selectStep(activeIndex - 1)} disabled={activeIndex === 0}>
            <StepArrow direction="previous" />
            {content.lang === 'th' ? 'ขั้นตอนก่อนหน้า' : 'Previous stage'}
          </button>
          <p>{active.label}</p>
          <button type="button" onClick={() => selectStep(activeIndex + 1)} disabled={activeIndex === lastIndex}>
            {content.lang === 'th' ? 'ขั้นตอนถัดไป' : 'Next stage'}
            <StepArrow />
          </button>
        </div>
      </div>

      <noscript>
        <div className="noscript-scenes sheet-width">
          {content.scenes.map((scene) => <article key={scene.id}><h3>{scene.title}</h3><p>{scene.body}</p></article>)}
        </div>
      </noscript>
    </section>
  );
}
