import type { RemoteConfigPort } from './RemoteConfigPort';
import { RemoteConfigKeys } from './RemoteConfigPort';

// Default values for every remote config key.
// These are the values used when Firebase is not available,
// during SSR, and in tests.
const DEFAULTS: Record<string, boolean | number | string> = {
  [RemoteConfigKeys.ADS_ENABLED]: false,
  [RemoteConfigKeys.AD_PLACEMENT_BELOW_CONVERTER]: false,
  [RemoteConfigKeys.AD_PLACEMENT_SUCCESS_SCREEN]: false,

  [RemoteConfigKeys.AVIF_OUTPUT_ENABLED]: true,
  [RemoteConfigKeys.HEIC_INPUT_ENABLED]: true,
  [RemoteConfigKeys.GIF_OUTPUT_ENABLED]: true,
  [RemoteConfigKeys.TIFF_OUTPUT_ENABLED]: true,
  [RemoteConfigKeys.ICO_OUTPUT_ENABLED]: true,
  [RemoteConfigKeys.PDF_OUTPUT_ENABLED]: true,

  [RemoteConfigKeys.MAX_FILE_SIZE_MB]: 50,
  [RemoteConfigKeys.MAX_BATCH_SIZE]: 20,

  [RemoteConfigKeys.DEFAULT_QUALITY]: 92,
  [RemoteConfigKeys.QUALITY_SLIDER_ENABLED]: true,

  [RemoteConfigKeys.BATCH_CONVERSION_ENABLED]: true,
  [RemoteConfigKeys.PWA_INSTALL_PROMPT_ENABLED]: true,
  [RemoteConfigKeys.MAINTENANCE_MODE]: false,

  [RemoteConfigKeys.CONSENT_VERSION]: 1,
  [RemoteConfigKeys.CONSENT_BANNER_ENABLED]: true,
};

export class DefaultRemoteConfigImpl implements RemoteConfigPort {
  async fetchAndActivate(): Promise<void> {
    // No-op — defaults are already loaded
  }

  getBoolean(key: string, defaultValue: boolean): boolean {
    const val = DEFAULTS[key];
    if (typeof val === 'boolean') return val;
    return defaultValue;
  }

  getNumber(key: string, defaultValue: number): number {
    const val = DEFAULTS[key];
    if (typeof val === 'number') return val;
    return defaultValue;
  }

  getString(key: string, defaultValue: string): string {
    const val = DEFAULTS[key];
    if (typeof val === 'string') return val;
    return defaultValue;
  }
}