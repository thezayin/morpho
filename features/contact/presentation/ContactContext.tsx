'use client';

import {
    createContext,
    useContext,
    useMemo,
    type ReactNode,
} from 'react';

import type { Result } from '../../../core/utils/Result';
import { Web3FormsContactImpl } from '../data/repository/Web3FormsContactImpl';
import type { ContactFormData } from '../domain/repository/ContactRepository';
import { SubmitContactUseCase } from '../domain/usecases/SubmitContactUseCase';

export interface ContactUseCasePort {
  execute(data: ContactFormData): Promise<Result<void>>;
}

const ContactDIContext = createContext<ContactUseCasePort | null>(null);

export function ContactProvider({
  children,
  useCase,
}: {
  children: ReactNode;
  useCase?: ContactUseCasePort;
}) {
  const resolvedUseCase = useMemo(
    () => useCase ?? new SubmitContactUseCase(new Web3FormsContactImpl()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return (
    <ContactDIContext.Provider value={resolvedUseCase}>
      {children}
    </ContactDIContext.Provider>
  );
}

export function useContactDI(): ContactUseCasePort {
  const context = useContext(ContactDIContext);
  if (!context) {
    throw new Error('useContactDI must be used within a ContactProvider');
  }
  return context;
}