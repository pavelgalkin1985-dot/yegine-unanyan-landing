import { contacts } from './data/contacts';

import { Header } from './components/sections/Header';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { RequestsSection } from './components/sections/RequestsSection';
import { TrustSection } from './components/sections/TrustSection';
import { MethodSection } from './components/sections/MethodSection';
import { DocumentsSection } from './components/sections/DocumentsSection';
import { FormatsSection } from './components/sections/FormatsSection';
import { VideoSection } from './components/sections/VideoSection';
import { ReviewsSection } from './components/sections/ReviewsSection';
import { SafetySection } from './components/sections/SafetySection';
import { StepsSection } from './components/sections/StepsSection';
import { PolicySection } from './components/sections/PolicySection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { Footer } from './components/sections/Footer';

// Keeping FramedImage export for backwards compatibility in tests, if needed
export { FramedImage } from './components/ui/FramedImage';

function App() {
  return (
    <div className="site-shell" id="top">
      <Header />

      <main>
        <HeroSection />
        <AboutSection />
        <RequestsSection />
        <TrustSection />
        <MethodSection />
        <DocumentsSection />
        <FormatsSection />
        <VideoSection />
        <ReviewsSection />
        <SafetySection />
        <StepsSection />
        <PolicySection />
        <FinalCtaSection />
      </main>

      <Footer />

      <a className="mobile-sticky-cta" href={contacts.telegram.href} target="_blank" rel="noopener noreferrer">
        {contacts.telegram.ctaLabel}
      </a>
    </div>
  );
}

export default App;
