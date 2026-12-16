import { formatVnd } from '../../utils/format';

interface StickyPriceBarProps {
  title: string;
  price: number;
  unitLabel?: string;
  ctaLabel: string;
  onCtaClick: () => void;
}

export function StickyPriceBar({
  title,
  price,
  unitLabel,
  ctaLabel,
  onCtaClick,
}: StickyPriceBarProps) {
  return (
    <div className="sticky bottom-0 z-30 border-t border-[#E7E7E7] bg-white/95 shadow-[0_-4px_16px_rgba(16,24,40,0.08)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 md:px-8">
        <div className="min-w-0">
          <div className="truncate text-xs font-medium text-[#666666] md:text-sm">{title}</div>
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-[#888888]">Tạm tính:</span>
            <span className="text-lg font-extrabold text-[#F47920] md:text-2xl">
              {formatVnd(price)}
            </span>
            {unitLabel && <span className="text-xs text-[#666666]">/{unitLabel}</span>}
          </div>
        </div>
        <button
          type="button"
          onClick={onCtaClick}
          className="shrink-0 rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F47920] px-6 py-3 text-sm font-bold text-white shadow transition hover:brightness-105 md:px-8"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}
