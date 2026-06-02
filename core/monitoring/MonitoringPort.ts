export interface MonitoringPort {
  // Capture an exception with optional extra context
  captureException(error: Error, context?: Record<string, string | number | boolean>): void;

  // Capture a plain message at a given severity level
  captureMessage(message: string, level?: 'info' | 'warning' | 'error'): void;

  // Set a tag that attaches to all subsequent events in this session
  setTag(key: string, value: string): void;
}