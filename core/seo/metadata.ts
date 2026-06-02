import type { Metadata } from 'next';

const BASE_URL = 'https://morpho-xi.vercel.app';
const SITE_NAME = 'Morpho';
const DEFAULT_DESCRIPTION =
  'Convert WebP, HEIC, PNG, JPG, AVIF and 10+ image formats instantly in your browser. 100% private — your files never leave your device.';

interface PageMetadataOptions {
  title: string;
  description?: string;
  path?: string;
  ogImage?: string;
}

// Builds a complete Next.js Metadata object for any page.
// Used in every page.tsx file to keep metadata consistent.
export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '',
  ogImage = '/og-image.png',
}: PageMetadataOptions): Metadata {
  const url = `${BASE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: `${BASE_URL}${ogImage}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}${ogImage}`],
    },
  };
}

// Builds metadata specifically for conversion landing pages.
// Each page gets unique title, description, and keywords
// targeting the specific conversion search query.
export function buildConversionMetadata(
  fromLabel: string,
  toLabel: string,
  slug: string
): Metadata {
  const title = `${fromLabel} to ${toLabel} Converter — Free, Private, Instant`;
  const description = `Convert ${fromLabel} to ${toLabel} instantly in your browser. No upload required. 100% private — your files never leave your device. Free with no limits.`;

  return {
    ...buildMetadata({
      title,
      description,
      path: `/convert/${slug}`,
    }),
    keywords: [
      `${fromLabel.toLowerCase()} to ${toLabel.toLowerCase()}`,
      `convert ${fromLabel.toLowerCase()} to ${toLabel.toLowerCase()}`,
      `${fromLabel.toLowerCase()} to ${toLabel.toLowerCase()} converter`,
      `free ${fromLabel.toLowerCase()} to ${toLabel.toLowerCase()}`,
      `online ${fromLabel.toLowerCase()} converter`,
      'image converter',
      'free image converter',
      'private image converter',
      'no upload image converter',
    ],
  };
}