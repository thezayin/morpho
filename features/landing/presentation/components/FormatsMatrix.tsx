'use client';

import { strings } from '../../../../core/strings/en';
import { CONVERSION_ROUTES } from '../../data/conversions';

export function FormatsMatrix() {
  return (
    <section
      id="formats"
      className="matrix-section"
      aria-labelledby="formats-heading"
    >
      <div className="wrap">
        {/* Section header */}
        <div className="sec-head">
          <p className="sec-eyebrow" aria-hidden="true">
            {strings.formats.eyebrow}
          </p>
          <h2 id="formats-heading" className="sec-title">
            {strings.formats.title}
          </h2>
          <p className="sec-sub">{strings.formats.subtitle}</p>
        </div>

        {/* Conversion pills */}
        <nav
          className="conv-pills"
          aria-label="Supported image conversions"
        >
          {CONVERSION_ROUTES.map((route) => (
            <a
              key={route.slug}
              href={`/convert/${route.slug}`}
              className="conv-pill"
              title={route.description}
            >
              {route.fromLabel} → {route.toLabel}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}