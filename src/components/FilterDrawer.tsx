import React from 'react';
import { X, RotateCcw, SlidersHorizontal, Check } from 'lucide-react';
import { FilterState } from '../types';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onUpdateFilters: (newFilters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalProductsCount: number;
  filteredCount: number;
  isMobileDrawer?: boolean;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  onClose,
  filters,
  onUpdateFilters,
  onResetFilters,
  filteredCount,
  isMobileDrawer = false,
}) => {
  const content = (
    <div className="space-y-6 text-right">
      {/* Active Filter summary / Reset */}
      <div className="flex items-center justify-between border-b border-[#E8E1D5] pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#B38E5D]" />
          <h3 className="font-bold text-sm sm:text-base text-[#241B18]">فیلترهای پیشرفته</h3>
        </div>
        <button
          onClick={onResetFilters}
          className="flex items-center gap-1 text-xs text-[#8E8277] hover:text-[#241B18] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>حذف فیلترها</span>
        </button>
      </div>

      {/* Gender Filter */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold text-[#6E6259]">جنسیت</label>
        <div className="grid grid-cols-4 gap-1.5 p-1 bg-[#F3ECE2]/60 rounded-lg">
          {[
            { label: 'همه', value: '' },
            { label: 'مردانه', value: 'men' },
            { label: 'زنانه', value: 'women' },
            { label: 'یونیسکس', value: 'unisex' },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => onUpdateFilters({ gender: item.value })}
              className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer text-center ${
                filters.gender === item.value
                  ? 'bg-[#FFFFFF] text-[#241B18] shadow-xs'
                  : 'text-[#6E6259] hover:text-[#241B18]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Fragrance Family */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold text-[#6E6259]">خانواده بویایی</label>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'همه رایحه‌ها', value: '' },
            { label: 'چوبی', value: 'woody' },
            { label: 'شرقی و کهربایی', value: 'oriental' },
            { label: 'مرکباتی', value: 'citrus' },
            { label: 'خنک و اقیانوسی', value: 'fresh' },
            { label: 'گلی', value: 'floral' },
            { label: 'شیرین و وانیلی', value: 'gourmand' },
            { label: 'آروماتیک', value: 'aromatic' },
          ].map((fam) => {
            const isSelected = filters.fragranceFamily === fam.value;
            return (
              <button
                key={fam.value}
                onClick={() => onUpdateFilters({ fragranceFamily: fam.value })}
                className={`px-2.5 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#241B18] text-[#FAF7F2] border-[#241B18]'
                    : 'bg-[#FAF7F2] text-[#6E6259] border-[#E8E1D5] hover:border-[#B38E5D]'
                }`}
              >
                {fam.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Volume selector */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold text-[#6E6259]">حجم شیشه (میلی‌لیتر)</label>
        <div className="flex gap-2">
          {['', '30', '50', '100'].map((vol) => {
            const isSelected = filters.volume === vol;
            return (
              <button
                key={vol}
                onClick={() => onUpdateFilters({ volume: vol })}
                className={`flex-1 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#241B18] text-[#FAF7F2] border-[#241B18]'
                    : 'bg-[#FAF7F2] text-[#6E6259] border-[#E8E1D5] hover:border-[#B38E5D]'
                }`}
              >
                {vol === '' ? 'همه حجم‌ها' : `${toPersianDigits(vol)} میل`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Season */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold text-[#6E6259]">فصل مناسب</label>
        <div className="flex flex-wrap gap-1.5">
          {['', 'بهار', 'تابستان', 'پاییز', 'زمستان', 'چهار فصل'].map((s) => {
            const isSelected = filters.season === s;
            return (
              <button
                key={s}
                onClick={() => onUpdateFilters({ season: s })}
                className={`px-3 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#241B18] text-[#FAF7F2] border-[#241B18]'
                    : 'bg-[#FAF7F2] text-[#6E6259] border-[#E8E1D5] hover:border-[#B38E5D]'
                }`}
              >
                {s === '' ? 'همه فصل‌ها' : s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs">
          <label className="font-semibold text-[#6E6259]">حداکثر بودجه</label>
          <span className="font-bold text-[#241B18] tabular-nums">
            {formatPrice(filters.priceRange[1])}
          </span>
        </div>
        <input
          type="range"
          min="5000000"
          max="15000000"
          step="500000"
          value={filters.priceRange[1]}
          onChange={(e) =>
            onUpdateFilters({
              priceRange: [filters.priceRange[0], parseInt(e.target.value, 10)],
            })
          }
          className="w-full accent-[#B38E5D] bg-[#E8E1D5] rounded-lg h-1.5 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#8E8277] tabular-nums">
          <span>{formatPrice(5000000, false)}</span>
          <span>{formatPrice(15000000, false)}</span>
        </div>
      </div>

      {/* Toggles (In Stock, Discounts) */}
      <div className="pt-2 border-t border-[#F0ECE4] space-y-3">
        <label className="flex items-center justify-between cursor-pointer py-1">
          <span className="text-xs font-medium text-[#241B18]">فقط کالاهای دارای تخفیف</span>
          <input
            type="checkbox"
            checked={filters.discountOnly}
            onChange={(e) => onUpdateFilters({ discountOnly: e.target.checked })}
            className="w-4 h-4 accent-[#B38E5D] rounded cursor-pointer"
          />
        </label>
      </div>
    </div>
  );

  // If used as Desktop inline sidebar
  if (!isMobileDrawer) {
    return (
      <aside className="w-full bg-[#FFFFFF] rounded-xl border border-[#E8E1D5] p-5 shadow-xs sticky top-24">
        {content}
      </aside>
    );
  }

  // Mobile Bottom Sheet / Drawer
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#241B18]/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Bottom Sheet Box */}
      <div className="relative bg-[#FAF7F2] rounded-t-2xl max-h-[85vh] flex flex-col shadow-2xl z-10 border-t border-[#E8E1D5]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E8E1D5] flex items-center justify-between">
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#6E6259] hover:text-[#241B18] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="text-center">
            <h3 className="font-bold text-base text-[#241B18]">فیلتر و جستجوی پیشرفته</h3>
            <p className="text-[11px] text-[#8E8277]">
              {toPersianDigits(filteredCount)} محصول منطبق
            </p>
          </div>
          <button
            onClick={onResetFilters}
            className="text-xs text-[#B38E5D] font-medium cursor-pointer"
          >
            پاک کردن
          </button>
        </div>

        {/* Scrollable Filters Content */}
        <div className="p-5 overflow-y-auto flex-1">{content}</div>

        {/* Apply CTA Bar */}
        <div className="p-4 bg-[#FFFFFF] border-t border-[#E8E1D5] pb-safe">
          <button
            onClick={onClose}
            className="w-full bg-[#241B18] text-[#FAF7F2] py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <Check className="w-4 h-4 text-[#B38E5D]" />
            <span>مشاهده {toPersianDigits(filteredCount)} عطر انتخابی</span>
          </button>
        </div>
      </div>
    </div>
  );
};
