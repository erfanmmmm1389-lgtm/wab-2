import React from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onClick: (slug: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onClick,
}) => {
  return (
    <article
      onClick={() => onClick(product.slug)}
      className="group relative bg-[#FFFFFF] rounded-xl border border-[#E8E1D5] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer text-right animate-fade-in-up"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] sm:aspect-square bg-[#F7F4EF] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.persianName}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Favorite Button */}
        <button
          onClick={(e) => onToggleFavorite(product.id, e)}
          aria-label={isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FAF7F2]/90 backdrop-blur-sm flex items-center justify-center text-[#241B18] hover:bg-[#FAF7F2] transition-colors shadow-xs z-10 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-colors ${
              isFavorite ? 'fill-[#B38E5D] text-[#B38E5D]' : 'text-[#6E6259]'
            }`}
          />
        </button>

        {/* Discount or Special Tag */}
        {product.discount && product.discount > 0 && (
          <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#241B18] text-[#FAF7F2] text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded-sm tracking-wide">
            {toPersianDigits(product.discount)}٪ تخفیف
          </div>
        )}

        {/* Quick Add overlay button (Desktop hover, visible on mobile tap) */}
        <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex justify-center">
          <button
            onClick={(e) => onAddToCart(product, e)}
            className="w-full bg-[#241B18]/95 hover:bg-[#241B18] text-[#FAF7F2] text-xs font-medium py-2 px-3 rounded-md shadow-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#B38E5D]" />
            <span>افزودن به سبد</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-grow justify-between gap-3">
        <div>
          {/* Brand & Volume metadata */}
          <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#8E8277] mb-1">
            <span className="font-medium tracking-wide">{product.brandPersian}</span>
            <span>{toPersianDigits(product.volume)} میل</span>
          </div>

          {/* Persian Product Name */}
          <h3 className="font-semibold text-sm sm:text-base text-[#241B18] line-clamp-1 group-hover:text-[#B38E5D] transition-colors">
            {product.persianName}
          </h3>

          {/* English Name */}
          <p className="font-editorial text-xs text-[#8E8277] mt-0.5 line-clamp-1 italic tracking-wide">
            {product.englishName}
          </p>

          {/* Rating & Family */}
          <div className="flex items-center gap-2 mt-2 text-xs text-[#6E6259]">
            <div className="flex items-center gap-1 text-[#B38E5D]">
              <Star className="w-3.5 h-3.5 fill-[#B38E5D]" />
              <span className="font-medium tabular-nums">{toPersianDigits(product.rating)}</span>
            </div>
            <span className="text-[#D8CEBF]">·</span>
            <span className="text-[11px] text-[#8E8277] truncate">{product.fragranceFamilyPersian}</span>
          </div>
        </div>

        {/* Price & Action row */}
        <div className="pt-2 border-t border-[#F0ECE4] flex items-center justify-between gap-2">
          <div className="flex flex-col">
            {product.oldPrice && (
              <span className="text-[11px] text-[#8E8277] line-through tabular-nums">
                {formatPrice(product.oldPrice)}
              </span>
            )}
            <span className="font-semibold text-sm sm:text-base text-[#241B18] tabular-nums">
              {formatPrice(product.price)}
            </span>
          </div>

          {/* Mobile direct Add button */}
          <button
            onClick={(e) => onAddToCart(product, e)}
            className="sm:hidden p-2 rounded-lg bg-[#FAF7F2] text-[#241B18] hover:bg-[#F3ECE2] border border-[#E8E1D5] cursor-pointer"
            aria-label="افزودن به سبد خرید"
          >
            <ShoppingBag className="w-4 h-4 text-[#B38E5D]" />
          </button>
        </div>
      </div>
    </article>
  );
};
