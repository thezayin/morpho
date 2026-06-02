export interface RemoteConfigPort {
  // Fetch and activate the latest config from the remote source.
  // Must be called once on app startup before reading values.
  fetchAndActivate(): Promise<void>;

  getBoolean(key: string, defaultValue: boolean): boolean;
  getNumber(key: string, defaultValue: number): number;
  getString(key: string, defaultValue: string): string;
}

// All remote config keys used across the app defined in one place.
// Never use raw strings when reading config — always use these constants.
export const RemoteConfigKeys = {
  // Ads
  ADS_ENABLED: 'ads_enabled',
  AD_PLACEMENT_BELOW_CONVERTER: 'ad_placement_below_converter',
  AD_PLACEMENT_SUCCESS_SCREEN: 'ad_placement_success_screen',

  // Formats
  AVIF_OUTPUT_ENABLED: 'avif_output_enabled',
  HEIC_INPUT_ENABLED: 'heic_input_enabled',
  GIF_OUTPUT_ENABLED: 'gif_output_enabled',
  TIFF_OUTPUT_ENABLED: 'tiff_output_enabled',
  ICO_OUTPUT_ENABLED: 'ico_output_enabled',
  PDF_OUTPUT_ENABLED: 'pdf_output_enabled',

  // Limits
  MAX_FILE_SIZE_MB: 'max_file_size_mb',
  MAX_BATCH_SIZE: 'max_batch_size',

  // Quality
  DEFAULT_QUALITY: 'default_quality',
  QUALITY_SLIDER_ENABLED: 'quality_slider_enabled',

  // Features
  BATCH_CONVERSION_ENABLED: 'batch_conversion_enabled',
  PWA_INSTALL_PROMPT_ENABLED: 'pwa_install_prompt_enabled',
  MAINTENANCE_MODE: 'maintenance_mode',

  // Consent
  CONSENT_VERSION: 'consent_version',
  CONSENT_BANNER_ENABLED: 'consent_banner_enabled',
} as const;

export type RemoteConfigKey = typeof RemoteConfigKeys[keyof typeof RemoteConfigKeys];