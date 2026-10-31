import { jsPDF } from 'jspdf';
import {
  ConversionSettings,
  FitModeType,
  ImageItem,
  LayoutType,
  MarginSizeType,
  PageOrientationType,
  PageSizeType,
  PageSlotBound,
} from '../types.ts';

// Page dimensions in millimeters (width x height in portrait)
export const PAGE_DIMENSIONS_MM: Record<Exclude<PageSizeType, 'fit'>, { width: number; height: number }> = {
  a4: { width: 210, height: 297 },
  letter: { width: 215.9, height: 279.4 },
  legal: { width: 215.9, height: 355.6 },
  a3: { width: 297, height: 420 },
  a5: { width: 148, height: 210 },
};

export const MARGIN_VALUES_MM: Record<MarginSizeType, number> = {
  none: 0,
  small: 6,
  medium: 12,
  large: 20,
};

/**
 * Formats byte size into human readable string (KB, MB, etc.)
 */
export function formatFileSize(bytes: number): string {
  if (bytes <= 0 || isNaN(bytes)) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, i);
  const formatted = value >= 10 || i === 0 || Number(value.toFixed(1)) === Math.round(value)
    ? Math.round(value).toString()
    : value.toFixed(1);
  return `${formatted} ${units[i]}`;
}

/**
 * Sanitizes user input into a clean .pdf filename
 */
