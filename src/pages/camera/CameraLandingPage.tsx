import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import landingJson from '../../data/camera/landing.json';
import productsJson from '../../data/camera/products.json';
import camPackagesJson from '../../data/camera/packages.json';
import { useAppContext } from '../../context/AppContext';
import type { CameraLandingData } from '../../types/landing';
import type { CameraProduct } from '../../types/product';
import type { InternetPackage } from '../../types/package';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Carousel } from '../../components/common/Carousel';
import { Modal } from '../../components/common/Modal';
import { PromoMarquee } from '../../components/layout/PromoMarquee';
import { ProductCard } from '../../components/product/ProductCard';
import { PackageCard } from '../../components/package/PackageCard';
import { ConsultationFormSection } from '../../components/sections/ConsultationFormSection';

const landing = landingJson as CameraLandingData;
const allProducts = (productsJson as { products: CameraProduct[] }).products;
const comboPackages = (camPackagesJson as { packages: InternetPackage[] }).packages;

export function CameraLandingPage() {
  const { openConsultModal } = useAppContext();
  const [bannerIdx, setBannerIdx] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  useEffect(() => {
    document.title = landing.meta.title;
  }, []);

  const findProducts = (slugs: string[]) =>
    slugs
      .map((s) => allProducts.find((p) => p.slug === s))
      .filter((p): p is CameraProduct => Boolean(p));

  const bestsellers = findProducts(landing.bestsellersSection.productSlugs);
  const allCameraProducts = findProducts(landing.productsSection.productSlugs);
  const activeBanner = landing.heroBanners[bannerIdx] ?? landing.heroBanners[0];

  return (
    <div className="bg-[#F3F3F3] pb-12">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <Breadcrumb items={[{ label: 'Trang chủ', to: '/internet/gia-dinh' }, { label: 'FPT Camera' }]} />
      </div>

      <PromoMarquee />

      {/* Hero Slider */}
      <section className="relative overflow-hidden bg-[#170F07]">
        {activeBanner && (
          <Link to={activeBanner.targetRoute} className="block">
            <picture>
              {activeBanner.mobileImage && (
                <source media="(max-width: 767px)" srcSet={activeBanner.mobileImage} />
              )}
              <img
                src={activeBanner.desktopImage}
                alt={activeBanner.title}
                className="h-[230px] w-full object-cover sm:h-[320px] md:h-[400px] lg:h-[460px]"
              />
            </picture>
          </Link>
        )}

        <button
          type="button"
          onClick={() =>
            setBannerIdx((i) => (i - 1 + landing.heroBanners.length) % landing.heroBanners.length)
          }
          aria-label="Banner trước"
          className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-lg font-bold shadow hover:bg-[#F47920] hover:text-white md:left-6"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => setBannerIdx((i) => (i + 1) % landing.heroBanners.length)}
          aria-label="Banner tiếp"
          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-lg font-bold shadow hover:bg-[#F47920] hover:text-white md:right-6"
        >
          ›
        </button>

        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
          {landing.heroBanners.map((b, i) => (
            <button
              key={b.title}
              type="button"
              onClick={() => setBannerIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === bannerIdx ? 'w-7 bg-[#F47920]' : 'w-2.5 bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Bestsellers Row */}
      <section id="ban-chay" className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8">
        <div className="mb-5 flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <h1 className="text-2xl font-extrabold text-[#170F07] md:text-3xl">
            {landing.bestsellersSection.title}
          </h1>
          <button
            type="button"
            onClick={() =>
              openConsultModal({
                name: 'Tư vấn lắp đặt FPT Camera AI',
                summary: 'Nhận tư vấn khảo sát vị trí lắp đặt & ưu đãi Cloud An Tâm',
              })
            }
            className="self-start text-sm font-bold text-[#F47920] hover:underline"
          >
            Nhận tư vấn lắp đặt →
          </button>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {bestsellers.map((prod) => (
            <ProductCard key={prod.slug} product={prod} />
          ))}
        </div>
      </section>

      {/* All AI Camera Products */}
      <section id="san-pham" className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#170F07] md:text-3xl">
            {landing.productsSection.title}
          </h2>
          <p className="mt-1 text-sm text-[#666666] md:text-base">
            {landing.productsSection.description}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {allCameraProducts.map((prod) => (
            <ProductCard key={prod.slug} product={prod} />
          ))}
        </div>
      </section>

      {/* Combo Internet + Camera Carousel */}
      <section id="combo-camera" className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#170F07] md:text-3xl">
            {landing.comboSection.title}
          </h2>
          <p className="mt-1 text-sm text-[#666666] md:text-base">
            {landing.comboSection.description}
          </p>
        </div>
        <Carousel ariaLabel="Combo Internet và Camera">
          {comboPackages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </Carousel>
      </section>

      {/* Why Choose FPT Camera */}
      <section className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8">
        <div className="rounded-3xl bg-white p-5 shadow-sm md:p-8">
          <h2 className="text-center text-xl font-bold text-[#170F07] md:text-3xl">
            {landing.whyChoose.title}
          </h2>

          <div
            onClick={() => setVideoModalOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setVideoModalOpen(true)}
            className="group relative mt-6 cursor-pointer overflow-hidden rounded-2xl bg-[#191E67]"
          >
            {landing.whyChoose.videoImage && (
              <img
                src={landing.whyChoose.videoImage}
                alt={landing.whyChoose.videoBannerTitle}
                loading="lazy"
                className="h-56 w-full object-cover opacity-80 transition duration-300 group-hover:scale-[1.02] md:h-80"
              />
            )}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 p-4 text-center text-white">
              <h3 className="max-w-2xl text-lg font-bold md:text-2xl">
                {landing.whyChoose.videoBannerTitle}
              </h3>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#F47920] px-5 py-2.5 text-sm font-bold text-white shadow-lg">
                ▶ Xem giới thiệu FPT Camera
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {landing.whyChoose.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-[#EFEFEF] bg-[#FAFAFA] p-5"
              >
                <h4 className="text-base font-bold text-[#191E67]">{card.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#555555] md:text-sm">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Features */}
      <section className="mx-auto max-w-[1440px] px-4 pt-8 md:px-8">
        <div className="grid grid-cols-1 items-center gap-6 rounded-3xl bg-gradient-to-r from-[#191E67] to-[#283593] p-6 text-white md:p-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-xl font-extrabold md:text-3xl">{landing.appFeatures.title}</h2>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {landing.appFeatures.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 rounded-xl bg-white/10 p-3 text-sm">
                  <span className="font-bold text-[#FBB83B]">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            {landing.appFeatures.image && (
              <img
                src={landing.appFeatures.image}
                alt="Ứng dụng FPT Camera"
                loading="lazy"
                className="w-full rounded-2xl object-cover shadow-xl"
              />
            )}
          </div>
        </div>
      </section>

      {/* Highlight Tech */}
      <section id="cong-nghe" className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#170F07] md:text-3xl">
            {landing.highlightTech.title}
          </h2>
          <p className="mt-1 text-sm text-[#666666] md:text-base">
            {landing.highlightTech.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {landing.highlightTech.cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-[#E7E7E7] bg-white p-5 shadow-sm"
            >
              <h4 className="text-base font-bold text-[#170F07]">{card.title}</h4>
              <ul className="mt-3 space-y-2 text-xs text-[#555555] md:text-sm">
                {card.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="font-bold text-[#F47920]">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section id="giai-thuong" className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8">
        <div className="rounded-3xl bg-white p-5 shadow-sm md:p-8">
          <div className="mb-6 text-center">
            <h2 className="text-xl font-bold text-[#170F07] md:text-3xl">{landing.awards.title}</h2>
            <p className="mt-1 text-sm text-[#666666]">{landing.awards.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {landing.awards.items.map((aw, idx) => (
              <div
                key={`${aw.title}-${idx}`}
                className="rounded-2xl border border-[#FFE1C6] bg-[#FFF9F4] p-4"
              >
                <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F47920]/15 text-sm font-bold text-[#F47920]">
                  ★
                </div>
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#191E67] md:text-sm">
                  {aw.title}
                </h4>
                <p className="mt-1 text-xs text-[#555555]">{aw.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-6">
        <ConsultationFormSection
          id="tu-van-camera"
          heading="Bạn cần tư vấn giải pháp FPT Camera AI phù hợp?"
          notice="Để lại thông tin để được tư vấn số lượng camera trong nhà / ngoài trời và gói lưu trữ Cloud tối ưu (demo frontend, không gửi dữ liệu ra ngoài)."
          submitLabel="Nhận tư vấn"
          contextLabel="FPT Camera AI"
        />
      </div>

      {/* Video Info Modal */}
      <Modal
        open={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        title="FPT Camera AI — Made in Vietnam"
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-4">
          {landing.whyChoose.videoImage && (
            <img
              src={landing.whyChoose.videoImage}
              alt="FPT Camera AI"
              className="w-full rounded-xl object-cover"
            />
          )}
          <p className="text-sm leading-relaxed text-[#555555]">
            Hệ thống Cloud Server của FPT Camera đặt trực tiếp tại Việt Nam đạt chuẩn Data Center Tier III, đảm bảo hình ảnh sắc nét 2K (3MP), cảnh báo AI chính xác và bảo hành 1 đổi 1 trọn đời khi duy trì gói Cloud An Tâm.
          </p>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setVideoModalOpen(false);
                openConsultModal({
                  name: 'Tư vấn FPT Camera AI',
                  summary: 'Camera Play 4 / Camera IQ4S & Cloud An Tâm',
                });
              }}
              className="rounded-xl bg-[#F47920] px-5 py-2.5 text-sm font-bold text-white"
            >
              Đăng ký tư vấn ngay
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
