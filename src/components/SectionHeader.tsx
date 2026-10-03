import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  onAction?: () => void;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionText,
  onAction,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-8 animate-fade-in-up ${className}`}
    >
      <div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#241B18] tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-[#8E8277] mt-1 sm:mt-1.5 max-w-xl">
            {subtitle}
          </p>
        )}
      </div>

      {actionText && onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#B38E5D] hover:text-[#9E7B4C] transition-colors cursor-pointer self-start sm:self-auto py-1"
        >
          <span>{actionText}</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
