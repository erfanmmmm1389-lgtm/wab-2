import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowLeft, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (slug: string) => void;
  onSearchSubmit: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  onSearchSubmit,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter matched products
  const normalized = query.trim().toLowerCase();
  const matchedProducts = normalized
    ? products.filter((p) => {
        return (
          p.persianName.toLowerCase().includes(normalized) ||
          p.englishName.toLowerCase().includes(normalized) ||
          p.brandPersian.toLowerCase().includes(normalized) ||
          p.brand.toLowerCase().includes(normalized) ||
          p.fragranceFamilyPersian.toLowerCase().includes(normalized) ||
          p.tags.some((t) => t.toLowerCase().includes(normalized)) ||
          p.topNotes.some((n) => n.toLowerCase().includes(normalized)) ||
          p.middleNotes.some((n) => n.toLowerCase().includes(normalized)) ||
          p.baseNotes.some((n) => n.toLowerCase().includes(normalized))
        );
      }).slice(0, 6)
    : [];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'Enter' && query.trim()) {
      onSearchSubmit(query.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-8 sm:pt-20 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#241B18]/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-2xl shadow-2xl overflow-hidden border border-[#E8E1D5] z-10 flex flex-col max-h-[85vh]">
        {/* Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#E8E1D5] bg-[#FFFFFF] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#B38E5D] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="جستجوی نام عطر، نت‌های بویایی (زعفران، کهربا، رز)، برند یا رایحه..."
            className="flex-1 bg-transparent border-none outline-hidden text-sm sm:text-base text-[#241B18] placeholder-[#8E8277]"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#8E8277] hover:text-[#241B18] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs text-[#6E6259] hover:text-[#241B18] px-2 py-1 rounded-md border border-[#E8E1D5] cursor-pointer"
          >
            انصراف
          </button>
        </div>

        {/* Quick popular tags when empty */}
        {!query && (
          <div className="p-5 overflow-y-auto space-y-4">
            <div>
              <span className="text-xs font-semibold text-[#8E8277] block mb-2.5">
                جستجوهای محبوب در نُوا:
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  'زعفران قائنات',
                  'چوب صندل میسور',
                  'عطر خنک تابستانه',
                  'وانیل بوربن',
                  'چرم و عود تلخ',
                  'رز دمشقی',
                ].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="text-xs bg-[#FFFFFF] hover:bg-[#F3ECE2] text-[#241B18] border border-[#E8E1D5] px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#F0ECE4]">
              <span className="text-xs font-semibold text-[#8E8277] block mb-2.5">
                پیشنهادهای ویژه کلکسیون:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {products.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onClose();
                      onSelectProduct(p.slug);
                    }}
                    className="flex items-center gap-3 p-2 rounded-lg bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#B38E5D] transition-colors cursor-pointer"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.persianName}
                      className="w-10 h-10 rounded object-cover"
                    />
                    <div className="text-right">
                      <p className="text-xs font-semibold text-[#241B18] line-clamp-1">
                        {p.persianName}
                      </p>
                      <p className="text-[11px] text-[#8E8277] tabular-nums">
                        {formatPrice(p.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results list when query is typed */}
        {query && (
          <div className="p-4 sm:p-5 overflow-y-auto flex-1">
            {matchedProducts.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-[#241B18] font-medium">
                  عطری با عبارت «{query}» یافت نشد.
                </p>
                <p className="text-xs text-[#8E8277] mt-1">
                  می‌توانید کلمات عمومی‌تری مانند «چوبی»، «خنک»، یا «مردانه» را امتحان کنید.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#8E8277] pb-2">
                  <span>نتایج منطبق ({toPersianDigits(matchedProducts.length)} مورد)</span>
                  <button
                    onClick={() => {
                      onSearchSubmit(query);
                      onClose();
                    }}
                    className="text-[#B38E5D] hover:underline font-medium cursor-pointer"
                  >
                    مشاهده همه نتایج در فروشگاه
                  </button>
                </div>

                {matchedProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onClose();
                      onSelectProduct(p.slug);
                    }}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#B38E5D] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={p.images[0]}
                        alt={p.persianName}
                        referrerPolicy="no-referrer"
                        className="w-12 h-14 rounded-lg object-cover bg-[#F7F4EF]"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-[#8E8277]">{p.brandPersian}</span>
                          <span className="text-[10px] text-[#B38E5D] bg-[#F7F1E7] px-1.5 py-0.5 rounded">
                            {p.fragranceFamilyPersian}
                          </span>
                        </div>
                        <h4 className="font-semibold text-sm text-[#241B18] group-hover:text-[#B38E5D] transition-colors">
                          {p.persianName}
                        </h4>
                        <p className="text-xs text-[#8E8277] line-clamp-1">{p.shortDescription}</p>
                      </div>
                    </div>

                    <div className="text-left shrink-0 pl-2">
                      <span className="text-xs sm:text-sm font-bold text-[#241B18] tabular-nums">
                        {formatPrice(p.price)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
