/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useCallback } from 'react';
import {
  FileText,
  RotateCw,
  Sparkles,
  ArrowUpDown,
  Sliders,
  Eye,
  Grid,
  Plus,
  Trash2,
  Download,
  Check,
  Maximize2,
  X,
  FileCheck2,
} from 'lucide-react';
import { Navbar } from './components/Navbar.tsx';
import { DropZone } from './components/DropZone.tsx';
import { ImageCard } from './components/ImageCard.tsx';
import { SettingsPanel } from './components/SettingsPanel.tsx';
import { PdfLivePreview } from './components/PdfLivePreview.tsx';
import { ExportModal } from './components/ExportModal.tsx';
import { ConversionProgress, generatePdfBlob, sanitizePdfFilename } from './utils/pdfConverter.ts';
import { getSampleImages } from './utils/sampleImages.ts';
import { ConversionSettings, ImageFilterType, ImageItem } from './types.ts';

const DEFAULT_SETTINGS: ConversionSettings = {
  pageSize: 'a4',
  orientation: 'auto',
  margin: 'medium',
  fitMode: 'contain',
  layout: '1',
  quality: 0.8,
  backgroundColor: '#ffffff',
  includePageNumbers: true,
  pageNumberPosition: 'bottom-center',
  titleHeader: '',
  filename: 'converted-document',
};

