'use client';

import { CookieBanner } from '../core/consent/components/CookieBanner';
import { ConversionErrorBoundary } from '../core/errors/ConversionErrorBoundary';
import { FeedbackButton } from '../core/feedback/FeedbackButton';
import { Footer } from '../core/ui/Footer';
import { Header } from '../core/ui/Header';
import { ConverterScreen } from '../features/converter/presentation/screens/ConverterScreen';
import { CtaBox } from '../features/landing/presentation/components/CtaBox';
import { FaqAccordion } from '../features/landing/presentation/components/FaqAccordion';
import { FeaturesSection } from '../features/landing/presentation/components/FeaturesSection';
import { FormatsMatrix } from '../features/landing/presentation/components/FormatsMatrix';
import { HeroSection } from '../features/landing/presentation/components/HeroSection';
import { HowItWorks } from '../features/landing/presentation/components/HowItWorks';

export function HomeClient() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        color: 'var(--t1)',
        overflowX: 'hidden',
      }}
    >
      {/* Ambient glow orbs */}
      <div className="glow-orb glow-1" aria-hidden="true" />
      <div className="glow-orb glow-2" aria-hidden="true" />

      {/* Navigation */}
      <Header />

      {/* Main content */}
      <main id="main-content">
        {/* Hero with converter */}
        <HeroSection>
          <ConversionErrorBoundary>
            <ConverterScreen />
          </ConversionErrorBoundary>
        </HeroSection>

        {/* Section dividers and landing sections */}
        <div className="section-divider" aria-hidden="true" />
        <FeaturesSection />

        <div className="section-divider" aria-hidden="true" />
        <FormatsMatrix />

        <div className="section-divider" aria-hidden="true" />
        <HowItWorks />

        <div className="section-divider" aria-hidden="true" />
        <FaqAccordion />

        <div className="section-divider" aria-hidden="true" />
        <CtaBox />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating UI */}
      <CookieBanner />
      <FeedbackButton />
    </div>
  );
}