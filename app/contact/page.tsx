import type { Metadata } from 'next';
import { buildMetadata } from '../../core/seo/metadata';
import { ContactClient } from './ContactClient';

export const metadata: Metadata = buildMetadata({
  title: 'Contact — Morpho',
  description: 'Get in touch with the Morpho team. Send us feedback, bug reports, or feature requests.',
  path: '/contact',
});

export default function ContactPage() {
  return <ContactClient />;
}