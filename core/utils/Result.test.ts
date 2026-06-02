import { describe, expect, it } from 'vitest';
import { Failure, Success, type Result } from './Result';

describe('Result', () => {
  describe('Success', () => {
    it('creates a result with ok true', () => {
      const result = Success(42);
      expect(result.ok).toBe(true);
    });

    it('carries the correct value', () => {
      const result = Success('hello');
      if (result.ok) {
        expect(result.value).toBe('hello');
      }
    });

    it('works with object values', () => {
      const obj = { name: 'morpho', version: 1 };
      const result = Success(obj);
      if (result.ok) {
        expect(result.value).toEqual(obj);
      }
    });

    it('works with null value', () => {
      const result = Success(null);
      if (result.ok) {
        expect(result.value).toBeNull();
      }
    });

    it('works with undefined value', () => {
      const result = Success(undefined);
      if (result.ok) {
        expect(result.value).toBeUndefined();
      }
    });
  });

  describe('Failure', () => {
    it('creates a result with ok false', () => {
      const result = Failure(new Error('something went wrong'));
      expect(result.ok).toBe(false);
    });

    it('carries the correct error', () => {
      const error = new Error('test error');
      const result = Failure(error);
      if (!result.ok) {
        expect(result.error).toBe(error);
      }
    });

    it('works with string errors', () => {
      const result = Failure('string error');
      if (!result.ok) {
        expect(result.error).toBe('string error');
      }
    });

    it('works with custom error types', () => {
      const result = Failure({ code: 404, message: 'not found' });
      if (!result.ok) {
        expect(result.error.code).toBe(404);
      }
    });
  });

  describe('type narrowing', () => {
    it('narrows correctly in if block', () => {
      const result: Result<number> = Success(10);
      if (result.ok) {
        // TypeScript should allow accessing .value here
        expect(result.value).toBe(10);
      }
    });

    it('narrows correctly in else block', () => {
      const result: Result<number> = Failure(new Error('fail'));
      if (!result.ok) {
        // TypeScript should allow accessing .error here
        expect(result.error.message).toBe('fail');
      }
    });

    it('success result does not have error property', () => {
      const result = Success(42);
      expect('error' in result).toBe(false);
    });

    it('failure result does not have value property', () => {
      const result = Failure(new Error('fail'));
      expect('value' in result).toBe(false);
    });
  });
});