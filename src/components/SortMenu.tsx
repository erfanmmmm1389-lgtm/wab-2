import React from 'react';
import { ArrowDownUp } from 'lucide-react';
import { FilterState } from '../types';

interface SortMenuProps {
  sortBy: FilterState['sortBy'];
  onChange: (sort: FilterState['sortBy']) => void;
  productCount: number;
}

const SORT_OPTIONS: { label: string; value: FilterState['sortBy'] }[] = [
  { label: 'جدیدترین', value: 'newest' },
  { label: 'پرفروش‌ترین', value: 'bestselling' },
  { label: 'محبوب‌ترین', value: 'popular' },
  { label: 'ارزان‌ترین', value: 'price-asc' },
  { label: 'گران‌ترین', value: 'price-desc' },
  { label: 'بیشترین تخفیف', value: 'discount' },
];

export const SortMenu: React.FC<SortMenuProps> = ({ sortBy, onChange }) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
      <div className="flex items-center gap-1.5 text-xs text-[#8E8277] shrink-0 ml-1">
        <ArrowDownUp className="w-3.5 h-3.5 text-[#B38E5D]" />
        <span>مرتب‌سازی:</span>
      </div>

      <div className="flex items-center gap-1.5">
        {SORT_OPTIONS.map((opt) => {
          const isActive = sortBy === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#241B18] text-[#FAF7F2]'
                  : 'bg-[#FAF7F2] text-[#6E6259] hover:bg-[#F3ECE2] border border-[#E8E1D5]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
