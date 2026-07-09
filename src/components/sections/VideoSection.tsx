import { videoReviews } from '../../data/siteContent';
import { assetUrl } from '../../utils/assetUrl';
import { SectionHeading } from '../ui/SectionHeading';

export function VideoSection() {
  return (
    <section className="section video-section" id="video-reviews" aria-labelledby="video-title">
      <SectionHeading
        eyebrow="Видеоотзывы"
        title="Живые истории о пути к внутренней опоре"
        text="Короткие видео о личном опыте работы, атмосфере сессий и ощущении поддержки."
      />
      <div className="video-review-grid" aria-label="Видеоотзывы пациентов">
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
  );
}
