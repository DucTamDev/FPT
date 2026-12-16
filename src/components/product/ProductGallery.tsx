import { useState } from 'react';

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [idx, setIdx] = useState(0);
  const safeImages = images.length > 0 ? images : ['/assets/common/icons/logo-ftel.06605224.svg'];
  const current = safeImages[idx] ?? safeImages[0];

  const prev = () => setIdx((i) => (i - 1 + safeImages.length) % safeImages.length);
  const next = () => setIdx((i) => (i + 1) % safeImages.length);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white">
        <img
          src={current}
          alt={`${alt} - ảnh ${idx + 1}`}
          className="h-full w-full object-contain p-3"
        />
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Ảnh trước"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg font-bold shadow hover:bg-[#F47920] hover:text-white"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Ảnh tiếp"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg font-bold shadow hover:bg-[#F47920] hover:text-white"
            >
              ›
            </button>
          </>
        )}
        <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-2.5 py-0.5 text-xs font-semibold text-white">
          {idx + 1} / {safeImages.length}
        </span>
      </div>

      {safeImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {safeImages.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setIdx(i)}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white p-1 transition ${
                i === idx ? 'border-[#F47920]' : 'border-[#E7E7E7] opacity-75 hover:opacity-100'
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-contain" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
