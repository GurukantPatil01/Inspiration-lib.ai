import React from 'react';
import { Search, Plus, Download, Upload, RotateCcw, Sparkles } from 'lucide-react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onOpenAddModal: () => void;
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onResetDefault: () => void;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  searchTerm,
  onSearchChange,
  onOpenAddModal,
  onExport,
  onImport,
  onResetDefault,
  totalCount,
}) => {
  return (
    <header className="border-b border-slate-100 bg-white sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Title & Brand */}
          <div className="flex items-center gap-3">
            <div className="text-lg font-bold tracking-tighter text-slate-900">
              ARCHIVE.01
            </div>
            <div className="h-4 w-px bg-slate-200"></div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-semibold tracking-tight text-slate-900">
                  Design Inspiration Library
                </h1>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-mono font-medium">
                  {totalCount} ENTRIES
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium tracking-wide mt-0.5">
                Design vocabulary, image prompts & creative briefs
              </p>
            </div>
          </div>

          {/* Search Bar & Actions */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search vocabulary, titles, tags..."
                className="w-full bg-slate-50 border border-slate-200 rounded-full text-slate-900 text-xs pl-8 pr-3 py-1.5 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:bg-white transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenAddModal}
                className="bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold px-4 py-1.5 rounded-full border border-slate-900 flex items-center gap-1.5 shadow-sm active:scale-[0.98] transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Import Design</span>
              </button>

              <button
                onClick={onExport}
                title="Export Library JSON"
                className="bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-full border border-slate-200 flex items-center gap-1 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">Export</span>
              </button>

              <label
                title="Import Library JSON"
                className="bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-full border border-slate-200 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Upload className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">Import</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={onImport}
                  className="hidden"
                />
              </label>

              <button
                onClick={onResetDefault}
                title="Reset Library to Preset Items"
                className="bg-white hover:bg-slate-50 text-slate-700 p-1.5 rounded-full border border-slate-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
