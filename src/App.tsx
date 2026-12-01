import { contacts } from './data/contacts';
import {
  aboutParagraphs,
  documentCards,
  formats,
  heroFacts,
  images,
  method,
  methodAdvantages,
  methodOutcomes,
  methodSteps,
  navItems,
  paymentRules,
  preparationSteps,
  requestCards,
  specialist,
  testimonialSources,
  testimonials,
  trustCards,
  videoReviews,
} from './data/siteContent';

type ImageKey = keyof typeof images;

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;

function ContactButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'contact-actions contact-actions--compact' : 'contact-actions'}>
      <a className="button button--primary" href={contacts.telegram.href} target="_blank" rel="noopener noreferrer">
        {compact ? contacts.telegram.compactLabel : contacts.telegram.ctaLabel}
      </a>
      {!compact && contacts.telegram.showHint ? <p className="telegram-flow-note">{contacts.telegram.hint}</p> : null}
      <a className="button" href={contacts.max.href}>
        Написать в MAX
      </a>
      <a className="button button--ghost" href={contacts.vk.href} target="_blank" rel="noopener noreferrer">
        VK
      </a>
      <p className="contact-phone">
        Единый номер связи: <a href={contacts.max.href}>{contacts.max.phoneLabel}</a>
      </p>
    </div>
  );
}

function FramedImage({ image, className = '' }: { image: ImageKey; className?: string }) {
  const current = images[image];

  if (!current) {
    console.error(`FramedImage: unknown image key "${image}"`);
    return null;
  }

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.currentTarget;
    console.error(`Failed to load image: ${target.src}`);
    target.style.display = 'none';
  };

  return (
    <figure className={`image-frame ${className}`.trim()}>
      <img
        src={assetUrl(current.src)}
        alt={current.alt}
        loading={image === 'hero' ? 'eager' : 'lazy'}
        onError={handleError}
      />
    </figure>
  );
}

function SectionHeading({ eyebrow, title, text, id }: { eyebrow: string; title: string; text?: string; id?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

function App() {
  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label={specialist.shortName}>
          <span className="brand-mark">ЕУ</span>
          <span>{specialist.shortName}</span>
        </a>
        <nav className="main-nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={contacts.telegram.href} target="_blank" rel="noopener noreferrer">
          {contacts.telegram.compactLabel}
        </a>
      </header>

      <main>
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

        <section className="section about-section" id="about">
          <div className="about-copy">
            <SectionHeading
              eyebrow="Обо мне"
              title="Когда земля уходит из-под ног, важно не просто выстоять. Важно найти себя настоящего."
            />
            {aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <FramedImage image="about" className="image-frame--soft" />
        </section>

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

        <section className="section method-section" id="method">
          <SectionHeading eyebrow={method.eyebrow} title={method.title} text={method.lead} />
          <p className="method-tagline">«{method.tagline}»</p>

          <div className="method-block">
            <h3 className="method-subtitle">Уникальность метода</h3>
            <div className="trust-grid">
              {methodAdvantages.map((item, index) => (
                <article className="content-card" key={item.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="method-block">
            <h3 className="method-subtitle">Как устроен метод</h3>
            <ol className="method-steps">
              {methodSteps.map((step) => (
                <li key={step.code}>
                  <span className="method-step__code">{step.code}</span>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="method-block">
            <h3 className="method-subtitle">Что человек получает в работе</h3>
            <ul className="method-outcomes">
              {methodOutcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="large-copy method-closing">{method.closing}</p>
          </div>
        </section>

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

        <section className="section formats-section" id="formats">
          <div>
            <SectionHeading eyebrow="Форматы работы" title="Формат подбирается после первого контакта" />
            <div className="format-list">
              {formats.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section video-section" id="video-reviews" aria-labelledby="video-title">
          <SectionHeading
            id="video-title"
            eyebrow="Видеоотзывы"
            title="Живые истории о пути к внутренней опоре"
            text="Короткие видео о личном опыте работы, атмосфере сессий и ощущении поддержки."
          />
          <div className="video-review-grid" role="group" aria-label="Видеоотзывы пациентов">
            {videoReviews.map((review) => (
              <article className="video-review-card" key={review.src}>
                <video controls playsInline preload="metadata" poster={assetUrl(review.poster)} aria-label={review.title}>
                  <source src={assetUrl(review.src)} type="video/mp4" />
                  Ваш браузер не поддерживает воспроизведение видео.
                </video>
                <div className="video-review-card__copy">
                  <h3>{review.title}</h3>
                  <blockquote>{review.quote}</blockquote>
                  <dl className="video-review-story">
                    <div>
                      <dt>До терапии</dt>
                      <dd>{review.before}</dd>
                    </div>
                    <div>
                      <dt>После терапии</dt>
                      <dd>{review.after}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section reviews-section" id="reviews">
          <SectionHeading
            eyebrow="Отзывы"
            title="Отзывы пациентов"
            text="Короткие выжимки из публичных источников без персональных данных и чувствительных медицинских подробностей."
          />
          <div className="review-grid" role="group" aria-label="Отзывы пациентов">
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
          <div className="source-links" role="group" aria-label="Ссылки на источники отзывов">
            {testimonialSources.map((source) => (
              <a className="button button--ghost" href={source.href} target="_blank" rel="noopener noreferrer" key={source.href}>
                {source.label}
              </a>
            ))}
          </div>
        </section>

        <section className="section safety-section">
          <SectionHeading eyebrow="Конфиденциальность" title="Конфиденциальность и безопасное пространство" />
          <p className="large-copy">
            Работа проходит в атмосфере принятия, без осуждения и с соблюдением врачебной тайны и профессиональной этики. Обсуждаемые темы, личные обстоятельства и сам факт обращения рассматриваются как конфиденциальная информация в рамках действующих правил и закона.
          </p>
        </section>

        <section className="section steps-section">
          <SectionHeading eyebrow="Первая встреча" title="Как подготовиться" />
          <ol className="steps-list">
            {preparationSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="section policy-section">
          <SectionHeading eyebrow="Организационные правила" title="Запись, перенос и отмена" />
          <ul className="policy-list">
            {paymentRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </section>

        <section className="final-cta" id="contacts">
          <p className="eyebrow">Первый шаг</p>
          <h2>Сделайте первый шаг к решению проблемы уже сегодня</h2>
          <p>
            Это может быть короткое сообщение. Не нужно заранее идеально формулировать запрос - достаточно написать, что вы хотите записаться на первичную консультацию.
          </p>
          <p>Выберите удобный способ связи: Telegram, MAX или VK.</p>
          <ContactButtons />
          <div className="message-hint">
            <span>Подсказка первого сообщения</span>
            <p>{contacts.firstMessage}</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <a className="brand" href="#top">
            <span className="brand-mark">ЕУ</span>
            <span>{specialist.shortName}</span>
          </a>
          <p>{specialist.role}</p>
        </div>
        <ContactButtons compact />
      </footer>

      <a className="mobile-sticky-cta" href={contacts.telegram.href} target="_blank" rel="noopener noreferrer">
        {contacts.telegram.ctaLabel}
      </a>
    </div>
  );
}

export { FramedImage };
export default App;
