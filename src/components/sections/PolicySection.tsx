import { paymentRules } from '../../data/siteContent';
import { SectionHeading } from '../ui/SectionHeading';

export function PolicySection() {
  return (
    <section className="section policy-section">
      <SectionHeading eyebrow="Организационные правила" title="Запись, перенос и отмена" />
      <ul className="policy-list">
        {paymentRules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
    </section>
  );
}
