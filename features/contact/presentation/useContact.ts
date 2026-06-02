'use client';

import { useCallback, useReducer } from 'react';
import { useContactDI } from './ContactContext';
import type { ContactIntent, ContactState } from './ContactContract';
import { initialContactState } from './ContactContract';

function contactReducer(
  state: ContactState,
  intent: ContactIntent
): ContactState {
  switch (intent.type) {
    case 'SET_NAME':
      return { ...state, name: intent.payload };

    case 'SET_EMAIL':
      return { ...state, email: intent.payload };

    case 'SET_MESSAGE':
      return { ...state, message: intent.payload };

    case 'SUBMIT_START':
      return { ...state, status: 'submitting', errorMessage: null };

    case 'SUBMIT_SUCCESS':
      return {
        ...initialContactState,
        status: 'success',
      };

    case 'SUBMIT_ERROR':
      return {
        ...state,
        status: 'error',
        errorMessage: intent.payload,
      };

    case 'RESET':
      return { ...initialContactState };

    default:
      return state;
  }
}

export function useContact() {
  const useCase = useContactDI();
  const [state, dispatch] = useReducer(contactReducer, initialContactState);

  const onNameChanged = useCallback((value: string) => {
    dispatch({ type: 'SET_NAME', payload: value });
  }, []);

  const onEmailChanged = useCallback((value: string) => {
    dispatch({ type: 'SET_EMAIL', payload: value });
  }, []);

  const onMessageChanged = useCallback((value: string) => {
    dispatch({ type: 'SET_MESSAGE', payload: value });
  }, []);

  const onReset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const onSubmit = useCallback(async () => {
    dispatch({ type: 'SUBMIT_START' });

    const result = await useCase.execute({
      name: state.name,
      email: state.email,
      message: state.message,
    });

    if (result.ok) {
      dispatch({ type: 'SUBMIT_SUCCESS' });
    } else {
      dispatch({ type: 'SUBMIT_ERROR', payload: result.error.message });
    }
  }, [state.name, state.email, state.message, useCase]);

  return {
    ...state,
    onNameChanged,
    onEmailChanged,
    onMessageChanged,
    onSubmit,
    onReset,
  };
}