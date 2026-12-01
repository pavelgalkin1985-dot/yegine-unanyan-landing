import { trustCards } from '../../data/siteContent';
import { SectionHeading } from '../ui/SectionHeading';

export function TrustSection() {
  return (
    <section className="section trust-section">
      <SectionHeading eyebrow="Профессиональный подход" title="Почему выбирают меня?" />
      <div className="trust-grid">
        {trustCards.map((item) => (
          <article className="content-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
