import type { OutputFormat } from '../../converter/domain/models/ImageFormat';

export interface ConversionRoute {
  // URL slug e.g. "heic-to-jpg"
  slug: string;
  // Display labels
  fromLabel: string;
  toLabel: string;
  // The format to pre-select in the converter
  targetFormat: OutputFormat;
  // SEO priority — higher means more important for sitemap
  priority: number;
  // Short description for the landing page
  description: string;
}

// All supported conversion routes.
// Each entry generates a page at /convert/[slug].
// Ordered by estimated search volume — highest first.
export const CONVERSION_ROUTES: ConversionRoute[] = [
  {
    slug: 'jpg-to-pdf',
    fromLabel: 'JPG',
    toLabel: 'PDF',
    targetFormat: 'application/pdf',
    priority: 1.0,
    description:
      'Convert JPG images to PDF instantly in your browser. No upload, no account, completely free.',
  },
  {
    slug: 'png-to-pdf',
    fromLabel: 'PNG',
    toLabel: 'PDF',
    targetFormat: 'application/pdf',
    priority: 1.0,
    description:
      'Convert PNG images to PDF instantly in your browser. Transparency is preserved before embedding.',
  },
  {
    slug: 'heic-to-jpg',
    fromLabel: 'HEIC',
    toLabel: 'JPG',
    targetFormat: 'image/jpeg',
    priority: 0.9,
    description:
      'Convert iPhone HEIC photos to JPG instantly. Works on Windows, Android, and any browser.',
  },
  {
    slug: 'heic-to-png',
    fromLabel: 'HEIC',
    toLabel: 'PNG',
    targetFormat: 'image/png',
    priority: 0.9,
    description:
      'Convert HEIC photos to PNG with full transparency support. No quality loss.',
  },
  {
    slug: 'png-to-jpg',
    fromLabel: 'PNG',
    toLabel: 'JPG',
    targetFormat: 'image/jpeg',
    priority: 0.9,
    description:
      'Convert PNG to JPG to reduce file size. Transparent areas are filled with white automatically.',
  },
  {
    slug: 'jpg-to-png',
    fromLabel: 'JPG',
    toLabel: 'PNG',
    targetFormat: 'image/png',
    priority: 0.8,
    description:
      'Convert JPG to PNG for lossless quality. Perfect for images that need editing or transparency.',
  },
  {
    slug: 'png-to-webp',
    fromLabel: 'PNG',
    toLabel: 'WebP',
    targetFormat: 'image/webp',
    priority: 0.8,
    description:
      'Convert PNG to WebP for smaller file sizes. WebP is 25-34% smaller than PNG at the same quality.',
  },
  {
    slug: 'jpg-to-webp',
    fromLabel: 'JPG',
    toLabel: 'WebP',
    targetFormat: 'image/webp',
    priority: 0.8,
    description:
      'Convert JPG to WebP for better web performance. Smaller files with the same visual quality.',
  },
  {
    slug: 'webp-to-jpg',
    fromLabel: 'WebP',
    toLabel: 'JPG',
    targetFormat: 'image/jpeg',
    priority: 0.8,
    description:
      'Convert WebP to JPG for maximum compatibility. Works everywhere JPG is supported.',
  },
  {
    slug: 'webp-to-png',
    fromLabel: 'WebP',
    toLabel: 'PNG',
    targetFormat: 'image/png',
    priority: 0.7,
    description:
      'Convert WebP to PNG for lossless quality and full compatibility.',
  },
  {
    slug: 'heic-to-webp',
    fromLabel: 'HEIC',
    toLabel: 'WebP',
    targetFormat: 'image/webp',
    priority: 0.7,
    description:
      'Convert iPhone HEIC photos to WebP for modern web use. Smaller than JPG with better quality.',
  },
  {
    slug: 'gif-to-webp',
    fromLabel: 'GIF',
    toLabel: 'WebP',
    targetFormat: 'image/webp',
    priority: 0.6,
    description:
      'Convert GIF to WebP for significantly smaller file sizes with better quality.',
  },
  {
    slug: 'png-to-avif',
    fromLabel: 'PNG',
    toLabel: 'AVIF',
    targetFormat: 'image/avif',
    priority: 0.6,
    description:
      'Convert PNG to AVIF — the next-generation image format with superior compression.',
  },
  {
    slug: 'jpg-to-avif',
    fromLabel: 'JPG',
    toLabel: 'AVIF',
    targetFormat: 'image/avif',
    priority: 0.6,
    description:
      'Convert JPG to AVIF for dramatically smaller file sizes at the same visual quality.',
  },
  {
    slug: 'svg-to-png',
    fromLabel: 'SVG',
    toLabel: 'PNG',
    targetFormat: 'image/png',
    priority: 0.6,
    description:
      'Convert SVG vector graphics to PNG raster images. Choose your output size.',
  },
  {
    slug: 'svg-to-jpg',
    fromLabel: 'SVG',
    toLabel: 'JPG',
    targetFormat: 'image/jpeg',
    priority: 0.5,
    description:
      'Convert SVG to JPG for maximum compatibility across all platforms.',
  },
  {
    slug: 'bmp-to-png',
    fromLabel: 'BMP',
    toLabel: 'PNG',
    targetFormat: 'image/png',
    priority: 0.5,
    description:
      'Convert BMP to PNG to dramatically reduce file size without any quality loss.',
  },
  {
    slug: 'tiff-to-jpg',
    fromLabel: 'TIFF',
    toLabel: 'JPG',
    targetFormat: 'image/jpeg',
    priority: 0.5,
    description:
      'Convert TIFF images to JPG for smaller file sizes and wider compatibility.',
  },
  {
    slug: 'png-to-ico',
    fromLabel: 'PNG',
    toLabel: 'ICO',
    targetFormat: 'image/x-icon',
    priority: 0.5,
    description:
      'Convert PNG to ICO for Windows icons and favicons. Resized to 256x256 automatically.',
  },
  {
    slug: 'webp-to-pdf',
    fromLabel: 'WebP',
    toLabel: 'PDF',
    targetFormat: 'application/pdf',
    priority: 0.4,
    description:
      'Convert WebP images to PDF documents instantly in your browser.',
  },
];

// Helper to find a route by slug
export function findConversionRoute(slug: string): ConversionRoute | undefined {
  return CONVERSION_ROUTES.find((r) => r.slug === slug);
}

// All slugs — used for generateStaticParams in Next.js
export function getAllConversionSlugs(): string[] {
  return CONVERSION_ROUTES.map((r) => r.slug);
}