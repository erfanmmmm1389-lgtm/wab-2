import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Phone, Mail, MapPin, Clock, Send, ChevronDown, CheckCircle2 } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface ContactProps {
  onNavigate: (page: string) => void;
}

const FAQS = [
  {
    q: 'چگونه می‌توانم از اصالت عطر خریداری شده مطمئن شوم؟',
    a: 'تمام عطرهای نُوا دارای بارکد اختصاصی، شماره بچ‌کد حک شده با لیزر در زیر شیشه و جعبه هاردباکس با پلمپ هولوگرام دار هستند. علاوه بر این، اصالت تمامی فرمولاسیون‌ها با ضمانت بازگشت وجه بی‌قیدوشرط پشتیبانی می‌شود.',
  },
  {
    q: 'آیا امکان تست عطر قبل از باز کردن بسته‌بندی اصلی وجود دارد؟',
    a: 'بله؛ همراه با هر شیشه عطر سفارش داده شده، یک سمپل ۲ میلی‌لیتری همان رایحه به صورت رایگان ارسال می‌شود. شما می‌توانید ابتدا سمپل را روی پوست خود تست کنید و در صورت تمایل، شیشه پلمپ شده را عودت دهید.',
  },
  {
    q: 'مدت زمان ارسال سفارش‌ها در تهران و سایر شهرستان‌ها چقدر است؟',
    a: 'سفارش‌های تهران در صورت ثبت تا ساعت ۱۴، در همان روز یا روز بعد با پیک اختصاصی نُوا تحویل می‌گردند. برای سایر استان‌ها ارسال از طریق پست پیشتاز بیمه‌دار ظرف ۲ الی ۳ روز کاری انجام می‌پذیرد.',
  },
  {
    q: 'تفاوت غلظت «اکستریت د پرفیوم» با «ادو پرفیوم» چیست؟',
    a: 'اکستریت د پرفیوم (Extrait de Parfum) بالاترین غلظت روغن‌های خالص عطری (بین ۲۵ تا ۳۵ درصد) را دارد که موجب ماندگاری و عمق بویایی فراتر از ۱۶ ساعت می‌شود، در حالی که ادو پرفیوم غلظتی حدود ۱۵ تا ۲۰ درصد با پخش بوی تندتر اولیه دارد.',
  },
];

