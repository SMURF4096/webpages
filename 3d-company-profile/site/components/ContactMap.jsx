const mapEmbedUrl = 'https://www.google.com/maps?q=Bangna+Tower+C,+Bangna-Trad+Road,+Bangkaew,+Bangplee,+Samut+Prakan+10540&output=embed';
const directionsUrl = 'https://maps.app.goo.gl/a13MvJsmK1E9HQJr9';

export default function ContactMap({ content }) {
  return (
    <div className="contact-map sheet-width">
      <iframe
        src={mapEmbedUrl}
        title={content.contact.mapLabel}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="map-plate">
        <span>{content.lang === 'th' ? 'สำนักงาน / OFFICE' : 'OFFICE / SAMUT PRAKAN'}</span>
        <strong>{content.contact.mapLabel}</strong>
        <a href={directionsUrl} target="_blank" rel="noreferrer">
          {content.contact.mapCta}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
