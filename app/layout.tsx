import type { Metadata, Viewport } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import { APP_VERSION } from '../config/version';
import { AppProviders } from '../core/providers/AppProviders';
import { ThemeScript } from '../core/theme/ThemeScript';
import './globals.css';

// ==========================================
// FONTS
// next/font downloads and self-hosts fonts at build time.
// No runtime request to Google Fonts.
// adjustFontFallback generates a size-adjusted fallback font
// that matches the metrics of the custom font, eliminating
// cumulative layout shift during font swap.
// ==========================================
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
  axes: ['SOFT', 'WONK'],
  weight: 'variable',
  style: ['normal', 'italic'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
  weight: ['300', '400', '500'],
});

// ==========================================
// METADATA
// ==========================================
export const metadata: Metadata = {
  metadataBase: new URL('https://morpho-xi.vercel.app'),
  title: {
    default: 'Morpho — Free Image Converter',
    template: '%s | Morpho',
  },
  description:
    'Convert WebP, HEIC, PNG, JPG, AVIF and 10+ image formats instantly in your browser. 100% private — your files never leave your device.',
  keywords: [
    'image converter',
    'convert image online',
    'heic to jpg',
    'png to webp',
    'jpg to pdf',
    'webp converter',
    'free image converter',
    'private image converter',
    'no upload image converter',
    'browser image converter',
  ],
  authors: [{ name: 'Morpho' }],
  creator: 'Morpho',
  publisher: 'Morpho',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://morpho-xi.vercel.app',
    siteName: 'Morpho',
    title: 'Morpho — Free Image Converter',
    description:
      'Convert any image instantly in your browser. 100% private — your files never leave your device.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Morpho — Free Image Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Morpho — Free Image Converter',
    description:
      'Convert any image instantly in your browser. 100% private — your files never leave your device.',
    images: ['/og-image.png'],
  },
 icons: {
  icon: [
    { url: '/icon.png', sizes: '192x192', type: 'image/png' },
    { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
  shortcut: '/icon.png',
  apple: '/apple-touch-icon.png',
},
  manifest: '/manifest.json',
  other: {
    'app-version': APP_VERSION,
  },
};

// ==========================================
// VIEWPORT
// ==========================================
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090E' },
    { media: '(prefers-color-scheme: light)', color: '#F5F3EE' },
  ],
  width: 'device-width',
  initialScale: 1,
};

// ==========================================
// ROOT LAYOUT
// ==========================================
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        {/*
          ThemeScript runs synchronously before the first paint.
          It reads localStorage and applies the correct theme class
          to <html> before React hydrates, eliminating dark mode flicker.
          Must be inside <head> and before any CSS that depends on theme.
        */}
        <ThemeScript />
      </head>
      <body
        className={`${fraunces.variable} ${dmSans.variable}`}
        suppressHydrationWarning
      >
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}