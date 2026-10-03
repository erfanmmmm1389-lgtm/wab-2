import React from 'react';
import { Product } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';
import { Heart, ArrowLeft, ShoppingBag } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface FavoritesProps {
  products: Product[];
  favoriteIds: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onSelectProduct: (slug: string) => void;
  onNavigate: (page: string) => void;
}

export const Favorites: React.FC<FavoritesProps> = ({
  products,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onNavigate,
}) => {
  const favoriteProducts = products.filter((p) => favoriteIds.includes(p.id));

  return (
    <div className="space-y-6 text-right">
      <Breadcrumb
        items={[
          { label: 'خانه', onClick: () => onNavigate('home') },
          { label: 'لیست علاقه‌مندی‌ها' },
        ]}
      />

      {/* Header */}
      <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in-up">
        <div>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 fill-[#B38E5D] text-[#B38E5D]" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241B18] tracking-tight">
              علاقه‌مندی‌های شما
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#8E8277] mt-1">
            عطرهایی که برای خرید یا بررسی‌های بعدی نشان کرده‌اید
          </p>
        </div>

        {favoriteProducts.length > 0 && (
          <span className="text-xs text-[#6E6259]">
            شامل <strong className="text-[#241B18] tabular-nums">{toPersianDigits(favoriteProducts.length)}</strong> عطر نشان شده
          </span>
        )}
      </div>

      {/* Content */}
      {favoriteProducts.length === 0 ? (
        <div className="py-20 px-4 text-center bg-[#FFFFFF] rounded-2xl border border-dashed border-[#D8CEBF] max-w-lg mx-auto animate-fade-in-up">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#FAF7F2] flex items-center justify-center text-[#8E8277]">
            <Heart className="w-8 h-8 stroke-1" />
          </div>
          <h3 className="text-lg font-bold text-[#241B18] mb-1.5">
            هنوز عطری به علاقه‌مندی‌ها اضافه نکرده‌اید
          </h3>
          <p className="text-xs sm:text-sm text-[#8E8277] mb-6 max-w-xs mx-auto leading-relaxed">
            با کلیک روی آیکون قلب روی هر عطر، می‌توانید آن را به این لیست شخصی اضافه کنید.
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#241B18] text-[#FAF7F2] text-xs sm:text-sm font-semibold hover:bg-[#3A2E2A] transition-colors cursor-pointer"
          >
            <span>مشاهده فروشگاه و عطرها</span>
            <ArrowLeft className="w-4 h-4 text-[#B38E5D]" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {favoriteProducts.map((p, idx) => (
            <div
              key={p.id}
              className="animate-fade-in-up h-full flex flex-col"
              style={{ animationDelay: `${(idx % 6) * 50}ms` }}
            >
              <ProductCard
                product={p}
                isFavorite={true}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onClick={onSelectProduct}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
