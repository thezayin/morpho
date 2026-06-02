'use client';

import {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
} from 'react';

import type { ConversionJob } from '../domain/models/ConversionJob';
import { createJob } from '../domain/models/ConversionJob';
import type { OutputFormat } from '../domain/models/ImageFormat';
import { useConverterDI } from './ConverterContext';
import type { ConverterIntent, ConverterState } from './ConverterContract';
import { initialConverterState } from './ConverterContract';

// ==========================================
// REDUCER
// ==========================================
function converterReducer(
  state: ConverterState,
  intent: ConverterIntent
): ConverterState {
  switch (intent.type) {
    case 'SET_MODE':
      return { ...initialConverterState, mode: intent.payload };

    // Single file intents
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
      return {
        ...state,
        singleStatus: 'converting',
        errorMessage: null,
      };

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

    // Batch intents
    case 'ADD_FILES': {
      const newJobs: ConversionJob[] = intent.payload.map((file) =>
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
      return {
        ...state,
        batchStatus: 'converting',
        errorMessage: null,
      };

    case 'BATCH_COMPLETE':
      return {
        ...state,
        batchStatus: 'complete',
      };

    case 'CLEAR_ALL':
      return {
        ...state,
        batchStatus: 'idle',
        jobs: [],
        errorMessage: null,
      };

    // Shared intents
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

// ==========================================
// HOOK
// ==========================================
export function useConverter() {
  const { singleUseCase, batchUseCase } = useConverterDI();
  const [state, dispatch] = useReducer(converterReducer, initialConverterState);

  // AVIF capability probe
  // null = checking, true = supported, false = not supported
const [isAvifSupported, setIsAvifSupported] = useState<boolean | null>(() => {
  try {
    const cached = sessionStorage.getItem('morpho_avif_supported');
    if (cached !== null) return cached === 'true';
  } catch {
    // sessionStorage blocked in iOS Safari private mode
  }
  return null;
});

useEffect(() => {
  if (isAvifSupported !== null) return;

  const probe = async () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;

      // Promise.race with 2s timeout prevents infinite hang on
      // older WebViews that never call the toBlob callback
      const supported = await Promise.race([
        new Promise<boolean>((resolve) => {
          canvas.toBlob((blob) => resolve(!!blob), 'image/avif');
        }),
        new Promise<boolean>((resolve) =>
          setTimeout(() => resolve(false), 2000)
        ),
      ]);

      try {
        sessionStorage.setItem('morpho_avif_supported', supported.toString());
      } catch {
        // sessionStorage blocked — state still updates correctly
      }

      setIsAvifSupported(supported);

      // If AVIF resolved as unsupported but is currently selected,
      // silently fall back to WebP
      if (!supported && state.targetFormat === 'image/avif') {
        dispatch({ type: 'CHANGE_TARGET_FORMAT', payload: 'image/webp' });
      }
    } catch {
      setIsAvifSupported(false);
    }
  };

  probe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

  // Blob URL tracking — managed outside React state to prevent double-revokes
  const blobUrlRef = useRef<string | null>(null);

  // Job blob URLs for batch — tracked separately
  const jobBlobUrlsRef = useRef<Map<string, string>>(new Map());

  const cleanupSingleBlob = useCallback(() => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
  }, []);

  const cleanupJobBlobs = useCallback(() => {
    jobBlobUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    jobBlobUrlsRef.current.clear();
  }, []);

  // Safety net — revoke all blob URLs on unmount
  useEffect(() => {
    return () => {
      cleanupSingleBlob();
      cleanupJobBlobs();
    };
  }, [cleanupSingleBlob, cleanupJobBlobs]);

  // ==========================================
  // SINGLE FILE ACTIONS
  // ==========================================
  const onFileDropped = useCallback((file: File) => {
    dispatch({ type: 'SELECT_FILE', payload: file });
  }, []);

  const onRemoveFile = useCallback(() => {
    cleanupSingleBlob();
    dispatch({ type: 'REMOVE_FILE' });
  }, [cleanupSingleBlob]);

  const onFormatChanged = useCallback(
    (format: OutputFormat) => {
      // Silently redirect to WebP if AVIF is confirmed unsupported
      if (format === 'image/avif' && isAvifSupported === false) {
        dispatch({ type: 'CHANGE_TARGET_FORMAT', payload: 'image/webp' });
      } else {
        dispatch({ type: 'CHANGE_TARGET_FORMAT', payload: format });
      }
    },
    [isAvifSupported]
  );

  const onQualityChanged = useCallback((quality: number) => {
    dispatch({ type: 'CHANGE_QUALITY', payload: quality });
  }, []);

  const onReset = useCallback(() => {
    cleanupSingleBlob();
    dispatch({ type: 'RESET' });
  }, [cleanupSingleBlob]);

  const onConvertClicked = useCallback(async () => {
    if (!state.selectedFile) return;

    cleanupSingleBlob();
    dispatch({ type: 'START_CONVERSION' });

    try {
      const result = await singleUseCase.execute(
        state.selectedFile,
        state.targetFormat
      );

      if (result.ok) {
        const url = URL.createObjectURL(result.value);
        blobUrlRef.current = url;
        dispatch({ type: 'CONVERSION_SUCCESS', payload: url });
      } else {
        dispatch({
          type: 'CONVERSION_ERROR',
          payload: result.error.message,
        });
      }
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : 'An unexpected error occurred.';
      dispatch({ type: 'CONVERSION_ERROR', payload: msg });
    }
  }, [state.selectedFile, state.targetFormat, singleUseCase, cleanupSingleBlob]);

  // ==========================================
  // BATCH ACTIONS
  // ==========================================
  const onFilesDropped = useCallback((files: File[]) => {
    dispatch({ type: 'ADD_FILES', payload: files });
  }, []);

  const onRemoveJob = useCallback(
    (jobId: string) => {
      // Revoke this job's blob URL if it exists
      const url = jobBlobUrlsRef.current.get(jobId);
      if (url) {
        URL.revokeObjectURL(url);
        jobBlobUrlsRef.current.delete(jobId);
      }
      dispatch({ type: 'REMOVE_JOB', payload: jobId });
    },
    []
  );

  const onClearAll = useCallback(() => {
    cleanupJobBlobs();
    dispatch({ type: 'CLEAR_ALL' });
  }, [cleanupJobBlobs]);

  const onConvertBatch = useCallback(async () => {
    const waitingJobs = state.jobs.filter((j) => j.status === 'waiting');
    if (waitingJobs.length === 0) return;

    // Apply current quality to all jobs before starting
    const jobsWithQuality = waitingJobs.map((j) => ({
      ...j,
      targetFormat: state.targetFormat,
    }));

    dispatch({ type: 'START_BATCH' });

    await batchUseCase.execute(jobsWithQuality, {
      onJobComplete: (jobId, result) => {
        if (result.ok) {
          const url = URL.createObjectURL(result.value);
          jobBlobUrlsRef.current.set(jobId, url);
          dispatch({
            type: 'UPDATE_JOB',
            payload: {
              id: jobId,
              changes: {
                status: 'success',
                resultUrl: url,
                progress: 100,
              },
            },
          });
        } else {
          dispatch({
            type: 'UPDATE_JOB',
            payload: {
              id: jobId,
              changes: {
                status: 'failed',
                errorMessage: result.error.message,
              },
            },
          });
        }
      },
      onBatchComplete: () => {
        dispatch({ type: 'BATCH_COMPLETE' });
      },
    });
  }, [state.jobs, state.targetFormat, batchUseCase]);

  // ==========================================
  // MODE SWITCHING
  // ==========================================
  const onSetMode = useCallback(
    (mode: 'single' | 'batch') => {
      cleanupSingleBlob();
      cleanupJobBlobs();
      dispatch({ type: 'SET_MODE', payload: mode });
    },
    [cleanupSingleBlob, cleanupJobBlobs]
  );

  // ==========================================
  // EXPOSE
  // ==========================================
  return {
    // State
    ...state,
    isAvifSupported,

    // Single file actions
    onFileDropped,
    onRemoveFile,
    onFormatChanged,
    onQualityChanged,
    onReset,
    onConvertClicked,

    // Batch actions
    onFilesDropped,
    onRemoveJob,
    onClearAll,
    onConvertBatch,

    // Mode
    onSetMode,
  };
}