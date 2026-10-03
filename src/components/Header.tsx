import React from 'react';
import { Search, Heart, ShoppingBag } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string, params?: Record<string, string>) => void;
  favoritesCount: number;
  cartCount: number;
  onOpenSearch: () => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  favoritesCount,
  cartCount,
  onOpenSearch,
  onOpenCart,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8E1D5] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-baseline gap-2.5 text-right group cursor-pointer"
          aria-label="بازگشت به صفحه اصلی نُوا"
        >
          <span className="font-editorial text-2xl sm:text-3xl font-bold tracking-wider text-[#241B18] group-hover:text-[#B38E5D] transition-colors">
            NOVA
          </span>
          <span className="text-[#8E8277] text-xs font-light">|</span>
          <span className="font-medium text-lg sm:text-xl text-[#241B18] group-hover:text-[#B38E5D] transition-colors">
            نُـوا
          </span>
        </button>

        {/* Zone 2: Clean text navigation links (Desktop) */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium text-[#6E6259]">
          <button
            onClick={() => onNavigate('shop')}
            className={`transition-colors py-1 cursor-pointer ${
              currentPage === 'shop'
                ? 'text-[#241B18] font-bold border-b-2 border-[#B38E5D]'
                : 'hover:text-[#241B18]'
            }`}
          >
            فروشگاه
          </button>
          <button
            onClick={() => onNavigate('categories')}
            className={`transition-colors py-1 cursor-pointer ${
              currentPage === 'categories'
                ? 'text-[#241B18] font-bold border-b-2 border-[#B38E5D]'
                : 'hover:text-[#241B18]'
            }`}
          >
            دسته‌بندی‌ها
          </button>
          <button
            onClick={() => onNavigate('shop', { filter: 'newArrival' })}
            className="hover:text-[#241B18] transition-colors py-1 cursor-pointer"
          >
            جدیدترین‌ها
          </button>
          <button
            onClick={() => onNavigate('shop', { filter: 'bestSeller' })}
            className="hover:text-[#241B18] transition-colors py-1 cursor-pointer"
          >
            پرفروش‌ها
          </button>
          <button
            onClick={() => onNavigate('about')}
            className={`transition-colors py-1 cursor-pointer ${
              currentPage === 'about'
                ? 'text-[#241B18] font-bold border-b-2 border-[#B38E5D]'
                : 'hover:text-[#241B18]'
            }`}
          >
            داستان نُوا
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className={`transition-colors py-1 cursor-pointer ${
              currentPage === 'contact'
                ? 'text-[#241B18] font-bold border-b-2 border-[#B38E5D]'
                : 'hover:text-[#241B18]'
            }`}
          >
            تماس با ما
          </button>
        </nav>

        {/* Zone 3: Actions (Search, Favorites, Cart) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenSearch}
            className="p-2 sm:p-2.5 rounded-full text-[#241B18] hover:bg-[#F3ECE2] transition-colors cursor-pointer"
            aria-label="جستجوی عطر و رایحه"
            title="جستجو"
          >
            <Search className="w-5 h-5 text-[#241B18]" />
          </button>

          <button
            onClick={() => onNavigate('favorites')}
            className="p-2 sm:p-2.5 rounded-full text-[#241B18] hover:bg-[#F3ECE2] transition-colors relative cursor-pointer"
            aria-label="علاقه‌مندی‌ها"
            title="علاقه‌مندی‌ها"
          >
            <Heart
              className={`w-5 h-5 ${
                favoritesCount > 0 ? 'fill-[#B38E5D] text-[#B38E5D]' : 'text-[#241B18]'
              }`}
            />
            {favoritesCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#B38E5D] text-[#FAF7F2] text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">
                {toPersianDigits(favoritesCount)}
              </span>
            )}
          </button>

          <button
            onClick={onOpenCart}
            className="p-2 sm:p-2.5 rounded-full text-[#241B18] hover:bg-[#F3ECE2] transition-colors relative cursor-pointer"
            aria-label="سبد خرید"
            title="سبد خرید"
          >
            <ShoppingBag className="w-5 h-5 text-[#241B18]" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#241B18] text-[#FAF7F2] text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">
                {toPersianDigits(cartCount)}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
