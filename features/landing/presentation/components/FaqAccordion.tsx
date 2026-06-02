'use client';

import { strings } from '../../../../core/strings/en';

export function FaqAccordion() {
  return (
    <section
      id="faq"
      className="faq-section"
      aria-labelledby="faq-heading"
    >
      <div className="wrap">
        {/* Section header */}
        <div className="sec-head">
          <p className="sec-eyebrow" aria-hidden="true">
            {strings.faq.eyebrow}
          </p>
          <h2 id="faq-heading" className="sec-title">
            {strings.faq.title}
          </h2>
        </div>

        {/* FAQ list */}
        <div
          className="faq-list"
          role="list"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          {strings.faq.items.map((item, index) => (
            <details
              key={index}
              className="faq-item"
              role="listitem"
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <summary className="faq-q" itemProp="name">
                {item.q}
                <span className="faq-icon" aria-hidden="true">
                  +
                </span>
              </summary>
              <div
                className="faq-a"
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}