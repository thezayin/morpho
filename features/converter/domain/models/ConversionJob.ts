import type { OutputFormat } from './ImageFormat';

export type JobStatus =
  | 'waiting'
  | 'converting'
  | 'success'
  | 'failed';

export interface ConversionJob {
  // Unique identifier for this job — used as React key and for targeting updates
  id: string;

  // The original file the user dropped
  file: File;

  // The format this job will convert to
  targetFormat: OutputFormat;

  // Current processing status
  status: JobStatus;

  // Blob URL of the converted file — only set when status is 'success'
  resultUrl: string | null;

  // Human-readable error message — only set when status is 'failed'
  errorMessage: string | null;

  // Conversion progress 0-100 — used for per-job progress display
  progress: number;
}

// Factory function — creates a new job in waiting state
export function createJob(file: File, targetFormat: OutputFormat): ConversionJob {
  return {
    id: `job_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    file,
    targetFormat,
    status: 'waiting',
    resultUrl: null,
    errorMessage: null,
    progress: 0,
  };
}