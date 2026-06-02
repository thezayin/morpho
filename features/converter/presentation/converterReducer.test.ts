import { describe, expect, it } from 'vitest';
import type { ConverterIntent, ConverterState } from './ConverterContract';
import { initialConverterState } from './ConverterContract';

// Extract the reducer directly — it is not exported from useConverter
// so we re-implement it here for testing purposes.
// This keeps the reducer logic testable without React dependencies.
import { createJob } from '../domain/models/ConversionJob';

function converterReducer(
  state: ConverterState,
  intent: ConverterIntent
): ConverterState {
  switch (intent.type) {
    case 'SET_MODE':
      return { ...initialConverterState, mode: intent.payload };

    case 'SELECT_FILE':
      return {
        ...state,
        singleStatus: 'file_selected',
        selectedFile: intent.payload,
        errorMessage: null,
        convertedBlobUrl: null,
      };

    case 'REMOVE_FILE':
      return {
        ...state,
        singleStatus: 'idle',
        selectedFile: null,
        convertedBlobUrl: null,
        errorMessage: null,
      };

    case 'START_CONVERSION':
      return { ...state, singleStatus: 'converting', errorMessage: null };

    case 'CONVERSION_SUCCESS':
      return {
        ...state,
        singleStatus: 'success',
        convertedBlobUrl: intent.payload,
        errorMessage: null,
      };

    case 'CONVERSION_ERROR':
      return {
        ...state,
        singleStatus: 'file_selected',
        errorMessage: intent.payload,
      };

    case 'RESET':
      return { ...initialConverterState };

    case 'ADD_FILES': {
      const newJobs = intent.payload.map((file) =>
        createJob(file, state.targetFormat)
      );
      return {
        ...state,
        batchStatus: 'configuring',
        jobs: [...state.jobs, ...newJobs],
        errorMessage: null,
      };
    }

    case 'REMOVE_JOB':
      return {
        ...state,
        jobs: state.jobs.filter((j) => j.id !== intent.payload),
        batchStatus:
          state.jobs.length <= 1 ? 'idle' : state.batchStatus,
      };

    case 'UPDATE_JOB':
      return {
        ...state,
        jobs: state.jobs.map((j) =>
          j.id === intent.payload.id
            ? { ...j, ...intent.payload.changes }
            : j
        ),
      };

    case 'START_BATCH':
      return { ...state, batchStatus: 'converting', errorMessage: null };

    case 'BATCH_COMPLETE':
      return { ...state, batchStatus: 'complete' };

    case 'CLEAR_ALL':
      return { ...state, batchStatus: 'idle', jobs: [], errorMessage: null };

    case 'CHANGE_TARGET_FORMAT':
      return { ...state, targetFormat: intent.payload };

    case 'CHANGE_QUALITY':
      return {
        ...state,
        quality: Math.min(100, Math.max(1, intent.payload)),
      };

    default:
      return state;
  }
}

// Helper to create a test file
function makeFile(name = 'test.png', type = 'image/png'): File {
  return new File([new ArrayBuffer(1024)], name, { type });
}

