export interface AnalyticsEvent {
  name: string;
  params?: Record<string, string | number | boolean>;
}

export interface AnalyticsPort {
  // Track a named event with optional parameters
  trackEvent(event: AnalyticsEvent): void;

  // Track a caught error with optional context
  trackError(error: Error, context?: Record<string, string | number | boolean>): void;

  // Set a persistent user property that attaches to all future events
  setUserProperty(key: string, value: string): void;
}