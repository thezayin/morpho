import { OutputFormat } from '../domain/models/ImageFormat';

export type ConverterStatus = 'idle' | 'file_selected' | 'converting' | 'success';

export interface ConverterState {
  status: ConverterStatus;
  selectedFile: File | null;
  targetFormat: OutputFormat;
  convertedBlobUrl: string | null;
  errorMessage: string | null;
}

export const initialConverterState: ConverterState = {
  status: 'idle',
  selectedFile: null,
  targetFormat: 'image/webp',
  convertedBlobUrl: null,
  errorMessage: null,
};

export type ConverterIntent =
  | { type: 'SELECT_FILE'; payload: File }
  | { type: 'REMOVE_FILE' }
  | { type: 'CHANGE_TARGET_FORMAT'; payload: OutputFormat }
  | { type: 'START_CONVERSION' }
  | { type: 'CONVERSION_SUCCESS'; payload: string }
  | { type: 'CONVERSION_ERROR'; payload: string }
  | { type: 'RESET' };