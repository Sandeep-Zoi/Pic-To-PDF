export type ImageFilterType = 'none' | 'grayscale' | 'contrast' | 'invert' | 'warm';

export type PageSizeType = 'a4' | 'letter' | 'legal' | 'a3' | 'a5' | 'fit';

export type PageOrientationType = 'auto' | 'portrait' | 'landscape';

export type MarginSizeType = 'none' | 'small' | 'medium' | 'large';

export type FitModeType = 'contain' | 'fill';

export type LayoutType = '1' | '2-stacked' | '2-side' | '4-grid';

export interface ImageItem {
  id: string;
  name: string;
  type: string;
  size: number;
  width: number;
  height: number;
  src: string;
  rotation: number; // 0, 90, 180, 270
  filter: ImageFilterType;
  aspectRatio: number;
}

export interface ConversionSettings {
  pageSize: PageSizeType;
  orientation: PageOrientationType;
  margin: MarginSizeType;
  fitMode: FitModeType;
  layout: LayoutType;
  quality: number; // 0.6, 0.8, 1.0
  backgroundColor: string;
  includePageNumbers: boolean;
  pageNumberPosition: 'bottom-center' | 'bottom-right' | 'top-right';
  titleHeader: string;
  filename: string;
}

export interface PageSlotBound {
  x: number;
  y: number;
  width: number;
  height: number;
}
