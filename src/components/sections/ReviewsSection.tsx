import { testimonialSources, testimonials } from '../../data/siteContent';
import { SectionHeading } from '../ui/SectionHeading';

export function ReviewsSection() {
  return (
    <section className="section reviews-section" id="reviews">
      <SectionHeading
        eyebrow="Отзывы"
        title="Отзывы пациентов"
        text="Короткие выжимки из публичных источников без персональных данных и чувствительных медицинских подробностей."
      />
      <div className="review-grid" aria-label="Отзывы пациентов">
        {testimonials.map((item) => (
          <article className="review-card" key={item.text}>
            <span>{item.source}</span>
            <p>{item.text}</p>
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              Источник
            </a>
          </article>
        ))}
      </div>
      <div className="source-links" aria-label="Ссылки на источники отзывов">
        {testimonialSources.map((source) => (
          <a className="button button--ghost" href={source.href} target="_blank" rel="noopener noreferrer" key={source.href}>
            {source.label}
          </a>
        ))}
      </div>
    </section>
  );
}
