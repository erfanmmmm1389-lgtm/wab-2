import React, { useState } from 'react';
import { CartItem, OrderCustomerInfo } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';
import {
  CheckCircle2,
  Truck,
  ShieldCheck,
  CreditCard,
  Sparkles,
  ArrowLeft,
  PackageCheck,
  Phone,
  MapPin,
  Calendar,
} from 'lucide-react';

interface CheckoutProps {
  items: CartItem[];
  onOrderSuccess: () => void;
  onNavigate: (page: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ items, onOrderSuccess, onNavigate }) => {
  const [formData, setFormData] = useState<OrderCustomerInfo>({
    fullName: '',
    phoneNumber: '',
    province: 'تهران',
    city: 'تهران',
    address: '',
    postalCode: '',
    shippingMethod: 'express',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderTrackingCode, setOrderTrackingCode] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalAmount = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'لطفاً نام و نام خانوادگی را وارد کنید';
    if (!formData.phoneNumber.trim()) {
      errs.phoneNumber = 'شماره موبایل الزامی است';
    } else if (!/^09\d{9}$/.test(formData.phoneNumber.trim())) {
      errs.phoneNumber = 'شماره موبایل معتبر نیست (مثال: 09123456789)';
    }
    if (!formData.address.trim()) errs.address = 'نشانی دقیق پستی الزامی است';
    if (!formData.postalCode.trim() || formData.postalCode.length < 5) {
      errs.postalCode = 'کد پستی ۱۰ رقمی معتبر الزامی است';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Generate random realistic Persian tracking code
    const randomCode = 'NV-' + Math.floor(100000 + Math.random() * 900000);
    setOrderTrackingCode(randomCode);
    setIsSubmitted(true);
    onOrderSuccess();
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto py-8 sm:py-16 text-right space-y-6">
        <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-3xl p-6 sm:p-10 shadow-sm text-center space-y-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-[#386B52]/10 text-[#386B52] flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
          </div>

          <div>
            <span className="text-xs font-semibold text-[#B38E5D] uppercase tracking-wider block mb-1">
              ثبت موفق سفارش در نُوا
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#241B18]">
              سفارش شما با موفقیت ثبت شد
            </h2>
            <p className="text-xs sm:text-sm text-[#6E6259] mt-2 max-w-md mx-auto leading-relaxed">
              از حسن اعتماد شما به برند نُوا سپاسگزاریم. سفارش شما جهت بسته‌بندی نفیس و افزودن سمپل‌های هدیه به کارگاه ارسال شد.
            </p>
          </div>

          {/* Receipt details */}
          <div className="bg-[#FAF7F2] rounded-2xl p-4 sm:p-6 text-right border border-[#E8E1D5] space-y-3 text-xs sm:text-sm">
            <div className="flex items-center justify-between pb-2 border-b border-[#E8E1D5]">
              <span className="text-[#8E8277]">کد رهگیری اختصاصی:</span>
              <strong className="text-base font-mono font-bold text-[#241B18] tracking-wider">
                {orderTrackingCode}
              </strong>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#8E8277]">تحویل‌گیرنده:</span>
              <span className="font-semibold text-[#241B18]">{formData.fullName}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#8E8277]">شماره تماس:</span>
              <span className="tabular-nums font-medium text-[#241B18]">
                {toPersianDigits(formData.phoneNumber)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#8E8277]">نشانی تحویل:</span>
              <span className="text-[#241B18] max-w-xs text-left truncate">
                {formData.province}، {formData.city}، {formData.address}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#E8E1D5] font-bold text-sm sm:text-base text-[#241B18]">
              <span>مبلغ کل پرداخت شده:</span>
              <span className="tabular-nums text-[#B38E5D]">{formatPrice(totalAmount)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
            <button
              onClick={() => onNavigate('shop')}
              className="px-6 py-3 bg-[#241B18] hover:bg-[#3A2E2A] text-[#FAF7F2] text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              بازگشت به فروشگاه
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="px-6 py-3 bg-[#FAF7F2] border border-[#E8E1D5] hover:bg-[#FFFFFF] text-[#241B18] text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer"
            >
              صفحه اصلی نُوا
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-right">
      <Breadcrumb
        items={[
          { label: 'خانه', onClick: () => onNavigate('home') },
          { label: 'سبد خرید', onClick: () => onNavigate('cart') },
          { label: 'تکمیل سفارش و تسویه‌حساب' },
        ]}
      />

      <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 sm:p-8 flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241B18] tracking-tight">
            اطلاعات گیرنده و تسویه‌حساب
          </h1>
          <p className="text-xs sm:text-sm text-[#8E8277] mt-1">
            لطفاً اطلاعات پستی را با دقت وارد فرمایید تا ارسال مرسوله بدون تاخیر صورت پذیرد
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Inputs (Right 8 cols in RTL) */}
        <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-[#241B18] border-b border-[#F0ECE4] pb-2">
              مشخصات تحویل‌گیرنده
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">
                  نام و نام خانوادگی *
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="مثال: سهراب سپهری"
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
                />
                {errors.fullName && (
                  <p className="text-[11px] text-[#9C3A3A] mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">
                  شماره موبایل *
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder="09123456789"
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
                />
                {errors.phoneNumber && (
                  <p className="text-[11px] text-[#9C3A3A] mt-1">{errors.phoneNumber}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">استان *</label>
                <select
                  value={formData.province}
                  onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
                >
                  <option value="تهران">تهران</option>
                  <option value="اصفهان">اصفهان</option>
                  <option value="فارس">فارس</option>
                  <option value="خراسان رضوی">خراسان رضوی</option>
                  <option value="آذربایجان شرقی">آذربایجان شرقی</option>
                  <option value="گیلان">گیلان</option>
                  <option value="مازندران">مازندران</option>
                  <option value="البرز">البرز</option>
                  <option value="خوزستان">خوزستان</option>
                  <option value="سایر استان‌ها">سایر استان‌ها</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">شهر *</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="مثال: تهران"
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">
                نشانی دقیق پستی *
              </label>
              <textarea
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="نام خیابان، کوچه، پلاک، واحد..."
                className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl p-3 text-xs sm:text-sm text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
              />
              {errors.address && (
                <p className="text-[11px] text-[#9C3A3A] mt-1">{errors.address}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">
                  کد پستی ۱۰ رقمی *
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  placeholder="1987654321"
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
                />
                {errors.postalCode && (
                  <p className="text-[11px] text-[#9C3A3A] mt-1">{errors.postalCode}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#6E6259] mb-1.5">
                  یادداشت سفارش (اختیاری)
                </label>
                <input
                  type="text"
                  value={formData.notes || ''}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="توضیحات بسته‌بندی هدیه و..."
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#241B18] focus:outline-hidden focus:border-[#B38E5D]"
                />
              </div>
            </div>
          </div>

          {/* Shipping Method */}
          <div className="space-y-3 pt-3 border-t border-[#F0ECE4]">
            <h3 className="text-base font-bold text-[#241B18]">روش ارسال مرسوله</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  formData.shippingMethod === 'express'
                    ? 'border-[#241B18] bg-[#FAF7F2]'
                    : 'border-[#E8E1D5] bg-[#FFFFFF]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping"
                    checked={formData.shippingMethod === 'express'}
                    onChange={() => setFormData({ ...formData, shippingMethod: 'express' })}
                    className="accent-[#B38E5D]"
                  />
                  <div>
                    <span className="block font-semibold text-xs sm:text-sm text-[#241B18]">
                      پیک اکسپرس ویژه نُوا
                    </span>
                    <span className="block text-[11px] text-[#8E8277]">
                      تحویل روز بعد در بسته‌بندی کادویی
                    </span>
                  </div>
                </div>
                <span className="text-xs text-[#386B52] font-semibold">رایگان</span>
              </label>

              <label
                className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  formData.shippingMethod === 'standard'
                    ? 'border-[#241B18] bg-[#FAF7F2]'
                    : 'border-[#E8E1D5] bg-[#FFFFFF]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping"
                    checked={formData.shippingMethod === 'standard'}
                    onChange={() => setFormData({ ...formData, shippingMethod: 'standard' })}
                    className="accent-[#B38E5D]"
                  />
                  <div>
                    <span className="block font-semibold text-xs sm:text-sm text-[#241B18]">
                      پست پیشتاز بیمه‌دار
                    </span>
                    <span className="block text-[11px] text-[#8E8277]">
                      ارسال به سراسر کشور (۲ تا ۳ روز کاری)
                    </span>
                  </div>
                </div>
                <span className="text-xs text-[#386B52] font-semibold">رایگان</span>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary & Submit (Left 4 cols in RTL) */}
        <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 space-y-5 sticky top-24">
          <h3 className="font-bold text-base text-[#241B18] border-b border-[#F0ECE4] pb-3">
            خلاصه سفارش ({toPersianDigits(items.reduce((acc, i) => acc + i.quantity, 0))} کالا)
          </h3>

          <div className="space-y-3 max-h-60 overflow-y-auto divide-y divide-[#F0ECE4] pl-1">
            {items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedVolume}`}
                className="pt-2 first:pt-0 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-medium text-[#241B18]">{item.product.persianName}</p>
                  <p className="text-[11px] text-[#8E8277]">
                    {toPersianDigits(item.selectedVolume)} میل · {toPersianDigits(item.quantity)} عدد
                  </p>
                </div>
                <span className="font-bold tabular-nums text-[#241B18]">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#F0ECE4] space-y-2 text-xs text-[#6E6259]">
            <div className="flex items-center justify-between">
              <span>هزینه بسته‌بندی و ارسال:</span>
              <span className="text-[#386B52] font-semibold">رایگان</span>
            </div>
            <div className="flex items-center justify-between text-sm sm:text-base font-extrabold text-[#241B18] pt-2">
              <span>مبلغ نهایی:</span>
              <span className="text-lg text-[#241B18] tabular-nums">
                {formatPrice(totalAmount)}
              </span>
            </div>
          </div>

          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E1D5] text-[11px] text-[#8E8277] space-y-1">
            <p>✔ نسخه دمو: تراکنش واقعی بانکی انجام نمی‌شود.</p>
            <p>✔ ارسال با بسته‌بندی هاردباکس و ضمانت اصالت ۱۰۰٪.</p>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#241B18] hover:bg-[#3A2E2A] text-[#FAF7F2] font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
          >
            <span>ثبت نهایی سفارش</span>
            <ArrowLeft className="w-4 h-4 text-[#B38E5D]" />
          </button>
        </div>
      </form>
    </div>
  );
};
