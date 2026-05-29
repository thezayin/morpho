'use client';

import React, { useEffect } from 'react';
import { Header } from '../core/ui/Header';
import { Footer } from '../core/ui/Footer';
import { ConverterScreen } from '../features/converter/presentation/components/ConverterScreen';
import { ConverterProvider } from '../features/converter/presentation/ConverterContext';
import { HomeClient } from './HomeClient';

import { HeroSection } from '../features/landing/presentation/components/HeroSection';
import { FeaturesSection } from '../features/landing/presentation/components/FeaturesSection';
import { HowItWorks } from '../features/landing/presentation/components/HowItWorks';
import { FaqAccordion } from '../features/landing/presentation/components/FaqAccordion';
import { CtaBox } from '../features/landing/presentation/components/CtaBox';

export default function Home() {
  useEffect(() => {
    const savedTheme = localStorage.getItem('morphoTheme');
    if (savedTheme === 'dark') {
      document.body.classList.remove('lt');
    } else {
      document.body.classList.add('lt');
    }
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <div className="fixed top-[-180px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,77,26,0.12)_0%,transparent_70%)] blur-[100px] opacity-55 pointer-events-none z-0" />
      <div className="fixed bottom-[20%] right-[-15%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,77,26,0.07)_0%,transparent_70%)] blur-[100px] opacity-55 pointer-events-none z-0" />

      <Header />

      <main className="relative z-10">
        <ConverterProvider>

          <HeroSection>
            <ConverterScreen />
          </HeroSection>

          <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--br2)] via-30% to-transparent" />
          <FeaturesSection />
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--br2)] via-30% to-transparent" />
          <HomeClient />
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--br2)] via-30% to-transparent" />
          <HowItWorks />
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--br2)] via-30% to-transparent" />
          <FaqAccordion />
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--br2)] via-30% to-transparent" />
          <CtaBox />

        </ConverterProvider>
      </main>

      <Footer />
    </div>
  );
}