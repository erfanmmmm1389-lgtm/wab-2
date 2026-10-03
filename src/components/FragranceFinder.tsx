import React, { useState } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Compass, ArrowLeft } from 'lucide-react';

interface FragranceFinderProps {
  products: Product[];
  favoriteIds: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onSelectProduct: (slug: string) => void;
  onGoToShopWithFilter: (family: string) => void;
}

type FragranceVibe = 'fresh' | 'oriental' | 'gourmand' | 'woody' | 'floral' | 'bitter';

const VIBE_OPTIONS: { id: FragranceVibe; label: string; desc: string; familyKey: string }[] = [
  { id: 'fresh', label: 'خنک و باطراوت', desc: 'مرکبات کالابریا، نسیم دریا و بهارنارنج', familyKey: 'fresh' },
  { id: 'oriental', label: 'گرم و اغواگر', desc: 'کهربای گداخته، عود و زعفران نیش', familyKey: 'oriental' },
  { id: 'gourmand', label: 'شیرین و دلنشین', desc: 'وانیل سیاه، دانه تونکا و دارچین', familyKey: 'gourmand' },
  { id: 'bitter', label: 'تلخ و مقتدر', desc: 'چرم اصیل توسکان و چوب دودی', familyKey: 'woody' },
  { id: 'woody', label: 'چوبی و بااصالت', desc: 'چوب صندل میسور و سدر اطلسی', familyKey: 'woody' },
  { id: 'floral', label: 'گلی و مخملی', desc: 'رز دمشقی، زنبق فلورانس و یاس رازقی', familyKey: 'floral' },
];

export const FragranceFinder: React.FC<FragranceFinderProps> = ({
  products,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onGoToShopWithFilter,
}) => {
  const [selectedVibe, setSelectedVibe] = useState<FragranceVibe>('oriental');

  // Filter matched products based on vibe
  const matched = products.filter((p) => {
    if (selectedVibe === 'fresh') return p.fragranceFamily === 'fresh' || p.fragranceFamily === 'citrus';
    if (selectedVibe === 'oriental') return p.fragranceFamily === 'oriental';
    if (selectedVibe === 'gourmand') return p.fragranceFamily === 'gourmand';
    if (selectedVibe === 'bitter') return p.tags.includes('تلخ') || p.tags.includes('چرم');
    if (selectedVibe === 'woody') return p.fragranceFamily === 'woody';
    if (selectedVibe === 'floral') return p.fragranceFamily === 'floral';
    return true;
  }).slice(0, 4);

  const currentOption = VIBE_OPTIONS.find((v) => v.id === selectedVibe) || VIBE_OPTIONS[0];

  return (
    <section className="my-14 sm:my-20 bg-[#F3ECE2]/80 rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-[#E8E1D5]">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#E8E1D5] text-xs text-[#8E8277] mb-3">
          <Compass className="w-3.5 h-3.5 text-[#B38E5D]" />
          <span>راهنمای اختصاصی رایحه</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#241B18] tracking-tight">
          رایحه مناسب خودت را پیدا کن
        </h2>
        <p className="text-xs sm:text-sm text-[#6E6259] mt-2">
          طبع بویایی مورد علاقه خود را انتخاب کنید تا عطرهای سازگار با روحیات شما معرفی شوند.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-center flex-wrap gap-2 mb-8 max-w-3xl mx-auto">
        {VIBE_OPTIONS.map((vibe) => {
          const isSelected = selectedVibe === vibe.id;
          return (
            <button
              key={vibe.id}
              onClick={() => setSelectedVibe(vibe.id)}
              className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#241B18] text-[#FAF7F2] shadow-md scale-102'
                  : 'bg-[#FAF7F2] text-[#6E6259] hover:bg-[#FAF7F2] hover:text-[#241B18] border border-[#E8E1D5]'
              }`}
            >
              {vibe.label}
            </button>
          );
        })}
      </div>

      {/* Description banner for chosen vibe */}
      <div className="text-center mb-6 text-xs sm:text-sm text-[#6E6259]">
        <span>ویژگی‌های بارز: </span>
        <strong className="text-[#241B18] font-semibold">{currentOption.desc}</strong>
      </div>

      {/* Products showcase */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mb-8">
        {matched.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            isFavorite={favoriteIds.includes(p.id)}
            onToggleFavorite={onToggleFavorite}
            onAddToCart={onAddToCart}
            onClick={onSelectProduct}
          />
        ))}
      </div>

      {/* Action to shop with filter */}
      <div className="text-center">
        <button
          onClick={() => onGoToShopWithFilter(currentOption.familyKey)}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#241B18] text-[#241B18] text-xs sm:text-sm font-semibold hover:bg-[#241B18] hover:text-[#FAF7F2] transition-colors cursor-pointer"
        >
          <span>مشاهده تمامی عطرهای {currentOption.label}</span>
          <ArrowLeft className="w-4 h-4 text-[#B38E5D]" />
        </button>
      </div>
    </section>
  );
};
