import React from 'react';
import { FileText, Sparkles, Trash2, Image as ImageIcon, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  imageCount: number;
  onLoadSamples: () => void;
  onClearAll: () => void;
  onConvertClick: () => void;
  isConverting: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  imageCount,
  onLoadSamples,
  onClearAll,
  onConvertClick,
  isConverting,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <FileText className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-bold text-base sm:text-lg tracking-tight text-white">PicToPDF</span>
              <span className="hidden sm:inline-block text-[10px] font-semibold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.5 rounded">
                Free & Private
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Convert PNG, JPEG, WebP, GIF, SVG to Crisp PDF
            </p>
          </div>
        </div>

        {/* Center / Privacy badge */}
        <div className="hidden md:flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 px-2.5 py-1 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>100% Client-Side • Files Never Leave Your Browser</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {imageCount === 0 ? (
            <button
              onClick={onLoadSamples}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
              title="Load demo images to test immediately"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Load Samples</span>
            </button>
          ) : (
            <>
              <button
                onClick={onClearAll}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/20 transition cursor-pointer"
                title="Remove all loaded images"
              >
                <Trash2 className="w-4 h-4" />
                <span className="hidden sm:inline">Clear All</span>
              </button>

              <button
                onClick={onLoadSamples}
                className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg text-slate-300 hover:bg-slate-800 border border-slate-700 transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>+ Samples</span>
              </button>

              <button
                onClick={onConvertClick}
                disabled={isConverting}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white shadow-md shadow-indigo-600/30 transition cursor-pointer disabled:opacity-50"
              >
                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Convert to PDF ({imageCount})</span>
                <span className="sm:hidden">To PDF ({imageCount})</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
