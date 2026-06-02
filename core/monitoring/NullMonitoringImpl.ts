import type { MonitoringPort } from './MonitoringPort';

// Used in tests and during SSR where Sentry is not available.
// Implements the full interface but does nothing.
export class NullMonitoringImpl implements MonitoringPort {
  captureException(
    _error: Error,
    _context?: Record<string, string | number | boolean>
  ): void {
    // intentional no-op
  }

  captureMessage(
    _message: string,
    _level?: 'info' | 'warning' | 'error'
  ): void {
    // intentional no-op
  }

  setTag(_key: string, _value: string): void {
    // intentional no-op
  }
}