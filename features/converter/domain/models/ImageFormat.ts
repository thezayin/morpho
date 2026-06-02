// All formats the app can READ as input
export type InputFormat =
  | 'image/png'
  | 'image/jpeg'
  | 'image/webp'
  | 'image/avif'
  | 'image/gif'
  | 'image/bmp'
  | 'image/tiff'
  | 'image/svg+xml'
  | 'image/x-icon'
  | 'image/heic'
  | 'image/heif';

// Runtime array — OutputFormat type is inferred from this.
// Add a new format here and the type, guard, labels, and
// extensions all update automatically.
export const OUTPUT_FORMATS = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/avif',
  'image/gif',
  'image/tiff',
  'image/x-icon',
  'application/pdf',
] as const;

export type OutputFormat = (typeof OUTPUT_FORMATS)[number];

// Formats that cannot yet be encoded natively by canvas.toBlob.
// These are handled by lazy-loaded encoder libraries.
// Kept as a set for O(1) lookup.
export const LIBRARY_ENCODED_FORMATS: ReadonlySet<OutputFormat> = new Set([
  'image/gif',
  'image/tiff',
  'image/x-icon',
  'application/pdf',
]);

// Native canvas formats — no library needed
export const NATIVE_CANVAS_FORMATS: ReadonlySet<OutputFormat> = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/avif',
]);

// UI display labels — strictly typed so adding a format
// without a label causes a compile error
export const OutputFormatLabels: Record<OutputFormat, string> = {
  'image/png': 'PNG',
  'image/jpeg': 'JPG',
  'image/webp': 'WebP',
  'image/avif': 'AVIF',
  'image/gif': 'GIF',
  'image/tiff': 'TIFF',
  'image/x-icon': 'ICO',
  'application/pdf': 'PDF',
};

// File extensions for download filenames — decoupled from UI labels
// so changing "JPG" to "JPEG" in the label never breaks downloads
export const OutputFormatExtensions: Record<OutputFormat, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/gif': 'gif',
  'image/tiff': 'tiff',
  'image/x-icon': 'ico',
  'application/pdf': 'pdf',
};

// Format badges shown in the DropZone
export const DROP_ZONE_FORMAT_BADGES: string[] = [
  'PNG', 'JPG', 'WebP', 'HEIC', 'AVIF', 'GIF', 'BMP', 'TIFF', 'SVG', 'PDF',
];

// Runtime type guard — automatically correct because it
// checks against OUTPUT_FORMATS array directly
export function isOutputFormat(value: string): value is OutputFormat {
  return (OUTPUT_FORMATS as readonly string[]).includes(value);
}

// Formats that require opaque (white) canvas background before drawing.
// These have no alpha channel so transparent pixels become black otherwise.
export const OPAQUE_TARGET_FORMATS: ReadonlySet<OutputFormat> = new Set([
  'image/jpeg',
]);