'use client';

import { useState } from 'react';

export default function ClientEvidence({ content }) {
  const [activeId, setActiveId] = useState(content.clientGroups[0].id);
  const activeGroup = content.clientGroups.find((group) => group.id === activeId) ?? content.clientGroups[0];
  const organizationLabel = content.lang === 'th'
    ? 'องค์กร'
    : activeGroup.clients.length === 1 ? 'organization' : 'organizations';

  return (
    <section id="clients" className="clients-section chapter-section" data-chapter="04" aria-labelledby="clients-title">
      <div className="section-intro sheet-width">
        <h2 id="clients-title">{content.clientsTitle}</h2>
        <p>{content.clientsIntro}</p>
      </div>

      <div className="client-browser sheet-width">
        <div className="client-sector-filter" role="group" aria-label={content.lang === 'th' ? 'เลือกประเภทลูกค้า' : 'Choose a client sector'}>
          {content.clientGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              className={activeId === group.id ? 'is-active' : ''}
              onClick={() => setActiveId(group.id)}
              aria-pressed={activeId === group.id}
              aria-controls="active-client-sector"
            >
              <span>{group.label}</span>
              <small>{String(group.clients.length).padStart(2, '0')}</small>
            </button>
          ))}
        </div>

        <article id="active-client-sector" className="client-sector-panel" aria-live="polite">
          <header>
            <div>
              <span>{content.lang === 'th' ? 'ประเภทลูกค้า' : 'Selected sector'}</span>
              <h3>{activeGroup.label}</h3>
            </div>
            <p><strong>{String(activeGroup.clients.length).padStart(2, '0')}</strong> {organizationLabel}</p>
          </header>

          <ul key={activeGroup.id} className="client-wall">
            {activeGroup.clients.map((client) => (
              <li key={client.name}>
                <img src={client.src} alt={`${client.name} logo`} width="240" height="96" loading="lazy" decoding="async" />
                <span>{client.name}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <p className="rights-note sheet-width">
        {content.lang === 'th'
          ? 'โลโก้แสดงตามคำขอสำหรับการตรวจแบบภายใน เครื่องหมายการค้าเป็นของเจ้าของแต่ละราย และควรยืนยันสิทธิ์ก่อนเผยแพร่เว็บไซต์สู่สาธารณะ'
          : 'Logos are displayed as requested for internal design review. Each mark belongs to its respective owner; confirm display rights before public release.'}
      </p>
    </section>
  );
}
