import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatFileSize,
  sanitizePdfFilename,
  getEffectiveDimensions,
  resolvePageOrientation,
  getPageDimensionsMm,
  calculateSlotBounds,
  fitImageInSlot,
  getImagesPerPage,
  PAGE_DIMENSIONS_MM,
} from './pdfConverter.ts';

test('formatFileSize formats bytes correctly', () => {
  assert.equal(formatFileSize(0), '0 B');
  assert.equal(formatFileSize(500), '500 B');
  assert.equal(formatFileSize(1024), '1 KB');
  assert.equal(formatFileSize(1024 * 1024 * 2.5), '2.5 MB');
  assert.equal(formatFileSize(1024 * 1024 * 15), '15 MB');
});

test('sanitizePdfFilename removes invalid chars and ensures .pdf extension', () => {
  assert.equal(sanitizePdfFilename('my documents'), 'my documents.pdf');
  assert.equal(sanitizePdfFilename('already.pdf'), 'already.pdf');
  assert.equal(sanitizePdfFilename('file/with:bad*chars?.pdf'), 'file_with_bad_chars_.pdf');
  assert.equal(sanitizePdfFilename(''), 'converted-images.pdf');
  assert.equal(sanitizePdfFilename('   '), 'converted-images.pdf');
});

test('getEffectiveDimensions handles rotations correctly', () => {
  // 0 degrees
  const rot0 = getEffectiveDimensions(800, 600, 0);
  assert.equal(rot0.width, 800);
  assert.equal(rot0.height, 600);
  assert.equal(rot0.aspectRatio, 800 / 600);

  // 90 degrees
  const rot90 = getEffectiveDimensions(800, 600, 90);
  assert.equal(rot90.width, 600);
  assert.equal(rot90.height, 800);
  assert.equal(rot90.aspectRatio, 600 / 800);

  // 180 degrees
  const rot180 = getEffectiveDimensions(800, 600, 180);
  assert.equal(rot180.width, 800);
  assert.equal(rot180.height, 600);

  // 270 degrees
  const rot270 = getEffectiveDimensions(800, 600, 270);
  assert.equal(rot270.width, 600);
  assert.equal(rot270.height, 800);
});

test('resolvePageOrientation obeys setting and auto-detects aspect ratio', () => {
  assert.equal(resolvePageOrientation('portrait', 1.5), 'portrait');
  assert.equal(resolvePageOrientation('landscape', 0.5), 'landscape');
  // Auto mode
  assert.equal(resolvePageOrientation('auto', 1.6), 'landscape');
  assert.equal(resolvePageOrientation('auto', 0.75), 'portrait');
  assert.equal(resolvePageOrientation('auto', 1.0), 'landscape');
});

test('getPageDimensionsMm returns correct mm values', () => {
  const a4p = getPageDimensionsMm('a4', 'portrait');
  assert.equal(a4p.width, PAGE_DIMENSIONS_MM.a4.width);
  assert.equal(a4p.height, PAGE_DIMENSIONS_MM.a4.height);

  const a4l = getPageDimensionsMm('a4', 'landscape');
  assert.equal(a4l.width, PAGE_DIMENSIONS_MM.a4.height);
  assert.equal(a4l.height, PAGE_DIMENSIONS_MM.a4.width);

  // fit mode with custom image px dimensions
  const fitP = getPageDimensionsMm('fit', 'portrait', { width: 960, height: 1440 });
  // 960 * 25.4 / 96 = 254 mm, 1440 * 25.4 / 96 = 381 mm
  assert.ok(Math.abs(fitP.width - 254) < 1);
  assert.ok(Math.abs(fitP.height - 381) < 1);
});

test('calculateSlotBounds partitions pages for different layouts', () => {
  // 1 item per page
  const slot1 = calculateSlotBounds(210, 297, 10, '1', 0);
  assert.equal(slot1.x, 10);
  assert.equal(slot1.y, 10);
  assert.equal(slot1.width, 190);
  assert.equal(slot1.height, 277);

  // 2 stacked
  const slot2Top = calculateSlotBounds(210, 297, 10, '2-stacked', 0);
  const slot2Bottom = calculateSlotBounds(210, 297, 10, '2-stacked', 1);
  assert.equal(slot2Top.x, 10);
  assert.equal(slot2Bottom.x, 10);
  assert.ok(slot2Bottom.y > slot2Top.y);
  assert.ok(slot2Top.height < 140);

  // 4 grid
  const slot4_0 = calculateSlotBounds(200, 200, 10, '4-grid', 0);
  const slot4_1 = calculateSlotBounds(200, 200, 10, '4-grid', 1);
  const slot4_2 = calculateSlotBounds(200, 200, 10, '4-grid', 2);
  assert.ok(slot4_1.x > slot4_0.x);
  assert.ok(slot4_2.y > slot4_0.y);
});

test('fitImageInSlot scales and centers image proportionally', () => {
  const slot = { x: 10, y: 10, width: 200, height: 100 };
  // Widescreen image (aspect 2:1)
  const fittedWide = fitImageInSlot(slot, 1000, 500, 'contain');
  assert.equal(fittedWide.width, 200);
  assert.equal(fittedWide.height, 100);
  assert.equal(fittedWide.x, 10);
  assert.equal(fittedWide.y, 10);

  // Square image (aspect 1:1) in slot (aspect 2:1) -> clamped to slot height
  const fittedSquare = fitImageInSlot(slot, 500, 500, 'contain');
  assert.equal(fittedSquare.height, 100);
  assert.equal(fittedSquare.width, 100);
  assert.equal(fittedSquare.x, 60); // Centered: 10 + (200 - 100)/2 = 60

  // Fill mode
  const filled = fitImageInSlot(slot, 500, 500, 'fill');
  assert.equal(filled.width, 200);
  assert.equal(filled.height, 100);
});

test('getImagesPerPage maps layouts accurately', () => {
  assert.equal(getImagesPerPage('1'), 1);
  assert.equal(getImagesPerPage('2-stacked'), 2);
  assert.equal(getImagesPerPage('2-side'), 2);
  assert.equal(getImagesPerPage('4-grid'), 4);
});
