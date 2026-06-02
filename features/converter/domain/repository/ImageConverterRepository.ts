import type { OutputFormat } from '../models/ImageFormat';

export interface ImageConverterRepository {
  // Converts a raw file into the target format.
  // Resolves with the converted Blob on success.
  // Rejects with a descriptive Error on failure.
  convert(file: File, targetFormat: OutputFormat): Promise<Blob>;
}