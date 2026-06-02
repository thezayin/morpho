'use client';

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';

import type { Result } from '../../../core/utils/Result';
import { BrowserImageConverterImpl } from '../data/repository/BrowserImageConverterImpl';
import type { OutputFormat } from '../domain/models/ImageFormat';
import { ConvertBatchUseCase } from '../domain/usecases/ConvertBatchUseCase';
import { ConvertImageUseCase } from '../domain/usecases/ConvertImageUseCase';

// ==========================================
// PORT INTERFACES
// The presentation layer only knows about
// these interfaces — never the concrete classes.
// ==========================================
export interface ConverterUseCasePort {
  execute(file: File, targetFormat: OutputFormat): Promise<Result<Blob>>;
}

export interface BatchUseCasePort {
  execute(
    jobs: import('../domain/models/ConversionJob').ConversionJob[],
    callbacks: import('../domain/usecases/ConvertBatchUseCase').BatchProgressCallback
  ): Promise<void>;
}

interface ConverterDIValue {
  singleUseCase: ConverterUseCasePort;
  batchUseCase: BatchUseCasePort;
}

// ==========================================
// CONTEXT
// ==========================================
const ConverterDIContext = createContext<ConverterDIValue | null>(null);

// ==========================================
// PROVIDER
// ==========================================
export function ConverterProvider({
  children,
  singleUseCase,
  batchUseCase,
}: {
  children: ReactNode;
  // Optional props allow injecting mocks during tests
  singleUseCase?: ConverterUseCasePort;
  batchUseCase?: BatchUseCasePort;
}) {
  const value = useMemo(() => {
    const repo = new BrowserImageConverterImpl();
    return {
      singleUseCase: singleUseCase ?? new ConvertImageUseCase(repo),
      batchUseCase: batchUseCase ?? new ConvertBatchUseCase(repo),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ConverterDIContext.Provider value={value}>
      {children}
    </ConverterDIContext.Provider>
  );
}

// ==========================================
// HOOK
// ==========================================
export function useConverterDI(): ConverterDIValue {
  const context = useContext(ConverterDIContext);
  if (!context) {
    throw new Error('useConverterDI must be used within a ConverterProvider');
  }
  return context;
}