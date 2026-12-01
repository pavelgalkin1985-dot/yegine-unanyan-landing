import { SectionHeading } from '../ui/SectionHeading';

export function SafetySection() {
  return (
    <section className="section safety-section">
      <SectionHeading eyebrow="Конфиденциальность" title="Конфиденциальность и безопасное пространство" />
      <p className="large-copy">
        Работа проходит в атмосфере принятия, без осуждения и с соблюдением врачебной тайны и профессиональной этики. Обсуждаемые темы, личные обстоятельства и сам факт обращения рассматриваются как конфиденциальная информация в рамках действующих правил и закона.
      </p>
    </section>
  );
}
