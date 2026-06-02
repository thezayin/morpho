export async function encodeGif(
  canvas: HTMLCanvasElement,
  width: number,
  height: number
): Promise<Blob> {
  const { GIFEncoder, quantize, applyPalette } = await import('gifenc');

  // gifenc requires even dimensions — odd dimensions cause
  // "byte length of Uint32Array should be a multiple of 4" error
  const safeWidth = width % 2 === 0 ? width : width - 1;
  const safeHeight = height % 2 === 0 ? height : height - 1;

  // If dimensions changed we need to redraw onto a correctly sized canvas
  let sourceCanvas = canvas;
  if (safeWidth !== width || safeHeight !== height) {
    const resized = document.createElement('canvas');
    resized.width = safeWidth;
    resized.height = safeHeight;
    const rctx = resized.getContext('2d');
    if (!rctx) throw new Error('Failed to initialize rendering engine.');
    rctx.drawImage(canvas, 0, 0, safeWidth, safeHeight);
    sourceCanvas = resized;
  }

  const ctx = sourceCanvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to initialize rendering engine.');
  }

  const imageData = ctx.getImageData(0, 0, safeWidth, safeHeight);
  const pixels = imageData.data;

  // gifenc works with RGB not RGBA — strip alpha channel
  const rgb = new Uint8Array(safeWidth * safeHeight * 3);
  for (let i = 0; i < safeWidth * safeHeight; i++) {
    rgb[i * 3] = pixels[i * 4];
    rgb[i * 3 + 1] = pixels[i * 4 + 1];
    rgb[i * 3 + 2] = pixels[i * 4 + 2];
  }

  // Quantize to 256 colors — GIF is limited to 256 colors per frame
  const palette = quantize(rgb, 256);

  // Map each pixel to the nearest palette index
  const index = applyPalette(rgb, palette);

  const gif = GIFEncoder();
  gif.writeFrame(index, safeWidth, safeHeight, { palette });
  gif.finish();

  // Convert to ArrayBuffer explicitly to satisfy strict TypeScript
  const bytes = gif.bytes();
  const buffer = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength
  ) as ArrayBuffer;

  return new Blob([buffer], { type: 'image/gif' });
}