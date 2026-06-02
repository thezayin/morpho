import type { Metadata } from 'next';
import { buildMetadata } from '../../core/seo/metadata';
import { Footer } from '../../core/ui/Footer';
import { Header } from '../../core/ui/Header';

export const metadata: Metadata = buildMetadata({
  title: 'About Morpho',
  description:
    'Morpho is a free, private, browser-based image converter. No uploads. No accounts. No nonsense.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--t1)' }}>
      <Header />

      <main>
        <div className="page-content">
          <h1>About Morpho</h1>

          <p>
            Morpho is a free image converter that runs entirely inside your
            browser. No files are ever uploaded to any server. No account is
            required. No data is collected beyond what you choose to share.
          </p>

          <h2>Why we built this</h2>
          <p>
            Every image converter we tried either uploaded your files to a
            server, required an account, limited your file size, or plastered
            the interface with aggressive advertising. We wanted something
            different — a tool that just works, respects your privacy, and gets
            out of the way.
          </p>

          <h2>How it works</h2>
          <p>
            Morpho uses the Canvas API built into every modern browser to
            convert images entirely on your device. For Apple HEIC photos, we
            use a WebAssembly decoder that also runs locally. Nothing ever
            leaves your device.
          </p>

          <h2>Supported formats</h2>
          <p>
            Morpho supports converting between PNG, JPG, WebP, AVIF, GIF,
            TIFF, ICO, and PDF. HEIC and HEIF files from iPhone and iPad are
            also supported as input.
          </p>

          <h2>Privacy</h2>
          <p>
            Your images are never sent anywhere. The conversion happens in your
            browser using your device&apos;s own processing power. It is private at
            the architectural level — not just by policy.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}