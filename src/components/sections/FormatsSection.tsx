import { formats } from '../../data/siteContent';
import { SectionHeading } from '../ui/SectionHeading';

export function FormatsSection() {
  return (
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
  );
}
