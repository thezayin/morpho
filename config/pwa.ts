// PWA configuration constants.
// next-pwa is not installed — PWA support is handled via
// the web app manifest at public/manifest.json and the
// meta tags in app/layout.tsx.
// This file centralizes PWA-related constants used across
// the app for install prompts and offline detection.

export const PWA_CONFIG = {
  // Minimum time in ms before showing the install prompt
  // after a successful conversion — don't prompt immediately
  installPromptDelayMs: 3000,

  // LocalStorage key for tracking if user dismissed the prompt
  installPromptDismissedKey: 'morpho_pwa_install_dismissed',

  // App display name shown in install prompt
  appName: 'Morpho',

  // Short description shown in install prompt
  appDescription: 'Convert images instantly — works offline',
} as const;

// Detects if the app is running as an installed PWA
export function isRunningAsPwa(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    ('standalone' in window.navigator &&
      (window.navigator as Navigator & { standalone: boolean }).standalone === true)
  );
}

// Detects if the browser is online
export function isOnline(): boolean {
  if (typeof navigator === 'undefined') return true;
  return navigator.onLine;
}