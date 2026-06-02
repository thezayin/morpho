import type { Metadata } from 'next';
import { buildMetadata } from '../../core/seo/metadata';
import { Footer } from '../../core/ui/Footer';
import { Header } from '../../core/ui/Header';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Service — Morpho',
  description: 'Terms of Service for Morpho image converter.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--t1)' }}>
      <Header />

      <main>
        <div className="page-content">
          <h1>Terms of Service</h1>
          <p style={{ color: 'var(--t3)', fontSize: '13px', marginBottom: '32px' }}>
            Last updated: January 2025
          </p>

          <h2>Acceptance of terms</h2>
          <p>
            By using Morpho you agree to these terms. If you do not agree
            please do not use the service.
          </p>

          <h2>Service description</h2>
          <p>
            Morpho is a free browser-based image conversion tool. The service
            is provided as-is with no guarantees of uptime, accuracy, or
            fitness for any particular purpose.
          </p>

          <h2>Acceptable use</h2>
          <p>You agree not to use Morpho to:</p>
          <ul>
            <li>Convert or distribute images that infringe copyright</li>
            <li>
              Attempt to reverse engineer, scrape, or abuse the service
            </li>
            <li>
              Use automated tools to make excessive requests to our servers
            </li>
          </ul>

          <h2>Intellectual property</h2>
          <p>
            Morpho and its design are our intellectual property. The
            open-source libraries used are subject to their respective
            licenses.
          </p>

          <h2>Disclaimer of warranties</h2>
          <p>
            Morpho is provided without warranty of any kind. We are not
            responsible for any loss of data or damage arising from use of
            the service.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, we are not liable for any
            indirect, incidental, or consequential damages arising from your
            use of Morpho.
          </p>

          <h2>Changes to terms</h2>
          <p>
            We may update these terms at any time. Continued use of Morpho
            after changes constitutes acceptance of the new terms.
          </p>

          <h2>Contact</h2>
          <p>
            For questions about these terms please contact us via the feedback
            button on the main page.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}