import React from 'react';
import { CartItem } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { QuantitySelector } from '../components/QuantitySelector';
import { formatPrice, toPersianDigits, calculateVolumePrice } from '../utils/formatPrice';
import { ShoppingBag, Trash2, ArrowLeft, ShieldCheck, Truck, Sparkles } from 'lucide-react';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, volume: number, newQty: number) => void;
  onRemoveItem: (productId: string, volume: number) => void;
  onUpdateVolume: (productId: string, oldVolume: number, newVolume: number) => void;
  onProceedToCheckout: () => void;
  onNavigate: (page: string) => void;
  onSelectProduct: (slug: string) => void;
}

export const Cart: React.FC<CartProps> = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onUpdateVolume,
  onProceedToCheckout,
  onNavigate,
  onSelectProduct,
}) => {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalDiscount = items.reduce((sum, item) => {
    if (item.product.oldPrice) {
      const oldUnitPrice = calculateVolumePrice(item.product.oldPrice, item.product.volume, item.selectedVolume);
      const diff = (oldUnitPrice - item.unitPrice) * item.quantity;
      return sum + (diff > 0 ? diff : 0);
    }
    return sum;
  }, 0);
  const finalTotal = subtotal;

  return (
    <div className="space-y-6 text-right">
      <Breadcrumb
        items={[
          { label: 'خانه', onClick: () => onNavigate('home') },
          { label: 'سبد خرید' },
        ]}
      />

      <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 sm:p-8 flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241B18] tracking-tight">
            سبد خرید شما
          </h1>
          <p className="text-xs sm:text-sm text-[#8E8277] mt-1">
            بررسی اقلام انتخابی و آماده‌سازی برای ثبت سفارش
          </p>
        </div>
        <span className="text-xs text-[#6E6259]">
          {toPersianDigits(items.reduce((acc, i) => acc + i.quantity, 0))} کالا
        </span>
      </div>

      {items.length === 0 ? (
        <div className="py-20 px-4 text-center bg-[#FFFFFF] rounded-2xl border border-dashed border-[#D8CEBF] max-w-lg mx-auto">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#FAF7F2] flex items-center justify-center text-[#8E8277]">
            <ShoppingBag className="w-8 h-8 stroke-1" />
          </div>
          <h3 className="text-lg font-bold text-[#241B18] mb-1.5">سبد خرید شما خالی است</h3>
          <p className="text-xs sm:text-sm text-[#8E8277] mb-6 max-w-xs mx-auto leading-relaxed">
            محصولات دلخواه خود را از فروشگاه نُوا انتخاب کنید و به سبد خرید بیفزایید.
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#241B18] text-[#FAF7F2] text-xs sm:text-sm font-semibold hover:bg-[#3A2E2A] transition-colors cursor-pointer"
          >
            <span>ورود به فروشگاه</span>
            <ArrowLeft className="w-4 h-4 text-[#B38E5D]" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items Table / List */}
          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-4 sm:p-6 space-y-4 divide-y divide-[#F0ECE4]">
            {items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedVolume}`}
                className="pt-4 first:pt-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                {/* Product thumb & title */}
                <div className="flex items-center gap-4">
                  <div
                    onClick={() => onSelectProduct(item.product.slug)}
                    className="w-20 h-24 rounded-xl bg-[#F7F4EF] border border-[#E8E1D5] overflow-hidden shrink-0 cursor-pointer"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.persianName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <span className="text-xs text-[#8E8277] block">{item.product.brandPersian}</span>
                    <h3
                      onClick={() => onSelectProduct(item.product.slug)}
                      className="font-bold text-sm sm:text-base text-[#241B18] hover:text-[#B38E5D] transition-colors cursor-pointer"
                    >
                      {item.product.persianName}
                    </h3>
                    <p className="font-editorial text-xs text-[#8E8277] italic">
                      {item.product.englishName}
                    </p>

                    {/* Volume changer inside cart */}
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-[#6E6259]">حجم:</span>
                      <div className="flex gap-1">
                        {item.product.availableVolumes.map((vol) => (
                          <button
                            key={vol}
                            onClick={() => onUpdateVolume(item.product.id, item.selectedVolume, vol)}
                            className={`px-2 py-0.5 rounded text-[11px] font-medium border transition-colors cursor-pointer ${
                              item.selectedVolume === vol
                                ? 'bg-[#241B18] text-[#FAF7F2] border-[#241B18]'
                                : 'bg-[#FAF7F2] text-[#6E6259] border-[#E8E1D5] hover:border-[#B38E5D]'
                            }`}
                          >
                            {toPersianDigits(vol)} میل
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quantity and Price */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F0ECE4]">
                  <QuantitySelector
                    quantity={item.quantity}
                    onIncrease={() =>
                      onUpdateQuantity(item.product.id, item.selectedVolume, item.quantity + 1)
                    }
                    onDecrease={() =>
                      onUpdateQuantity(item.product.id, item.selectedVolume, item.quantity - 1)
                    }
                  />

                  <div className="text-left min-w-[110px]">
                    <span className="block font-bold text-sm sm:text-base text-[#241B18] tabular-nums">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                    <span className="block text-[11px] text-[#8E8277] tabular-nums">
                      هر عدد: {formatPrice(item.unitPrice)}
                    </span>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.product.id, item.selectedVolume)}
                    className="p-2 text-[#8E8277] hover:text-[#9C3A3A] transition-colors cursor-pointer"
                    title="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Card */}
          <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#E8E1D5] rounded-2xl p-6 space-y-4 sticky top-24">
            <h3 className="font-bold text-base text-[#241B18] border-b border-[#F0ECE4] pb-3">
              خلاصه صورت‌حساب
            </h3>

            <div className="space-y-3 text-xs sm:text-sm text-[#6E6259]">
              <div className="flex items-center justify-between">
                <span>مجموع قیمت اقلام:</span>
                <span className="font-medium text-[#241B18] tabular-nums">
                  {formatPrice(subtotal + totalDiscount)}
                </span>
              </div>

              {totalDiscount > 0 && (
                <div className="flex items-center justify-between text-[#386B52]">
                  <span>تخفیف ویژه محصولات:</span>
                  <span className="font-medium tabular-nums">
                    - {formatPrice(totalDiscount)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span>هزینه بسته‌بندی و ارسال:</span>
                <span className="text-[#386B52] font-semibold">رایگان (ویژه همراهان نُوا)</span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#F0ECE4] text-base font-bold text-[#241B18]">
                <span>مبلغ نهایی پرداخت:</span>
                <span className="text-lg text-[#241B18] tabular-nums">
                  {formatPrice(finalTotal)}
                </span>
              </div>
            </div>

            <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#E8E1D5] text-xs text-[#6E6259] space-y-2">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#B38E5D]" />
                <span>ارسال اکسپرس ظرف ۲۴ الی ۴۸ ساعت کاری</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B38E5D]" />
                <span>همراه با ۲ عدد سمپل تستر هدیه نُوا</span>
              </div>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full py-3.5 bg-[#241B18] hover:bg-[#3A2E2A] text-[#FAF7F2] font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
            >
              <span>ادامه جهت تکمیل سفارش و ثبت آدرس</span>
              <ArrowLeft className="w-4 h-4 text-[#B38E5D]" />
            </button>

            <button
              onClick={() => onNavigate('shop')}
              className="w-full py-2.5 text-xs font-semibold text-[#8E8277] hover:text-[#241B18] text-center cursor-pointer"
            >
              بازگشت و افزودن عطر بیشتر
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
