import { Failure, type Result, Success } from '../../../../core/utils/Result';
import type { ContactFormData, ContactRepository } from '../repository/ContactRepository';

export class SubmitContactUseCase {
  constructor(private readonly repository: ContactRepository) {}

  async execute(data: ContactFormData): Promise<Result<void>> {
    try {
      const name = data.name.trim();
      const email = data.email.trim();
      const message = data.message.trim();

      if (!name) {
        return Failure(new Error('Please enter your name.'));
      }

      if (!email) {
        return Failure(new Error('Please enter your email address.'));
      }

      // Basic email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return Failure(new Error('Please enter a valid email address.'));
      }

      if (!message) {
        return Failure(new Error('Please enter a message.'));
      }

      if (message.length < 10) {
        return Failure(new Error('Message must be at least 10 characters.'));
      }

      await this.repository.submit({ name, email, message });
      return Success(undefined);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred.';
      return Failure(new Error(message));
    }
  }
}