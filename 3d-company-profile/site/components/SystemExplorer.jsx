'use client';

import { useState } from 'react';
import EngineeringIcon from './EngineeringIcon';

const positions = {
  electrical: { x: 18, y: 18 },
  hvac: { x: 10, y: 50 },
  plumbing: { x: 18, y: 82 },
  bms: { x: 82, y: 18 },
  maintenance: { x: 90, y: 50 },
  consulting: { x: 82, y: 82 },
};

const routes = {
  electrical: 'M180 94 C300 94 330 190 500 260',
  hvac: 'M100 260 H500',
  plumbing: 'M180 426 C300 426 330 330 500 260',
  bms: 'M820 94 C700 94 670 190 500 260',
  maintenance: 'M900 260 H500',
  consulting: 'M820 426 C700 426 670 330 500 260',
};

export default function SystemExplorer({ content }) {
  const [activeId, setActiveId] = useState(content.systems[0].id);
  const active = content.systems.find((system) => system.id === activeId) ?? content.systems[0];

  return (
    <section id="systems" className="systems-section chapter-section" data-chapter="02" aria-labelledby="systems-title">
      <div className="section-intro sheet-width">
        <h2 id="systems-title">{content.systemsTitle}</h2>
        <p>{content.systemsIntro}</p>
      </div>

      <div className="systems-console sheet-width">
        <div className="system-network" role="group" aria-label={content.lang === 'th' ? 'โครงข่ายระบบวิศวกรรม' : 'Connected engineering systems'}>
          <svg className="network-lines" viewBox="0 0 1000 520" aria-hidden="true">
            <defs>
              <filter id="signal-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <g className="network-base">
              {Object.values(routes).map((path) => <path key={path} d={path} />)}
            </g>
            <g className="network-flow">
              {Object.values(routes).map((path) => <path key={path} d={path} />)}
            </g>
            <g className="network-particles">
              {Object.entries(routes).map(([id, path], index) => (
                <circle key={id} className={`flow-particle ${activeId === id ? 'is-active' : ''}`} r={activeId === id ? 9 : 5} filter="url(#signal-glow)">
                  <animateMotion path={path} dur={`${2.15 + index * 0.12}s`} begin={`${index * -0.36}s`} repeatCount="indefinite" />
                </circle>
              ))}
            </g>
            <path key={activeId} className="network-active" d={routes[activeId]} />
            <circle className="network-pulse" cx="500" cy="260" r="12" />
          </svg>

          <div className="network-core" aria-hidden="true">
            <span>SSI</span>
            <small>{content.lang === 'th' ? 'ศูนย์ประสานระบบ' : 'Coordination core'}</small>
          </div>

          <div className="network-status" aria-hidden="true">
            <i />
            <span>{content.lang === 'th' ? 'สัญญาณประสานงานแบบเรียลไทม์' : 'Live coordination signal'}</span>
          </div>

          {content.systems.map((system) => (
            <button
              key={system.id}
              type="button"
              className={`system-node ${activeId === system.id ? 'is-active' : ''}`}
              style={{ '--node-x': `${positions[system.id].x}%`, '--node-y': `${positions[system.id].y}%` }}
              onClick={() => setActiveId(system.id)}
              aria-pressed={activeId === system.id}
              aria-controls="active-system-detail"
            >
              <EngineeringIcon name={system.icon} />
              <span>{system.label}</span>
              <small>{system.title}</small>
            </button>
          ))}
        </div>

        <article id="active-system-detail" className="system-detail-glass" aria-live="polite">
          <div className="detail-heading">
            <div className="detail-mark"><EngineeringIcon name={active.icon} /></div>
            <div>
              <p>{active.label}</p>
              <h3>{active.title}</h3>
            </div>
          </div>
          <p className="detail-description">{active.description}</p>
          <ul>
            {active.deliverables.map((item, index) => (
              <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