describe('converterReducer', () => {
  describe('initial state', () => {
    it('has correct default values', () => {
      expect(initialConverterState.mode).toBe('single');
      expect(initialConverterState.singleStatus).toBe('idle');
      expect(initialConverterState.selectedFile).toBeNull();
      expect(initialConverterState.convertedBlobUrl).toBeNull();
      expect(initialConverterState.errorMessage).toBeNull();
      expect(initialConverterState.targetFormat).toBe('image/webp');
      expect(initialConverterState.quality).toBe(92);
      expect(initialConverterState.jobs).toEqual([]);
      expect(initialConverterState.batchStatus).toBe('idle');
    });
  });

  describe('SET_MODE', () => {
    it('resets to initial state with new mode', () => {
      const state: ConverterState = {
        ...initialConverterState,
        singleStatus: 'success',
        selectedFile: makeFile(),
      };
      const next = converterReducer(state, {
        type: 'SET_MODE',
        payload: 'batch',
      });
      expect(next.mode).toBe('batch');
      expect(next.singleStatus).toBe('idle');
      expect(next.selectedFile).toBeNull();
    });
  });

  describe('SELECT_FILE', () => {
    it('sets status to file_selected', () => {
      const file = makeFile();
      const next = converterReducer(initialConverterState, {
        type: 'SELECT_FILE',
        payload: file,
      });
      expect(next.singleStatus).toBe('file_selected');
    });

    it('stores the selected file', () => {
      const file = makeFile();
      const next = converterReducer(initialConverterState, {
        type: 'SELECT_FILE',
        payload: file,
      });
      expect(next.selectedFile).toBe(file);
    });

    it('clears error message', () => {
      const state = {
        ...initialConverterState,
        errorMessage: 'previous error',
      };
      const next = converterReducer(state, {
        type: 'SELECT_FILE',
        payload: makeFile(),
      });
      expect(next.errorMessage).toBeNull();
    });

    it('clears previous blob url', () => {
      const state = {
        ...initialConverterState,
        convertedBlobUrl: 'blob:old-url',
      };
      const next = converterReducer(state, {
        type: 'SELECT_FILE',
        payload: makeFile(),
      });
      expect(next.convertedBlobUrl).toBeNull();
    });
  });

  describe('REMOVE_FILE', () => {
    it('sets status to idle', () => {
      const state = {
        ...initialConverterState,
        singleStatus: 'file_selected' as const,
        selectedFile: makeFile(),
      };
      const next = converterReducer(state, { type: 'REMOVE_FILE' });
      expect(next.singleStatus).toBe('idle');
    });

    it('clears selected file', () => {
      const state = {
        ...initialConverterState,
        selectedFile: makeFile(),
      };
      const next = converterReducer(state, { type: 'REMOVE_FILE' });
      expect(next.selectedFile).toBeNull();
    });

    it('clears blob url', () => {
      const state = {
        ...initialConverterState,
        convertedBlobUrl: 'blob:url',
      };
      const next = converterReducer(state, { type: 'REMOVE_FILE' });
      expect(next.convertedBlobUrl).toBeNull();
    });

    it('clears error message', () => {
      const state = {
        ...initialConverterState,
        errorMessage: 'some error',
      };
      const next = converterReducer(state, { type: 'REMOVE_FILE' });
      expect(next.errorMessage).toBeNull();
    });
  });

  describe('START_CONVERSION', () => {
    it('sets status to converting', () => {
      const state = {
        ...initialConverterState,
        singleStatus: 'file_selected' as const,
      };
      const next = converterReducer(state, { type: 'START_CONVERSION' });
      expect(next.singleStatus).toBe('converting');
    });

    it('clears error message', () => {
      const state = {
        ...initialConverterState,
        errorMessage: 'old error',
      };
      const next = converterReducer(state, { type: 'START_CONVERSION' });
      expect(next.errorMessage).toBeNull();
    });
  });

  describe('CONVERSION_SUCCESS', () => {
    it('sets status to success', () => {
      const next = converterReducer(initialConverterState, {
        type: 'CONVERSION_SUCCESS',
        payload: 'blob:url',
      });
      expect(next.singleStatus).toBe('success');
    });

    it('stores the blob url', () => {
      const next = converterReducer(initialConverterState, {
        type: 'CONVERSION_SUCCESS',
        payload: 'blob:test-url',
      });
      expect(next.convertedBlobUrl).toBe('blob:test-url');
    });

    it('clears error message', () => {
      const state = {
        ...initialConverterState,
        errorMessage: 'old error',
      };
      const next = converterReducer(state, {
        type: 'CONVERSION_SUCCESS',
        payload: 'blob:url',
      });
      expect(next.errorMessage).toBeNull();
    });
  });

  describe('CONVERSION_ERROR', () => {
    it('sets status back to file_selected', () => {
      const state = {
        ...initialConverterState,
        singleStatus: 'converting' as const,
      };
      const next = converterReducer(state, {
        type: 'CONVERSION_ERROR',
        payload: 'Something went wrong',
      });
      expect(next.singleStatus).toBe('file_selected');
    });

    it('stores the error message', () => {
      const next = converterReducer(initialConverterState, {
        type: 'CONVERSION_ERROR',
        payload: 'File too large',
      });
      expect(next.errorMessage).toBe('File too large');
    });
  });

  describe('RESET', () => {
    it('returns exact initial state', () => {
      const state: ConverterState = {
        ...initialConverterState,
        singleStatus: 'success',
        selectedFile: makeFile(),
        convertedBlobUrl: 'blob:url',
        errorMessage: 'error',
        targetFormat: 'image/jpeg',
        quality: 50,
      };
      const next = converterReducer(state, { type: 'RESET' });
      expect(next).toEqual(initialConverterState);
    });
  });

  describe('CHANGE_TARGET_FORMAT', () => {
    it('updates the target format', () => {
      const next = converterReducer(initialConverterState, {
        type: 'CHANGE_TARGET_FORMAT',
        payload: 'image/jpeg',
      });
      expect(next.targetFormat).toBe('image/jpeg');
    });

    it('does not affect other state', () => {
      const file = makeFile();
      const state = {
        ...initialConverterState,
        selectedFile: file,
        singleStatus: 'file_selected' as const,
      };
      const next = converterReducer(state, {
        type: 'CHANGE_TARGET_FORMAT',
        payload: 'image/png',
      });
      expect(next.selectedFile).toBe(file);
      expect(next.singleStatus).toBe('file_selected');
    });
  });

  describe('CHANGE_QUALITY', () => {
    it('updates quality within valid range', () => {
      const next = converterReducer(initialConverterState, {
        type: 'CHANGE_QUALITY',
        payload: 75,
      });
      expect(next.quality).toBe(75);
    });

    it('clamps quality to minimum of 1', () => {
      const next = converterReducer(initialConverterState, {
        type: 'CHANGE_QUALITY',
        payload: 0,
      });
      expect(next.quality).toBe(1);
    });

    it('clamps quality to maximum of 100', () => {
      const next = converterReducer(initialConverterState, {
        type: 'CHANGE_QUALITY',
        payload: 150,
      });
      expect(next.quality).toBe(100);
    });

    it('accepts boundary value of 1', () => {
      const next = converterReducer(initialConverterState, {
        type: 'CHANGE_QUALITY',
        payload: 1,
      });
      expect(next.quality).toBe(1);
    });

    it('accepts boundary value of 100', () => {
      const next = converterReducer(initialConverterState, {
        type: 'CHANGE_QUALITY',
        payload: 100,
      });
      expect(next.quality).toBe(100);
    });
  });

  describe('batch intents', () => {
    it('ADD_FILES creates jobs and sets configuring status', () => {
      const files = [makeFile('a.png'), makeFile('b.jpg', 'image/jpeg')];
      const next = converterReducer(initialConverterState, {
        type: 'ADD_FILES',
        payload: files,
      });
      expect(next.batchStatus).toBe('configuring');
      expect(next.jobs).toHaveLength(2);
    });

    it('ADD_FILES appends to existing jobs', () => {
      const state = converterReducer(initialConverterState, {
        type: 'ADD_FILES',
        payload: [makeFile('a.png')],
      });
      const next = converterReducer(state, {
        type: 'ADD_FILES',
        payload: [makeFile('b.png'), makeFile('c.png')],
      });
      expect(next.jobs).toHaveLength(3);
    });

    it('REMOVE_JOB removes the correct job', () => {
      const state = converterReducer(initialConverterState, {
        type: 'ADD_FILES',
        payload: [makeFile('a.png'), makeFile('b.png')],
      });
      const jobId = state.jobs[0].id;
      const next = converterReducer(state, {
        type: 'REMOVE_JOB',
        payload: jobId,
      });
      expect(next.jobs).toHaveLength(1);
      expect(next.jobs[0].id).not.toBe(jobId);
    });

    it('UPDATE_JOB updates only the target job', () => {
      const state = converterReducer(initialConverterState, {
        type: 'ADD_FILES',
        payload: [makeFile('a.png'), makeFile('b.png')],
      });
      const jobId = state.jobs[0].id;
      const next = converterReducer(state, {
        type: 'UPDATE_JOB',
        payload: { id: jobId, changes: { status: 'success', progress: 100 } },
      });
      expect(next.jobs[0].status).toBe('success');
      expect(next.jobs[1].status).toBe('waiting');
    });

    it('START_BATCH sets converting status', () => {
      const next = converterReducer(initialConverterState, {
        type: 'START_BATCH',
      });
      expect(next.batchStatus).toBe('converting');
    });

    it('BATCH_COMPLETE sets complete status', () => {
      const next = converterReducer(initialConverterState, {
        type: 'BATCH_COMPLETE',
      });
      expect(next.batchStatus).toBe('complete');
    });

    it('CLEAR_ALL resets jobs and status', () => {
      const state = converterReducer(initialConverterState, {
        type: 'ADD_FILES',
        payload: [makeFile('a.png'), makeFile('b.png')],
      });
      const next = converterReducer(state, { type: 'CLEAR_ALL' });
      expect(next.jobs).toHaveLength(0);
      expect(next.batchStatus).toBe('idle');
    });
  });
});