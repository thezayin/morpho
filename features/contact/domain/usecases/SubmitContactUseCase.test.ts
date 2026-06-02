import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ContactRepository } from '../repository/ContactRepository';
import { SubmitContactUseCase } from './SubmitContactUseCase';

function createMockRepository(
  behavior: 'success' | 'failure' | 'throw' = 'success'
): ContactRepository {
  return {
    submit: vi.fn(async () => {
      if (behavior === 'failure') {
        throw new Error('Network error');
      }
      if (behavior === 'throw') {
        throw 'non-error throw';
      }
    }),
  };
}

describe('SubmitContactUseCase', () => {
  let useCase: SubmitContactUseCase;
  let mockRepo: ContactRepository;

  beforeEach(() => {
    mockRepo = createMockRepository('success');
    useCase = new SubmitContactUseCase(mockRepo);
  });

  describe('successful submission', () => {
    it('returns Success when all fields are valid', async () => {
      const result = await useCase.execute({
        name: 'John Doe',
        email: 'john@example.com',
        message: 'This is a test message',
      });

      expect(result.ok).toBe(true);
    });

    it('calls repository with trimmed data', async () => {
      await useCase.execute({
        name: '  John Doe  ',
        email: '  john@example.com  ',
        message: '  This is a test message  ',
      });

      expect(mockRepo.submit).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@example.com',
        message: 'This is a test message',
      });
    });

    it('calls repository exactly once', async () => {
      await useCase.execute({
        name: 'John',
        email: 'john@example.com',
        message: 'Hello there',
      });

      expect(mockRepo.submit).toHaveBeenCalledTimes(1);
    });
  });

  describe('name validation', () => {
    it('returns Failure when name is empty', async () => {
      const result = await useCase.execute({
        name: '',
        email: 'john@example.com',
        message: 'Hello there',
      });

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toContain('name');
      }
    });

    it('returns Failure when name is only whitespace', async () => {
      const result = await useCase.execute({
        name: '   ',
        email: 'john@example.com',
        message: 'Hello there',
      });

      expect(result.ok).toBe(false);
    });

    it('does not call repository when name is empty', async () => {
      await useCase.execute({
        name: '',
        email: 'john@example.com',
        message: 'Hello there',
      });

      expect(mockRepo.submit).not.toHaveBeenCalled();
    });
  });

  describe('email validation', () => {
    it('returns Failure when email is empty', async () => {
      const result = await useCase.execute({
        name: 'John',
        email: '',
        message: 'Hello there',
      });

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toContain('email');
      }
    });

    it('returns Failure for invalid email format', async () => {
      const result = await useCase.execute({
        name: 'John',
        email: 'not-an-email',
        message: 'Hello there',
      });

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toContain('valid email');
      }
    });

    it('returns Failure for email missing domain', async () => {
      const result = await useCase.execute({
        name: 'John',
        email: 'john@',
        message: 'Hello there',
      });

      expect(result.ok).toBe(false);
    });

    it('returns Failure for email missing at sign', async () => {
      const result = await useCase.execute({
        name: 'John',
        email: 'johnexample.com',
        message: 'Hello there',
      });

      expect(result.ok).toBe(false);
    });

    it('accepts valid email formats', async () => {
      const validEmails = [
        'john@example.com',
        'john.doe@example.co.uk',
        'john+tag@example.org',
        'john123@sub.example.com',
      ];

      for (const email of validEmails) {
        const result = await useCase.execute({
          name: 'John',
          email,
          message: 'Hello there',
        });
        expect(result.ok).toBe(true);
      }
    });

    it('does not call repository when email is invalid', async () => {
      await useCase.execute({
        name: 'John',
        email: 'invalid',
        message: 'Hello there',
      });

      expect(mockRepo.submit).not.toHaveBeenCalled();
    });
  });

  describe('message validation', () => {
    it('returns Failure when message is empty', async () => {
      const result = await useCase.execute({
        name: 'John',
        email: 'john@example.com',
        message: '',
      });

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toContain('message');
      }
    });

    it('returns Failure when message is only whitespace', async () => {
      const result = await useCase.execute({
        name: 'John',
        email: 'john@example.com',
        message: '   ',
      });

      expect(result.ok).toBe(false);
    });

    it('returns Failure when message is under 10 characters', async () => {
      const result = await useCase.execute({
        name: 'John',
        email: 'john@example.com',
        message: 'Hi',
      });

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toContain('10 characters');
      }
    });

    it('accepts message of exactly 10 characters', async () => {
      const result = await useCase.execute({
        name: 'John',
        email: 'john@example.com',
        message: '1234567890',
      });

      expect(result.ok).toBe(true);
    });

    it('does not call repository when message is too short', async () => {
      await useCase.execute({
        name: 'John',
        email: 'john@example.com',
        message: 'Short',
      });

      expect(mockRepo.submit).not.toHaveBeenCalled();
    });
  });

  describe('repository error handling', () => {
    it('returns Failure when repository throws an Error', async () => {
      mockRepo = createMockRepository('failure');
      useCase = new SubmitContactUseCase(mockRepo);

      const result = await useCase.execute({
        name: 'John',
        email: 'john@example.com',
        message: 'This is a test message',
      });

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toBe('Network error');
      }
    });

    it('handles non-Error throws gracefully', async () => {
      mockRepo = createMockRepository('throw');
      useCase = new SubmitContactUseCase(mockRepo);

      const result = await useCase.execute({
        name: 'John',
        email: 'john@example.com',
        message: 'This is a test message',
      });

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toBe('An unexpected error occurred.');
      }
    });
  });

  describe('contactReducer', () => {
    it('validates all fields before calling repository', async () => {
      const invalidCases = [
        { name: '', email: 'john@example.com', message: 'Hello there' },
        { name: 'John', email: '', message: 'Hello there' },
        { name: 'John', email: 'invalid', message: 'Hello there' },
        { name: 'John', email: 'john@example.com', message: '' },
        { name: 'John', email: 'john@example.com', message: 'Short' },
      ];

      for (const data of invalidCases) {
        const result = await useCase.execute(data);
        expect(result.ok).toBe(false);
      }

      expect(mockRepo.submit).not.toHaveBeenCalled();
    });
  });
});