export function sanitizePdfFilename(name: string): string {
  let cleaned = (name || '').trim().replace(/[<>:"/\\|?*\x00-\x1F]/g, '_');
  if (!cleaned) cleaned = 'converted-images';
  if (!cleaned.toLowerCase().endsWith('.pdf')) {
    cleaned += '.pdf';
  }
  return cleaned;
}

/**
 * Returns dimensions swapped if rotated 90 or 270 degrees
 */
export function getEffectiveDimensions(
  width: number,
  height: number,
  rotation: number
): { width: number; height: number; aspectRatio: number } {
  const normRot = ((rotation % 360) + 360) % 360;
  const isPerpendicular = normRot === 90 || normRot === 270;
  const effW = isPerpendicular ? height : width;
  const effH = isPerpendicular ? width : height;
  const safeW = effW > 0 ? effW : 100;
  const safeH = effH > 0 ? effH : 100;
  return {
    width: safeW,
    height: safeH,
    aspectRatio: safeW / safeH,
  };
}

/**
 * Resolves orientation for a single page or image
 */
export function resolvePageOrientation(
  orientationSetting: PageOrientationType,
  imageEffectiveAspectRatio: number
): 'portrait' | 'landscape' {
  if (orientationSetting === 'portrait') return 'portrait';
  if (orientationSetting === 'landscape') return 'landscape';
  // 'auto' detects from aspect ratio
  return imageEffectiveAspectRatio >= 1 ? 'landscape' : 'portrait';
}

/**
 * Gets page dimensions in mm given the page size and orientation
 */
export function getPageDimensionsMm(
  pageSize: PageSizeType,
  orientation: 'portrait' | 'landscape',
  imageDimensions?: { width: number; height: number }
): { width: number; height: number } {
  if (pageSize === 'fit' && imageDimensions) {
    // 72 DPI to mm conversion factor (1 inch = 25.4mm)
    // 1 px approx 0.264583 mm
    const pxToMm = 25.4 / 96;
    const wMm = Math.max(30, imageDimensions.width * pxToMm);
    const hMm = Math.max(30, imageDimensions.height * pxToMm);
    return { width: Number(wMm.toFixed(2)), height: Number(hMm.toFixed(2)) };
  }

  const standardSize = pageSize === 'fit' ? 'a4' : pageSize;
  const base = PAGE_DIMENSIONS_MM[standardSize] || PAGE_DIMENSIONS_MM.a4;

  if (orientation === 'landscape') {
    return {
      width: Math.max(base.width, base.height),
      height: Math.min(base.width, base.height),
    };
  }
  return {
    width: Math.min(base.width, base.height),
    height: Math.max(base.width, base.height),
  };
}

/**
 * Calculates slot bounding box for layout modes (1, 2-stacked, 2-side, 4-grid)
 */
export function calculateSlotBounds(
  pageWidth: number,
  pageHeight: number,
  marginMm: number,
  layout: LayoutType,
  slotIndex: number
): PageSlotBound {
  const contentW = Math.max(10, pageWidth - marginMm * 2);
  const contentH = Math.max(10, pageHeight - marginMm * 2);
  const originX = marginMm;
  const originY = marginMm;
  const gap = marginMm > 0 ? Math.min(4, marginMm / 2) : 2;

  switch (layout) {
    case '2-stacked': {
      const halfH = (contentH - gap) / 2;
      return {
        x: originX,
        y: originY + (slotIndex % 2) * (halfH + gap),
        width: contentW,
        height: halfH,
      };
    }
    case '2-side': {
      const halfW = (contentW - gap) / 2;
      return {
        x: originX + (slotIndex % 2) * (halfW + gap),
        y: originY,
        width: halfW,
        height: contentH,
      };
    }
    case '4-grid': {
      const col = slotIndex % 2;
      const row = Math.floor((slotIndex % 4) / 2);
      const cellW = (contentW - gap) / 2;
      const cellH = (contentH - gap) / 2;
      return {
        x: originX + col * (cellW + gap),
        y: originY + row * (cellH + gap),
        width: cellW,
        height: cellH,
      };
    }
    case '1':
    default:
      return {
        x: originX,
        y: originY,
        width: contentW,
        height: contentH,
      };
  }
}

/**
 * Computes destination image bounds inside a slot maintaining aspect ratio (fit contain) or fill
 */
export function fitImageInSlot(
  slot: PageSlotBound,
  imgWidth: number,
  imgHeight: number,
  fitMode: FitModeType
): PageSlotBound {
  if (fitMode === 'fill') {
    return { ...slot };
  }

  const slotAspect = slot.width / slot.height;
  const imgAspect = (imgWidth || 1) / (imgHeight || 1);

  let targetW: number;
  let targetH: number;

  if (imgAspect > slotAspect) {
    // Image is wider than slot: clamp to width
    targetW = slot.width;
    targetH = slot.width / imgAspect;
  } else {
    // Image is taller than slot: clamp to height
    targetH = slot.height;
    targetW = slot.height * imgAspect;
  }

  const targetX = slot.x + (slot.width - targetW) / 2;
  const targetY = slot.y + (slot.height - targetH) / 2;

  return {
    x: Number(targetX.toFixed(2)),
    y: Number(targetY.toFixed(2)),
    width: Number(targetW.toFixed(2)),
    height: Number(targetH.toFixed(2)),
  };
}

/**
 * Returns number of images accommodated per page for a given layout
 */
export function getImagesPerPage(layout: LayoutType): number {
  switch (layout) {
    case '2-stacked':
    case '2-side':
      return 2;
    case '4-grid':
      return 4;
    case '1':
    default:
      return 1;
  }
}

/**
 * Client-side canvas processor: applies rotation, filters (grayscale, contrast, invert, warm)
 * and exports as compressed JPEG/PNG data URL.
 */
export async function processImageForPdf(
  item: ImageItem,
  quality: number
): Promise<{ dataUrl: string; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const normRot = ((item.rotation % 360) + 360) % 360;
        const isPerp = normRot === 90 || normRot === 270;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          throw new Error('Failed to get 2D canvas context');
        }

        const origW = img.naturalWidth || img.width;
        const origH = img.naturalHeight || img.height;

        canvas.width = isPerp ? origH : origW;
        canvas.height = isPerp ? origW : origH;

        // Apply background white to handle transparent PNGs / SVGs cleanly in PDF
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Apply filters
        switch (item.filter) {
          case 'grayscale':
            ctx.filter = 'grayscale(100%)';
            break;
          case 'contrast':
            ctx.filter = 'contrast(170%) grayscale(100%) brightness(105%)';
            break;
          case 'invert':
            ctx.filter = 'invert(100%)';
            break;
          case 'warm':
            ctx.filter = 'sepia(40%) saturate(120%) brightness(105%)';
            break;
          default:
            ctx.filter = 'none';
        }

        // Apply rotation
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((normRot * Math.PI) / 180);
        ctx.drawImage(img, -origW / 2, -origH / 2, origW, origH);
        ctx.restore();

        // High quality JPEG output or PNG if transparent
        const mimeType = item.type === 'image/png' ? 'image/png' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(mimeType, quality);

        resolve({
          dataUrl,
          width: canvas.width,
          height: canvas.height,
        });
      } catch (err) {
        reject(err);
      }
    };

    img.onerror = () => {
      reject(new Error(`Failed to load image: ${item.name}`));
    };

    img.src = item.src;
  });
}

export interface ConversionProgress {
  currentStep: number;
  totalSteps: number;
  message: string;
}

/**
 * Builds the complete PDF document from ImageItems and settings using jsPDF
 */
