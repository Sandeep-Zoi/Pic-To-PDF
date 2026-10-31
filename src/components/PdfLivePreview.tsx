import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Columns2,
  FileText,
  RotateCw,
} from 'lucide-react';
import { ConversionSettings, ImageItem } from '../types.ts';
import {
  getImagesPerPage,
  getPageDimensionsMm,
  resolvePageOrientation,
} from '../utils/pdfConverter.ts';

interface PdfLivePreviewProps {
  images: ImageItem[];
  settings: ConversionSettings;
}

export const PdfLivePreview: React.FC<PdfLivePreviewProps> = ({ images, settings }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');

  if (images.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
        <FileText className="w-12 h-12 mx-auto mb-3 opacity-30 text-slate-400" />
        <p className="text-sm font-medium">Add images to see the live PDF page preview</p>
      </div>
    );
  }

  const imagesPerPage = getImagesPerPage(settings.layout);
  const totalPages = Math.ceil(images.length / imagesPerPage);
  const safePage = Math.min(currentPage, Math.max(0, totalPages - 1));

  // Render a single simulated page
  const renderSimulatedPage = (pageIndex: number) => {
    const pageImageSlice = images.slice(
      pageIndex * imagesPerPage,
      (pageIndex + 1) * imagesPerPage
    );

    if (pageImageSlice.length === 0) return null;

    const firstImg = pageImageSlice[0];
    const resolvedOrientation = resolvePageOrientation(
      settings.orientation,
      firstImg.width / firstImg.height
    );

    const dims = getPageDimensionsMm(settings.pageSize, resolvedOrientation, {
      width: firstImg.width,
      height: firstImg.height,
    });

    const aspect = dims.width / dims.height;

    // Margin padding percentage
    let marginPadding = 'p-6';
    if (settings.margin === 'none') marginPadding = 'p-0';
    else if (settings.margin === 'small') marginPadding = 'p-3';
    else if (settings.margin === 'large') marginPadding = 'p-8';

    return (
      <div
        key={pageIndex}
        className="relative bg-white text-slate-900 shadow-2xl rounded-sm mx-auto overflow-hidden transition-all duration-200 border border-slate-200"
        style={{
          aspectRatio: `${aspect}`,
          width: '100%',
          maxWidth: resolvedOrientation === 'landscape' ? '680px' : '480px',
        }}
      >
        {/* Optional Header */}
        {settings.titleHeader && (
          <div className="absolute top-2 left-4 text-[10px] text-slate-400 font-sans truncate max-w-[80%]">
            {settings.titleHeader}
          </div>
        )}

        {/* Content area based on layout */}
        <div className={`w-full h-full flex flex-col ${marginPadding}`}>
          <div
            className={`w-full h-full ${
              settings.layout === '2-stacked'
                ? 'grid grid-rows-2 gap-2'
                : settings.layout === '2-side'
                ? 'grid grid-cols-2 gap-2'
                : settings.layout === '4-grid'
                ? 'grid grid-cols-2 grid-rows-2 gap-2'
                : 'flex items-center justify-center'
            }`}
          >
            {pageImageSlice.map((item, idx) => {
              let filterStyle = 'none';
              if (item.filter === 'grayscale') filterStyle = 'grayscale(100%)';
              if (item.filter === 'contrast') filterStyle = 'contrast(170%) grayscale(100%)';
              if (item.filter === 'invert') filterStyle = 'invert(100%)';
              if (item.filter === 'warm') filterStyle = 'sepia(40%) saturate(120%)';

              return (
                <div
                  key={item.id}
                  className="w-full h-full flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={item.src}
                    alt={item.name}
                    className={`max-w-full max-h-full transition-transform ${
                      settings.fitMode === 'fill' ? 'w-full h-full object-cover' : 'object-contain'
                    }`}
                    style={{
                      transform: `rotate(${item.rotation}deg)`,
                      filter: filterStyle,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Page Number */}
        {settings.includePageNumbers && (
          <div
            className={`absolute text-[10px] text-slate-400 font-mono ${
              settings.pageNumberPosition === 'bottom-right'
                ? 'bottom-2 right-4'
                : settings.pageNumberPosition === 'top-right'
                ? 'top-2 right-4'
                : 'bottom-2 left-1/2 -translate-x-1/2'
            }`}
          >
            {pageIndex + 1} / {totalPages}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2 text-white">
          <Eye className="w-5 h-5 text-indigo-400" />
          <h3 className="font-semibold text-base">Live Document Preview</h3>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition cursor-pointer ${
                viewMode === 'single'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Page {safePage + 1}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All ({totalPages})
            </button>
          </div>
        </div>
      </div>

      {/* Pages Container */}
      <div className="bg-slate-950/80 rounded-xl p-4 sm:p-6 min-h-[420px] flex items-center justify-center overflow-y-auto max-h-[640px]">
        {viewMode === 'single' ? (
          <div className="w-full flex flex-col items-center">
            {renderSimulatedPage(safePage)}

            {/* Stepper controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-4">
                <button
                  type="button"
                  disabled={safePage === 0}
                  onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-30 disabled:pointer-events-none transition cursor-pointer"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-300">
                  Page {safePage + 1} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages - 1}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-30 disabled:pointer-events-none transition cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {Array.from({ length: totalPages }).map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-[11px] font-mono text-slate-400 mb-2">
                  Page {i + 1} of {totalPages}
                </span>
                {renderSimulatedPage(i)}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
        <span>
          Output: <span className="text-slate-200 font-mono">{settings.filename || 'images'}.pdf</span>
        </span>
        <span>
          Total PDF Pages: <strong className="text-indigo-400 font-mono">{totalPages}</strong>
        </span>
      </div>
    </div>
  );
};
