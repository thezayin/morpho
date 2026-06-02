import { fetchAndActivate, getBoolean, getNumber, getRemoteConfig, getString } from 'firebase/remote-config';
import { app } from '../../config/firebase';
import type { RemoteConfigPort } from './RemoteConfigPort';
import { RemoteConfigKeys } from './RemoteConfigPort';

export class FirebaseRemoteConfigImpl implements RemoteConfigPort {
  private rc = getRemoteConfig(app);

  constructor() {
    // Set default values so the app works before fetch completes
    this.rc.defaultConfig = {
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

    // Minimum fetch interval — 1 hour in production, 0 in dev
    this.rc.settings.minimumFetchIntervalMillis =
      process.env.NODE_ENV === 'production' ? 3600000 : 0;
  }

  async fetchAndActivate(): Promise<void> {
    await fetchAndActivate(this.rc);
  }

  getBoolean(key: string, defaultValue: boolean): boolean {
    try {
      return getBoolean(this.rc, key);
    } catch {
      return defaultValue;
    }
  }

  getNumber(key: string, defaultValue: number): number {
    try {
      return getNumber(this.rc, key);
    } catch {
      return defaultValue;
    }
  }

  getString(key: string, defaultValue: string): string {
    try {
      return getString(this.rc, key);
    } catch {
      return defaultValue;
    }
  }
}