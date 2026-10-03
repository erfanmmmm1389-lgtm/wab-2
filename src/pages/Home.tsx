import React from 'react';
import { Product, CategoryItem } from '../types';
import { ProductCard } from '../components/ProductCard';
import { SectionHeader } from '../components/SectionHeader';
import { FragranceFinder } from '../components/FragranceFinder';
import { ReviewCard } from '../components/ReviewCard';
import { Newsletter } from '../components/Newsletter';
import { REVIEWS } from '../data/reviews';
import { CATEGORIES } from '../data/categories';
import { ArrowLeft, Sparkles, Award, ShieldCheck, Flame, Compass } from 'lucide-react';

import heroImg from '../assets/images/hero_perfume_editorial_1790963579266.jpg';
import brandStoryImg from '../assets/images/brand_craftsmanship_story_1790963627911.jpg';
import noirImg from '../assets/images/perfume_noir_leather_1790963603326.jpg';

interface HomeProps {
  products: Product[];
  favoriteIds: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onSelectProduct: (slug: string) => void;
  onNavigate: (page: string, params?: Record<string, string>) => void;
}

export const Home: React.FC<HomeProps> = ({
  products,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onNavigate,
}) => {
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);
  const featuredCollection = products.filter((p) => p.featured).slice(0, 4);

  // 6 Featured categories for Home page
  const homeCategories = CATEGORIES.slice(0, 6);

  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-24">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#F4EFEB] border border-[#E8E1D5] animate-fade-in-up">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-14 order-2 lg:order-1 text-right space-y-4 sm:space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#E8E1D5] text-xs font-medium text-[#8E8277]">
              <Sparkles className="w-3.5 h-3.5 text-[#B38E5D]" />
              <span>کلکسیون انحصاری پاییز و زمستان نُوا</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#241B18] leading-[1.3] tracking-tight">
              «عطر، امضای شخصیت شماست.»
            </h1>

            <p className="text-sm sm:text-base text-[#6E6259] leading-relaxed max-w-lg">
              «انتخابی خاص برای لحظه‌هایی که قرار است ماندگار شوند.» ترکیبی بی‌بدیل از عصاره‌های گران‌بهای طبیعی، زعفران زرین قائنات و فرمولاسیون متمایز فرانسوی.
            </p>

            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => onNavigate('shop')}
                className="px-7 py-3.5 rounded-xl bg-[#241B18] hover:bg-[#3A2E2A] text-[#FAF7F2] text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <span>مشاهده محصولات</span>
                <ArrowLeft className="w-4 h-4 text-[#B38E5D]" />
              </button>

              <button
                onClick={() => onNavigate('categories')}
                className="px-6 py-3.5 rounded-xl bg-[#FAF7F2] hover:bg-[#FFFFFF] text-[#241B18] border border-[#E8E1D5] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#8E8277]" />
                <span>کشف رایحه‌ها</span>
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-6 border-t border-[#E8E1D5] grid grid-cols-3 gap-3 text-right">
              <div>
                <p className="font-bold text-base sm:text-lg text-[#241B18] tabular-nums">۱۰۰٪</p>
                <p className="text-[11px] text-[#8E8277]">اصالت روغن‌های طبیعی</p>
              </div>
              <div>
                <p className="font-bold text-base sm:text-lg text-[#241B18] tabular-nums">+۱۶ ساعت</p>
                <p className="text-[11px] text-[#8E8277]">ماندگاری تضمین شده</p>
              </div>
              <div>
                <p className="font-bold text-base sm:text-lg text-[#241B18] tabular-nums">ارسال رایگان</p>
                <p className="text-[11px] text-[#8E8277]">به سراسر ایران</p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-6 order-1 lg:order-2 h-72 sm:h-96 lg:h-full relative overflow-hidden bg-[#EAE2D7]">
            <img
              src={heroImg}
              alt="عطر لوکس نُوا"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241B18]/30 via-transparent to-transparent lg:hidden" />
          </div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section>
        <SectionHeader
          title="دسته‌بندی‌های برگزیده"
          subtitle="بر اساس جنسیت و سبک رایحه‌ای که به دنبال آن هستید انتخاب کنید"
          actionText="مشاهده همه دسته‌ها"
          onAction={() => onNavigate('categories')}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {homeCategories.map((cat, idx) => (
            <div
              key={cat.id}
              onClick={() => {
                if (cat.filterKey === 'gender') {
                  onNavigate('shop', { gender: cat.filterValue });
                } else {
                  onNavigate('shop', { family: cat.filterValue });
                }
              }}
              style={{ animationDelay: `${idx * 40}ms` }}
              className="group relative rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#E8E1D5] hover:border-[#B38E5D] transition-all duration-300 p-3 sm:p-4 text-center cursor-pointer flex flex-col items-center justify-between animate-fade-in-up"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-[#FAF7F2] mb-3 group-hover:scale-105 transition-transform">
                <img
                  src={cat.image}
                  alt={cat.persianTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-xs sm:text-sm text-[#241B18] group-hover:text-[#B38E5D] transition-colors">
                {cat.persianTitle}
              </h3>
              <p className="text-[10px] text-[#8E8277] mt-0.5 line-clamp-1">
                {cat.englishTitle}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Best Sellers */}
      <section>
        <SectionHeader
          title="پرفروش‌ترین عطرهای نُوا"
          subtitle="محبوب‌ترین انتخاب‌های همراهان نُوا با بیشترین میزان رضایت و ماندگاری"
          actionText="مشاهده تمام پرفروش‌ها"
          onAction={() => onNavigate('shop', { filter: 'bestSeller' })}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {bestSellers.map((product, idx) => (
            <div
              key={product.id}
              className="animate-fade-in-up h-full flex flex-col"
              style={{ animationDelay: `${idx * 50}ms` }}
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
      </section>

      {/* 4. Fragrance Finder Tool */}
      <FragranceFinder
        products={products}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        onAddToCart={onAddToCart}
        onSelectProduct={onSelectProduct}
        onGoToShopWithFilter={(fam) => onNavigate('shop', { family: fam })}
      />

      {/* 5. Promotional Campaign Banner */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#241B18] text-[#FAF7F2] p-6 sm:p-10 lg:p-14 border border-[#3A2E2A] animate-fade-in-up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4 text-right animate-fade-in-up">
            <span className="font-editorial text-xs sm:text-sm tracking-widest text-[#B38E5D] uppercase">
              NOVA ATELIER · PRIVATE BATCH
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
              تجربه اصالت در حجم‌های سفارشی ۳۰، ۵۰ و ۱۰۰ میلی‌لیتر
            </h2>
            <p className="text-xs sm:text-sm text-[#A89D91] leading-relaxed max-w-xl">
              تمامی عطرهای نُوا در سه حجم کاربردی تولید می‌شوند تا بتوانید رایحه دلخواه خود را در سفر، محیط کار یا در ویترین شخصی خود همواره همراه داشته باشید. همراه با ضمانت تست و تعویض رایگان.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('shop')}
                className="px-6 py-3 bg-[#B38E5D] hover:bg-[#9E7B4C] text-[#FAF7F2] text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>سفارش با ارسال فوری</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('about')}
                className="px-5 py-3 border border-[#FAF7F2]/20 hover:border-[#FAF7F2]/40 text-[#FAF7F2] text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer"
              >
                درباره فرآیند تولید
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm aspect-[4/3] rounded-xl overflow-hidden border border-[#B38E5D]/30 shadow-2xl">
              <img
                src={noirImg}
                alt="عطر سفارشی نُوا"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. New Arrivals */}
      <section>
        <SectionHeader
          title="جدیدترین شاهکارهای عطری"
          subtitle="تازه‌ترین فرمولاسیون‌های عرضه شده از آتلیه نُوا برای فصول جدید"
          actionText="مشاهده تمام جدیدترین‌ها"
          onAction={() => onNavigate('shop', { filter: 'newArrival' })}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {newArrivals.map((product, idx) => (
            <div
              key={product.id}
              className="animate-fade-in-up h-full flex flex-col"
              style={{ animationDelay: `${idx * 50}ms` }}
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
      </section>

      {/* 7. Brand Story / Craftsmanship */}
      <section className="bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 border border-[#E8E1D5] animate-fade-in-up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 text-right animate-fade-in-up">
            <span className="text-xs font-semibold text-[#B38E5D] uppercase tracking-wider">
              فلسفه برند نُوا
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#241B18] tracking-tight">
              تلفیق میراث کهن عطرسازی ایرانی با ظرافت مدرن پاریسی
            </h2>
            <p className="text-xs sm:text-sm text-[#6E6259] leading-relaxed">
              ایران از دوران باستان خاستگاه نادرترین عصاره‌های گیاهی، گلاب ناب قمصر و زعفران اصیل بوده است. نُوا با هدف احیای این جایگاه بین‌المللی، مواد اولیه بومی را با تکنیک‌های پیشرفته تقطیر فرانسوی درهم آمیخته تا محصولاتی در تراز برترین عطرسازی‌های نیش جهان خلق نماید.
            </p>
            <p className="text-xs sm:text-sm text-[#6E6259] leading-relaxed">
              هر بطری با دقتی وسواس‌گونه صیقل می‌خورد و با دست بسته‌بندی می‌شود تا حس تجمل و احترام به سلیقه مخاطب در بالاترین درجه منتقل گردد.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#B38E5D] hover:text-[#9E7B4C] transition-colors cursor-pointer"
              >
                <span>خواندن داستان کامل نُوا</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E8E1D5] shadow-xs">
              <img
                src={brandStoryImg}
                alt="کارگاه عطرسازی و صنایع دستی نُوا"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Customer Reviews */}
      <section>
        <SectionHeader
          title="دیدگاه‌های همراهان نُوا"
          subtitle="تجربه بویایی مشتریان از رایحه، ماندگاری و بسته‌بندی فاخر نُوا"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      {/* 9. Newsletter */}
      <Newsletter />
    </div>
  );
};
