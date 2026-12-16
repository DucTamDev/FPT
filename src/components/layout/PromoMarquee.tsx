import navJson from '../../data/common/navigation.json';
import type { NavigationData } from '../../types/common';

const nav = navJson as NavigationData;

export function PromoMarquee({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`overflow-hidden py-2 text-xs font-medium md:text-sm ${
        dark
          ? 'border-y border-white/15 bg-[#191E67]/70 text-[#FFF370]'
          : 'bg-[#FFF5EC] text-[#D95B00]'
      }`}
    >
      <div className="animate-marquee gap-12 whitespace-nowrap">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="inline-flex items-center gap-2 px-4">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F47920]" />
            <span>{nav.promoMarquee}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
