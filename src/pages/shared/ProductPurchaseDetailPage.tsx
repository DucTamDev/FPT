import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import camProductsJson from '../../data/camera/products.json';
import nhaPackagesJson from '../../data/premier-league/packages.json';
import { useAppContext } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import type { CameraProduct, VvipPackage } from '../../types/product';
import type { PremierLeagueCombo } from '../../types/package';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Tabs } from '../../components/common/Tabs';
import { ProductGallery } from '../../components/product/ProductGallery';
import { ProductCard } from '../../components/product/ProductCard';
import { StickyPriceBar } from '../../components/package/StickyPriceBar';
import { ConsultationFormSection } from '../../components/sections/ConsultationFormSection';
import { NotFoundPage } from '../NotFoundPage';

const camProducts = (camProductsJson as { products: CameraProduct[] }).products;
const { vvipPackages } = nhaPackagesJson as {
  combos: PremierLeagueCombo[];
  vvipPackages: VvipPackage[];
};

export function ProductPurchaseDetailPage({ mode }: { mode: 'camera' | 'fpt-play' }) {
  const { slug } = useParams<{ slug: string }>();
  const { openConsultModal } = useAppContext();

  const cam = mode === 'camera' ? camProducts.find((p) => p.slug === slug) : undefined;
  const vvip = mode === 'fpt-play' ? vvipPackages.find((p) => p.slug === slug) : undefined;

  const [selectedPlanIdx, setSelectedPlanIdx] = useState(0);
  const [selectedCycleIdx, setSelectedCycleIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [infoTab, setInfoTab] = useState<'info' | 'specs'>('info');

  useEffect(() => {
    setSelectedPlanIdx(0);
    setSelectedCycleIdx(0);
    setQty(1);
    setInfoTab('info');
    if (cam) document.title = `${cam.name} | FPT Camera`;
    if (vvip) document.title = `${vvip.name} | FPT Play Ngoại hạng Anh`;
  }, [slug, cam, vvip]);

  if (!cam && !vvip) return <NotFoundPage />;

  // Compute live price
  let title = '';
  let shortDesc = '';
  let gallery: string[] = [];
  let totalPrice = 0;
  let selectionSummary = '';

  if (cam) {
    title = cam.name;
    shortDesc = cam.shortDescription;
    gallery = cam.gallery;
    const plan = cam.storagePlans[selectedPlanIdx] ?? cam.storagePlans[0];
    const cycle = plan?.cycles[selectedCycleIdx] ?? plan?.cycles[0];
    const cloudAdd = cycle ? cycle.cloudPrice : 0;
    totalPrice = (cam.basePrice + cloudAdd) * qty;
    selectionSummary = `Gói ${plan?.name ?? ''} · Chu kỳ ${cycle?.label ?? ''} · Số lượng ${qty}`;
  } else if (vvip) {
    title = vvip.name;
    shortDesc = vvip.shortDescription;
    gallery = vvip.gallery;
    const cycle = vvip.cycles[selectedCycleIdx] ?? vvip.cycles[0];
    totalPrice = cycle ? cycle.totalPrice : vvip.basePrice;
    selectionSummary = `Chu kỳ ${cycle?.label ?? '1 tháng'}`;
  }

  const handleBuy = () =>
    openConsultModal({
      name: title,
      priceText: `${formatVnd(totalPrice)} (Đã bao gồm VAT)`,
      summary: selectionSummary,
      sourceRoute: cam ? cam.detailRoute : vvip?.detailRoute,
    });

  return (
    <div className="bg-[#F3F3F3] pb-6">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <Breadcrumb
          items={[
            { label: 'Trang chủ', to: '/internet/gia-dinh' },
            mode === 'camera'
              ? { label: 'FPT Camera', to: '/camera' }
              : { label: 'Ngoại hạng Anh', to: '/ngoai-hang-anh' },
            { label: title },
          ]}
        />
      </div>

      {/* Product Configurator */}
      <section className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="grid grid-cols-1 gap-6 rounded-3xl bg-white p-5 shadow-sm md:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProductGallery images={gallery} alt={title} />
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="space-y-5">
              <div>
                <span className="inline-block rounded-full bg-[#FFF5EC] px-3 py-1 text-xs font-bold text-[#F47920]">
                  {mode === 'camera' ? 'FPT Camera AI Chính Hãng' : 'Truyền hình FPT Play'}
                </span>
                <h1 className="mt-2.5 text-2xl font-extrabold text-[#170F07] md:text-3xl">
                  {title}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">{shortDesc}</p>
              </div>

              {/* Camera Cloud Plan Selector */}
              {cam && cam.storagePlans.length > 0 && (
                <div>
                  <div className="mb-2 text-xs font-bold uppercase tracking-wide text-[#888888]">
                    Gói lưu trữ Cloud
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {cam.storagePlans.map((pl, idx) => {
                      const active = idx === selectedPlanIdx;
                      return (
                        <button
                          key={pl.id}
                          type="button"
                          onClick={() => {
                            setSelectedPlanIdx(idx);
                            setSelectedCycleIdx(0);
                          }}
                          className={`rounded-xl border px-4 py-2.5 text-left text-sm font-bold transition ${
                            active
                              ? 'border-[#F47920] bg-[#FFF5EC] text-[#F47920]'
                              : 'border-[#E7E7E7] bg-white text-[#3D3D3D] hover:border-[#F47920]/50'
                          }`}
                        >
                          <div>{pl.name}</div>
                          <div className="text-[11px] font-normal text-[#666666]">
                            {pl.description}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Cycle Selector */}
              <div>
                <div className="mb-2 text-xs font-bold uppercase tracking-wide text-[#888888]">
                  Chu kỳ gói dịch vụ
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {(cam
                    ? (cam.storagePlans[selectedPlanIdx] ?? cam.storagePlans[0])?.cycles ?? []
                    : vvip?.cycles ?? []
                  ).map((cy, idx) => {
                    const active = idx === selectedCycleIdx;
                    return (
                      <button
                        key={cy.label}
                        type="button"
                        onClick={() => setSelectedCycleIdx(idx)}
                        className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${
                          active
                            ? 'border-[#F47920] bg-[#FFF5EC] text-[#F47920]'
                            : 'border-[#E7E7E7] bg-white text-[#3D3D3D] hover:border-[#F47920]/50'
                        }`}
                      >
                        {cy.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity (Camera) */}
              {cam && (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-[#3D3D3D]">Số lượng:</span>
                  <div className="inline-flex items-center rounded-xl border border-[#D1D1D1]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Giảm số lượng"
                      className="px-3.5 py-1.5 text-base font-bold hover:bg-[#F3F3F3]"
                    >
                      −
                    </button>
                    <span className="min-w-[2.5rem] text-center text-sm font-bold">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(20, q + 1))}
                      aria-label="Tăng số lượng"
                      className="px-3.5 py-1.5 text-base font-bold hover:bg-[#F3F3F3]"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Computed Price */}
              <div className="rounded-2xl bg-[#F7F7F8] p-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-[#F47920]">
                    {formatVnd(totalPrice)}
                  </span>
                  <span className="text-xs text-[#666666]">(Đã bao gồm VAT)</span>
                </div>
                {cam && <p className="mt-1 text-xs text-[#888888]">{cam.installFeeNote}</p>}
                {vvip && (
                  <ul className="mt-3 space-y-1.5 text-xs text-[#444444] md:text-sm">
                    {vvip.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="font-bold text-[#F47920]">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleBuy}
                className="flex-1 rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F47920] px-6 py-3.5 text-sm font-bold text-white shadow transition hover:brightness-105"
              >
                {mode === 'camera' ? 'Mua ngay' : 'Đăng ký ngay'}
              </button>
              <Link
                to={mode === 'camera' ? '/camera' : '/ngoai-hang-anh'}
                className="rounded-xl border border-[#D1D1D1] px-5 py-3.5 text-sm font-bold text-[#3D3D3D] hover:border-[#F47920] hover:text-[#F47920]"
              >
                Quay lại
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Info / Specs Tabs */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 md:px-8">
        <div className="rounded-2xl bg-white p-5 shadow-sm md:p-8">
          <div className="mb-5">
            <Tabs
              activeId={infoTab}
              onChange={(id) => setInfoTab(id as 'info' | 'specs')}
              options={
                cam && cam.specs.length > 0
                  ? [
                      { id: 'info', label: 'Thông tin sản phẩm' },
                      { id: 'specs', label: 'Thông số kỹ thuật' },
                    ]
                  : [{ id: 'info', label: 'Thông tin sản phẩm' }]
              }
            />
          </div>

          {infoTab === 'info' && (
            <div className="space-y-5">
              {(cam ? cam.highlights : vvip?.highlights ?? []).map((h) => (
                <div key={h.heading} className="rounded-xl border border-[#F0F0F0] bg-[#FAFAFA] p-4">
                  <h3 className="text-base font-bold text-[#191E67] md:text-lg">{h.heading}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">{h.body}</p>
                </div>
              ))}
            </div>
          )}

          {infoTab === 'specs' && cam && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <tbody className="divide-y divide-[#EFEFEF]">
                  {cam.specs.map((sp) => (
                    <tr key={`${sp.label}-${sp.value}`}>
                      <th className="w-48 bg-[#FAFAFA] p-3 font-semibold text-[#170F07]">
                        {sp.label}
                      </th>
                      <td className="p-3 text-[#555555]">{sp.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <ConsultationFormSection
        id="tu-van-product"
        heading={`Cần tư vấn thêm về ${title}?`}
        notice="Để lại thông tin để nhân viên FPT hỗ trợ tư vấn chi tiết (demo frontend, không gửi đơn thật)."
        submitLabel="Nhận tư vấn"
        contextLabel={`${title} (${selectionSummary})`}
      />

      {cam && (
        <section className="mx-auto max-w-[1440px] px-4 py-6 md:px-8">
          <h2 className="mb-4 text-xl font-bold text-[#170F07] md:text-2xl">
            Sản phẩm FPT Camera khác
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {camProducts
              .filter((p) => p.slug !== cam.slug)
              .map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
          </div>
        </section>
      )}

      <StickyPriceBar
        title={`${title} · ${selectionSummary}`}
        price={totalPrice}
        ctaLabel={mode === 'camera' ? 'Mua ngay' : 'Đăng ký ngay'}
        onCtaClick={handleBuy}
      />
    </div>
  );
}
