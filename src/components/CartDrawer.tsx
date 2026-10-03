import React from 'react';
import { X, Trash2, ShoppingBag, ArrowLeft, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';
import { QuantitySelector } from './QuantitySelector';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, volume: number, newQty: number) => void;
  onRemoveItem: (productId: string, volume: number) => void;
  onProceedToCheckout: () => void;
  onContinueShopping: () => void;
  onSelectProduct: (slug: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onContinueShopping,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  // Calculate totals
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalDiscount = items.reduce((sum, item) => {
    if (item.product.oldPrice) {
      const diff = (item.product.oldPrice - item.product.price) * item.quantity;
      return sum + (diff > 0 ? diff : 0);
    }
    return sum;
  }, 0);
  const finalTotal = subtotal;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#241B18]/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-[#FAF7F2] h-full flex flex-col shadow-2xl z-10 border-l border-[#E8E1D5]">
        {/* Header */}
        <div className="px-5 py-4.5 border-b border-[#E8E1D5] flex items-center justify-between bg-[#FFFFFF]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#B38E5D]" />
            <h3 className="font-bold text-base text-[#241B18]">سبد خرید شما</h3>
            <span className="text-xs text-[#8E8277] tabular-nums">
              ({toPersianDigits(items.reduce((acc, i) => acc + i.quantity, 0))} کالا)
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#6E6259] hover:text-[#241B18] hover:bg-[#F3ECE2] transition-colors cursor-pointer"
            aria-label="بستن سبد خرید"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#F3ECE2] flex items-center justify-center text-[#B38E5D] mb-4">
              <ShoppingBag className="w-8 h-8 stroke-1" />
            </div>
            <h4 className="text-base font-bold text-[#241B18] mb-1">سبد خرید شما خالی است</h4>
            <p className="text-xs text-[#8E8277] max-w-xs mb-6 leading-relaxed">
              عطرهای منتخب و دست‌ساز نُوا را بررسی کنید و رایحه امضای خود را بیابید.
            </p>
            <button
              onClick={() => {
                onClose();
                onContinueShopping();
              }}
              className="px-5 py-2.5 bg-[#241B18] text-[#FAF7F2] text-xs font-semibold rounded-lg hover:bg-[#3A2E2A] transition-colors cursor-pointer"
            >
              مشاهده فروشگاه و عطرها
            </button>
          </div>
        ) : (
          <>
            {/* Items list */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 divide-y divide-[#F0ECE4]">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.selectedVolume}`} className="pt-3 first:pt-0 flex gap-3.5">
                  {/* Thumbnail */}
                  <div
                    onClick={() => {
                      onClose();
                      onSelectProduct(item.product.slug);
                    }}
                    className="w-18 h-20 sm:w-20 sm:h-22 rounded-lg bg-[#FFFFFF] border border-[#E8E1D5] overflow-hidden shrink-0 cursor-pointer"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.persianName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] text-[#8E8277]">{item.product.brandPersian}</p>
                          <h4
                            onClick={() => {
                              onClose();
                              onSelectProduct(item.product.slug);
                            }}
                            className="font-semibold text-xs sm:text-sm text-[#241B18] hover:text-[#B38E5D] transition-colors cursor-pointer line-clamp-1"
                          >
                            {item.product.persianName}
                          </h4>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedVolume)}
                          className="text-[#8E8277] hover:text-[#9C3A3A] p-1 transition-colors cursor-pointer"
                          title="حذف از سبد"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-xs text-[#6E6259] mt-1 flex items-center gap-2">
                        <span className="bg-[#F3ECE2] px-2 py-0.5 rounded text-[11px]">
                          حجم: {toPersianDigits(item.selectedVolume)} میل
                        </span>
                      </div>
                    </div>

                    {/* Quantity & Unit Price */}
                    <div className="flex items-center justify-between mt-2 pt-1">
                      <QuantitySelector
                        size="sm"
                        quantity={item.quantity}
                        onIncrease={() =>
                          onUpdateQuantity(item.product.id, item.selectedVolume, item.quantity + 1)
                        }
                        onDecrease={() =>
                          onUpdateQuantity(item.product.id, item.selectedVolume, item.quantity - 1)
                        }
                      />

                      <div className="text-left">
                        <span className="text-xs sm:text-sm font-bold text-[#241B18] tabular-nums">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Summary & Checkout */}
            <div className="bg-[#FFFFFF] border-t border-[#E8E1D5] p-4 sm:p-5 space-y-3.5 pb-safe">
              {totalDiscount > 0 && (
                <div className="flex items-center justify-between text-xs text-[#386B52]">
                  <span>مجموع سود شما از تخفیف:</span>
                  <span className="font-semibold tabular-nums">{formatPrice(totalDiscount)}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-sm sm:text-base font-bold text-[#241B18]">
                <span>مبلغ قابل پرداخت:</span>
                <span className="text-base sm:text-lg text-[#241B18] tabular-nums">
                  {formatPrice(finalTotal)}
                </span>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-[#8E8277]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B38E5D] shrink-0" />
                <span>ارسال ویژه با بسته‌بندی نفیس و سمپل هدیه نُوا رایگان می‌باشد.</span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    onClose();
                    onContinueShopping();
                  }}
                  className="py-3 px-3 rounded-xl border border-[#E8E1D5] text-[#241B18] text-xs font-semibold hover:bg-[#FAF7F2] transition-colors cursor-pointer text-center"
                >
                  ادامه خرید
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onProceedToCheckout();
                  }}
                  className="py-3 px-3 rounded-xl bg-[#241B18] hover:bg-[#3A2E2A] text-[#FAF7F2] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md"
                >
                  <span>ثبت سفارش</span>
                  <ArrowLeft className="w-4 h-4 text-[#B38E5D]" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
