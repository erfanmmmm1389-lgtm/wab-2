import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Award, Compass, Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';
import storyImg from '../assets/images/brand_craftsmanship_story_1790963627911.jpg';
import heroImg from '../assets/images/hero_perfume_editorial_1790963579266.jpg';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-12 sm:space-y-16 text-right max-w-5xl mx-auto">
      <Breadcrumb
        items={[
          { label: 'خانه', onClick: () => onNavigate('home') },
          { label: 'داستان و فلسفه نُوا' },
        ]}
      />

      {/* Hero Headline */}
      <section className="text-center space-y-4 max-w-3xl mx-auto animate-fade-in-up">
        <span className="font-editorial text-sm tracking-widest text-[#B38E5D] uppercase">
          L’ART DE LA PARFUMERIE PERSANE
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#241B18] tracking-tight leading-tight">
          روایت آفرینش روایحی که در یادها جاودانه می‌شوند
        </h1>
        <p className="text-sm sm:text-base text-[#6E6259] leading-relaxed">
          نُـوا (NOVA) برآمده از این باور است که هر انسان، کاراکتر بویایی منحصربه‌فردی دارد؛ رایحه‌ای که پیش از حضور او وارد فضا می‌شود و ساعت‌ها پس از رفتنش در خاطر اطرافیان نجوا می‌کند.
        </p>
      </section>

      {/* Hero Image */}
      <div className="aspect-[16/8] rounded-3xl overflow-hidden border border-[#E8E1D5] shadow-xs animate-fade-in-up">
        <img
          src={storyImg}
          alt="کارگاه عطرسازی و عصاره‌های ناب نُوا"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Editorial Chapter 1 */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#FFFFFF] p-8 sm:p-12 rounded-3xl border border-[#E8E1D5] animate-fade-in-up">
        <div className="md:col-span-7 space-y-4">
          <span className="text-xs font-semibold text-[#B38E5D]">فصل نخست · اصالت ریشه‌ها</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#241B18]">
            از مزارع زعفران قائنات تا لابراتوارهای گراس فرانسه
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6259] leading-relaxed">
            فلات ایران در طول قرن‌ها، گنجینه غنی‌ترین مواد اولیه دنیای رایحه بوده است. ما در نُوا مرغوب‌ترین زعفران‌های برداشت‌شده در سپیده‌دم قائنات، گلاب تقطیر سنتی قمصر و گیاهان خودروی رشته‌کوه‌های زاگرس را دست‌چین کرده و به دست استادان عطرساز در شهر گراس فرانسه سپردیم.
          </p>
          <p className="text-xs sm:text-sm text-[#6E6259] leading-relaxed">
            نتیجه این پیوند شگفت‌انگیز، خلق عطرهایی است که اصالت شرقی و عمق عرفانی ایران با استانداردهای سخت‌گیرانه هنر عطرسازی اروپا (Haute Parfumerie) هم‌نشین شده‌اند.
          </p>
        </div>
        <div className="md:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden border border-[#E8E1D5]">
          <img
            src={heroImg}
            alt="بطری شیشه‌ای نُوا"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Core Principles */}
      <section className="space-y-8">
        <div className="text-center animate-fade-in-up">
          <h3 className="text-xl sm:text-2xl font-bold text-[#241B18]">ارکان چهارگانه هویت نُوا</h3>
          <p className="text-xs sm:text-sm text-[#8E8277] mt-1">تعهدی که در قطره‌قطره عطرهای ما جاری است</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#F3ECE2] flex items-center justify-center text-[#B38E5D]">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-[#241B18]">خلوص عصاره‌ها</h4>
            <p className="text-xs text-[#6E6259] leading-relaxed">
              استفاده حداکثری از روغن‌های طبیعی بدون مواد سنتتیک آلرژی‌زا و رعایت فرمولاسیون دوست‌دار محیط زیست.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#F3ECE2] flex items-center justify-center text-[#B38E5D]">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-[#241B18]">غلظت واقعی اکستریت</h4>
            <p className="text-xs text-[#6E6259] leading-relaxed">
              تراکم بالای ۲۵ الی ۳۰ درصد اسانس خالص در محصولات آتلیه که ماندگاری بی‌رقیب تا بیش از ۱۶ ساعت را تضمین می‌کند.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#F3ECE2] flex items-center justify-center text-[#B38E5D]">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-[#241B18]">مشاوره بویایی فردی</h4>
            <p className="text-xs text-[#6E6259] leading-relaxed">
              ما باور نداریم یک عطر برای همگان مناسب است. تیم متخصص نُوا شما را تا کشف امضای شخصی بویایی‌تان همراهی می‌کند.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#F3ECE2] flex items-center justify-center text-[#B38E5D]">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-[#241B18]">تجربه خرید اطمینان‌بخش</h4>
            <p className="text-xs text-[#6E6259] leading-relaxed">
              ارسال سمپل رایگان همراه با هر خرید، امکان تعویض و بازگشت کامل وجه تا ۷ روز در صورت عدم رضایت از رایحه.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="bg-[#241B18] text-[#FAF7F2] rounded-3xl p-8 sm:p-12 text-center space-y-5 border border-[#3A2E2A]">
        <h3 className="text-2xl sm:text-3xl font-bold">آماده‌اید رایحه امضای خود را انتخاب کنید؟</h3>
        <p className="text-xs sm:text-sm text-[#A89D91] max-w-lg mx-auto leading-relaxed">
          کلکسیون ۱۶ عطر دست‌ساز نُوا را در فروشگاه کاوش کنید یا از ابزار هوشمند تست بویایی کمک بگیرید.
        </p>
        <button
          onClick={() => onNavigate('shop')}
          className="px-8 py-3.5 bg-[#B38E5D] hover:bg-[#9E7B4C] text-[#FAF7F2] font-semibold text-sm rounded-xl transition-colors cursor-pointer"
        >
          ورود به کلکسیون عطرها
        </button>
      </section>
    </div>
  );
};
