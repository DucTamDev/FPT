import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import landingJson from '../../data/internet/landing.json';
import packagesJson from '../../data/internet/packages.json';
import { useAppContext } from '../../context/AppContext';
import type { InternetLandingData } from '../../types/landing';
import type { InternetPackage } from '../../types/package';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Carousel } from '../../components/common/Carousel';
import { PromoMarquee } from '../../components/layout/PromoMarquee';
import { PackageCard } from '../../components/package/PackageCard';
import { ConsultationFormSection } from '../../components/sections/ConsultationFormSection';
import { FAQSection } from '../../components/sections/FAQSection';

const landing = landingJson as InternetLandingData;
const allPackages = (packagesJson as { packages: InternetPackage[] }).packages;

export function InternetLandingPage() {
  const { city, openLocationModal, openConsultModal } = useAppContext();

  useEffect(() => {
    document.title = landing.meta.title;
  }, []);

  const bySlug = (slugs: string[]) =>
    slugs
      .map((s) => allPackages.find((p) => p.slug === s))
      .filter((p): p is InternetPackage => Boolean(p));

  const comboPackages = bySlug(landing.comboSection.packageSlugs);
  const familyPackages = bySlug(landing.familySection.packageSlugs);

  return (
    <div className="bg-[#F3F3F3] pb-10">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <Breadcrumb items={[{ label: 'Trang chủ', to: '/internet/gia-dinh' }, { label: 'Internet gia đình' }]} />
      </div>

      <PromoMarquee />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#191E67]">
        <picture>
          <source media="(max-width: 767px)" srcSet={landing.hero.mobileImage} />
          <img
            src={landing.hero.desktopImage}
            alt={landing.hero.title}
            className="h-[260px] w-full object-cover sm:h-[340px] md:h-[420px] lg:h-[480px]"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-[#191E67]/85 via-[#191E67]/40 to-transparent" />
        <div className="absolute inset-0 mx-auto flex max-w-[1440px] items-center px-4 md:px-8">
          <div className="max-w-xl text-white">
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-sm">
              Internet Wi-Fi 6 FPT
            </span>
            <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
              {landing.hero.title}
            </h1>
            <p className="mt-2.5 text-sm text-white/90 md:text-base">{landing.hero.subtitle}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  openConsultModal({
                    name: 'Lắp đặt Internet gia đình FPT',
                    summary: 'Nhận ưu đãi giảm 30% cước 3 tháng đầu & Camera AI kèm Cloud',
                  })
                }
                className="rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F47920] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-105"
              >
                {landing.hero.ctaLabel}
              </button>
              <a
                href="#goi-internet"
                className="rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Xem bảng gói cước
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Combo VVIP Carousel */}
      <section id="combo-vvip" className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#170F07] md:text-3xl">
            {landing.comboSection.title}
          </h2>
          <p className="mt-1.5 text-sm text-[#666666] md:text-base">
            {landing.comboSection.description}
          </p>
        </div>
        <Carousel ariaLabel="Gói Combo VVIP">
          {comboPackages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </Carousel>
      </section>

      {/* Internet Gia Đình Carousel */}
      <section id="goi-internet" className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8">
        <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <h2 className="text-xl font-bold text-[#170F07] md:text-3xl">
              {landing.familySection.titleTemplate.replace('{location}', city.name)}
            </h2>
            <p className="mt-1.5 text-sm text-[#666666] md:text-base">
              {landing.familySection.description}
            </p>
          </div>
          <button
            type="button"
            onClick={openLocationModal}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#F47920] bg-white px-4 py-2 text-xs font-bold text-[#F47920] transition hover:bg-[#FFF3E8] md:text-sm"
          >
            <span>Đổi khu vực ({city.name})</span>
          </button>
        </div>
        <Carousel ariaLabel="Gói Internet gia đình">
          {familyPackages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </Carousel>
      </section>

      {/* Promotions Grid */}
      <section id="khuyen-mai" className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8">
        <h2 className="mb-5 text-xl font-bold text-[#170F07] md:text-2xl">
          {landing.promotions.heading}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {landing.promotions.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#E7E7E7] bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              {item.icon && (
                <img src={item.icon} alt="" className="mb-3 h-11 w-11 object-contain" loading="lazy" />
              )}
              <h3 className="text-base font-bold text-[#170F07]">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation Form */}
      <div className="pt-4">
        <ConsultationFormSection
          heading={landing.consultationForm.heading}
          notice={landing.consultationForm.notice}
          submitLabel={landing.consultationForm.submitLabel}
          contextLabel="Internet gia đình FPT"
        />
      </div>

      {/* Comparison Tables */}
      <section id="bang-gia" className="mx-auto max-w-[1440px] px-4 pt-8 md:px-8">
        <div className="rounded-2xl bg-white p-5 shadow-sm md:p-8">
          <h2 className="text-xl font-bold text-[#170F07] md:text-2xl">
            {landing.comparisonTables.heading}
          </h2>

          {/* Table 1: Internet Only */}
          <div className="mt-6">
            <h3 className="mb-3 text-base font-bold text-[#191E67] md:text-lg">
              {landing.comparisonTables.internetOnly.title}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E7E7E7] bg-[#F7F7F8] text-[#170F07]">
                    <th className="p-3 font-bold">Tên gói</th>
                    <th className="p-3 font-bold">Tốc độ</th>
                    <th className="p-3 font-bold">Thiết bị đi kèm</th>
                    <th className="p-3 font-bold">Phù hợp</th>
                    <th className="p-3 font-bold">Giá cước</th>
                    <th className="p-3 text-right font-bold">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEFEF]">
                  {landing.comparisonTables.internetOnly.rows.map((row) => (
                    <tr key={row.slug} className="hover:bg-[#FFF9F4]">
                      <td className="p-3 font-bold text-[#170F07]">{row.name}</td>
                      <td className="p-3 font-semibold text-[#0073FF]">{row.speed}</td>
                      <td className="p-3 text-[#555555]">{row.equipment}</td>
                      <td className="p-3 text-[#555555]">{row.suitable}</td>
                      <td className="p-3 font-extrabold text-[#F47920]">{row.price}</td>
                      <td className="p-3 text-right">
                        {row.detailRoute ? (
                          <Link
                            to={row.detailRoute}
                            className="inline-block rounded-lg border border-[#F47920] px-3 py-1.5 text-xs font-bold text-[#F47920] transition hover:bg-[#F47920] hover:text-white"
                          >
                            Xem chi tiết
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              openConsultModal({
                                name: row.name,
                                priceText: `${row.price}/tháng`,
                                summary: `${row.speed} · ${row.equipment}`,
                              })
                            }
                            className="inline-block rounded-lg bg-[#F47920] px-3 py-1.5 text-xs font-bold text-white transition hover:brightness-105"
                          >
                            Đăng ký
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Combo */}
          <div className="mt-8">
            <h3 className="mb-3 text-base font-bold text-[#191E67] md:text-lg">
              {landing.comparisonTables.combo.title}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E7E7E7] bg-[#F7F7F8] text-[#170F07]">
                    <th className="p-3 font-bold">Tên gói</th>
                    <th className="p-3 font-bold">Tốc độ (Down/Up)</th>
                    <th className="p-3 font-bold">Thiết bị đi kèm</th>
                    <th className="p-3 font-bold">Phù hợp &amp; quyền lợi</th>
                    <th className="p-3 font-bold">Giá tham khảo</th>
                    <th className="p-3 text-right font-bold">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEFEF]">
                  {landing.comparisonTables.combo.rows.map((row) => (
                    <tr key={row.slug} className="hover:bg-[#FFF9F4]">
                      <td className="p-3 font-bold text-[#170F07]">{row.name}</td>
                      <td className="p-3 font-semibold text-[#0073FF]">{row.speed}</td>
                      <td className="p-3 text-[#555555]">{row.equipment}</td>
                      <td className="p-3 text-[#555555]">{row.suitable}</td>
                      <td className="p-3 font-extrabold text-[#F47920]">{row.price}</td>
                      <td className="p-3 text-right">
                        <Link
                          to={row.detailRoute}
                          className="inline-block rounded-lg border border-[#F47920] px-3 py-1.5 text-xs font-bold text-[#F47920] transition hover:bg-[#F47920] hover:text-white"
                        >
                          Xem chi tiết
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Rich SEO Article & Images */}
      <section className="mx-auto max-w-[1440px] px-4 pt-8 md:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-2xl bg-white p-5 shadow-sm md:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-xl font-bold text-[#170F07] md:text-2xl">{landing.article.title}</h2>
            <p className="text-sm leading-relaxed text-[#555555] md:text-base">{landing.article.intro}</p>
            <h3 className="pt-2 text-lg font-bold text-[#191E67]">{landing.article.whyTitle}</h3>
            <p className="text-sm font-semibold text-[#F47920]">{landing.article.whySubtitle}</p>
            {landing.article.whyParagraphs.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed text-[#555555]">
                {para}
              </p>
            ))}
            <h3 className="pt-2 text-lg font-bold text-[#191E67]">{landing.article.closingTitle}</h3>
            <p className="text-sm leading-relaxed text-[#555555]">{landing.article.closingBody}</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {landing.article.images.filter(Boolean).map((img, i) => (
              <img
                key={img}
                src={img}
                alt={`Internet gia đình FPT ${i + 1}`}
                loading="lazy"
                className="h-48 w-full rounded-xl object-cover shadow-sm"
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        id="faq"
        title="Câu hỏi thường gặp khi lắp mạng FPT cho gia đình"
        subtitle="FPT luôn sẵn sàng tư vấn, giúp gia đình bạn đưa ra lựa chọn Internet thông thái."
        items={landing.faqs}
      />
    </div>
  );
}
