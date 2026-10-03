import React from 'react';
import { Home, Store, Grid, Heart, ShoppingBag } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface MobileBottomNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  favoritesCount: number;
  cartCount: number;
  onOpenCart: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  onNavigate,
  favoritesCount,
  cartCount,
  onOpenCart,
}) => {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E8E1D5] pb-safe"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 8px)' }}
    >
      <div className="grid grid-cols-5 items-center h-15 max-w-md mx-auto px-2">
        <button
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center gap-1 h-full py-1 text-xs cursor-pointer transition-colors ${
            currentPage === 'home' ? 'text-[#B38E5D] font-bold' : 'text-[#6E6259]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>خانه</span>
        </button>

        <button
          onClick={() => onNavigate('shop')}
          className={`flex flex-col items-center justify-center gap-1 h-full py-1 text-xs cursor-pointer transition-colors ${
            currentPage === 'shop' ? 'text-[#B38E5D] font-bold' : 'text-[#6E6259]'
          }`}
        >
          <Store className="w-5 h-5" />
          <span>فروشگاه</span>
        </button>

        <button
          onClick={() => onNavigate('categories')}
          className={`flex flex-col items-center justify-center gap-1 h-full py-1 text-xs cursor-pointer transition-colors ${
            currentPage === 'categories' ? 'text-[#B38E5D] font-bold' : 'text-[#6E6259]'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span>دسته‌بندی</span>
        </button>

        <button
          onClick={() => onNavigate('favorites')}
          className={`flex flex-col items-center justify-center gap-1 h-full py-1 text-xs cursor-pointer relative transition-colors ${
            currentPage === 'favorites' ? 'text-[#B38E5D] font-bold' : 'text-[#6E6259]'
          }`}
        >
          <div className="relative">
            <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'fill-[#B38E5D]' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-2 w-4 h-4 bg-[#B38E5D] text-[#FAF7F2] text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">
                {toPersianDigits(favoritesCount)}
              </span>
            )}
          </div>
          <span>علاقه‌مندی</span>
        </button>

        <button
          onClick={onOpenCart}
          className={`flex flex-col items-center justify-center gap-1 h-full py-1 text-xs cursor-pointer relative transition-colors ${
            currentPage === 'cart' ? 'text-[#B38E5D] font-bold' : 'text-[#6E6259]'
          }`}
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 w-4 h-4 bg-[#241B18] text-[#FAF7F2] text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">
                {toPersianDigits(cartCount)}
              </span>
            )}
          </div>
          <span>سبد</span>
        </button>
      </div>
    </nav>
  );
};
