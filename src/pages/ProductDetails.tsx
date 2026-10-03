import React, { useState } from 'react';
import { Product } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { QuantitySelector } from '../components/QuantitySelector';
import { FragranceNotes } from '../components/FragranceNotes';
import { ProductCard } from '../components/ProductCard';
import { ReviewCard } from '../components/ReviewCard';
import { REVIEWS } from '../data/reviews';
import { formatPrice, toPersianDigits, calculateVolumePrice } from '../utils/formatPrice';
import {
  Heart,
  ShoppingBag,
  Star,
  ShieldCheck,
  Truck,
  Sparkles,
  CheckCircle2,
  Clock,
  Wind,
  Sun,
  Globe2,
  Layers,
} from 'lucide-react';

interface ProductDetailsProps {
  product: Product;
  allProducts: Product[];
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, volume: number, quantity: number) => void;
  onBuyNow: (product: Product, volume: number, quantity: number) => void;
  onSelectProduct: (slug: string) => void;
  onNavigate: (page: string, params?: Record<string, string>) => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  product,
  allProducts,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
  onNavigate,
}) => {
  const [selectedVolume, setSelectedVolume] = useState<number>(product.volume);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Dynamic price calculation based on selected volume
  const currentPrice = calculateVolumePrice(product.price, product.volume, selectedVolume);
  const currentOldPrice = product.oldPrice
    ? calculateVolumePrice(product.oldPrice, product.volume, selectedVolume)
    : undefined;

  // Related products from same family or gender
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && (p.fragranceFamily === product.fragranceFamily || p.gender === product.gender))
    .slice(0, 4);

  return (
    <div className="space-y-10 sm:space-y-16 pb-16 sm:pb-8 text-right">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'خانه', onClick: () => onNavigate('home') },
          { label: 'فروشگاه', onClick: () => onNavigate('shop') },
          {
            label: product.fragranceFamilyPersian,
            onClick: () => onNavigate('shop', { family: product.fragranceFamily }),
          },
          { label: product.persianName },
        ]}
      />

      {/* Main PDP Grid: Gallery (Left/Right based on RTL) + Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-3">
          {/* Main Large Image */}
          <div className="relative aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#E8E1D5] shadow-xs">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.persianName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />

            {/* Favorite toggle on image */}
            <button
              onClick={(e) => onToggleFavorite(product.id, e)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FAF7F2]/90 backdrop-blur-sm flex items-center justify-center text-[#241B18] hover:bg-[#FFFFFF] transition-colors shadow-xs z-10 cursor-pointer"
              aria-label="افزودن به علاقه‌مندی‌ها"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-[#B38E5D] text-[#B38E5D]' : 'text-[#6E6259]'
                }`}
              />
            </button>

            {/* Discount badge */}
            {product.discount && (
              <div className="absolute top-4 left-4 bg-[#241B18] text-[#FAF7F2] text-xs font-semibold px-2.5 py-1 rounded-sm">
                {toPersianDigits(product.discount)}٪ تخفیف ویژه
              </div>
            )}
          </div>

          {/* Thumbnails if multiple images */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-[#FFFFFF] shrink-0 ${
                    activeImageIndex === idx
                      ? 'border-[#B38E5D] ring-2 ring-[#B38E5D]/20'
                      : 'border-[#E8E1D5] hover:border-[#B38E5D]/50'
                  }`}
                >
                  <img
                    src={img}
                    alt={`نمای ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Trust points under gallery */}
          <div className="bg-[#FFFFFF] rounded-xl border border-[#E8E1D5] p-4 grid grid-cols-2 gap-3 text-xs text-[#6E6259]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B38E5D]" />
              <span>ضمانت اصالت و سلامت فیزیکی</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#B38E5D]" />
              <span>ارسال رایگان سراسر کشور</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#B38E5D]" />
              <span>به همراه سمپل ۲ میلی رایگان</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B38E5D]" />
              <span>امکان تست پیش از باز کردن پلمپ</span>
            </div>
          </div>
        </div>

        {/* Purchase Module & Product Info */}
        <div className="lg:col-span-6 space-y-6">
          {/* Header & Titles */}
          <div>
            <div className="flex items-center justify-between text-xs text-[#8E8277] mb-1.5">
              <span className="font-semibold text-[#B38E5D] uppercase tracking-wider">
                {product.brandPersian}
              </span>
              <span className="bg-[#F3ECE2] px-2 py-0.5 rounded text-[11px] text-[#6E6259]">
                {product.concentration}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241B18] tracking-tight">
              {product.persianName}
            </h1>

            <p className="font-editorial text-sm sm:text-base text-[#8E8277] mt-1 italic tracking-wide">
              {product.englishName}
            </p>

            {/* Rating & Review count */}
            <div className="flex items-center gap-2 mt-3 text-xs text-[#6E6259]">
              <div className="flex items-center gap-1 text-[#B38E5D]">
                <Star className="w-4 h-4 fill-[#B38E5D]" />
                <span className="font-bold tabular-nums text-sm text-[#241B18]">
                  {toPersianDigits(product.rating)}
                </span>
              </div>
              <span className="text-[#D8CEBF]">·</span>
              <span>
                بر اساس <strong className="tabular-nums">{toPersianDigits(product.reviewCount)}</strong> نظر ثبت شده
              </span>
              <span className="text-[#D8CEBF]">·</span>
              <span className="text-[#386B52] font-medium">موجود در انبار</span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="bg-[#FFFFFF] rounded-xl border border-[#E8E1D5] p-4 sm:p-5 flex items-center justify-between">
            <div>
              <span className="text-xs text-[#8E8277] block mb-1">قیمت برای حجم انتخابی:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-extrabold text-[#241B18] tabular-nums">
                  {formatPrice(currentPrice)}
                </span>
                {currentOldPrice && (
                  <span className="text-xs sm:text-sm text-[#8E8277] line-through tabular-nums">
                    {formatPrice(currentOldPrice)}
                  </span>
                )}
              </div>
            </div>

            {product.discount && (
              <span className="bg-[#386B52]/10 text-[#386B52] text-xs font-semibold px-2.5 py-1 rounded-md tabular-nums">
                سود شما: {formatPrice((currentOldPrice || 0) - currentPrice)}
              </span>
            )}
          </div>

          {/* Volume Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-semibold text-[#241B18]">انتخاب حجم عطر:</label>
              <span className="text-[#8E8277]">
                حجم برگزیده: {toPersianDigits(selectedVolume)} میلی‌لیتر
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {product.availableVolumes.map((vol) => {
                const isSelected = selectedVolume === vol;
                const volPrice = calculateVolumePrice(product.price, product.volume, vol);

                return (
                  <button
                    key={vol}
                    type="button"
                    onClick={() => setSelectedVolume(vol)}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#241B18] bg-[#241B18] text-[#FAF7F2] shadow-sm'
                        : 'border-[#E8E1D5] bg-[#FFFFFF] text-[#241B18] hover:border-[#B38E5D]'
                    }`}
                  >
                    <span className="block font-bold text-xs sm:text-sm">
                      {toPersianDigits(vol)} میل
                    </span>
                    <span
                      className={`block text-[10px] mt-1 tabular-nums ${
                        isSelected ? 'text-[#FAF7F2]/80' : 'text-[#8E8277]'
                      }`}
                    >
                      {formatPrice(volPrice)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#6E6259]">تعداد:</span>
                <QuantitySelector
                  quantity={quantity}
                  onIncrease={() => setQuantity((q) => Math.min(10, q + 1))}
                  onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                />
              </div>

              {/* Add to Cart button */}
              <button
                onClick={() => onAddToCart(product, selectedVolume, quantity)}
                className="flex-1 py-3 px-4 rounded-xl bg-[#241B18] hover:bg-[#3A2E2A] text-[#FAF7F2] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#B38E5D]" />
                <span>افزودن به سبد خرید</span>
              </button>
            </div>

            {/* Direct Buy Now button */}
            <button
              onClick={() => onBuyNow(product, selectedVolume, quantity)}
              className="w-full py-3 px-4 rounded-xl bg-[#B38E5D] hover:bg-[#9E7B4C] text-[#FAF7F2] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>خرید فوری و تسویه‌حساب</span>
            </button>
          </div>

          {/* Short Description */}
          <div className="pt-2 text-xs sm:text-sm text-[#6E6259] leading-relaxed border-t border-[#E8E1D5]">
            <p>{product.description}</p>
          </div>
        </div>
      </div>

      {/* Fragrance Specifications & Performance Matrix */}
      <section className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 sm:p-8 space-y-6 animate-fade-in-up">
        <div className="animate-fade-in-up">
          <h3 className="text-lg font-bold text-[#241B18]">مشخصات فنی و شناسنامه عطر</h3>
          <p className="text-xs text-[#8E8277] mt-0.5">اطلاعات بویایی و عملکردی ثبت شده در لابراتوار</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E1D5]">
            <div className="flex items-center gap-1.5 text-xs text-[#8E8277] mb-1">
              <Clock className="w-3.5 h-3.5 text-[#B38E5D]" />
              <span>ماندگاری</span>
            </div>
            <p className="font-semibold text-xs sm:text-sm text-[#241B18]">{product.longevity}</p>
          </div>

          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E1D5]">
            <div className="flex items-center gap-1.5 text-xs text-[#8E8277] mb-1">
              <Wind className="w-3.5 h-3.5 text-[#B38E5D]" />
              <span>پخش بو (Sillage)</span>
            </div>
            <p className="font-semibold text-xs sm:text-sm text-[#241B18]">{product.projection}</p>
          </div>

          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E1D5]">
            <div className="flex items-center gap-1.5 text-xs text-[#8E8277] mb-1">
              <Sun className="w-3.5 h-3.5 text-[#B38E5D]" />
              <span>زمان استفاده</span>
            </div>
            <p className="font-semibold text-xs sm:text-sm text-[#241B18]">{product.bestTime}</p>
          </div>

          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E1D5]">
            <div className="flex items-center gap-1.5 text-xs text-[#8E8277] mb-1">
              <Globe2 className="w-3.5 h-3.5 text-[#B38E5D]" />
              <span>کشور سازنده</span>
            </div>
            <p className="font-semibold text-xs sm:text-sm text-[#241B18] truncate">
              {product.originCountry}
            </p>
          </div>

          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E1D5]">
            <div className="flex items-center gap-1.5 text-xs text-[#8E8277] mb-1">
              <Layers className="w-3.5 h-3.5 text-[#B38E5D]" />
              <span>غلظت عصاره</span>
            </div>
            <p className="font-semibold text-xs sm:text-sm text-[#241B18]">
              {product.concentration}
            </p>
          </div>

          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E1D5]">
            <div className="flex items-center gap-1.5 text-xs text-[#8E8277] mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#B38E5D]" />
              <span>فصل مناسب</span>
            </div>
            <p className="font-semibold text-xs sm:text-sm text-[#241B18]">
              {product.season.join('، ')}
            </p>
          </div>
        </div>
      </section>

      {/* Fragrance Olfactory Notes Breakdown */}
      <FragranceNotes
        topNotes={product.topNotes}
        middleNotes={product.middleNotes}
        baseNotes={product.baseNotes}
      />

      {/* Customer Reviews for this perfume */}
      <section className="space-y-4">
        <div className="flex items-center justify-between animate-fade-in-up">
          <h3 className="text-lg font-bold text-[#241B18]">نظرات ثبت شده خریداران</h3>
          <span className="text-xs text-[#8E8277]">
            {toPersianDigits(product.reviewCount)} دیدگاه تایید شده
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REVIEWS.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-[#E8E1D5]">
          <h3 className="text-xl font-bold text-[#241B18] animate-fade-in-up">عطرهای مشابه و پیشنهادی</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {relatedProducts.map((rel, idx) => (
              <div
                key={rel.id}
                className="animate-fade-in-up h-full flex flex-col"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <ProductCard
                  product={rel}
                  isFavorite={false}
                  onToggleFavorite={onToggleFavorite}
                  onAddToCart={(p, e) => onAddToCart(p, p.volume, 1)}
                  onClick={onSelectProduct}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom Buy Bar (Within 15% mobile sticky cap) */}
      <div className="md:hidden fixed bottom-15 left-0 right-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E8E1D5] px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg">
        <div className="flex flex-col text-right">
          <span className="text-[11px] text-[#8E8277]">
            {product.persianName} ({toPersianDigits(selectedVolume)} میل)
          </span>
          <span className="font-bold text-sm text-[#241B18] tabular-nums">
            {formatPrice(currentPrice)}
          </span>
        </div>

        <button
          onClick={() => onAddToCart(product, selectedVolume, quantity)}
          className="bg-[#241B18] text-[#FAF7F2] text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-md"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-[#B38E5D]" />
          <span>افزودن به سبد</span>
        </button>
      </div>
    </div>
  );
};