export default function App() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [settings, setSettings] = useState<ConversionSettings>(DEFAULT_SETTINGS);
  const [activeTab, setActiveTab] = useState<'images' | 'preview'>('images');

  // Conversion & Export Modal State
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState<ConversionProgress | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [pdfResult, setPdfResult] = useState<{
    blob: Blob;
    url: string;
    pageCount: number;
    filename: string;
  } | null>(null);

  // Quick image inspect modal
  const [inspectImage, setInspectImage] = useState<ImageItem | null>(null);

  // Check URL parameters for autostart or testing
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' || params.get('sample') === '1') {
      setImages(getSampleImages());
    }
  }, []);

  // Handle files selection
  const handleFilesSelected = useCallback((fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const src = e.target?.result as string;
        if (!src) return;

        const img = new Image();
        img.onload = () => {
          const newItem: ImageItem = {
            id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: file.name,
            type: file.type || 'image/jpeg',
            size: file.size,
            width: img.naturalWidth || img.width || 800,
            height: img.naturalHeight || img.height || 600,
            src,
            rotation: 0,
            filter: 'none',
            aspectRatio: (img.naturalWidth || 800) / (img.naturalHeight || 600),
          };

          setImages((prev) => [...prev, newItem]);
        };
        img.src = src;
      };
      reader.readAsDataURL(file);
    });
  }, []);

  // Listen for paste anywhere on window
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (!e.clipboardData) return;
      const items = e.clipboardData.items;
      const pastedFiles: File[] = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) pastedFiles.push(file);
        }
      }
      if (pastedFiles.length > 0) {
        handleFilesSelected(pastedFiles);
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [handleFilesSelected]);

  // Load sample demo set
  const handleLoadSamples = () => {
    const samples = getSampleImages();
    setImages(samples);
  };

  // Clear all images
  const handleClearAll = () => {
    setImages([]);
  };

  // Rotate a specific image
  const handleRotateImage = (id: string, delta: number) => {
    setImages((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newRot = (((item.rotation + delta) % 360) + 360) % 360;
          return { ...item, rotation: newRot };
        }
        return item;
      })
    );
  };

  // Change filter on a specific image
  const handleFilterChange = (id: string, filter: ImageFilterType) => {
    setImages((prev) =>
      prev.map((item) => (item.id === id ? { ...item, filter } : item))
    );
  };

  // Reorder images
  const handleMoveImage = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= images.length) return;
    setImages((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  // Delete an image
  const handleDeleteImage = (id: string) => {
    setImages((prev) => prev.filter((item) => item.id !== id));
  };

  // Rotate all images by 90°
  const handleRotateAll = () => {
    setImages((prev) =>
      prev.map((item) => ({
        ...item,
        rotation: (item.rotation + 90) % 360,
      }))
    );
  };

  // Sort images alphabetically by name
  const handleSortByName = () => {
    setImages((prev) =>
      [...prev].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
    );
  };

  // Update conversion settings
  const handleSettingsChange = (updated: Partial<ConversionSettings>) => {
    setSettings((prev) => ({ ...prev, ...updated }));
  };

  // Perform PDF Generation
  const handleStartConversion = async () => {
    if (images.length === 0) return;
    setIsExportModalOpen(true);
    setIsGenerating(true);
    setExportError(null);
    setPdfResult(null);

    try {
      const res = await generatePdfBlob(images, settings, (p) => {
        setProgress(p);
      });

      const finalFilename = sanitizePdfFilename(settings.filename);
      setPdfResult({
        blob: res.blob,
        url: res.url,
        pageCount: res.pageCount,
        filename: finalFilename,
      });
    } catch (err: any) {
      console.error('PDF Conversion error:', err);
      setExportError(err?.message || 'An unexpected error occurred during PDF conversion.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navigation */}
      <Navbar
        imageCount={images.length}
        onLoadSamples={handleLoadSamples}
        onClearAll={handleClearAll}
        onConvertClick={handleStartConversion}
        isConverting={isGenerating}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {images.length === 0 ? (
          /* Empty State: Hero & Dropzone */
          <div className="max-w-3xl mx-auto py-8 sm:py-12 space-y-8">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Modern Client-Side PDF Engine</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Convert Images to PDF <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  In High Resolution
                </span>
              </h1>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
                Easily combine PNG, JPEG, WebP, GIF, and SVG images into one unified PDF document.
                Fully customizable page sizes, orientations, and margins.
              </p>
            </div>

            <DropZone
              onFilesSelected={handleFilesSelected}
              onLoadSamples={handleLoadSamples}
            />

            {/* Feature highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-2 font-semibold text-sm">
                  1
                </div>
                <h3 className="text-sm font-semibold text-white">All Popular Formats</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Handles PNG, JPG/JPEG, WebP, GIF, SVG vector drawings, and BMP with automatic compression.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-2 font-semibold text-sm">
                  2
                </div>
                <h3 className="text-sm font-semibold text-white">Full Page Layout Control</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Choose A4, US Letter, Fit-to-Image, customizable margins, multi-image grids, and page numbers.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-2 font-semibold text-sm">
                  3
                </div>
                <h3 className="text-sm font-semibold text-white">100% Private & Fast</h3>
                <p className="text-xs text-slate-400 mt-1">
                  All rendering happens right inside your browser. No files are uploaded to any server.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Active State: Editor & Preview */
          <div className="space-y-6">
            {/* View switcher bar and toolbar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/70 border border-slate-800/80 p-3 sm:px-4 sm:py-2.5 rounded-xl">
              {/* Tab toggles */}
              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setActiveTab('images')}
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                    activeTab === 'images'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>Images ({images.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('preview')}
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                    activeTab === 'preview'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Document Preview</span>
                </button>
              </div>

              {/* Quick actions for image list */}
              <div className="flex items-center justify-between sm:justify-end flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleRotateAll}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
                  title="Rotate all images 90° clockwise"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Rotate All</span>
                </button>

                <button
                  type="button"
                  onClick={handleSortByName}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
                  title="Sort images alphabetically by filename"
                >
                  <ArrowUpDown className="w-3.5 h-3.5" />
                  <span>Sort A-Z</span>
                </button>

                {/* Primary CTA */}
                <button
                  type="button"
                  onClick={handleStartConversion}
                  className="inline-flex items-center gap-2 text-xs font-bold px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Generate PDF</span>
                </button>
              </div>
            </div>

            {/* Split layout: Editor/Preview on left, Settings on right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column (7 cols): Images or Live Preview */}
              <div className="lg:col-span-7 space-y-6">
                {activeTab === 'images' ? (
                  <div className="space-y-4">
                    {/* Compact DropZone to add more pictures */}
                    <DropZone
                      onFilesSelected={handleFilesSelected}
                      onLoadSamples={handleLoadSamples}
                      compact
                    />

                    {/* Image Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {images.map((item, idx) => (
                        <ImageCard
                          key={item.id}
                          item={item}
                          index={idx}
                          total={images.length}
                          onRotate={handleRotateImage}
                          onFilterChange={handleFilterChange}
                          onMove={handleMoveImage}
                          onDelete={handleDeleteImage}
                          onPreviewModal={(img) => setInspectImage(img)}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Document preview tab */
                  <PdfLivePreview images={images} settings={settings} />
                )}
              </div>

              {/* Right Column (5 cols): Settings & Document Config */}
              <div className="lg:col-span-5 space-y-6">
                <SettingsPanel
                  settings={settings}
                  onChange={handleSettingsChange}
                  imageCount={images.length}
                />

                {/* Quick Convert Box */}
                <div className="bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 shadow-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm">Ready to convert?</h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {images.length} image{images.length > 1 ? 's' : ''} ready to build into{' '}
                        <span className="font-mono text-slate-200">{settings.filename}.pdf</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleStartConversion}
                    disabled={isGenerating}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" />
                    <span>Convert & Download PDF Now</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Image inspection popup */}
      {inspectImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-w-3xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl p-4 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-slate-200">
              <div className="text-xs font-mono font-medium truncate max-w-sm">
                {inspectImage.name} ({inspectImage.width} × {inspectImage.height}px)
              </div>
              <button
                type="button"
                onClick={() => setInspectImage(null)}
                className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 flex items-center justify-center overflow-auto max-h-[75vh]">
              <img
                src={inspectImage.src}
                alt={inspectImage.name}
                className="max-h-full max-w-full object-contain rounded"
                style={{
                  transform: `rotate(${inspectImage.rotation}deg)`,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Export & Download Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        isGenerating={isGenerating}
        progress={progress}
        error={exportError}
        pdfResult={pdfResult}
      />
    </div>
  );
}
