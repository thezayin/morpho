'use client';

import { useReducer, useRef, useCallback, useEffect, useState } from 'react';
import { ConverterState, ConverterIntent, initialConverterState } from './ConverterContract';
import { OutputFormat } from '../domain/models/ImageFormat';
import { useConverterDI } from '../presentation/ConverterContext';

function converterReducer(state: ConverterState, intent: ConverterIntent): ConverterState {
  switch (intent.type) {
    case 'SELECT_FILE':
      return { ...state, status: 'file_selected', selectedFile: intent.payload, errorMessage: null };
    case 'REMOVE_FILE':
      return { ...state, status: 'idle', selectedFile: null, convertedBlobUrl: null, errorMessage: null };
    case 'CHANGE_TARGET_FORMAT':
      return { ...state, targetFormat: intent.payload };
    case 'START_CONVERSION':
      return { ...state, status: 'converting' };
    case 'CONVERSION_SUCCESS':
      return { ...state, status: 'success', convertedBlobUrl: intent.payload, errorMessage: null };
    case 'CONVERSION_ERROR':
      return { ...state, status: 'file_selected', errorMessage: intent.payload };
    case 'RESET':
      return { ...initialConverterState };
    default:
      return state;
  }
}

export function useConverter() {
  const useCase = useConverterDI();
  const [state, dispatch] = useReducer(converterReducer, initialConverterState);
  const [isAvifSupported, setIsAvifSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem('morpho_avif_supported');
      if (cached !== null) {
        const supported = cached === 'true';
        setIsAvifSupported(supported);
        // If AVIF was pre-selected (e.g. via FormatsMatrix pill) but cache
        // says it's not supported, fall back to webp immediately
        if (!supported && state.targetFormat === 'image/avif') {
          dispatch({ type: 'CHANGE_TARGET_FORMAT', payload: 'image/webp' });
        }
        return;
      }
    } catch {
      // Silently catch iOS Safari SecurityErrors on sessionStorage access
    }

    const checkAvifCapability = async () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;

        const isSupported = await Promise.race([
          new Promise<boolean>((resolve) => {
            canvas.toBlob((blob) => resolve(!!blob), 'image/avif');
          }),
          new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 2000)),
        ]);

        try {
          sessionStorage.setItem('morpho_avif_supported', isSupported.toString());
        } catch {
          // sessionStorage may be blocked in private browsing — not critical
        }

        setIsAvifSupported(isSupported);

        // If the check resolved as unsupported but AVIF is currently selected,
        // silently fall back to webp so the user never sees a disabled selection
        if (!isSupported && state.targetFormat === 'image/avif') {
          dispatch({ type: 'CHANGE_TARGET_FORMAT', payload: 'image/webp' });
        }
      } catch {
        setIsAvifSupported(false);
        if (state.targetFormat === 'image/avif') {
          dispatch({ type: 'CHANGE_TARGET_FORMAT', payload: 'image/webp' });
        }
      }
    };

    checkAvifCapability();
  }, []);

  const blobUrlRef = useRef<string | null>(null);

  const cleanupBlob = useCallback(() => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
  }, []);

  useEffect(() => {
    return cleanupBlob;
  }, [cleanupBlob]);

  return {
    ...state,
    isAvifSupported,

    onFileDropped: useCallback(
      (file: File) => dispatch({ type: 'SELECT_FILE', payload: file }),
      []
    ),

    // If AVIF is still being checked when the user picks it via FormatsMatrix,
    // we allow it through — the check will correct it when it resolves above.
    // If AVIF is confirmed unsupported, silently redirect to webp.
    onFormatChanged: useCallback(
      (format: OutputFormat) => {
        if (format === 'image/avif' && isAvifSupported === false) {
          dispatch({ type: 'CHANGE_TARGET_FORMAT', payload: 'image/webp' });
        } else {
          dispatch({ type: 'CHANGE_TARGET_FORMAT', payload: format });
        }
      },
      [isAvifSupported]
    ),

    onRemoveFile: useCallback(() => {
      dispatch({ type: 'REMOVE_FILE' });
    }, []),

    onReset: useCallback(() => {
      dispatch({ type: 'RESET' });
    }, []),

    onConvertClicked: useCallback(async () => {
      if (!state.selectedFile) return;

      cleanupBlob();
      dispatch({ type: 'START_CONVERSION' });

      try {
        const result = await useCase.execute(state.selectedFile, state.targetFormat);

        if (result.ok) {
          const newUrl = URL.createObjectURL(result.value);
          blobUrlRef.current = newUrl;
          dispatch({ type: 'CONVERSION_SUCCESS', payload: newUrl });
        } else {
          dispatch({ type: 'CONVERSION_ERROR', payload: result.error.message });
        }
      } catch (error) {
        const msg = error instanceof Error ? error.message : 'An unexpected error occurred.';
        dispatch({ type: 'CONVERSION_ERROR', payload: msg });
      }
    }, [state.selectedFile, state.targetFormat, useCase, cleanupBlob]),
  };
}