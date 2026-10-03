import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsSubmitted(true);
  };

  return (
    <section className="my-14 sm:my-20 bg-[#241B18] text-[#FAF7F2] rounded-2xl sm:rounded-3xl p-8 sm:p-12 border border-[#3A2E2A] text-center max-w-4xl mx-auto">
      <div className="max-w-xl mx-auto space-y-4">
        <span className="font-editorial text-sm tracking-widest text-[#B38E5D] uppercase">
          NOVA PRIVATE CIRCLE
        </span>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAF7F2]">
          به حلقه اختصاصی دوستداران عطر نُوا بپیوندید
        </h3>
        <p className="text-xs sm:text-sm text-[#A89D91] leading-relaxed">
          با عضویت در خبرنامه نُوا، زودتر از دیگران از رونمایی عطرهای تولید محدود (Limited Edition)، تخفیف‌های فصلی و مقالات بویایی مطلع شوید.
        </p>

        {isSubmitted ? (
          <div className="pt-4 flex items-center justify-center gap-2 text-sm text-[#B38E5D]">
            <CheckCircle2 className="w-5 h-5 text-[#B38E5D]" />
            <span>از عضویت شما سپاسگزاریم. کد تخفیف ۱۰٪ به زودی برای شما ارسال می‌شود.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-4 flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="شماره موبایل یا ایمیل خود را وارد کنید..."
              className="flex-1 bg-[#FAF7F2]/10 border border-[#FAF7F2]/20 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#FAF7F2] placeholder-[#8E8277] focus:outline-hidden focus:border-[#B38E5D]"
            />
            <button
              type="submit"
              className="bg-[#B38E5D] hover:bg-[#9E7B4C] text-[#FAF7F2] px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>عضویت</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}

        <p className="text-[11px] text-[#8E8277] pt-1">
          ما برای حریم خصوصی شما ارزش قائلیم و هرگز پیام تبلیغاتی آزاردهنده ارسال نمی‌کنیم.
        </p>
      </div>
    </section>
  );
};
