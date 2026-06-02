import * as Sentry from '@sentry/nextjs';
import type { MonitoringPort } from './MonitoringPort';

export class SentryMonitoringImpl implements MonitoringPort {
  captureException(
    error: Error,
    context?: Record<string, string | number | boolean>
  ): void {
    Sentry.captureException(error, { extra: context });
  }

  captureMessage(
    message: string,
    level?: 'info' | 'warning' | 'error'
  ): void {
    Sentry.captureMessage(message, level ?? 'info');
  }

  setTag(key: string, value: string): void {
    Sentry.setTag(key, value);
  }
}