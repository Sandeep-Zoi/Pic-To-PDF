import React from 'react';
import {
  Download,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  FileCheck,
} from 'lucide-react';
import { ConversionProgress, formatFileSize } from '../utils/pdfConverter.ts';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  isGenerating: boolean;
  progress: ConversionProgress | null;
  error: string | null;
  pdfResult: { blob: Blob; url: string; pageCount: number; filename: string } | null;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  isGenerating,
  progress,
  error,
  pdfResult,
}) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    if (!pdfResult) return;
    const a = document.createElement('a');
    a.href = pdfResult.url;
    a.download = pdfResult.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleOpenInNewTab = () => {
    if (!pdfResult) return;
    window.open(pdfResult.url, '_blank');
  };

  const progressPercent = progress && progress.totalSteps > 0
    ? Math.round((progress.currentStep / progress.totalSteps) * 100)
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 overflow-hidden">
        {/* Close button (only when not actively generating) */}
        {!isGenerating && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* State 1: Generating */}
        {isGenerating && (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <div>
              <h3 id="modal-title" className="text-lg font-bold text-white">
                Generating Your PDF...
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {progress?.message || 'Processing images and building PDF pages...'}
              </p>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${Math.max(5, progressPercent)}%` }}
              />
            </div>
            <p className="text-xs font-mono text-slate-400">{progressPercent}% complete</p>
          </div>
        )}

        {/* State 2: Error */}
        {!isGenerating && error && (
          <div className="py-4 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
              <AlertCircle className="w-7 h-7" />
            </div>
            <div>
              <h3 id="modal-title" className="text-lg font-bold text-white">
                Conversion Failed
              </h3>
              <p className="text-xs text-red-400 mt-1 max-w-sm mx-auto">{error}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm transition cursor-pointer"
            >
              Back to Editor
            </button>
          </div>
        )}

        {/* State 3: Success */}
        {!isGenerating && !error && pdfResult && (
          <div className="py-2 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 id="modal-title" className="text-xl font-bold text-white">
                PDF Ready!
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Your images were successfully converted into a high-quality PDF.
              </p>
            </div>

            {/* File info card */}
            <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3.5 text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">File Name:</span>
                <span className="font-mono text-slate-200 truncate max-w-[220px]">
                  {pdfResult.filename}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Pages:</span>
                <span className="font-semibold text-indigo-400">{pdfResult.pageCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">File Size:</span>
                <span className="font-mono text-slate-200">
                  {formatFileSize(pdfResult.blob.size)}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleDownload}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF File</span>
              </button>

              <button
                type="button"
                onClick={handleOpenInNewTab}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-medium text-xs flex items-center justify-center gap-2 border border-slate-700 transition cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Preview PDF in New Window</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
