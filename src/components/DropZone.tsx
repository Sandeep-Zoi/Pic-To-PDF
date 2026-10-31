import React, { useRef, useState } from 'react';
import { Upload, Sparkles, Image as ImageIcon, Plus } from 'lucide-react';

interface DropZoneProps {
  onFilesSelected: (files: FileList | File[]) => void;
  onLoadSamples: () => void;
  compact?: boolean;
}

export const DropZone: React.FC<DropZoneProps> = ({
  onFilesSelected,
  onLoadSamples,
  compact = false,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesSelected(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(e.target.files);
      // Reset input value so same files can be re-selected if deleted
      e.target.value = '';
    }
  };

  if (compact) {
    return (
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
          isDragOver
            ? 'border-indigo-500 bg-indigo-500/10'
            : 'border-slate-700 hover:border-indigo-400 bg-slate-900/50 hover:bg-slate-900'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml,image/bmp,image/*"
          onChange={handleFileInputChange}
          className="hidden"
          aria-label="Upload more images"
        />
        <div className="w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-2">
          <Plus className="w-5 h-5" />
        </div>
        <p className="text-sm font-semibold text-slate-200">Add More Images</p>
        <p className="text-xs text-slate-400 mt-0.5">PNG, JPEG, WebP, GIF, SVG</p>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 transition-all duration-300 text-center ${
        isDragOver
          ? 'border-indigo-500 bg-indigo-500/10 shadow-2xl shadow-indigo-500/10 scale-[1.01]'
          : 'border-slate-700 hover:border-slate-600 bg-slate-900/60 shadow-lg'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml,image/bmp,image/*"
        onChange={handleFileInputChange}
        className="hidden"
        id="image-file-input"
        aria-label="Upload images for PDF conversion"
      />

      <div className="max-w-md mx-auto">
        {/* Upload Icon circle */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-2xl bg-gradient-to-tr from-indigo-600/20 to-blue-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6 shadow-inner">
          <Upload className="w-8 h-8 sm:w-10 sm:h-10 animate-bounce duration-1000" />
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight">
          Drop your images here, or browse
        </h2>
        <p className="text-sm text-slate-400 mb-6">
          Convert one or multiple pictures into a single, beautifully organized PDF document.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition cursor-pointer"
          >
            <ImageIcon className="w-4 h-4" />
            <span>Select Images</span>
          </button>

          <button
            type="button"
            onClick={onLoadSamples}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-sm transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Try Sample Images</span>
          </button>
        </div>

        {/* Supported formats tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-slate-800/80">
          <span className="text-xs text-slate-500 font-medium">Supported formats:</span>
          {['PNG', 'JPEG / JPG', 'WEBP', 'GIF', 'SVG', 'BMP'].map((fmt) => (
            <span
              key={fmt}
              className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60"
            >
              {fmt}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
