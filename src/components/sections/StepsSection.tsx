import { preparationSteps } from '../../data/siteContent';
import { SectionHeading } from '../ui/SectionHeading';

export function StepsSection() {
  return (
    <section className="section steps-section">
      <SectionHeading eyebrow="Первая встреча" title="Как подготовиться" />
      <ol className="steps-list">
        {preparationSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
