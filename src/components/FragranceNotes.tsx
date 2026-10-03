import React from 'react';

interface FragranceNotesProps {
  topNotes: string[];
  middleNotes: string[];
  baseNotes: string[];
}

export const FragranceNotes: React.FC<FragranceNotesProps> = ({
  topNotes,
  middleNotes,
  baseNotes,
}) => {
  return (
    <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-xl p-5 sm:p-6 space-y-6">
      <div className="border-b border-[#F0ECE4] pb-4">
        <h4 className="text-base font-bold text-[#241B18]">هرم بویایی و نت‌ها</h4>
        <p className="text-xs text-[#8E8277] mt-0.5">
          سیر تحول رایحه از اولین اسپری تا ردپای ماندگار در فضا
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Top Notes */}
        <div className="space-y-2 border-r-0 md:border-l md:border-[#F0ECE4] md:pl-5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B38E5D]"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6259]">
              نت آغازین (اولین احساس)
            </span>
          </div>
          <p className="text-xs text-[#8E8277] leading-relaxed">
            رایحه‌ای درخشان و پرطراوت در دقایق نخست پس از اسپری
          </p>
          <div className="pt-2 flex flex-wrap gap-1.5">
            {topNotes.map((note, i) => (
              <span
                key={i}
                className="text-xs font-medium text-[#241B18] bg-[#FAF7F2] border border-[#E8E1D5] px-2.5 py-1 rounded-md"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Middle Notes */}
        <div className="space-y-2 border-r-0 md:border-l md:border-[#F0ECE4] md:pl-5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#8E8277]"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6259]">
              نت میانی (قلب عطر)
            </span>
          </div>
          <p className="text-xs text-[#8E8277] leading-relaxed">
            شخصیت اصلی و اصالت پیونددهنده رایحه در طول ساعت‌ها
          </p>
          <div className="pt-2 flex flex-wrap gap-1.5">
            {middleNotes.map((note, i) => (
              <span
                key={i}
                className="text-xs font-medium text-[#241B18] bg-[#FAF7F2] border border-[#E8E1D5] px-2.5 py-1 rounded-md"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Base Notes */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#241B18]"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6259]">
              نت پایانی (امضای ماندگار)
            </span>
          </div>
          <p className="text-xs text-[#8E8277] leading-relaxed">
            عمیق‌ترین لایه که تا ساعت‌ها روی پوست و لباس باقی می‌ماند
          </p>
          <div className="pt-2 flex flex-wrap gap-1.5">
            {baseNotes.map((note, i) => (
              <span
                key={i}
                className="text-xs font-medium text-[#241B18] bg-[#FAF7F2] border border-[#E8E1D5] px-2.5 py-1 rounded-md"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
