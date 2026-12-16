import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import landingJson from '../../data/premier-league/landing.json';
import nhaPackagesJson from '../../data/premier-league/packages.json';
import inetPackagesJson from '../../data/internet/packages.json';
import { useAppContext } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import type { PremierLeagueLandingData } from '../../types/landing';
import type { InternetPackage, PremierLeagueCombo } from '../../types/package';
import type { VvipPackage } from '../../types/product';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Carousel } from '../../components/common/Carousel';
import { Modal } from '../../components/common/Modal';
import { PromoMarquee } from '../../components/layout/PromoMarquee';
import { FAQSection } from '../../components/sections/FAQSection';
import { SportzoneSection } from '../../components/sections/SportzoneSection';

const landing = landingJson as PremierLeagueLandingData;
const { combos, vvipPackages } = nhaPackagesJson as {
  combos: PremierLeagueCombo[];
  vvipPackages: VvipPackage[];
};
const inetPackages = (inetPackagesJson as { packages: InternetPackage[] }).packages;

export function PremierLeagueLandingPage() {
  const { city, openLocationModal, openConsultModal } = useAppContext();
  const [chooseModalOpen, setChooseModalOpen] = useState(false);

  useEffect(() => {
    document.title = landing.meta.title;
  }, []);

  const featuredCombos = landing.highlightComparison.featuredIds
    .map((id) => combos.find((c) => c.id === id))
    .filter((c): c is PremierLeagueCombo => Boolean(c));

  const getActiveZonePrice = (combo: PremierLeagueCombo) => {
    if (city.zone === 'inner') {
      return combo.priceInner;
    }
    return combo.priceProvince;
  };

  const hasDetailPage = (id: string) => inetPackages.some((p) => p.slug === id);

  return (
    <div
      className="min-h-screen bg-[#140B3B] pb-12 text-white"
      style={{
        backgroundImage: landing.backgrounds.main
          ? `linear-gradient(180deg, rgba(25,30,103,0.92) 0%, rgba(50,3,56,0.95) 50%, rgba(20,11,59,1) 100%), url(${landing.backgrounds.main})`
          : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <Breadcrumb
          dark
          items={[{ label: 'Trang chủ', to: '/internet/gia-dinh' }, { label: 'Ngoại hạng Anh' }]}
        />
      </div>

      <PromoMarquee dark />

      {/* Hero Banner */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 px-4 py-8 md:px-8 lg:grid-cols-12 lg:py-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-[#FFF370]">
              {landing.backgrounds.eplIcon && (
                <img src={landing.backgrounds.eplIcon} alt="" className="h-5 w-5 object-contain" />
              )}
              <span>{landing.hero.badge}</span>
            </div>

            <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
              {landing.hero.title}
            </h1>
            <p className="text-sm leading-relaxed text-[#D1D1D1] md:text-base">
              {landing.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setChooseModalOpen(true)}
                className="rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F68300] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110"
              >
                Đăng ký ngay
              </button>
              <a
                href="#sportzone"
                className="rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Lịch thi đấu &amp; BXH
              </a>
              <button
                type="button"
                onClick={openLocationModal}
                className="rounded-xl border border-[#FFF370]/40 px-4 py-3.5 text-xs font-semibold text-[#FFF370] hover:bg-white/10"
              >
                Khu vực: {city.name}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
              <picture>
                {landing.hero.mobileImage && (
                  <source media="(max-width: 767px)" srcSet={landing.hero.mobileImage} />
                )}
                <img
                  src={landing.hero.desktopImage}
                  alt={landing.hero.title}
                  className="h-auto w-full object-cover"
                />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight 3-Column Comparison */}
      <section id="bang-so-sanh" className="mx-auto max-w-[1440px] px-4 py-8 md:px-8">
        <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-extrabold md:text-3xl">
              {landing.highlightComparison.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#D1D1D1]">{landing.highlightComparison.subtitle}</p>
          </div>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#FFF370]">
            Đang hiển thị ưu tiên khu vực: {city.zoneLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredCombos.map((combo, i) => {
            const isPopular = i === 1;
            const zonePrice = getActiveZonePrice(combo);
            return (
              <div
                key={combo.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 shadow-xl transition ${
                  isPopular
                    ? 'border-[#FFF370] bg-gradient-to-b from-[#3C175A] to-[#191E67]'
                    : 'border-white/15 bg-[#191E67]/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#00FF85]">
                      {landing.highlightComparison.personas[combo.id]}
                    </span>
                    {isPopular && (
                      <span className="rounded-full bg-[#FFF370] px-3 py-1 text-xs font-extrabold text-[#170F07]">
                        Combo Tiết Kiệm Nhất
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-white">{combo.name}</h3>

                  {/* Province vs Inner Price */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div
                      className={`rounded-2xl border p-3 ${
                        city.zone === 'province'
                          ? 'border-[#FFF370] bg-white/15'
                          : 'border-white/10 bg-black/20'
                      }`}
                    >
                      <div className="text-[11px] text-[#D1D1D1]">Tỉnh &amp; Ngoại thành HN/HCM</div>
                      <div className="mt-1 text-lg font-extrabold text-[#FFF370]">
                        {formatVnd(combo.priceProvince)}
                        <span className="text-xs font-normal text-white/75">/tháng</span>
                      </div>
                    </div>
                    <div
                      className={`rounded-2xl border p-3 ${
                        city.zone === 'inner'
                          ? 'border-[#FFF370] bg-white/15'
                          : 'border-white/10 bg-black/20'
                      }`}
                    >
                      <div className="text-[11px] text-[#D1D1D1]">Nội thành HN/HCM</div>
                      <div className="mt-1 text-lg font-extrabold text-[#03F2FD]">
                        {combo.priceInner ? (
                          <>
                            {formatVnd(combo.priceInner)}
                            <span className="text-xs font-normal text-white/75">/tháng</span>
                          </>
                        ) : (
                          <span className="text-sm text-white/60">Không áp dụng</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Specs rows */}
                  <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs md:text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#D1D1D1]">Tốc độ Download / Upload</dt>
                      <dd className="font-bold text-white">
                        {combo.download} / {combo.upload}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#D1D1D1]">Xem Ngoại hạng Anh</dt>
                      <dd className="font-bold text-[#00FF85]">Đồng thời {combo.concurrentMatches}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#D1D1D1]">Thiết bị truy cập Internet</dt>
                      <dd className="font-bold text-white">{combo.devices}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#D1D1D1]">Nền tảng &amp; Thiết bị</dt>
                      <dd className="font-semibold text-white">Smart TV, Mobile, Web, App</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#D1D1D1]">Trang bị</dt>
                      <dd className="font-semibold text-white">Modem Wi-Fi 6 băng tần kép</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  <Link
                    to={combo.detailRoute}
                    className="inline-flex items-center justify-center rounded-xl border border-white/30 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-white/10 md:text-sm"
                  >
                    Xem chi tiết
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openConsultModal({
                        name: combo.name,
                        priceText: zonePrice
                          ? `${formatVnd(zonePrice)}/tháng (${city.zoneLabel})`
                          : `${formatVnd(combo.priceProvince)}/tháng (Tỉnh & Ngoại thành)`,
                        summary: `Download ${combo.download} · Upload ${combo.upload} · Xem NHA trên ${combo.concurrentMatches}`,
                        sourceRoute: combo.detailRoute,
                      })
                    }
                    className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F68300] px-3 py-2.5 text-xs font-bold text-white shadow transition hover:brightness-110 md:text-sm"
                  >
                    Đăng ký ngay
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sportzone Interactive Tabs (Lịch thi đấu / Kết quả / BXH) */}
      <SportzoneSection onBookMatch={() => setChooseModalOpen(true)} />

      {/* 6 Combo V.VIP Lite Carousel */}
      <section className="mx-auto max-w-[1440px] px-4 py-8 md:px-8">
        <div className="mb-5">
          <h2 className="text-2xl font-extrabold md:text-3xl">{landing.comboSection.title}</h2>
          <p className="mt-1.5 max-w-3xl text-sm text-[#D1D1D1] md:text-base">
            {landing.comboSection.description}
          </p>
        </div>

        <Carousel dark ariaLabel="Bảng giá Combo V.VIP Lite">
          {combos.map((combo) => {
            const hasDetail = hasDetailPage(combo.id);
            return (
              <article
                key={combo.id}
                className="flex min-w-[290px] max-w-[330px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#191E67]/85 shadow-xl"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-black/30">
                    {combo.image && (
                      <img
                        src={combo.image}
                        alt={combo.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#F68300] shadow">
                      {combo.badge}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white">{combo.name}</h3>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-2xl font-extrabold text-[#FFF370]">
                        {formatVnd(combo.priceProvince)}
                      </span>
                      <span className="text-xs text-[#D1D1D1]">/tháng</span>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-white/10 p-2.5 text-xs">
                      <div>
                        <div className="text-white/65">Download</div>
                        <div className="font-bold">{combo.download}</div>
                      </div>
                      <div>
                        <div className="text-white/65">Upload</div>
                        <div className="font-bold">{combo.upload}</div>
                      </div>
                    </div>
                    <ul className="fpt-scroll mt-3 max-h-40 space-y-1.5 overflow-y-auto pr-1 text-xs text-white/90">
                      {combo.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <span className="font-bold text-[#00FF85]">✓</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div
                  className={`grid gap-2.5 border-t border-white/10 p-4 ${
                    hasDetail ? 'grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {hasDetail && (
                    <Link
                      to={`/internet/${combo.id}`}
                      className="inline-flex items-center justify-center rounded-xl border border-white/30 px-3 py-2.5 text-xs font-bold text-white hover:bg-white/10"
                    >
                      Xem chi tiết
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      openConsultModal({
                        name: combo.name,
                        priceText: `${formatVnd(combo.priceProvince)}/tháng`,
                        summary: `Tốc độ ${combo.download}/${combo.upload} · Kết nối ${combo.devices}`,
                      })
                    }
                    className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F68300] px-3 py-2.5 text-xs font-bold text-white hover:brightness-110"
                  >
                    Đăng ký ngay
                  </button>
                </div>
              </article>
            );
          })}
        </Carousel>
      </section>

      {/* Standalone V.VIP 1 & V.VIP 2 */}
      <section id="goi-vvip" className="mx-auto max-w-[1440px] px-4 py-8 md:px-8">
        <div className="mb-5">
          <h2 className="text-2xl font-extrabold md:text-3xl">{landing.vvipSection.title}</h2>
          <p className="mt-1.5 text-sm text-[#D1D1D1] md:text-base">
            {landing.vvipSection.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {vvipPackages.map((vp) => (
            <article
              key={vp.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-[#2B125A] to-[#191E67] p-6 shadow-xl"
            >
              <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
                <div className="overflow-hidden rounded-2xl sm:col-span-5">
                  <img
                    src={vp.cardImageDesktop}
                    alt={vp.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7">
                  <h3 className="text-2xl font-extrabold text-white">{vp.name}</h3>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-[#FFF370]">
                      {formatVnd(vp.basePrice)}
                    </span>
                    <span className="text-xs text-[#D1D1D1]">/tháng (Đã bao gồm VAT)</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-white/90 md:text-sm">
                    {vp.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="font-bold text-[#00FF85]">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                <Link
                  to={vp.detailRoute}
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10"
                >
                  Xem chi tiết
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openConsultModal({
                      name: vp.name,
                      priceText: `${formatVnd(vp.basePrice)}/tháng`,
                      summary: vp.shortDescription,
                      sourceRoute: vp.detailRoute,
                    })
                  }
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F68300] px-4 py-2.5 text-sm font-bold text-white hover:brightness-110"
                >
                  Đăng ký ngay
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Promotions & 4K Ecosystem */}
      <section id="uu-dai" className="mx-auto max-w-[1440px] px-4 py-8 md:px-8">
        <div className="rounded-3xl border border-white/15 bg-gradient-to-r from-[#2D0D4E] to-[#191E67] p-6 md:p-10">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold md:text-3xl">
                {landing.promotionSection.title}
              </h2>
              <p className="mt-2 text-sm text-[#D1D1D1] md:text-base">
                {landing.promotionSection.subtitle}
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {landing.promotionSection.cards.map((c) => (
                  <div
                    key={c.title}
                    className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm"
                  >
                    {c.icon && (
                      <img src={c.icon} alt="" className="mb-2.5 h-10 w-10 object-contain" loading="lazy" />
                    )}
                    <h3 className="text-sm font-bold text-[#FFF370] md:text-base">{c.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/85">{c.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              {landing.promotionSection.bannerImage && (
                <img
                  src={landing.promotionSection.bannerImage}
                  alt="Ưu đãi xem Ngoại Hạng Anh trên FPT Play"
                  loading="lazy"
                  className="w-full rounded-2xl object-cover shadow-xl"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Press News */}
      <section className="mx-auto max-w-[1440px] px-4 py-8 md:px-8">
        <h2 className="mb-5 text-2xl font-extrabold md:text-3xl">{landing.pressNews.title}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {landing.pressNews.items.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-2xl border border-white/15 bg-[#191E67]/75"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-40 w-full object-cover"
                />
              )}
              <div className="p-4">
                {item.logo && (
                  <img
                    src={item.logo}
                    alt={item.source}
                    loading="lazy"
                    className="mb-2 h-5 w-auto object-contain brightness-0 invert"
                  />
                )}
                <h3 className="text-sm font-bold leading-snug text-white">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <FAQSection id="faq-nha" dark title={landing.faqsTitle} items={landing.faqs} />

      {/* Choose VVIP Modal (matching fpt.vn #modal_choose_vvip) */}
      <Modal
        open={chooseModalOpen}
        onClose={() => setChooseModalOpen(false)}
        title="Chọn hình thức đăng ký xem Ngoại Hạng Anh"
        maxWidthClass="max-w-xl"
        dark
      >
        <p className="mb-4 text-sm text-[#D1D1D1]">
          Chọn gói phù hợp theo tình trạng đường truyền Internet tại nhà của bạn:
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              setChooseModalOpen(false);
              openConsultModal({
                name: 'Combo Sky - V.VIP (Chưa có Internet FPT)',
                priceText: `${formatVnd(city.zone === 'inner' ? 269000 : 239000)}/tháng`,
                summary: 'Internet 1Gbps + Truyền hình FPT Play xem trọn Ngoại Hạng Anh 2026-27',
              });
            }}
            className="group overflow-hidden rounded-2xl border border-white/20 bg-white/5 text-left transition hover:border-[#FFF370]"
          >
            <img
              src={landing.hero.modal.notInternetImgDesktop}
              alt="Bạn chưa có Internet FPT"
              className="h-32 w-full object-cover transition group-hover:scale-[1.03]"
            />
            <div className="p-3.5">
              <div className="text-sm font-bold text-[#FFF370]">Bạn chưa có Internet FPT</div>
              <div className="mt-0.5 text-xs text-white/80">
                Đăng ký mới Combo Internet + Ngoại Hạng Anh V.VIP
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setChooseModalOpen(false);
              openConsultModal({
                name: 'Gói FPT Play V.VIP 2 (Đã có Internet)',
                priceText: '160.000đ/tháng',
                summary: 'Xem Ngoại Hạng Anh & FA Cup trên 2 thiết bị cùng lúc',
              });
            }}
            className="group overflow-hidden rounded-2xl border border-white/20 bg-white/5 text-left transition hover:border-[#00FF85]"
          >
            <img
              src={landing.hero.modal.hasInternetImgDesktop}
              alt="Bạn đã có Internet FPT"
              className="h-32 w-full object-cover transition group-hover:scale-[1.03]"
            />
            <div className="p-3.5">
              <div className="text-sm font-bold text-[#00FF85]">Bạn đã có Internet FPT</div>
              <div className="mt-0.5 text-xs text-white/80">
                Đăng ký gói V.VIP 1 / V.VIP 2 trên ứng dụng FPT Play
              </div>
            </div>
          </button>
        </div>
      </Modal>
    </div>
  );
}