export const Contact: React.FC<ContactProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', subject: '', message: '' });
  const [isSent, setIsSent] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) return;
    setIsSent(true);
  };

  return (
    <div className="space-y-12 sm:space-y-16 text-right max-w-5xl mx-auto">
      <Breadcrumb
        items={[
          { label: 'خانه', onClick: () => onNavigate('home') },
          { label: 'تماس با پشتیبانی و شو‌روم نُوا' },
        ]}
      />

      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto animate-fade-in-up">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#241B18] tracking-tight">
          تماس با آتلیه نُـوا
        </h1>
        <p className="text-xs sm:text-sm text-[#6E6259] leading-relaxed">
          کارشناسان و مشاوران بویایی نُوا آماده همراهی شما در انتخاب مناسب‌ترین رایحه و پاسخگویی به پرسش‌ها هستند.
        </p>
      </div>

      {/* Showroom & Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 text-right space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#F3ECE2] text-[#B38E5D] flex items-center justify-center mb-3">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-[#241B18]">شو‌روم مرکزی تهران</h3>
          <p className="text-xs text-[#6E6259] leading-relaxed">
            تهران، الهیه، خیابان فرشته (شهید فیاضی)، مرکز خرید سام سنتر، طبقه اول، گالری عطر نُوا
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 text-right space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#F3ECE2] text-[#B38E5D] flex items-center justify-center mb-3">
            <Phone className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-[#241B18]">شماره تماس و مشاوره</h3>
          <p className="text-xs text-[#6E6259] leading-relaxed">
            تلفن مرکزی: <span className="tabular-nums font-semibold text-[#241B18]">{toPersianDigits('021-22003344')}</span>
            <br />
            مشاوره واتس‌اپ: <span className="tabular-nums font-semibold text-[#241B18]">{toPersianDigits('09120004455')}</span>
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 text-right space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#F3ECE2] text-[#B38E5D] flex items-center justify-center mb-3">
            <Clock className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-[#241B18]">ساعات پذیرایی حضوری</h3>
          <p className="text-xs text-[#6E6259] leading-relaxed">
            شنبه تا پنجشنبه: ۱۰:۰۰ الی ۲۱:۳۰
            <br />
            جمعه‌ها و ایام تعطیل: ۱۶:۰۰ الی ۲۱:۳۰
          </p>
        </div>
      </div>

      {/* Contact Form & Showroom Atmosphere */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8E1D5] rounded-3xl p-6 sm:p-8 space-y-5">
          <div>
            <h3 className="text-lg font-bold text-[#241B18]">ارسال پیام به مشاوران بویایی</h3>
            <p className="text-xs text-[#8E8277] mt-1">
              پرسش خود را مطرح کنید، همکاران ما در کمتر از چند ساعت با شما تماس خواهند گرفت.
            </p>
          </div>

          {isSent ? (
            <div className="p-8 text-center bg-[#386B52]/10 rounded-2xl border border-[#386B52]/20 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#386B52] mx-auto" />
              <h4 className="text-base font-bold text-[#241B18]">پیام شما با موفقیت ارسال شد</h4>
              <p className="text-xs text-[#6E6259] max-w-sm mx-auto leading-relaxed">
                سپاس از ارتباط شما. کارشناسان نُوا به زودی از طریق شماره تماس ارسالی با شما گفتگو خواهند کرد.
              </p>
              <button
                onClick={() => {
                  setIsSent(false);
                  setFormData({ name: '', phone: '', subject: '', message: '' });
                }}
                className="mt-3 text-xs text-[#B38E5D] font-semibold hover:underline cursor-pointer"
              >
                ارسال پیام دیگر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">
                    نام و نام خانوادگی *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="مثال: آرش سلیمی"
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl px-4 py-2.5 text-xs text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">
                    شماره موبایل *
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="09123456789"
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl px-4 py-2.5 text-xs text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">
                  موضوع پیام
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="مشاوره خرید، سفارش سازمانی، پیگیری مرسوله..."
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl px-4 py-2.5 text-xs text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">
                  متن پیام شما *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="لطفاً پیام خود را با جزئیات بنویسید..."
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl p-3 text-xs text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#241B18] hover:bg-[#3A2E2A] text-[#FAF7F2] font-semibold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
              >
                <span>ارسال پیام به نُوا</span>
                <Send className="w-4 h-4 text-[#B38E5D]" />
              </button>
            </form>
          )}
        </div>

        {/* Brand Direct Info & Social */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-3xl p-6 sm:p-8 space-y-4">
            <h4 className="font-bold text-base text-[#241B18]">خدمات اختصاصی مشتریان VIP</h4>
            <p className="text-xs text-[#6E6259] leading-relaxed">
              برای سفارش‌های سازمانی، هدیه‌های نوروزی شرکتی و ساخت فرمولاسیون‌های اختصاصی با حک لیزری نام شما بر روی بدنه فلزی عطر، با واحد تشریفات نُوا در ارتباط باشید.
            </p>
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#E8E1D5] text-xs text-[#241B18] space-y-1.5">
              <p className="font-semibold">پست الکترونیک رسمی:</p>
              <p className="font-mono text-xs text-[#6E6259] ltr-text text-left">concierge@nova-parfums.ir</p>
            </div>
          </div>

          <div className="bg-[#F3ECE2] border border-[#E8E1D5] rounded-3xl p-6 sm:p-8 space-y-3">
            <h4 className="font-bold text-sm text-[#241B18]">شبکه‌های اجتماعی نُوا</h4>
            <p className="text-xs text-[#6E6259]">
              عکس‌های استودیویی، ویدیوهای فرآیند تقطیر و نقد نت‌های عطری را در صفحه رسمی ما دنبال کنید.
            </p>
            <div className="flex gap-2 pt-1">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                className="px-3.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E8E1D5] text-xs font-semibold text-[#241B18] hover:border-[#B38E5D]"
              >
                اینستاگرام (@nova.parfumerie)
              </a>
              <a
                href="#telegram"
                onClick={(e) => e.preventDefault()}
                className="px-3.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E8E1D5] text-xs font-semibold text-[#241B18] hover:border-[#B38E5D]"
              >
                کانال تلگرام
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="animate-fade-in-up">
          <h3 className="text-xl font-bold text-[#241B18]">پرسش‌های متداول شما</h3>
          <p className="text-xs text-[#8E8277] mt-1">پاسخ سریع به متداول‌ترین سوالات درباره خرید و اصالت عطر</p>
        </div>

        <div className="space-y-3 divide-y divide-[#F0ECE4]">
          {FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={index} className="pt-3 first:pt-0">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-right py-2 text-sm font-semibold text-[#241B18] hover:text-[#B38E5D] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8E8277] transition-transform shrink-0 ${
                      isOpen ? 'rotate-180 text-[#B38E5D]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="text-xs sm:text-sm text-[#6E6259] leading-relaxed pt-1 pb-3 pr-2 border-r-2 border-[#B38E5D]">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
