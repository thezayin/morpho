export const OUTPUT_FORMATS = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/avif',
  'image/gif',
  'image/bmp',
  'image/tiff',
  'image/x-icon',
] as const;

export type OutputFormat = typeof OUTPUT_FORMATS[number];

// Formats shown in the dropdown but not yet encodable natively in-browser.
// The UI disables these with a "coming soon" label.
// The converter also guards against them defensively.
export const UNSUPPORTED_OUTPUT_FORMATS: ReadonlySet<OutputFormat> = new Set([
  'image/gif',
  'image/bmp',
  'image/tiff',
  'image/x-icon',
]);

export const OutputFormatLabels: Record<OutputFormat, string> = {
  'image/png': 'PNG',
  'image/jpeg': 'JPG',
  'image/webp': 'WebP',
  'image/avif': 'AVIF',
  'image/gif': 'GIF',
  'image/bmp': 'BMP',
  'image/tiff': 'TIFF',
  'image/x-icon': 'ICO',
};

export const OutputFormatExtensions: Record<OutputFormat, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/gif': 'gif',
  'image/bmp': 'bmp',
  'image/tiff': 'tiff',
  'image/x-icon': 'ico',
};

// Derived list of formats safe to display in the upload zone badge row.
// Excludes unsupported output-only formats and TIFF (input not reliably
// supported across browsers either). Add HEIC manually since it is an
// input-only format with no OutputFormat entry.
export const DROP_ZONE_FORMAT_BADGES: string[] = [
  'PNG', 'JPG', 'WebP', 'HEIC', 'AVIF', 'GIF', 'BMP',
];