import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CookieBanner } from '../../../core/consent/components/CookieBanner';
import { ConversionErrorBoundary } from '../../../core/errors/ConversionErrorBoundary';
import { FeedbackButton } from '../../../core/feedback/FeedbackButton';
import { buildConversionHowToJsonLd } from '../../../core/seo/jsonld';
import { buildConversionMetadata } from '../../../core/seo/metadata';
import { Footer } from '../../../core/ui/Footer';
import { Header } from '../../../core/ui/Header';
import {
    findConversionRoute,
    getAllConversionSlugs,
} from '../../../features/landing/data/conversions';
import { CtaBox } from '../../../features/landing/presentation/components/CtaBox';
import { FaqAccordion } from '../../../features/landing/presentation/components/FaqAccordion';
import { ConverterScreenPreloaded } from './ConverterScreenPreloaded';

interface ConversionPageProps {
  params: Promise<{ slug: string }>;
}

// Generate all static pages at build time
export async function generateStaticParams() {
  return getAllConversionSlugs().map((slug) => ({ slug }));
}

// Generate unique metadata per conversion page
export async function generateMetadata({
  params,
}: ConversionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = findConversionRoute(slug);

  if (!route) {
    return { title: 'Not Found | Morpho' };
  }

  return buildConversionMetadata(route.fromLabel, route.toLabel, slug);
}

export default async function ConversionPage({ params }: ConversionPageProps) {
  const { slug } = await params;
  const route = findConversionRoute(slug);

  if (!route) {
    notFound();
  }

  const howToJsonLd = buildConversionHowToJsonLd(
    route.fromLabel,
    route.toLabel
  );

  return (
    <>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />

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

        <Header />

        <main id="main-content">
          {/* Conversion hero */}
          <section
            className="conversion-hero"
            aria-labelledby="conversion-heading"
          >
            <h1 id="conversion-heading">
              {route.fromLabel} to {route.toLabel} Converter
            </h1>
            <p>{route.description}</p>

            {/* Pre-configured converter */}
            <ConversionErrorBoundary>
              <ConverterScreenPreloaded targetFormat={route.targetFormat} />
            </ConversionErrorBoundary>
          </section>

          <div className="section-divider" aria-hidden="true" />
          <FaqAccordion />

          <div className="section-divider" aria-hidden="true" />
          <CtaBox />
        </main>

        <Footer />
        <CookieBanner />
        <FeedbackButton />
      </div>
    </>
  );
}