export async function generatePdfBlob(
  images: ImageItem[],
  settings: ConversionSettings,
  onProgress?: (progress: ConversionProgress) => void
): Promise<{ blob: Blob; url: string; pageCount: number }> {
  if (!images || images.length === 0) {
    throw new Error('Please add at least one image to convert.');
  }

  const imagesPerPage = getImagesPerPage(settings.layout);
  const totalPages = Math.ceil(images.length / imagesPerPage);
  const marginMm = MARGIN_VALUES_MM[settings.margin] ?? 12;

  // Process all images through canvas (applying rotations and filters)
  const processedImages: Array<{ dataUrl: string; width: number; height: number; item: ImageItem }> = [];

  for (let i = 0; i < images.length; i++) {
    onProgress?.({
      currentStep: i + 1,
      totalSteps: images.length + totalPages,
      message: `Processing image ${i + 1} of ${images.length}: ${images[i].name}...`,
    });
    const proc = await processImageForPdf(images[i], settings.quality);
    processedImages.push({ ...proc, item: images[i] });
  }

  let doc: jsPDF | null = null;

  for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
    const pageImageSlice = processedImages.slice(
      pageIdx * imagesPerPage,
      (pageIdx + 1) * imagesPerPage
    );

    // Compute page orientation
    const firstImg = pageImageSlice[0];
    const resolvedOrientation = resolvePageOrientation(
      settings.orientation,
      firstImg.width / firstImg.height
    );

    const pageDim = getPageDimensionsMm(settings.pageSize, resolvedOrientation, {
      width: firstImg.width,
      height: firstImg.height,
    });

    onProgress?.({
      currentStep: images.length + pageIdx + 1,
      totalSteps: images.length + totalPages,
      message: `Rendering PDF page ${pageIdx + 1} of ${totalPages}...`,
    });

    if (pageIdx === 0) {
      doc = new jsPDF({
        orientation: resolvedOrientation === 'landscape' ? 'l' : 'p',
        unit: 'mm',
        format: [pageDim.width, pageDim.height],
        compress: true,
      });
    } else if (doc) {
      doc.addPage([pageDim.width, pageDim.height], resolvedOrientation === 'landscape' ? 'l' : 'p');
    }

    if (!doc) continue;

    // Draw background color if non-white
    if (settings.backgroundColor && settings.backgroundColor !== '#ffffff' && settings.backgroundColor !== '#FFF') {
      doc.setFillColor(settings.backgroundColor);
      doc.rect(0, 0, pageDim.width, pageDim.height, 'F');
    }

    // Optional header title
    if (settings.titleHeader && settings.titleHeader.trim()) {
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139);
      doc.text(settings.titleHeader.trim(), marginMm || 10, (marginMm > 8 ? marginMm - 3 : 6));
    }

    // Place each image into its slot on this page
    for (let slotIdx = 0; slotIdx < pageImageSlice.length; slotIdx++) {
      const current = pageImageSlice[slotIdx];
      const slotBox = calculateSlotBounds(
        pageDim.width,
        pageDim.height,
        marginMm,
        settings.layout,
        slotIdx
      );

      const fitted = fitImageInSlot(slotBox, current.width, current.height, settings.fitMode);

      // Add image to jsPDF
      const format = current.item.type === 'image/png' ? 'PNG' : 'JPEG';
      doc.addImage(
        current.dataUrl,
        format,
        fitted.x,
        fitted.y,
        fitted.width,
        fitted.height,
        undefined,
        'FAST'
      );
    }

    // Page numbers
    if (settings.includePageNumbers) {
      doc.setFontSize(9);
      doc.setTextColor(120, 120, 120);
      const pageText = `${pageIdx + 1} / ${totalPages}`;

      let px = pageDim.width / 2;
      let py = pageDim.height - (marginMm > 6 ? marginMm / 2 : 4);
      let align: 'center' | 'right' | 'left' = 'center';

      if (settings.pageNumberPosition === 'bottom-right') {
        px = pageDim.width - (marginMm || 10);
        align = 'right';
      } else if (settings.pageNumberPosition === 'top-right') {
        px = pageDim.width - (marginMm || 10);
        py = marginMm > 8 ? marginMm - 3 : 6;
        align = 'right';
      }

      doc.text(pageText, px, py, { align });
    }
  }

  if (!doc) {
    throw new Error('Failed to create PDF document');
  }

  const pdfBlob = doc.output('blob');
  const pdfUrl = URL.createObjectURL(pdfBlob);

  return {
    blob: pdfBlob,
    url: pdfUrl,
    pageCount: totalPages,
  };
}
