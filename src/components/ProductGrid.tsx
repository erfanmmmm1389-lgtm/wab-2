import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Sparkles } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  favoriteIds: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onSelectProduct: (slug: string) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  onResetFilters?: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  emptyTitle = 'هیچ عطری یافت نشد',
  emptyDescription = 'می‌توانید فیلترها را تغییر داده یا جستجوی جدیدی انجام دهید.',
  onResetFilters,
}) => {
  if (products.length === 0) {
    return (
      <div className="py-16 px-4 text-center bg-[#FAF7F2] rounded-2xl border border-dashed border-[#D8CEBF] max-w-lg mx-auto my-8">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#F3ECE2] flex items-center justify-center text-[#B38E5D]">
          <Sparkles className="w-6 h-6" />
        </div>
        <h3 className="text-base font-semibold text-[#241B18] mb-1">{emptyTitle}</h3>
        <p className="text-xs sm:text-sm text-[#8E8277] mb-5">{emptyDescription}</p>
        {onResetFilters && (
          <button
            onClick={onResetFilters}
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-[#FAF7F2] bg-[#241B18] hover:bg-[#352925] rounded-lg transition-colors cursor-pointer"
          >
            پاک کردن تمام فیلترها
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
      {products.map((product, idx) => (
        <div
          key={product.id}
          className="animate-fade-in-up h-full flex flex-col"
          style={{ animationDelay: `${(idx % 6) * 50}ms` }}
        >
          <ProductCard
            product={product}
            isFavorite={favoriteIds.includes(product.id)}
            onToggleFavorite={onToggleFavorite}
            onAddToCart={onAddToCart}
            onClick={onSelectProduct}
          />
        </div>
      ))}
    </div>
  );
};
