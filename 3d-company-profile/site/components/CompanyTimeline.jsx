'use client';

import { useState } from 'react';
import { withBasePath } from '@/lib/paths';

function TimelineMark({ index }) {
  const paths = [
    <><path key="a" d="M13 5v14M5 12h16" /><circle key="b" cx="13" cy="12" r="5" /></>,
    <><path key="a" d="M4 18h18M7 18V9h5v9m3 0V5h5v13" /><path key="b" d="m5 7 5-4 4 3 7-4" /></>,
    <><path key="a" d="M4 6h6v6H4zM16 4h6v6h-6zM10 16h6v6h-6z" /><path key="b" d="M10 9h6m3 1v6m-6 0v-4" /></>,
    <><circle key="a" cx="13" cy="13" r="8" /><path key="b" d="M13 5v16M5 13h16M8 8l10 10M18 8 8 18" /></>,
  ];
  return <svg viewBox="0 0 26 26" aria-hidden="true" focusable="false">{paths[index]}</svg>;
}

export default function CompanyTimeline({ content }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = content.timeline[activeIndex];

  return (
    <section id="history" className="history-section chapter-section" data-chapter="03" aria-labelledby="history-title">
      <div className="history-backdrop" aria-hidden="true">
        <img src={withBasePath('/assets/scenes/07-history-3d.webp')} alt="" width="1536" height="1024" loading="lazy" decoding="async" />
      </div>

      <div className="section-intro history-intro sheet-width">
        <h2 id="history-title">{content.timelineTitle}</h2>
        <p>{content.timelineIntro}</p>
      </div>

      <div className="timeline-console sheet-width">
        <div className="timeline-track" role="group" aria-label={content.lang === 'th' ? 'เลือกหมุดหมายประวัติบริษัท' : 'Select a company milestone'}>
          <span className="timeline-line" aria-hidden="true"><i style={{ '--timeline-progress': activeIndex / (content.timeline.length - 1) }} /></span>
          {content.timeline.map((item, index) => (
            <button
              type="button"
              key={item.year}
              className={activeIndex === index ? 'is-active' : ''}
              onClick={() => setActiveIndex(index)}
              aria-pressed={activeIndex === index}
              aria-controls="timeline-active-panel"
            >
              <span className="timeline-node"><TimelineMark index={index} /></span>
              <strong>{item.year}</strong>
              <small>{item.title}</small>
            </button>
          ))}
        </div>

        <article id="timeline-active-panel" className="timeline-panel" aria-live="polite">
          {active.watermark && <span className="timeline-watermark" aria-hidden="true">{active.watermark}</span>}
          <p className="timeline-year">{active.year}</p>
          <div>
            <h3>{active.title}</h3>
            <p>{active.body}</p>
          </div>
          <strong>{active.metric}</strong>
        </article>
      </div>
    </section>
  );
}
