import React, { useState, useMemo, useEffect } from 'react';
import { Product, FilterState } from '../types';
import { ProductGrid } from '../components/ProductGrid';
import { FilterDrawer } from '../components/FilterDrawer';
import { SortMenu } from '../components/SortMenu';
import { Breadcrumb } from '../components/Breadcrumb';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface ShopProps {
  products: Product[];
  favoriteIds: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onSelectProduct: (slug: string) => void;
  onNavigate: (page: string) => void;
  initialFilters?: Partial<FilterState>;
}

const DEFAULT_FILTERS: FilterState = {
  search: '',
  category: '',
  gender: '',
  brand: '',
  fragranceFamily: '',
  season: '',
  volume: '',
  priceRange: [0, 15000000],
  inStockOnly: false,
  discountOnly: false,
  sortBy: 'bestselling',
};

export const Shop: React.FC<ShopProps> = ({
  products,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onNavigate,
  initialFilters,
}) => {
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    ...initialFilters,
  });
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Update filters if initialFilters changes
  useEffect(() => {
    if (initialFilters) {
      setFilters((prev) => ({
        ...prev,
        ...initialFilters,
      }));
    }
  }, [initialFilters]);

  const handleUpdateFilters = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  // Filter & sort logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search term
        if (filters.search.trim()) {
          const q = filters.search.toLowerCase().trim();
          const match =
            p.persianName.toLowerCase().includes(q) ||
            p.englishName.toLowerCase().includes(q) ||
            p.brandPersian.toLowerCase().includes(q) ||
            p.fragranceFamilyPersian.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q)) ||
            p.topNotes.some((n) => n.toLowerCase().includes(q)) ||
            p.middleNotes.some((n) => n.toLowerCase().includes(q)) ||
            p.baseNotes.some((n) => n.toLowerCase().includes(q));
          if (!match) return false;
        }

        // Gender
        if (filters.gender && p.gender !== filters.gender) {
          return false;
        }

        // Fragrance family
        if (filters.fragranceFamily && p.fragranceFamily !== filters.fragranceFamily) {
          return false;
        }

        // Season
        if (filters.season && !p.season.includes(filters.season as any) && !p.season.includes('چهار فصل')) {
          return false;
        }

        // Volume
        if (filters.volume) {
          const volNum = parseInt(filters.volume, 10);
          if (!p.availableVolumes.includes(volNum)) return false;
        }

        // Price range
        if (p.price > filters.priceRange[1]) {
          return false;
        }

        // Discount only
        if (filters.discountOnly && (!p.discount || p.discount <= 0)) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'newest') return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
        if (filters.sortBy === 'bestselling') return (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0);
        if (filters.sortBy === 'popular') return b.rating - a.rating;
        if (filters.sortBy === 'price-asc') return a.price - b.price;
        if (filters.sortBy === 'price-desc') return b.price - a.price;
        if (filters.sortBy === 'discount') return (b.discount || 0) - (a.discount || 0);
        return 0;
      });
  }, [products, filters]);

  // Count active filters (for badge)
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.gender) count++;
    if (filters.fragranceFamily) count++;
    if (filters.season) count++;
    if (filters.volume) count++;
    if (filters.priceRange[1] < 15000000) count++;
    if (filters.discountOnly) count++;
    return count;
  }, [filters]);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'خانه', onClick: () => onNavigate('home') },
          { label: 'فروشگاه عطر و ادکلن نُوا' },
        ]}
      />

      {/* Header Banner */}
      <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 sm:p-8 text-right flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in-up">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241B18] tracking-tight">
            فروشگاه
          </h1>
          <p className="text-xs sm:text-sm text-[#8E8277] mt-1 font-editorial italic">
            «رایحه‌ای که با شما می‌ماند.»
          </p>
        </div>

        {/* Search input in shop */}
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleUpdateFilters({ search: e.target.value })}
            placeholder="جستجو در عطرها..."
            className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl pr-9 pl-8 py-2 text-xs text-[#241B18] placeholder-[#8E8277] focus:outline-hidden focus:border-[#B38E5D]"
          />
          <Search className="w-4 h-4 text-[#8E8277] absolute right-3 top-2.5" />
          {filters.search && (
            <button
              onClick={() => handleUpdateFilters({ search: '' })}
              className="absolute left-2.5 top-2.5 text-[#8E8277] hover:text-[#241B18] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Controls Bar: Sort, Filter Trigger (Mobile), and Product Count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FFFFFF] border border-[#E8E1D5] p-3 rounded-xl animate-fade-in-up">
        {/* Left: Mobile Filter button + Product Count */}
        <div className="flex items-center justify-between sm:justify-start gap-3">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#241B18] text-[#FAF7F2] text-xs font-semibold cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#B38E5D]" />
            <span>فیلترها</span>
            {activeFiltersCount > 0 && (
              <span className="w-4 h-4 bg-[#B38E5D] text-[#FAF7F2] rounded-full text-[10px] flex items-center justify-center">
                {toPersianDigits(activeFiltersCount)}
              </span>
            )}
          </button>

          <span className="text-xs text-[#6E6259]">
            نمایش <strong className="text-[#241B18] tabular-nums">{toPersianDigits(filteredProducts.length)}</strong> عطر فاخر
          </span>
        </div>

        {/* Right: Sorting bar */}
        <SortMenu
          sortBy={filters.sortBy}
          onChange={(newSort) => handleUpdateFilters({ sortBy: newSort })}
          productCount={filteredProducts.length}
        />
      </div>

      {/* Main Content Layout (Desktop: Sidebar + Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        {/* Desktop Sidebar Filters */}
        <div className="hidden md:block md:col-span-1">
          <FilterDrawer
            isOpen={false}
            onClose={() => {}}
            filters={filters}
            onUpdateFilters={handleUpdateFilters}
            onResetFilters={handleResetFilters}
            totalProductsCount={products.length}
            filteredCount={filteredProducts.length}
            isMobileDrawer={false}
          />
        </div>

        {/* Mobile Filters Bottom Drawer */}
        <FilterDrawer
          isOpen={isMobileFilterOpen}
          onClose={() => setIsMobileFilterOpen(false)}
          filters={filters}
          onUpdateFilters={handleUpdateFilters}
          onResetFilters={handleResetFilters}
          totalProductsCount={products.length}
          filteredCount={filteredProducts.length}
          isMobileDrawer={true}
        />

        {/* Products Grid */}
        <div className="md:col-span-3">
          <ProductGrid
            products={filteredProducts}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
            onAddToCart={onAddToCart}
            onSelectProduct={onSelectProduct}
            emptyTitle="عطری مطابق فیلترهای انتخابی پیدا نشد"
            emptyDescription="توصیه می‌کنیم بازه قیمت یا دسته‌بندی را تغییر دهید تا نتایج بیشتری مشاهده شوند."
            onResetFilters={handleResetFilters}
          />
        </div>
      </div>
    </div>
  );
};
