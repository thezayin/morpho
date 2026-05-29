'use client';

import React from 'react';

interface HeroSectionProps {
  children: React.ReactNode;
}

export function HeroSection({ children }: HeroSectionProps) {
  return (
    <section className="hero">
      <h1 className="hero-title">
        Convert <span className="italic">any</span> image.<br />
        In <span className="ac">under a second.</span>
      </h1>
      <p className="hero-sub">
        Drop your file, pick your format — done. Everything runs inside your browser. Your photos never leave your device.
      </p>
      {children}
    </section>
  );
}