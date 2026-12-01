import { requestCards } from '../../data/siteContent';
import { SectionHeading } from '../ui/SectionHeading';

export function RequestsSection() {
  return (
    <section className="section" id="requests">
      <SectionHeading
        eyebrow="Направления работы"
        title="С какими запросами я работаю"
      />
      <div className="request-grid">
        {requestCards.map((card, index) => (
          <article className="content-card content-card--large" key={card.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{card.title}</h3>
            <ul className="request-points">
              {card.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
