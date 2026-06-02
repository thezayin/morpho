// Lazy-loaded PDF encoder using jspdf.
// Only downloaded by the browser when the user actually selects PDF output.
// jspdf is ~250KB — justified by the massive search volume for
// "image to pdf" queries which this feature targets.

export async function encodePdf(
  canvas: HTMLCanvasElement,
  width: number,
  height: number
): Promise<Blob> {
  const { jsPDF } = await import('jspdf');

  // Determine page orientation based on image dimensions
  const orientation = width >= height ? 'landscape' : 'portrait';

  // Create PDF with dimensions matching the image in points (1px ≈ 0.75pt)
  // Using 'px' unit so we can work directly in pixel coordinates
  const pdf = new jsPDF({
    orientation,
    unit: 'px',
    format: [width, height],
    compress: true,
  });

  // Get the image as a JPEG data URL for embedding
  // JPEG is used here because it produces smaller PDFs than PNG
  // for photographic content — the canvas already has the pixel data
  const imageDataUrl = canvas.toDataURL('image/jpeg', 0.92);

  // Add the image to fill the entire page
  pdf.addImage(imageDataUrl, 'JPEG', 0, 0, width, height);

  // Return as a Blob
  return pdf.output('blob');
}