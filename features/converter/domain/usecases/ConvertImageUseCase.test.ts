import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { OutputFormat } from '../models/ImageFormat';
import type { ImageConverterRepository } from '../repository/ImageConverterRepository';
import { ConvertImageUseCase } from './ConvertImageUseCase';

// Mock repository — configurable per test
function createMockRepository(
  behavior: 'success' | 'failure' | 'throw' = 'success'
): ImageConverterRepository {
  return {
    convert: vi.fn(async (_file: File, _format: OutputFormat) => {
      if (behavior === 'failure') {
        throw new Error('Conversion failed in repository');
      }
      if (behavior === 'throw') {
        throw 'non-error throw';
      }
      return new Blob(['converted'], { type: _format });
    }),
  };
}

// Helper to create a File with a given type and name
function createFile(name: string, type: string, size = 1024): File {
  const blob = new Blob([new ArrayBuffer(size)], { type });
  return new File([blob], name, { type });
}

describe('ConvertImageUseCase', () => {
  let useCase: ConvertImageUseCase;
  let mockRepo: ImageConverterRepository;

  beforeEach(() => {
    mockRepo = createMockRepository('success');
    useCase = new ConvertImageUseCase(mockRepo);
  });

  describe('successful conversion', () => {
    it('returns Success with blob when repository succeeds', async () => {
      const file = createFile('photo.png', 'image/png');
      const result = await useCase.execute(file, 'image/webp');

      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.value).toBeInstanceOf(Blob);
      }
    });

    it('calls repository with correct file and format', async () => {
      const file = createFile('photo.jpg', 'image/jpeg');
      await useCase.execute(file, 'image/png');

      expect(mockRepo.convert).toHaveBeenCalledWith(file, 'image/png');
    });

    it('calls repository exactly once', async () => {
      const file = createFile('photo.png', 'image/png');
      await useCase.execute(file, 'image/webp');

      expect(mockRepo.convert).toHaveBeenCalledTimes(1);
    });
  });

  describe('file type validation', () => {
    it('returns Failure for non-image MIME type', async () => {
      const file = createFile('document.pdf', 'application/pdf');
      const result = await useCase.execute(file, 'image/jpeg');

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toContain('Invalid file type');
      }
    });

    it('returns Failure for text file', async () => {
      const file = createFile('readme.txt', 'text/plain');
      const result = await useCase.execute(file, 'image/png');

      expect(result.ok).toBe(false);
    });

    it('allows empty file type through for HEIC compatibility', async () => {
      const file = createFile('photo.heic', '');
      const result = await useCase.execute(file, 'image/jpeg');

      expect(result.ok).toBe(true);
      expect(mockRepo.convert).toHaveBeenCalled();
    });

    it('allows image/png through', async () => {
      const file = createFile('photo.png', 'image/png');
      const result = await useCase.execute(file, 'image/webp');

      expect(result.ok).toBe(true);
    });

    it('allows image/heic through', async () => {
      const file = createFile('photo.heic', 'image/heic');
      const result = await useCase.execute(file, 'image/jpeg');

      expect(result.ok).toBe(true);
    });
  });

  describe('same format guard', () => {
    it('returns Failure when file type matches target format', async () => {
      const file = createFile('photo.png', 'image/png');
      const result = await useCase.execute(file, 'image/png');

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toContain('already in the target format');
      }
    });

    it('returns Failure for jpeg to jpeg', async () => {
      const file = createFile('photo.jpg', 'image/jpeg');
      const result = await useCase.execute(file, 'image/jpeg');

      expect(result.ok).toBe(false);
    });

    it('does not block empty file type even if target matches', async () => {
      // Empty type means unknown — cannot determine same-format
      const file = createFile('photo.heic', '');
      const result = await useCase.execute(file, 'image/jpeg');

      expect(result.ok).toBe(true);
    });
  });

  describe('repository error handling', () => {
    it('returns Failure when repository throws an Error', async () => {
      mockRepo = createMockRepository('failure');
      useCase = new ConvertImageUseCase(mockRepo);

      const file = createFile('photo.png', 'image/png');
      const result = await useCase.execute(file, 'image/webp');

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toBe('Conversion failed in repository');
      }
    });

    it('handles non-Error throws gracefully', async () => {
      mockRepo = createMockRepository('throw');
      useCase = new ConvertImageUseCase(mockRepo);

      const file = createFile('photo.png', 'image/png');
      const result = await useCase.execute(file, 'image/webp');

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.message).toBe('An unknown error occurred.');
      }
    });
  });
});