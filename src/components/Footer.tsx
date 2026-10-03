import React from 'react';
import { Send, Phone, MapPin, Clock, ShieldCheck, Truck, RefreshCw, Award } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface FooterProps {
  onNavigate: (page: string, params?: Record<string, string>) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#241B18] text-[#FAF7F2] pt-14 pb-20 md:pb-12 border-t border-[#3A2E2A]">
      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[#3A2E2A]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#352925] flex items-center justify-center text-[#B38E5D] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#FAF7F2]">ضمانت اصالت ۱۰۰٪</h4>
              <p className="text-xs text-[#8E8277] mt-0.5">تمامی عطرها با بارکد اصلی</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#352925] flex items-center justify-center text-[#B38E5D] shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#FAF7F2]">ارسال ویژه و ایمن</h4>
              <p className="text-xs text-[#8E8277] mt-0.5">بسته‌بندی ضربه‌گیر لوکس</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#352925] flex items-center justify-center text-[#B38E5D] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#FAF7F2]">سمپل هدیه نُوا</h4>
              <p className="text-xs text-[#8E8277] mt-0.5">همراه با هر سفارش شما</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#352925] flex items-center justify-center text-[#B38E5D] shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#FAF7F2]">مشاوره بویایی</h4>
              <p className="text-xs text-[#8E8277] mt-0.5">پاسخگویی کارشناسان عطر</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-baseline gap-2.5">
              <span className="font-editorial text-2xl font-bold tracking-wider text-[#FAF7F2]">
                NOVA
              </span>
              <span className="text-[#8E8277] text-xs font-light">|</span>
              <span className="text-xl font-medium text-[#FAF7F2]">نُـوا</span>
            </div>
            <p className="text-sm text-[#A89D91] leading-relaxed max-w-md">
              نُوا خانه‌ای برای کشف روایح ناب و دست‌چین شده از برترین کارگاه‌های عطرسازی جهان و عصاره‌های اصیل ایرانی است. ما باور داریم عطر، زیباترین و ماندگارترین اثر حضور شماست.
            </p>
            <div className="flex items-center gap-4 text-xs text-[#8E8277] pt-2">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B38E5D]" />
                تهران، الهیه، بلوار فرشته
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#B38E5D]" />
                {toPersianDigits('021-22003344')}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-sm font-semibold text-[#FAF7F2] mb-4">دسترسی سریع</h5>
            <ul className="space-y-2.5 text-sm text-[#A89D91]">
              <li>
                <button
                  onClick={() => onNavigate('shop')}
                  className="hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  همه محصولات
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('categories')}
                  className="hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  دسته‌بندی رایحه‌ها
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop', { filter: 'bestSeller' })}
                  className="hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  پرفروش‌ترین عطرها
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  درباره برند نُوا
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  تماس با پشتیبانی
                </button>
              </li>
            </ul>
          </div>

          {/* Fragrance Categories */}
          <div>
            <h5 className="text-sm font-semibold text-[#FAF7F2] mb-4">خانواده بویایی</h5>
            <ul className="space-y-2.5 text-sm text-[#A89D91]">
              <li>
                <button
                  onClick={() => onNavigate('shop', { family: 'woody' })}
                  className="hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  عطرهای چوبی و سدر
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop', { family: 'oriental' })}
                  className="hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  عطرهای شرقی و کهربایی
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop', { family: 'floral' })}
                  className="hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  عطرهای گلی و مخملی
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop', { family: 'fresh' })}
                  className="hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  عطرهای خنک و مرکباتی
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop', { family: 'gourmand' })}
                  className="hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  عطرهای شیرین و وانیلی
                </button>
              </li>
            </ul>
          </div>

          {/* Social and Newsletter info */}
          <div>
            <h5 className="text-sm font-semibold text-[#FAF7F2] mb-4">ساعت کاری شو‌روم</h5>
            <p className="text-xs text-[#A89D91] leading-relaxed mb-3">
              شنبه تا پنجشنبه: ۱۰ صبح تا ۹ شب
              <br />
              جمعه‌ها و ایام تعطیل: ۴ عصر تا ۹ شب
            </p>
            <div className="pt-2 text-xs text-[#8E8277]">
              <span>اینستاگرام: </span>
              <span className="font-mono text-[#FAF7F2] ltr-text inline-block">@nova.parfumerie</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-[#3A2E2A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E8277]">
        <p>© {toPersianDigits(1404)} تمامی حقوق برای برند عطر و ادکلن نُوا (NOVA) محفوظ است.</p>
        <p className="font-editorial text-sm tracking-wide text-[#A89D91]">
          EAU DE PARFUM · HAUTE PARFUMERIE · TEHRAN
        </p>
      </div>
    </footer>
  );
};
