'use client';

import { type ReactNode } from 'react';
import { strings } from '../../../../core/strings/en';

interface HeroSectionProps {
  children: ReactNode;
}

export function HeroSection({ children }: HeroSectionProps) {
  return (
    <section className="hero" aria-labelledby="hero-heading">

      {/* Eyebrow badge */}
      <div className="hero-eyebrow" aria-hidden="true">
        <span className="eyebrow-dot" />
        {strings.hero.eyebrow}
      </div>

      {/* Main heading */}
      <h1 id="hero-heading" className="hero-title">
        {strings.hero.titleStart}{' '}
        <em className="italic">{strings.hero.titleItalic}</em>{' '}
        {strings.hero.titleMiddle}
        <br />
        <span className="ac">{strings.hero.titleAccent}</span>
      </h1>

      {/* Subtitle */}
      <p className="hero-sub">{strings.hero.subtitle}</p>

      {/* Converter card injected here */}
      {children}
    </section>
  );
}