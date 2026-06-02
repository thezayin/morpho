import type { Metadata } from 'next';
import { buildFaqJsonLd, buildWebAppJsonLd } from '../core/seo/jsonld';
import { buildMetadata } from '../core/seo/metadata';
import { strings } from '../core/strings/en';
import { HomeClient } from './HomeClient';

export const metadata: Metadata = buildMetadata({
  title: 'Morpho — Free Image Converter',
  description:
    'Convert WebP, HEIC, PNG, JPG, AVIF and 10+ image formats instantly in your browser. 100% private — your files never leave your device.',
  path: '/',
});

export default function HomePage() {
  const webAppJsonLd = buildWebAppJsonLd();
  const faqJsonLd = buildFaqJsonLd(strings.faq.items);

  return (
    <>
      {/* Structured data for Google rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClient />
    </>
  );
}