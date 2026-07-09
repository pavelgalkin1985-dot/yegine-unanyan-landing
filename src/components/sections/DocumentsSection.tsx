import { documentCards } from '../../data/siteContent';
import { assetUrl } from '../../utils/assetUrl';
import { SectionHeading } from '../ui/SectionHeading';

export function DocumentsSection() {
  return (
    <section className="section documents-section" id="documents">
      <SectionHeading
        eyebrow="Документы"
        title="Образование и профессиональная подготовка"
        text="Ключевые дипломы и сертификаты, подтверждающие медицинское образование, подготовку в терапии, психологии и дополнительных профессиональных направлениях."
      />
      <p className="document-note">В публичных превью скрыты только серийные и регистрационные номера документов.</p>
      <div className="document-grid">
        {documentCards.map((item) => (
          <article className="document-card" key={item.title}>
            <a className="document-card__image" href={assetUrl(item.image)} target="_blank" rel="noopener noreferrer">
              <img src={assetUrl(item.image)} alt={item.alt} loading="lazy" />
            </a>
            <div className="document-card__copy">
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
