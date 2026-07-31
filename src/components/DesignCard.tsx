import React from 'react';
import { DesignItem } from '../types';
import { ExternalLink, Sparkles } from 'lucide-react';

interface DesignCardProps {
  item: DesignItem;
  totalCount: number;
  onSelect: (item: DesignItem) => void;
  onTagClick?: (tag: string) => void;
}

export const DesignCard: React.FC<DesignCardProps> = ({
  item,
  totalCount,
  onSelect,
  onTagClick,
}) => {
  const visibleTags = item.vocabulary.slice(0, 3);
  const remainingCount = item.vocabulary.length - visibleTags.length;

  const formattedIndex = item.indexNumber < 10 ? `0${item.indexNumber}` : `${item.indexNumber}`;
  const formattedTotal = totalCount < 10 ? `0${totalCount}` : `${totalCount}`;

  return (
    <div 
      onClick={() => onSelect(item)}
      className="group relative bg-white border border-slate-100 rounded-xl p-2.5 shadow-sm hover:shadow-md hover:border-slate-300 cursor-pointer flex flex-col justify-between transition-all duration-200"
    >
      <div>
        {/* Screenshot Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-100">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80';
            }}
          />
          <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 bg-white/90 backdrop-blur text-slate-900 text-xs font-semibold px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 shadow-md">
              <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
              <span>View Detail</span>
            </span>
          </div>
        </div>

        {/* Card Header & Title */}
        <div className="p-3 pb-1">
          <div className="flex items-baseline justify-between gap-2 mb-1.5">
            <h3 className="font-semibold text-base leading-snug tracking-tight text-slate-900 group-hover:text-slate-600 transition-colors">
              {item.title}
            </h3>
            {item.subtitle && (
              <span className="text-[11px] font-medium text-slate-400 tracking-tight whitespace-nowrap">
                {item.subtitle}
              </span>
            )}
          </div>

          {/* Design Vocabulary Tags */}
          <div className="flex flex-wrap gap-1.5 my-2">
            {visibleTags.map((tag, idx) => (
              <span
                key={idx}
                onClick={(e) => {
                  if (onTagClick) {
                    e.stopPropagation();
                    onTagClick(tag);
                  }
                }}
                className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded hover:bg-slate-200 hover:text-slate-900 transition-colors"
              >
                {tag}
              </span>
            ))}
            {remainingCount > 0 && (
              <span className="text-[11px] font-medium bg-slate-50 text-slate-400 px-1.5 py-0.5 rounded border border-slate-100">
                +{remainingCount}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="p-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
          <span className="capitalize text-slate-500">{item.category.toLowerCase()}</span>
        </div>
        <div className="font-mono text-[11px] text-slate-400">
          <span>{formattedIndex}</span> / <span>{formattedTotal}</span>
        </div>
      </div>
    </div>
  );
};
