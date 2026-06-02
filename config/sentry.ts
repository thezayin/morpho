export const sentryConfig = {
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN ?? '',
  environment: process.env.NODE_ENV ?? 'development',
  enabled: process.env.NODE_ENV === 'production',
  sampleRate: 1.0,
  tracesSampleRate: 0.1,
};

export function isSentryConfigured(): boolean {
  return (
    typeof window !== 'undefined' &&
    !!sentryConfig.dsn &&
    sentryConfig.enabled
  );
}