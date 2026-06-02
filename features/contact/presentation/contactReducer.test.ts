import { describe, expect, it } from 'vitest';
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
      return { ...initialContactState, status: 'success' };

    case 'SUBMIT_ERROR':
      return { ...state, status: 'error', errorMessage: intent.payload };

    case 'RESET':
      return { ...initialContactState };

    default:
      return state;
  }
}

describe('contactReducer', () => {
  describe('initial state', () => {
    it('has correct default values', () => {
      expect(initialContactState.status).toBe('idle');
      expect(initialContactState.name).toBe('');
      expect(initialContactState.email).toBe('');
      expect(initialContactState.message).toBe('');
      expect(initialContactState.errorMessage).toBeNull();
    });
  });

  describe('SET_NAME', () => {
    it('updates name', () => {
      const next = contactReducer(initialContactState, {
        type: 'SET_NAME',
        payload: 'John Doe',
      });
      expect(next.name).toBe('John Doe');
    });

    it('does not affect other fields', () => {
      const state = {
        ...initialContactState,
        email: 'john@example.com',
        message: 'Hello',
      };
      const next = contactReducer(state, {
        type: 'SET_NAME',
        payload: 'Jane',
      });
      expect(next.email).toBe('john@example.com');
      expect(next.message).toBe('Hello');
    });
  });

  describe('SET_EMAIL', () => {
    it('updates email', () => {
      const next = contactReducer(initialContactState, {
        type: 'SET_EMAIL',
        payload: 'john@example.com',
      });
      expect(next.email).toBe('john@example.com');
    });

    it('does not affect other fields', () => {
      const state = { ...initialContactState, name: 'John' };
      const next = contactReducer(state, {
        type: 'SET_EMAIL',
        payload: 'new@example.com',
      });
      expect(next.name).toBe('John');
    });
  });

  describe('SET_MESSAGE', () => {
    it('updates message', () => {
      const next = contactReducer(initialContactState, {
        type: 'SET_MESSAGE',
        payload: 'Hello world',
      });
      expect(next.message).toBe('Hello world');
    });
  });

  describe('SUBMIT_START', () => {
    it('sets status to submitting', () => {
      const next = contactReducer(initialContactState, {
        type: 'SUBMIT_START',
      });
      expect(next.status).toBe('submitting');
    });

    it('clears error message', () => {
      const state = {
        ...initialContactState,
        errorMessage: 'old error',
      };
      const next = contactReducer(state, { type: 'SUBMIT_START' });
      expect(next.errorMessage).toBeNull();
    });

    it('preserves form field values', () => {
      const state = {
        ...initialContactState,
        name: 'John',
        email: 'john@example.com',
        message: 'Hello there',
      };
      const next = contactReducer(state, { type: 'SUBMIT_START' });
      expect(next.name).toBe('John');
      expect(next.email).toBe('john@example.com');
      expect(next.message).toBe('Hello there');
    });
  });

  describe('SUBMIT_SUCCESS', () => {
    it('sets status to success', () => {
      const next = contactReducer(initialContactState, {
        type: 'SUBMIT_SUCCESS',
      });
      expect(next.status).toBe('success');
    });

    it('clears all form fields', () => {
      const state = {
        ...initialContactState,
        name: 'John',
        email: 'john@example.com',
        message: 'Hello there',
      };
      const next = contactReducer(state, { type: 'SUBMIT_SUCCESS' });
      expect(next.name).toBe('');
      expect(next.email).toBe('');
      expect(next.message).toBe('');
    });

    it('clears error message', () => {
      const state = {
        ...initialContactState,
        errorMessage: 'some error',
      };
      const next = contactReducer(state, { type: 'SUBMIT_SUCCESS' });
      expect(next.errorMessage).toBeNull();
    });
  });

  describe('SUBMIT_ERROR', () => {
    it('sets status to error', () => {
      const next = contactReducer(initialContactState, {
        type: 'SUBMIT_ERROR',
        payload: 'Something went wrong',
      });
      expect(next.status).toBe('error');
    });

    it('stores error message', () => {
      const next = contactReducer(initialContactState, {
        type: 'SUBMIT_ERROR',
        payload: 'Network error',
      });
      expect(next.errorMessage).toBe('Network error');
    });

    it('preserves form field values so user can retry', async () => {
      const state = {
        ...initialContactState,
        name: 'John',
        email: 'john@example.com',
        message: 'Hello there',
      };
      const next = contactReducer(state, {
        type: 'SUBMIT_ERROR',
        payload: 'Failed',
      });
      expect(next.name).toBe('John');
      expect(next.email).toBe('john@example.com');
      expect(next.message).toBe('Hello there');
    });
  });

  describe('RESET', () => {
    it('returns exact initial state', () => {
      const state: ContactState = {
        status: 'success',
        name: 'John',
        email: 'john@example.com',
        message: 'Hello',
        errorMessage: 'some error',
      };
      const next = contactReducer(state, { type: 'RESET' });
      expect(next).toEqual(initialContactState);
    });
  });
});