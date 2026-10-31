import React from 'react';
import {
  RotateCw,
  RotateCcw,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Sliders,
  Maximize2,
} from 'lucide-react';
import { ImageFilterType, ImageItem } from '../types.ts';
import { formatFileSize } from '../utils/pdfConverter.ts';

interface ImageCardProps {
  item: ImageItem;
  index: number;
  total: number;
  onRotate: (id: string, delta: number) => void;
  onFilterChange: (id: string, filter: ImageFilterType) => void;
  onMove: (fromIndex: number, toIndex: number) => void;
  onDelete: (id: string) => void;
  onPreviewModal?: (item: ImageItem) => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({
  item,
  index,
  total,
  onRotate,
  onFilterChange,
  onMove,
  onDelete,
  onPreviewModal,
}) => {
  // Compute CSS filter style for live thumbnail representation
  let filterCss = 'none';
  if (item.filter === 'grayscale') filterCss = 'grayscale(100%)';
  if (item.filter === 'contrast') filterCss = 'contrast(170%) grayscale(100%) brightness(105%)';
  if (item.filter === 'invert') filterCss = 'invert(100%)';
  if (item.filter === 'warm') filterCss = 'sepia(40%) saturate(120%) brightness(105%)';

  const ext = item.name.split('.').pop()?.toUpperCase() || 'IMG';

  return (
    <div className="group relative bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-xl overflow-hidden shadow-md transition-all duration-200 flex flex-col">
      {/* Top bar with index badge and order navigation */}
      <div className="flex items-center justify-between px-3 py-2 bg-slate-950/60 border-b border-slate-800/80">
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-full bg-indigo-600/30 text-indigo-400 border border-indigo-500/40 text-[11px] font-bold flex items-center justify-center">
            {index + 1}
          </span>
          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold uppercase">
            {ext}
          </span>
        </div>

        {/* Move Left / Right buttons */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onMove(index, index - 1)}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-20 disabled:pointer-events-none transition cursor-pointer"
            title="Move Earlier"
            aria-label={`Move image ${index + 1} earlier`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => onMove(index, index + 1)}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-20 disabled:pointer-events-none transition cursor-pointer"
            title="Move Later"
            aria-label={`Move image ${index + 1} later`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(item.id)}
            className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-red-950/40 transition cursor-pointer ml-1"
            title="Delete Image"
            aria-label={`Remove image ${item.name}`}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Image Preview Box */}
      <div className="relative h-44 bg-slate-950 flex items-center justify-center overflow-hidden p-3 select-none">
        <img
          src={item.src}
          alt={item.name}
          className="max-h-full max-w-full object-contain transition-transform duration-300 shadow-sm"
          style={{
            transform: `rotate(${item.rotation}deg)`,
            filter: filterCss,
          }}
          loading="lazy"
        />

        {/* Rotation indicator badge if rotated */}
        {item.rotation !== 0 && (
          <span className="absolute top-2 left-2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900/90 text-amber-300 border border-amber-500/30 backdrop-blur-sm">
            {item.rotation}°
          </span>
        )}

        {/* Quick click zoom */}
        {onPreviewModal && (
          <button
            type="button"
            onClick={() => onPreviewModal(item)}
            className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white opacity-0 group-hover:opacity-100 transition shadow backdrop-blur-sm cursor-pointer"
            title="Inspect full image"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* File Info */}
      <div className="p-3 border-t border-slate-800 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <p className="text-xs font-medium text-slate-200 truncate" title={item.name}>
            {item.name}
          </p>
          <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
            <span>{item.width} × {item.height}px</span>
            <span>•</span>
            <span>{formatFileSize(item.size)}</span>
          </div>
        </div>

        {/* Controls: Rotate & Filter */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/60">
          {/* Rotate buttons */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onRotate(item.id, -90)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
              title="Rotate 90° Counter-Clockwise"
              aria-label="Rotate left"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onRotate(item.id, 90)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
              title="Rotate 90° Clockwise"
              aria-label="Rotate right"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Filter selector */}
          <div className="relative flex-1 max-w-[120px]">
            <select
              value={item.filter}
              onChange={(e) => onFilterChange(item.id, e.target.value as ImageFilterType)}
              className="w-full text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
              aria-label="Image enhancement filter"
            >
              <option value="none">Original</option>
              <option value="grayscale">B&W Gray</option>
              <option value="contrast">High-Contrast</option>
              <option value="warm">Warm</option>
              <option value="invert">Invert</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
