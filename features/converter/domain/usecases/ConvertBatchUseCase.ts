import { Failure, type Result, Success } from '../../../../core/utils/Result';
import type { ConversionJob } from '../models/ConversionJob';
import type { ImageConverterRepository } from '../repository/ImageConverterRepository';

export interface BatchProgressCallback {
  // Called when a single job completes or fails
  onJobComplete(jobId: string, result: Result<Blob>): void;

  // Called when all jobs have been processed
  onBatchComplete(): void;
}

export class ConvertBatchUseCase {
  constructor(private readonly repository: ImageConverterRepository) {}

  // Processes jobs sequentially to prevent mobile tab crashes from
  // multiple simultaneous canvas operations consuming too much memory.
  async execute(
    jobs: ConversionJob[],
    callbacks: BatchProgressCallback
  ): Promise<void> {
    for (const job of jobs) {
      try {
        // Allow empty file.type — repository handles HEIC via extension
        if (job.file.type !== '' && !job.file.type.startsWith('image/')) {
          callbacks.onJobComplete(
            job.id,
            Failure(new Error('Invalid file type. Only images are supported.'))
          );
          continue;
        }

        // Prevent redundant conversions where format is known
        if (job.file.type && job.file.type === job.targetFormat) {
          callbacks.onJobComplete(
            job.id,
            Failure(new Error('The image is already in the target format.'))
          );
          continue;
        }

        const blob = await this.repository.convert(job.file, job.targetFormat);
        callbacks.onJobComplete(job.id, Success(blob));
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'An unknown error occurred.';
        callbacks.onJobComplete(job.id, Failure(new Error(message)));
      }
    }

    callbacks.onBatchComplete();
  }
}