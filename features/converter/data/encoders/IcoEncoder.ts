// Lightweight custom ICO encoder.
// Writes a valid Windows ICO file containing a single PNG-compressed image.
// Modern ICO files embed PNG data directly which all Windows versions
// since Vista support. No external library needed.

export async function encodeIco(
  canvas: HTMLCanvasElement
): Promise<Blob> {
  // ICO files work best at standard icon sizes.
  // If the image is larger we resize it to 256x256 (max ICO size).
  const MAX_ICO_SIZE = 256;
  const width = Math.min(canvas.width, MAX_ICO_SIZE);
  const height = Math.min(canvas.height, MAX_ICO_SIZE);

  // Create a resized canvas if needed
  let sourceCanvas = canvas;
  if (canvas.width > MAX_ICO_SIZE || canvas.height > MAX_ICO_SIZE) {
    const resized = document.createElement('canvas');
    resized.width = width;
    resized.height = height;
    const ctx = resized.getContext('2d');
    if (!ctx) throw new Error('Failed to initialize rendering engine.');
    ctx.drawImage(canvas, 0, 0, width, height);
    sourceCanvas = resized;
  }

  // Get PNG blob from the canvas — ICO embeds PNG internally
  const pngBlob = await new Promise<Blob>((resolve, reject) => {
    sourceCanvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to encode PNG for ICO container.'));
    }, 'image/png');
  });

  const pngBuffer = await pngBlob.arrayBuffer();
  const pngBytes = new Uint8Array(pngBuffer);

  // ICO file structure:
  // ICONDIR header (6 bytes)
  // ICONDIRENTRY (16 bytes per image)
  // Image data (PNG bytes)

  const ICONDIR_SIZE = 6;
  const ICONDIRENTRY_SIZE = 16;
  const IMAGE_DATA_OFFSET = ICONDIR_SIZE + ICONDIRENTRY_SIZE;

  const buffer = new ArrayBuffer(IMAGE_DATA_OFFSET + pngBytes.length);
  const view = new DataView(buffer);
  const uint8 = new Uint8Array(buffer);

  // ICONDIR
  view.setUint16(0, 0, true);  // Reserved — must be 0
  view.setUint16(2, 1, true);  // Type — 1 = ICO
  view.setUint16(4, 1, true);  // Count — 1 image

  // ICONDIRENTRY
  // Width and height are stored as bytes — 0 means 256
  view.setUint8(6, width === 256 ? 0 : width);
  view.setUint8(7, height === 256 ? 0 : height);
  view.setUint8(8, 0);   // Color count — 0 for PNG
  view.setUint8(9, 0);   // Reserved
  view.setUint16(10, 1, true);  // Color planes
  view.setUint16(12, 32, true); // Bits per pixel
  view.setUint32(14, pngBytes.length, true); // Size of image data
  view.setUint32(18, IMAGE_DATA_OFFSET, true); // Offset to image data

  // Write PNG bytes
  uint8.set(pngBytes, IMAGE_DATA_OFFSET);

  return new Blob([buffer], { type: 'image/x-icon' });
}