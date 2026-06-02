const BASE_URL = 'https://morpho-xi.vercel.app';

// JSON-LD structured data for the homepage.
// Tells Google this is a web application tool.
export function buildWebAppJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Morpho',
    url: BASE_URL,
    description:
      'Free browser-based image converter. Convert PNG, JPG, WebP, HEIC, AVIF and more instantly. 100% private.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Convert PNG to JPG',
      'Convert JPG to WebP',
      'Convert HEIC to JPG',
      'Convert images to PDF',
      'Batch image conversion',
      'No upload required',
      '100% private',
      'Works offline',
    ],
  };
}

// JSON-LD structured data for conversion landing pages.
// Targets the HowTo schema which can trigger rich results in Google.
export function buildConversionHowToJsonLd(
  fromLabel: string,
  toLabel: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to convert ${fromLabel} to ${toLabel}`,
    description: `Convert ${fromLabel} images to ${toLabel} format instantly in your browser for free.`,
    step: [
      {
        '@type': 'HowToStep',
        name: 'Upload your image',
        text: `Click the upload area or drag and drop your ${fromLabel} file onto the converter.`,
        position: 1,
      },
      {
        '@type': 'HowToStep',
        name: 'Select output format',
        text: `${toLabel} will be pre-selected as the output format. You can adjust quality settings if needed.`,
        position: 2,
      },
      {
        '@type': 'HowToStep',
        name: 'Convert and download',
        text: `Click Convert Image. Your file is converted instantly in your browser and ready to download.`,
        position: 3,
      },
    ],
    tool: {
      '@type': 'HowToTool',
      name: 'Morpho Image Converter',
    },
    totalTime: 'PT5S',
  };
}

// JSON-LD for FAQ pages — triggers FAQ rich results in Google
export function buildFaqJsonLd(
 faqs: ReadonlyArray<{ readonly q: string; readonly a: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}