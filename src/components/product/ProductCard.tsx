import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import type { CameraProduct } from '../../types/product';

export function ProductCard({ product }: { product: CameraProduct }) {
  const { openConsultModal } = useAppContext();

  return (
    <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl">
      <div>
        <Link to={product.detailRoute} className="block aspect-[4/3] overflow-hidden bg-[#F7F7F8]">
          <picture>
            {product.cardImageMobile && (
              <source media="(max-width: 767px)" srcSet={product.cardImageMobile} />
            )}
            <img
              src={product.cardImageDesktop}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
            />
          </picture>
        </Link>

        <div className="p-4 md:p-5">
          <h3 className="text-lg font-bold text-[#170F07]">{product.name}</h3>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#F47920]">
              {formatVnd(product.basePrice)}
            </span>
            <span className="text-xs text-[#888888]">{product.priceTooltip}</span>
          </div>
          <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#555555] md:text-sm">
            {product.shortDescription}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 border-t border-[#F0F0F0] p-4 pt-3">
        <Link
          to={product.detailRoute}
          className="inline-flex items-center justify-center rounded-xl border border-[#D1D1D1] px-3 py-2.5 text-center text-xs font-bold text-[#3D3D3D] transition hover:border-[#F47920] hover:text-[#F47920] md:text-sm"
        >
          Xem chi tiết
        </Link>
        <button
          type="button"
          onClick={() =>
            openConsultModal({
              name: product.name,
              priceText: formatVnd(product.basePrice),
              summary: product.installFeeNote,
              sourceRoute: product.detailRoute,
            })
          }
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F47920] px-3 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-105 md:text-sm"
        >
          Mua ngay
        </button>
      </div>
    </article>
  );
}
