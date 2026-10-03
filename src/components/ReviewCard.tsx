import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { Review } from '../types';
import { toPersianDigits } from '../utils/formatPrice';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <div className="bg-[#FFFFFF] border border-[#E8E1D5] rounded-xl p-5 sm:p-6 text-right flex flex-col justify-between space-y-3">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-sm text-[#241B18]">{review.author}</span>
            {review.verifiedPurchase && (
              <span className="flex items-center gap-1 text-[11px] text-[#386B52] bg-[#386B52]/10 px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                <span>خریدار تایید شده</span>
              </span>
            )}
          </div>
          <span className="text-xs text-[#8E8277]">{review.date}</span>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1 text-[#B38E5D] mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < review.rating ? 'fill-[#B38E5D]' : 'text-[#D8CEBF]'
              }`}
            />
          ))}
          <span className="text-xs font-bold text-[#241B18] mr-1.5 tabular-nums">
            {toPersianDigits(review.rating)} از ۵
          </span>
        </div>

        {/* Comment */}
        <p className="text-xs sm:text-sm text-[#6E6259] leading-relaxed">
          «{review.comment}»
        </p>
      </div>
    </div>
  );
};
