import type { ConversionJob } from '../domain/models/ConversionJob';
import type { OutputFormat } from '../domain/models/ImageFormat';

// ==========================================
// SINGLE FILE STATUS
// ==========================================
export type SingleStatus =
  | 'idle'
  | 'file_selected'
  | 'converting'
  | 'success';

// ==========================================
// BATCH STATUS
// ==========================================
export type BatchStatus =
  | 'idle'
  | 'configuring'
  | 'converting'
  | 'complete';

// ==========================================
// CONVERTER MODE
// ==========================================
export type ConverterMode = 'single' | 'batch';

// ==========================================
// STATE
// ==========================================
export interface ConverterState {
  mode: ConverterMode;

  // Single file state
  singleStatus: SingleStatus;
  selectedFile: File | null;
  convertedBlobUrl: string | null;
  errorMessage: string | null;

  // Batch state
  batchStatus: BatchStatus;
  jobs: ConversionJob[];

  // Shared
  targetFormat: OutputFormat;
  quality: number; // 1-100, used for JPEG and WebP
}

export const initialConverterState: ConverterState = {
  mode: 'single',
  singleStatus: 'idle',
  selectedFile: null,
  convertedBlobUrl: null,
  errorMessage: null,
  batchStatus: 'idle',
  jobs: [],
  targetFormat: 'image/webp',
  quality: 92,
};

// ==========================================
// INTENTS
// ==========================================
export type ConverterIntent =
  // Mode
  | { type: 'SET_MODE'; payload: ConverterMode }

  // Single file
  | { type: 'SELECT_FILE'; payload: File }
  | { type: 'REMOVE_FILE' }
  | { type: 'START_CONVERSION' }
  | { type: 'CONVERSION_SUCCESS'; payload: string }
  | { type: 'CONVERSION_ERROR'; payload: string }
  | { type: 'RESET' }

  // Batch
  | { type: 'ADD_FILES'; payload: File[] }
  | { type: 'REMOVE_JOB'; payload: string }
  | { type: 'UPDATE_JOB'; payload: { id: string; changes: Partial<ConversionJob> } }
  | { type: 'START_BATCH' }
  | { type: 'BATCH_COMPLETE' }
  | { type: 'CLEAR_ALL' }

  // Shared
  | { type: 'CHANGE_TARGET_FORMAT'; payload: OutputFormat }
  | { type: 'CHANGE_QUALITY'; payload: number };