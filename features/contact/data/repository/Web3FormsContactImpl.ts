import type { ContactFormData, ContactRepository } from '../../domain/repository/ContactRepository';

export class Web3FormsContactImpl implements ContactRepository {
  private readonly accessKey: string;

  constructor() {
    this.accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

    if (!this.accessKey) {
      console.warn('[Web3FormsContactImpl] NEXT_PUBLIC_WEB3FORMS_KEY is not set.');
    }
  }

  async submit(data: ContactFormData): Promise<void> {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key: this.accessKey,
        name: data.name,
        email: data.email,
        message: data.message,
        subject: 'New message from Morpho contact form',
      }),
    });

    if (!response.ok) {
      throw new Error(`Network error: ${response.status}`);
    }

    const json = await response.json();

    if (!json.success) {
      throw new Error(json.message ?? 'Submission failed. Please try again.');
    }
  }
}