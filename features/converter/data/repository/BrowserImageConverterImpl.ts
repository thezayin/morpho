import { strings } from '../../../../core/strings/en';
import type { OutputFormat } from '../../domain/models/ImageFormat';
import {
    LIBRARY_ENCODED_FORMATS,
    NATIVE_CANVAS_FORMATS,
    OPAQUE_TARGET_FORMATS,
    OutputFormatLabels,
} from '../../domain/models/ImageFormat';
import type { ImageConverterRepository } from '../../domain/repository/ImageConverterRepository';
import { encodeGif } from '../encoders/GifEncoder';
import { encodeIco } from '../encoders/IcoEncoder';
import { encodePdf } from '../encoders/PdfEncoder';
import { encodeTiff } from '../encoders/TiffEncoder';

export class BrowserImageConverterImpl implements ImageConverterRepository {
  async convert(file: File, targetFormat: OutputFormat): Promise<Blob> {
    // 1. File size protection — prevents mobile tab crashes
    // 50MB is the default — overridable via Remote Config in the hook layer
    if (file.size > 50 * 1024 * 1024) {
      throw new Error(strings.errors.fileTooLarge);
    }

    let processableBlob: Blob = file;

    // 2. Intercept HEIC/HEIF — these require a WASM decoder
    // because no browser can natively read HEIC pixel data via canvas
    const isHeic =
      file.type === 'image/heic' ||
      file.type === 'image/heif' ||
      file.name.toLowerCase().endsWith('.heic') ||
      file.name.toLowerCase().endsWith('.heif');

    if (isHeic) {
      let heic2any;
      try {
        // Dynamic import — only downloaded when a HEIC file is detected
        heic2any = (await import('heic2any')).default;
      } catch {
        throw new Error(strings.errors.heicModuleLoad);
      }

      try {
        // Use PNG as the intermediate format only when the final target is PNG.
        // For all other targets, JPEG intermediate avoids inflating memory
        // with a large lossless buffer before a lossy final encode.
        const shouldUseLosslessIntermediate = targetFormat === 'image/png';
        const intermediateFormat = shouldUseLosslessIntermediate
          ? 'image/png'
          : 'image/jpeg';

        const decodedBlob = await heic2any({
          blob: file,
          toType: intermediateFormat,
          quality: 1,
        });

        processableBlob = Array.isArray(decodedBlob)
          ? decodedBlob[0]
          : decodedBlob;
      } catch {
        throw new Error(strings.errors.heicDecode);
      }
    }

    // 3. Draw the image onto a canvas
    return new Promise((resolve, reject) => {
      const img = new Image();

      // Object URL avoids base64 string conversion which doubles memory usage
      const objectUrl = URL.createObjectURL(processableBlob);

      img.onload = async () => {
        // Free the object URL immediately after the image is decoded
        URL.revokeObjectURL(objectUrl);

        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error(strings.errors.canvasInit));
          return;
        }

        // Pre-fill with white for formats that have no alpha channel.
        // Without this, transparent PNG areas become black in JPEG output.
        if (OPAQUE_TARGET_FORMATS.has(targetFormat)) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0);

        try {
          // 4. Route to the correct encoder
          if (NATIVE_CANVAS_FORMATS.has(targetFormat)) {
            // Native canvas encoding — no library needed
            // NOTE: quality 0.92 is ignored for PNG (lossless)
            canvas.toBlob(
              (blob) => {
                if (blob) {
                  resolve(blob);
                } else {
                  const label = OutputFormatLabels[targetFormat];
                  reject(new Error(strings.errors.browserNoSupport(label)));
                }
              },
              targetFormat,
              0.92
            );
          } else if (LIBRARY_ENCODED_FORMATS.has(targetFormat)) {
            // Library-based encoding — lazy loaded
            let blob: Blob;

            if (targetFormat === 'image/gif') {
              blob = await encodeGif(canvas, img.width, img.height);
            } else if (targetFormat === 'image/tiff') {
              blob = await encodeTiff(canvas, img.width, img.height);
            } else if (targetFormat === 'image/x-icon') {
              blob = await encodeIco(canvas);
            } else if (targetFormat === 'application/pdf') {
              blob = await encodePdf(canvas, img.width, img.height);
            } else {
              const label = OutputFormatLabels[targetFormat] ?? targetFormat;
              reject(new Error(strings.errors.browserNoSupport(label)));
              return;
            }

            resolve(blob);
          } else {
            const label = OutputFormatLabels[targetFormat] ?? targetFormat;
            reject(new Error(strings.errors.browserNoSupport(label)));
          }
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : strings.errors.unknownError;
          reject(new Error(message));
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error(strings.errors.imageParse));
      };

      img.src = objectUrl;
    });
  }
}