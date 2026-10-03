import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  max = 10,
  size = 'md',
}) => {
  const isSm = size === 'sm';

  return (
    <div
      className={`inline-flex items-center justify-between border border-[#E8E1D5] rounded-lg bg-[#FAF7F2] ${
        isSm ? 'h-7 px-1.5 min-w-[76px]' : 'h-10 px-2.5 min-w-[104px]'
      }`}
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= min}
        className="text-[#6E6259] hover:text-[#241B18] disabled:opacity-30 disabled:cursor-not-allowed transition-colors p-1 cursor-pointer"
        aria-label="کاهش تعداد"
      >
        <Minus className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      </button>

      <span
        className={`font-semibold tabular-nums text-[#241B18] ${
          isSm ? 'text-xs px-2' : 'text-sm px-3'
        }`}
      >
        {toPersianDigits(quantity)}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        disabled={quantity >= max}
        className="text-[#6E6259] hover:text-[#241B18] disabled:opacity-30 disabled:cursor-not-allowed transition-colors p-1 cursor-pointer"
        aria-label="افزایش تعداد"
      >
        <Plus className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      </button>
    </div>
  );
};
