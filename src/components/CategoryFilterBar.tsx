import React from 'react';
import { CategoryType } from '../types';

interface CategoryFilterBarProps {
  selectedCategory: CategoryType | string;
  onSelectCategory: (category: CategoryType | string) => void;
  categoryCounts: Record<string, number>;
  totalCount: number;
}

const CATEGORIES: { id: CategoryType; label: string; prefixIcon?: string }[] = [
  { id: 'ALL', label: 'ALL' },
  { id: 'PRINT-TECH PAPER', label: 'PRINT-TECH PAPER' },
  { id: 'DITHER MONO', label: 'DITHER MONO' },
  { id: 'VAST QUIET CINEMATIC', label: 'VAST QUIET CINEMATIC' },
  { id: 'DATA-AS-TEXTURE', label: 'DATA-AS-TEXTURE' },
  { id: 'CLASSICAL REMIX', label: 'CLASSICAL REMIX' },
  { id: 'GLITCHED ANTIQUITY', label: 'GLITCHED ANTIQUITY' },
  { id: 'ILLUSTRATED STORYBOOK', label: 'ILLUSTRATED STORYBOOK' },
  { id: 'REFERENCE STYLES', label: 'REFERENCE STYLES', prefixIcon: '❖' },
];

export const CategoryFilterBar: React.FC<CategoryFilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  totalCount,
}) => {
  return (
    <div className="w-full bg-white border-b border-slate-100 py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count = cat.id === 'ALL' ? totalCount : (categoryCounts[cat.id] || 0);

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-medium tracking-tight transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-slate-900 text-white font-semibold shadow-sm'
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100 hover:text-slate-900'
              }`}
            >
              {cat.prefixIcon && <span className="opacity-80 text-[10px]">{cat.prefixIcon}</span>}
              <span>{cat.label}</span>
              <span
                className={`text-[10px] rounded-full px-1.5 py-0.2 ${
                  isSelected ? 'bg-slate-800 text-slate-300' : 'text-slate-400 bg-slate-200/50'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
