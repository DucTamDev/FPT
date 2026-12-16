import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import type { InternetPackage } from '../../types/package';

interface PackageCardProps {
  pkg: InternetPackage;
  variant?: 'light' | 'epl';
}

export function PackageCard({ pkg, variant = 'light' }: PackageCardProps) {
  const { openConsultModal } = useAppContext();
  const isDark = variant === 'epl';

  return (
    <article
      className={`flex h-full min-w-[285px] max-w-[330px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border transition hover:-translate-y-0.5 hover:shadow-xl md:min-w-[300px] ${
        isDark
          ? 'border-white/15 bg-[#191E67]/85 text-white shadow-lg backdrop-blur-sm'
          : 'border-[#E7E7E7] bg-white text-[#3D3D3D] shadow-sm'
      }`}
    >
      <div>
        {/* Card Header Image + Badge */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#191E67]/10">
          {pkg.images.cardDesktop ? (
            <picture>
              {pkg.images.cardMobile && (
                <source media="(max-width: 767px)" srcSet={pkg.images.cardMobile} />
              )}
              <img
                src={pkg.images.cardDesktop}
                alt={pkg.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </picture>
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#191E67] to-[#F47920] p-4 text-center text-lg font-bold text-white">
              {pkg.name}
            </div>
          )}

          {pkg.badges[0] && (
            <span
              className="absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold shadow"
              style={{
                backgroundColor: pkg.badges[0].backgroundColor || '#FFFFFF',
                color: pkg.badges[0].textColor || '#F97216',
              }}
            >
              {pkg.badges[0].name}
            </span>
          )}
        </div>

        {/* Title & Price */}
        <div className="p-4 md:p-5">
          <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-[#170F07]'}`}>
            {pkg.name}
          </h3>

          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-xs opacity-75">Chỉ từ</span>
            <span className={`text-2xl font-extrabold ${isDark ? 'text-[#FFF370]' : 'text-[#F47920]'}`}>
              {formatVnd(pkg.price)}
            </span>
            <span className="text-xs opacity-75">/{pkg.priceUnit}</span>
          </div>

          {/* Speed Pills */}
          <div
            className={`mt-3 grid grid-cols-2 gap-2 rounded-xl p-2.5 text-xs ${
              isDark ? 'bg-white/10' : 'bg-[#F7F7F8]'
            }`}
          >
            <div>
              <div className="opacity-70">Download</div>
              <div className="font-bold">{pkg.downloadSpeed}</div>
            </div>
            <div>
              <div className="opacity-70">Upload</div>
              <div className="font-bold">{pkg.uploadSpeed}</div>
            </div>
          </div>

          {/* Scrollable Features */}
          <ul className="fpt-scroll mt-3 max-h-40 space-y-1.5 overflow-y-auto pr-1 text-xs leading-relaxed md:text-[13px]">
            {pkg.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className={`mt-0.5 font-bold ${isDark ? 'text-[#00FF85]' : 'text-[#F47920]'}`}>
                  ✓
                </span>
                <span className={isDark ? 'text-white/90' : 'text-[#555555]'}>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTAs */}
      <div className="grid grid-cols-2 gap-2.5 border-t border-black/5 p-4 pt-3">
        <Link
          to={pkg.detailRoute}
          className={`inline-flex items-center justify-center rounded-xl border px-3 py-2.5 text-center text-xs font-bold transition md:text-sm ${
            isDark
              ? 'border-white/30 text-white hover:bg-white/10'
              : 'border-[#D1D1D1] text-[#3D3D3D] hover:border-[#F47920] hover:text-[#F47920]'
          }`}
        >
          Xem chi tiết
        </Link>
        <button
          type="button"
          onClick={() =>
            openConsultModal({
              name: pkg.name,
              priceText: `${formatVnd(pkg.price)}/${pkg.priceUnit}`,
              summary: `Tốc độ ${pkg.downloadSpeed} / ${pkg.uploadSpeed}`,
              sourceRoute: pkg.detailRoute,
            })
          }
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F47920] px-3 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-105 md:text-sm"
        >
          Đăng ký ngay
        </button>
      </div>
    </article>
  );
}
