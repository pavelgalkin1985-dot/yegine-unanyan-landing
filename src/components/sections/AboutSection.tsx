import { aboutParagraphs } from '../../data/siteContent';
import { FramedImage } from '../ui/FramedImage';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutSection() {
  return (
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
  );
}
