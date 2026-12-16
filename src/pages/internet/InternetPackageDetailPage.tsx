import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import packagesJson from '../../data/internet/packages.json';
import { useAppContext } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import type { InternetPackage } from '../../types/package';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Carousel } from '../../components/common/Carousel';
import { PackageCard } from '../../components/package/PackageCard';
import { StickyPriceBar } from '../../components/package/StickyPriceBar';
import { ConsultationFormSection } from '../../components/sections/ConsultationFormSection';
import { FAQSection } from '../../components/sections/FAQSection';
import { NotFoundPage } from '../NotFoundPage';

const allPackages = (packagesJson as { packages: InternetPackage[] }).packages;

export function InternetPackageDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openConsultModal } = useAppContext();

  const pkg = allPackages.find((p) => p.slug === slug);

  useEffect(() => {
    if (pkg) {
      document.title = `${pkg.name} | FPT Telecom`;
    }
  }, [pkg]);

  if (!pkg) return <NotFoundPage />;

  const parentCrumb =
    pkg.category === 'combo-camera'
      ? { label: 'FPT Camera', to: '/camera' }
      : pkg.category === 'combo-vvip'
        ? { label: 'Ngoại hạng Anh', to: '/ngoai-hang-anh' }
        : { label: 'Internet gia đình', to: '/internet/gia-dinh' };

  const related = allPackages.filter(
    (p) => p.category === pkg.category && p.slug !== pkg.slug,
  );

  const handleRegister = () =>
    openConsultModal({
      name: pkg.name,
      priceText: `${formatVnd(pkg.price)}/${pkg.priceUnit}`,
      summary: `Download ${pkg.downloadSpeed} / Upload ${pkg.uploadSpeed}`,
      sourceRoute: pkg.detailRoute,
    });

  return (
    <div className="bg-[#F3F3F3] pb-6">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <Breadcrumb
          items={[
            { label: 'Trang chủ', to: '/internet/gia-dinh' },
            parentCrumb,
            { label: pkg.name },
          ]}
        />
      </div>

      {/* Hero Summary Card */}
      <section className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="bg-[#191E67]/5 lg:col-span-6">
              <picture>
                {pkg.images.heroMobile && (
                  <source media="(max-width: 767px)" srcSet={pkg.images.heroMobile} />
                )}
                <img
                  src={pkg.images.heroDesktop || pkg.images.cardDesktop}
                  alt={pkg.name}
                  className="h-full max-h-[420px] w-full object-cover"
                />
              </picture>
            </div>

            <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-6">
              <div>
                {pkg.badges[0] && (
                  <span
                    className="inline-block rounded-full border border-[#F47920]/30 px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: '#FFF5EC',
                      color: pkg.badges[0].textColor || '#F47920',
                    }}
                  >
                    {pkg.badges[0].name}
                  </span>
                )}
                <h1 className="mt-3 text-2xl font-extrabold text-[#170F07] md:text-4xl">
                  {pkg.name}
                </h1>

                <div className="mt-4 flex flex-wrap items-baseline gap-2">
                  <span className="text-sm text-[#666666]">Giá cước chỉ từ</span>
                  <span className="text-3xl font-extrabold text-[#F47920] md:text-4xl">
                    {formatVnd(pkg.price)}
                  </span>
                  <span className="text-sm text-[#666666]">/{pkg.priceUnit}</span>
                </div>
                <p className="mt-1 text-xs text-[#888888]">{pkg.priceNote}</p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-[#F7F7F8] p-3.5">
                    <div className="text-xs text-[#888888]">Tốc độ Download</div>
                    <div className="mt-1 text-lg font-extrabold text-[#191E67]">
                      {pkg.downloadSpeed}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F7F7F8] p-3.5">
                    <div className="text-xs text-[#888888]">Tốc độ Upload</div>
                    <div className="mt-1 text-lg font-extrabold text-[#191E67]">
                      {pkg.uploadSpeed}
                    </div>
                  </div>
                  {pkg.connectedDevices && (
                    <div className="rounded-2xl bg-[#F7F7F8] p-3.5 col-span-2 sm:col-span-1">
                      <div className="text-xs text-[#888888]">Thiết bị kết nối</div>
                      <div className="mt-1 text-lg font-extrabold text-[#191E67]">
                        ≥ {pkg.connectedDevices} thiết bị
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleRegister}
                  className="flex-1 rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F47920] px-6 py-3.5 text-sm font-bold text-white shadow transition hover:brightness-105"
                >
                  Đăng ký ngay
                </button>
                <a
                  href="#tu-van-detail"
                  className="rounded-xl border border-[#D1D1D1] px-5 py-3.5 text-sm font-bold text-[#3D3D3D] transition hover:border-[#F47920] hover:text-[#F47920]"
                >
                  Nhận tư vấn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thông tin chi tiết */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 md:px-8">
        <div className="rounded-2xl bg-white p-5 shadow-sm md:p-8">
          <h2 className="text-xl font-bold text-[#170F07] md:text-2xl">Thông tin chi tiết</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#444444] md:text-base">
            {pkg.detailBullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1 font-bold text-[#F47920]">✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl bg-[#F7F7F8] px-4 py-3 text-xs text-[#666666]">
            Lắp đặt nhanh trong 24–48h, hỗ trợ kỹ thuật 24/7 trong suốt quá trình sử dụng. Thiết bị thực tế có thể thay đổi theo khu vực.
          </p>
        </div>
      </section>

      {/* Nhận thêm trong gói này */}
      {pkg.includedItems.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-4 pt-6 md:px-8">
          <div className="rounded-2xl bg-white p-5 shadow-sm md:p-8">
            <h2 className="text-xl font-bold text-[#170F07] md:text-2xl">
              Nhận thêm trong gói này
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {pkg.includedItems.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col items-center rounded-2xl border border-[#EFEFEF] bg-[#FAFAFA] p-4 text-center"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="mb-3 h-28 w-full object-contain"
                    />
                  )}
                  <p className="text-sm font-bold text-[#170F07]">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Đặc quyền dành riêng cho bạn */}
      {pkg.privileges.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-4 pt-6 md:px-8">
          <div className="rounded-2xl bg-white p-5 shadow-sm md:p-8">
            <h2 className="text-xl font-bold text-[#170F07] md:text-2xl">
              Đặc quyền dành riêng cho bạn
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pkg.privileges.map((priv) => (
                <div
                  key={priv.title}
                  className="rounded-2xl border border-[#EFEFEF] bg-[#FAFAFA] p-5"
                >
                  {priv.icon && (
                    <img
                      src={priv.icon}
                      alt=""
                      loading="lazy"
                      className="mb-3 h-11 w-11 object-contain"
                    />
                  )}
                  <h3 className="text-base font-bold text-[#170F07]">{priv.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                    {priv.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ưu đãi */}
      {pkg.promotionNote && (
        <section className="mx-auto max-w-[1440px] px-4 pt-6 md:px-8">
          <div className="rounded-2xl border border-[#FFD8B8] bg-[#FFF5EC] p-5 md:p-6">
            <h2 className="text-lg font-bold text-[#191E67] md:text-xl">
              Ưu đãi khi đăng ký {pkg.name}
            </h2>
            <p className="mt-2 text-sm font-medium text-[#3D3D3D] md:text-base">
              {pkg.promotionNote}
            </p>
          </div>
        </section>
      )}

      {/* FAQ */}
      <FAQSection title="Câu hỏi thường gặp" items={pkg.faqs} />

      {/* Consultation Form */}
      <ConsultationFormSection
        id="tu-van-detail"
        heading="Bạn cần hỗ trợ tư vấn sản phẩm dịch vụ"
        notice="Để lại họ tên và số điện thoại để được tư vấn gói cước và khuyến mãi mới nhất (chế độ demo frontend, không gửi đơn thật)."
        submitLabel="Nhận tư vấn"
        contextLabel={pkg.name}
      />

      {/* Related Packages */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-4 py-8 md:px-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#170F07] md:text-2xl">Gói cước liên quan</h2>
            <Link to={parentCrumb.to} className="text-sm font-bold text-[#F47920] hover:underline">
              Xem tất cả →
            </Link>
          </div>
          <Carousel ariaLabel="Gói cước liên quan">
            {related.map((rp) => (
              <PackageCard key={rp.slug} pkg={rp} />
            ))}
          </Carousel>
        </section>
      )}

      <StickyPriceBar
        title={pkg.name}
        price={pkg.price}
        unitLabel={pkg.priceUnit}
        ctaLabel="Đăng ký ngay"
        onCtaClick={handleRegister}
      />
    </div>
  );
}
