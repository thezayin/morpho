import { Failure, type Result, Success } from '../../../../core/utils/Result';
import type { OutputFormat } from '../models/ImageFormat';
import type { ImageConverterRepository } from '../repository/ImageConverterRepository';

export class ConvertImageUseCase {
  constructor(private readonly repository: ImageConverterRepository) {}

  async execute(file: File, targetFormat: OutputFormat): Promise<Result<Blob>> {
    try {
      // Allow empty file.type through — Windows and certain Android WebViews
      // strip the MIME type from HEIC/HEIF files. The repository layer handles
      // them via extension-based detection.
      if (file.type !== '' && !file.type.startsWith('image/')) {
        return Failure(new Error('Invalid file type. Only images are supported.'));
      }

      // Prevent redundant conversions where the MIME type is known and matches.
      // The file.type guard is intentional — empty string means unknown format,
      // not same-format, so we allow it through.
      if (file.type && file.type === targetFormat) {
        return Failure(new Error('The image is already in the target format.'));
      }

      const blob = await this.repository.convert(file, targetFormat);
      return Success(blob);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unknown error occurred.';
      return Failure(new Error(message));
    }
  }
}