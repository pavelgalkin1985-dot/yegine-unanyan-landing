import { contacts } from '../../data/contacts';
import { heroFacts, specialist } from '../../data/siteContent';
import { FramedImage } from '../ui/FramedImage';

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Комплексная медицинская и психологическая помощь</p>
        <h1 id="hero-title">{specialist.fullName}</h1>
        <p className="hero-role">{specialist.role}</p>
        <p className="hero-lead">
          Бережная комплексная помощь на стыке доказательной медицины, психологии и психотерапевтических подходов. Стаж —{' '}
          <strong className="experience-years">11 лет</strong>. Индивидуальный маршрут и конфиденциальное пространство для восстановления внутренней опоры.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href={contacts.telegram.href} target="_blank" rel="noopener noreferrer">
            {contacts.telegram.ctaLabel}
          </a>
          <a className="button button--ghost" href="#requests">
            Узнать, с чем можно обратиться
          </a>
        </div>
        <ul className="fact-list" aria-label="Ключевые факты">
          {heroFacts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
      <div className="hero-visual">
        <FramedImage image="hero" />
      </div>
    </section>
  );
}
