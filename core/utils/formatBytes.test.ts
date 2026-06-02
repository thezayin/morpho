import { describe, expect, it } from 'vitest';
import { formatBytes } from './formatBytes';

describe('formatBytes', () => {
  describe('edge cases', () => {
    it('returns 0 Bytes for 0', () => {
      expect(formatBytes(0)).toBe('0 Bytes');
    });

    it('returns 0 Bytes for NaN', () => {
      expect(formatBytes(NaN)).toBe('0 Bytes');
    });

    it('returns 0 Bytes for Infinity', () => {
      expect(formatBytes(Infinity)).toBe('0 Bytes');
    });

    it('returns 0 Bytes for negative Infinity', () => {
      expect(formatBytes(-Infinity)).toBe('0 Bytes');
    });
  });

  describe('Bytes range', () => {
    it('returns Bytes for values under 1024', () => {
      expect(formatBytes(1)).toBe('1 Bytes');
    });

    it('returns Bytes for 512', () => {
      expect(formatBytes(512)).toBe('512 Bytes');
    });

    it('returns Bytes for 1023', () => {
      expect(formatBytes(1023)).toBe('1023 Bytes');
    });
  });

  describe('KB range', () => {
    it('returns KB for exactly 1024 bytes', () => {
      expect(formatBytes(1024)).toBe('1 KB');
    });

    it('returns KB for 1536 bytes', () => {
      expect(formatBytes(1536)).toBe('1.5 KB');
    });

    it('returns KB for values under 1MB', () => {
      expect(formatBytes(1048575)).toBe('1024 KB');
    });
  });

  describe('MB range', () => {
    it('returns MB for exactly 1MB', () => {
      expect(formatBytes(1048576)).toBe('1 MB');
    });

    it('returns MB for 2.5MB', () => {
      expect(formatBytes(2621440)).toBe('2.5 MB');
    });

    it('returns MB for 50MB', () => {
      expect(formatBytes(52428800)).toBe('50 MB');
    });
  });

  describe('GB range', () => {
    it('returns GB for 1GB', () => {
      expect(formatBytes(1073741824)).toBe('1 GB');
    });
  });

  describe('decimal precision', () => {
    it('defaults to 1 decimal place', () => {
      expect(formatBytes(1536)).toBe('1.5 KB');
    });

    it('respects custom decimal parameter of 0', () => {
      expect(formatBytes(1536, 0)).toBe('2 KB');
    });

    it('respects custom decimal parameter of 2', () => {
      expect(formatBytes(1536, 2)).toBe('1.5 KB');
    });

    it('treats negative decimals as 0', () => {
      expect(formatBytes(1536, -1)).toBe('2 KB');
    });
  });
});