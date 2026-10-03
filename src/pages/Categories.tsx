import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { CATEGORIES } from '../data/categories';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface CategoriesProps {
  onNavigate: (page: string, params?: Record<string, string>) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8 text-right">
      <Breadcrumb
        items={[
          { label: 'خانه', onClick: () => onNavigate('home') },
          { label: 'دسته‌بندی‌های عطر نُوا' },
        ]}
      />

      {/* Header */}
      <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 sm:p-10 text-center max-w-3xl mx-auto animate-fade-in-up">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#E8E1D5] text-xs text-[#8E8277] mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#B38E5D]" />
          <span>راهنمای جامع خانواده‌های بویایی</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#241B18] tracking-tight">
          دسته‌بندی‌های روایح نُوا
        </h1>
        <p className="text-xs sm:text-sm text-[#6E6259] mt-2.5 max-w-xl mx-auto leading-relaxed">
          دنیای شگفت‌انگیز نت‌های بویایی را بر اساس جنسیت، طبع و خانواده رایحه مرور کنید و با اطمینان کامل عطر دلخواه خود را بیابید.
        </p>
      </div>

      {/* Grid of category cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {CATEGORIES.map((cat, idx) => (
          <div
            key={cat.id}
            onClick={() => {
              if (cat.filterKey === 'gender') {
                onNavigate('shop', { gender: cat.filterValue });
              } else {
                onNavigate('shop', { family: cat.filterValue });
              }
            }}
            style={{ animationDelay: `${(idx % 6) * 50}ms` }}
            className="group relative bg-[#FFFFFF] rounded-2xl border border-[#E8E1D5] overflow-hidden hover:border-[#B38E5D] transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer flex flex-col justify-between animate-fade-in-up"
          >
            {/* Visual Thumbnail */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#F7F4EF]">
              <img
                src={cat.image}
                alt={cat.persianTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241B18]/70 via-transparent to-transparent" />
              
              <div className="absolute bottom-3 right-3 text-right">
                <span className="text-[11px] font-editorial uppercase tracking-wider text-[#FAF7F2]/90">
                  {cat.englishTitle}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#FAF7F2]">
                  {cat.persianTitle}
                </h3>
              </div>
            </div>

            {/* Description & Action */}
            <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#6E6259] leading-relaxed line-clamp-2">
                  {cat.description}
                </p>
                <span className="text-[11px] text-[#8E8277] mt-1 inline-block">
                  {toPersianDigits(cat.productCount)} عطر دست‌ساز
                </span>
              </div>

              <div className="w-8 h-8 rounded-full bg-[#FAF7F2] border border-[#E8E1D5] flex items-center justify-center text-[#241B18] group-hover:bg-[#241B18] group-hover:text-[#FAF7F2] transition-colors shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
