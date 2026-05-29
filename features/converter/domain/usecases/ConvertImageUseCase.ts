import { OutputFormat } from '../models/ImageFormat';
import { ImageConverterRepository } from '../repository/ImageConverterRepository';
import { Result, Success, Failure } from '../../../../core/utils/Result';

export class ConvertImageUseCase {
  constructor(private readonly repository: ImageConverterRepository) {}

  async execute(file: File, targetFormat: OutputFormat): Promise<Result<Blob>> {
    try {
      // GUARD 1: File type validation.
      // We deliberately allow empty file.type through rather than rejecting it.
      // Reason: Windows strips MIME types from HEIC/HEIF files entirely, and
      // certain Android WebViews do the same for other image formats. An empty
      // type string does not mean the file is invalid — it means the OS/browser
      // did not report a type. The implementation layer (BrowserImageConverterImpl)
      // handles detection via file extension as a fallback.
      if (file.type !== '' && !file.type.startsWith('image/')) {
        return Failure(new Error('Invalid file type. Only images are supported.'));
      }

      // GUARD 2: Redundant conversion check.
      // Only runs when file.type is non-empty — if it is empty we cannot
      // reliably compare it to targetFormat, so we skip this check and let
      // the implementation layer handle it. This avoids false positives where
      // a file with no reported type gets incorrectly rejected.
      if (file.type && file.type === targetFormat) {
        return Failure(new Error('The image is already in the target format.'));
      }

      const blob = await this.repository.convert(file, targetFormat);
      return Success(blob);

    } catch (error) {
      const message = error instanceof Error ? error.message : 'An unknown error occurred.';
      return Failure(new Error(message));
    }
  }
}