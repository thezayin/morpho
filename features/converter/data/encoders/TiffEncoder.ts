// Lightweight custom TIFF encoder.
// Writes a minimal baseline TIFF without external dependencies.
// Supports 8-bit RGBA images which covers all standard photo inputs.
// We avoid utif.js due to TypeScript compatibility issues.

export async function encodeTiff(
  canvas: HTMLCanvasElement,
  width: number,
  height: number
): Promise<Blob> {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to initialize rendering engine.');
  }

  const imageData = ctx.getImageData(0, 0, width, height);
  const pixels = imageData.data; // RGBA, 4 bytes per pixel

  // TIFF uses little-endian byte order in this implementation
  // IFD field count: 11 fields
  const FIELD_COUNT = 11;
  const HEADER_SIZE = 8;
  const IFD_SIZE = 2 + FIELD_COUNT * 12 + 4; // count + entries + next IFD offset
  const IMAGE_DATA_OFFSET = HEADER_SIZE + IFD_SIZE;
  const IMAGE_DATA_SIZE = pixels.length; // RGBA — 4 bytes per pixel

  const buffer = new ArrayBuffer(IMAGE_DATA_OFFSET + IMAGE_DATA_SIZE);
  const view = new DataView(buffer);
  const uint8 = new Uint8Array(buffer);

  let offset = 0;

  function writeUint16(val: number) {
    view.setUint16(offset, val, true);
    offset += 2;
  }

  function writeUint32(val: number) {
    view.setUint32(offset, val, true);
    offset += 4;
  }

  function writeIFDEntry(tag: number, type: number, count: number, value: number) {
    writeUint16(tag);
    writeUint16(type);
    writeUint32(count);
    writeUint32(value);
  }

  // TIFF header
  writeUint16(0x4949); // little-endian magic
  writeUint16(42);     // TIFF magic number
  writeUint32(8);      // offset to first IFD

  // IFD entry count
  writeUint16(FIELD_COUNT);

  // IFD entries (tag, type, count, value/offset)
  // Type 3 = SHORT (uint16), Type 4 = LONG (uint32)
  writeIFDEntry(256, 4, 1, width);                    // ImageWidth
  writeIFDEntry(257, 4, 1, height);                   // ImageLength
  writeIFDEntry(258, 3, 1, 8);                        // BitsPerSample = 8
  writeIFDEntry(259, 3, 1, 1);                        // Compression = none
  writeIFDEntry(262, 3, 1, 2);                        // PhotometricInterpretation = RGB
  writeIFDEntry(273, 4, 1, IMAGE_DATA_OFFSET);        // StripOffsets
  writeIFDEntry(277, 3, 1, 4);                        // SamplesPerPixel = 4 (RGBA)
  writeIFDEntry(278, 4, 1, height);                   // RowsPerStrip
  writeIFDEntry(279, 4, 1, IMAGE_DATA_SIZE);          // StripByteCounts
  writeIFDEntry(282, 4, 1, 72);                       // XResolution (72 DPI, simplified)
  writeIFDEntry(283, 4, 1, 72);                       // YResolution (72 DPI, simplified)

  // Next IFD offset = 0 (no more IFDs)
  writeUint32(0);

  // Write raw pixel data
  uint8.set(pixels, IMAGE_DATA_OFFSET);

  return new Blob([buffer], { type: 'image/tiff' });
}