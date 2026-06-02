'use client';

import { strings } from '../../../../core/strings/en';

export function HowItWorks() {
  return (
    <section
      id="how"
      className="how-section"
      aria-labelledby="how-heading"
    >
      <div className="wrap">
        {/* Section header */}
        <div className="sec-head">
          <p className="sec-eyebrow" aria-hidden="true">
            {strings.howItWorks.eyebrow}
          </p>
          <h2 id="how-heading" className="sec-title">
            {strings.howItWorks.title}
          </h2>
        </div>

        {/* Steps grid */}
        <ol className="steps" aria-label="How to convert an image">
          {strings.howItWorks.steps.map((step, index) => (
            <li key={index} className="step">
              <p className="step-n" aria-hidden="true">
                {step.num}
              </p>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}