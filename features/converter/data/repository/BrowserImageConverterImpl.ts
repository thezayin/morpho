import { OutputFormat, UNSUPPORTED_OUTPUT_FORMATS } from '../../domain/models/ImageFormat';
import { ImageConverterRepository } from '../../domain/repository/ImageConverterRepository';

export class BrowserImageConverterImpl implements ImageConverterRepository {

  async convert(file: File, targetFormat: OutputFormat): Promise<Blob> {

    // 1. Unsupported format guard — defensive layer in case the UI check is bypassed
    if (UNSUPPORTED_OUTPUT_FORMATS.has(targetFormat)) {
      const label = targetFormat.split('/')[1].toUpperCase();
      throw new Error(`${label} encoding is not yet supported in-browser.`);
    }

    // 2. Large file protection (50MB limit prevents mobile tab crashes)
    if (file.size > 50 * 1024 * 1024) {
      throw new Error('File is too large. Please select an image under 50MB.');
    }

    let processableBlob: Blob = file;

    // 3. Intercept HEIC/HEIF files safely
    const isHeic =
      file.type === 'image/heic' ||
      file.type === 'image/heif' ||
      file.name.toLowerCase().endsWith('.heic') ||
      file.name.toLowerCase().endsWith('.heif');

    if (isHeic) {
      let heic2any;
      try {
        heic2any = (await import('heic2any')).default;
      } catch {
        throw new Error('Failed to load the HEIC decoder module. Check your connection.');
      }

      try {
        const shouldUseLosslessIntermediate = targetFormat === 'image/png';
        const intermediateFormat = shouldUseLosslessIntermediate ? 'image/png' : 'image/jpeg';

        const decodedBlob = await heic2any({
          blob: file,
          toType: intermediateFormat,
          quality: 1,
        });

        processableBlob = Array.isArray(decodedBlob) ? decodedBlob[0] : decodedBlob;
      } catch {
        throw new Error('Failed to decode HEIC/HEIF image. The file might be corrupted.');
      }
    }

    // 4. Native Canvas Engine
    return new Promise((resolve, reject) => {
      const img = new Image();

      // Object URL avoids massive memory bloat from Base64 Data URLs
      const objectUrl = URL.createObjectURL(processableBlob);

      img.onload = () => {
        URL.revokeObjectURL(objectUrl);

        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to initialize rendering engine.'));
          return;
        }

        // Pre-fill with white so transparent PNGs do not go black when exported to JPEG
        if (targetFormat === 'image/jpeg') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0);

        // Only native browser-encodable formats reach this point.
        // UNSUPPORTED_OUTPUT_FORMATS are already rejected at the top of this method.
        const nativeFormats = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];

        if (nativeFormats.includes(targetFormat)) {
          canvas.toBlob(
            (blob) => {
              if (blob) {
                resolve(blob);
              } else {
                reject(new Error(
                  `Your browser does not support encoding to ${targetFormat.split('/')[1].toUpperCase()}.`
                ));
              }
            },
            targetFormat,
            0.92
          );
        } else {
          // Should never reach here due to the guard at the top, but kept as a safety net
          const requestedExt = targetFormat.split('/')[1]?.toUpperCase() || targetFormat;
          reject(new Error(`Encoding to ${requestedExt} is not supported.`));
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Failed to parse the image data.'));
      };

      img.src = objectUrl;
    });
  }
}