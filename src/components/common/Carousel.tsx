import { useRef, type ReactNode } from 'react';

interface CarouselProps {
  children: ReactNode;
  dark?: boolean;
  ariaLabel?: string;
}

export function Carousel({ children, dark = false, ariaLabel = 'Danh sách' }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.8));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div className="relative" role="region" aria-label={ariaLabel}>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth md:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <button
        type="button"
        onClick={() => scrollByAmount(-1)}
        aria-label="Trước"
        className={`hidden md:flex absolute -left-4 top-1/2 z-10 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition ${
          dark
            ? 'border border-white/25 bg-[#191E67]/90 text-white hover:bg-[#F68300] hover:text-[#170F07]'
            : 'border border-[#E7E7E7] bg-white text-[#3D3D3D] hover:bg-[#F47920] hover:text-white'
        }`}
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        aria-label="Tiếp theo"
        className={`hidden md:flex absolute -right-4 top-1/2 z-10 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition ${
          dark
            ? 'border border-white/25 bg-[#191E67]/90 text-white hover:bg-[#F68300] hover:text-[#170F07]'
            : 'border border-[#E7E7E7] bg-white text-[#3D3D3D] hover:bg-[#F47920] hover:text-white'
        }`}
      >
        ›
      </button>
    </div>
  );
}
