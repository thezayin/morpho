import { OutputFormat } from '../models/ImageFormat';

export interface ImageConverterRepository {
  convert(file: File, targetFormat: OutputFormat): Promise<Blob>;
}