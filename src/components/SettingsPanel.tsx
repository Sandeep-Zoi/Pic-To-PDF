import React from 'react';
import {
  Settings2,
  FileCheck,
  LayoutGrid,
  FileSpreadsheet,
  SlidersHorizontal,
  FileType,
  Sparkles,
} from 'lucide-react';
import {
  ConversionSettings,
  FitModeType,
  LayoutType,
  MarginSizeType,
  PageOrientationType,
  PageSizeType,
} from '../types.ts';

interface SettingsPanelProps {
  settings: ConversionSettings;
  onChange: (updated: Partial<ConversionSettings>) => void;
  imageCount: number;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onChange,
  imageCount,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2 text-white">
          <Settings2 className="w-5 h-5 text-indigo-400" />
          <h3 className="font-semibold text-base">PDF Page & Layout Settings</h3>
        </div>
        <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
          {imageCount} {imageCount === 1 ? 'image' : 'images'}
        </span>
      </div>

      {/* 1. Page Size */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
          Page Size
        </label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'a4', label: 'A4', sub: '210 × 297mm' },
            { id: 'letter', label: 'US Letter', sub: '8.5 × 11in' },
            { id: 'fit', label: 'Fit to Image', sub: 'No borders' },
            { id: 'legal', label: 'US Legal', sub: '8.5 × 14in' },
            { id: 'a3', label: 'A3', sub: '297 × 420mm' },
            { id: 'a5', label: 'A5', sub: '148 × 210mm' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange({ pageSize: item.id as PageSizeType })}
              className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                settings.pageSize === item.id
                  ? 'border-indigo-500 bg-indigo-500/15 text-white shadow-sm'
                  : 'border-slate-800 hover:border-slate-700 bg-slate-950/40 text-slate-300 hover:bg-slate-950'
              }`}
            >
              <div className="text-xs font-bold leading-tight">{item.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{item.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Orientation */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
          Page Orientation
        </label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'auto', label: 'Auto Detect', desc: 'Per image aspect ratio' },
            { id: 'portrait', label: 'Portrait', desc: 'Vertical pages' },
            { id: 'landscape', label: 'Landscape', desc: 'Horizontal pages' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange({ orientation: item.id as PageOrientationType })}
              className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                settings.orientation === item.id
                  ? 'border-indigo-500 bg-indigo-500/15 text-white shadow-sm'
                  : 'border-slate-800 hover:border-slate-700 bg-slate-950/40 text-slate-300 hover:bg-slate-950'
              }`}
            >
              <div className="text-xs font-bold">{item.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Margins & Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Margin */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Margins
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { id: 'none', label: 'None' },
              { id: 'small', label: 'Small' },
              { id: 'medium', label: 'Normal' },
              { id: 'large', label: 'Large' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onChange({ margin: m.id as MarginSizeType })}
                className={`py-2 px-1 text-center rounded-lg border text-xs font-medium transition cursor-pointer ${
                  settings.margin === m.id
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300 font-semibold'
                    : 'border-slate-800 hover:border-slate-700 bg-slate-950/40 text-slate-400'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Layout: Images Per Page */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Images Per Page
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { id: '1', label: '1 / page' },
              { id: '2-stacked', label: '2 Stack' },
              { id: '2-side', label: '2 Side' },
              { id: '4-grid', label: '4 Grid' },
            ].map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => onChange({ layout: l.id as LayoutType })}
                className={`py-2 px-1 text-center rounded-lg border text-xs font-medium transition cursor-pointer ${
                  settings.layout === l.id
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300 font-semibold'
                    : 'border-slate-800 hover:border-slate-700 bg-slate-950/40 text-slate-400'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Fit Mode & Quality */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Image Scaling
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'contain', label: 'Fit (Preserve Ratio)', desc: 'No image cropping' },
              { id: 'fill', label: 'Fill Entire Page', desc: 'Stretch to edges' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => onChange({ fitMode: f.id as FitModeType })}
                className={`p-2 rounded-lg border text-left transition cursor-pointer ${
                  settings.fitMode === f.id
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-200'
                    : 'border-slate-800 bg-slate-950/40 text-slate-400'
                }`}
              >
                <div className="text-xs font-semibold">{f.label}</div>
                <div className="text-[10px] text-slate-500">{f.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Quality & Compression
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { q: 1.0, label: 'Best (100%)', desc: 'Lossless' },
              { q: 0.8, label: 'High (80%)', desc: 'Balanced' },
              { q: 0.6, label: 'Small (60%)', desc: 'Compact' },
            ].map((item) => (
              <button
                key={item.q}
                type="button"
                onClick={() => onChange({ quality: item.q })}
                className={`p-2 rounded-lg border text-center transition cursor-pointer ${
                  settings.quality === item.q
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300 font-semibold'
                    : 'border-slate-800 bg-slate-950/40 text-slate-400'
                }`}
              >
                <div className="text-xs font-medium">{item.label}</div>
                <div className="text-[10px] text-slate-500">{item.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Page Numbers & Header Title */}
      <div className="pt-2 border-t border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs font-medium text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.includePageNumbers}
              onChange={(e) => onChange({ includePageNumbers: e.target.checked })}
              className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 bg-slate-800 w-4 h-4"
            />
            <span>Include Page Numbers (e.g., 1 / {imageCount})</span>
          </label>

          {settings.includePageNumbers && (
            <select
              value={settings.pageNumberPosition}
              onChange={(e) =>
                onChange({
                  pageNumberPosition: e.target.value as ConversionSettings['pageNumberPosition'],
                })
              }
              className="text-xs bg-slate-800 text-slate-300 border border-slate-700 rounded-md px-2 py-1"
            >
              <option value="bottom-center">Bottom Center</option>
              <option value="bottom-right">Bottom Right</option>
              <option value="top-right">Top Right</option>
            </select>
          )}
        </div>

        {/* Optional Header title */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Optional Document Header / Title
          </label>
          <input
            type="text"
            value={settings.titleHeader}
            onChange={(e) => onChange({ titleHeader: e.target.value })}
            placeholder="e.g. Scanned Receipts - Q4 2026"
            className="w-full text-xs bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {/* Output PDF File Name */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            PDF File Name
          </label>
          <div className="relative">
            <input
              type="text"
              value={settings.filename}
              onChange={(e) => onChange({ filename: e.target.value })}
              placeholder="converted-images.pdf"
              className="w-full text-xs bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <span className="absolute right-3 top-2 text-xs font-mono text-slate-500">.pdf</span>
          </div>
        </div>
      </div>
    </div>
  );
};
