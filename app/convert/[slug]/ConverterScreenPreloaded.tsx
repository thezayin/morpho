'use client';

import { useEffect } from 'react';
import type { OutputFormat } from '../../../features/converter/domain/models/ImageFormat';
import { ConverterScreen } from '../../../features/converter/presentation/screens/ConverterScreen';
import { useConverter } from '../../../features/converter/presentation/useConverter';

interface ConverterScreenPreloadedProps {
  targetFormat: OutputFormat;
}

// Wraps ConverterScreen and pre-selects the target format
// based on the conversion route slug.
// Must be a separate client component so it can call useConverter.
export function ConverterScreenPreloaded({
  targetFormat,
}: ConverterScreenPreloadedProps) {
  const { onFormatChanged } = useConverter();

  useEffect(() => {
    onFormatChanged(targetFormat);
  }, [targetFormat, onFormatChanged]);

  return <ConverterScreen />;
}