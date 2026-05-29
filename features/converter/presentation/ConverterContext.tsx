'use client';

import React, { createContext, useContext, useMemo } from 'react';

import { OutputFormat } from '../domain/models/ImageFormat';
import { Result } from '../../../core/utils/Result';
import { ConvertImageUseCase } from '../domain/usecases/ConvertImageUseCase';
import { BrowserImageConverterImpl } from '../data/repository/BrowserImageConverterImpl';

export interface ConverterUseCasePort {
  execute(file: File, targetFormat: OutputFormat): Promise<Result<Blob>>;
}

const ConverterDIContext = createContext<ConverterUseCasePort | null>(null);

export function ConverterProvider({ children }: { children: React.ReactNode }) {
  // useMemo ensures each ConverterProvider instance gets its own use case.
  // Previously a module-level variable was used which meant all provider
  // instances shared one singleton — fine now but fragile at scale.
  const useCase = useMemo(
    () => new ConvertImageUseCase(new BrowserImageConverterImpl()),
    []
  );

  return (
    <ConverterDIContext.Provider value={useCase}>
      {children}
    </ConverterDIContext.Provider>
  );
}

export function useConverterDI(): ConverterUseCasePort {
  const context = useContext(ConverterDIContext);
  if (!context) {
    throw new Error('useConverterDI must be used within a ConverterProvider');
  }
  return context;
}