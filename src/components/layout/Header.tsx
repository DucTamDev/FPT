import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import navJson from '../../data/common/navigation.json';
import type { NavigationData } from '../../types/common';
import { MobileDrawer } from './MobileDrawer';

const navData = navJson as NavigationData;

export function Header() {
  const { pathname } = useLocation();
  const { city, openLocationModal, openConsultModal } = useAppContext();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const isActiveService = (id: string) => {
    if (id === 'internet') return pathname.startsWith('/internet');
    if (id === 'premier-league')
      return pathname.startsWith('/ngoai-hang-anh') || pathname.startsWith('/truyen-hinh-fpt-play');
    if (id === 'camera') return pathname.startsWith('/camera');
    return false;
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_2px_12px_rgba(16,24,40,0.06)]">
        {/* Top Utility Strip */}
        <div className="border-b border-[#EFEFEF] bg-[#FAFAFA] text-xs text-[#555555]">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-1.5 md:px-8">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-[#191E67]">FPT Telecom — Landing dịch vụ</span>
              <span className="hidden text-[#D1D1D1] sm:inline">|</span>
              <span className="hidden sm:inline">Hotline tư vấn: <strong className="text-[#F47920]">{navData.brand.hotline}</strong></span>
            </div>
            <button
              type="button"
              onClick={openLocationModal}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E7E7] bg-white px-2.5 py-1 text-xs font-medium text-[#3D3D3D] transition hover:border-[#F47920] hover:text-[#F47920]"
            >
              {navData.icons.location && (
                <img src={navData.icons.location} alt="" className="h-3.5 w-3.5 object-contain" />
              )}
              <span>Khu vực: <strong>{city.name}</strong></span>
            </button>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-8">
          <div className="flex items-center gap-8">
            <Link to="/internet/gia-dinh" className="flex shrink-0 items-center gap-2">
              <img
                src={navData.brand.logo}
                alt={navData.brand.name}
                className="h-8 w-auto md:h-9"
              />
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Dịch vụ chính">
              {navData.navItems.map((item) => {
                const active = isActiveService(item.id);
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onMouseLeave={() => setHoveredNav(null)}
                  >
                    <Link
                      to={item.path}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                        active
                          ? 'bg-[#FFF3E8] text-[#F47920]'
                          : 'text-[#3D3D3D] hover:bg-[#F7F7F8] hover:text-[#F47920]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] opacity-60">▾</span>
                    </Link>

                    {hoveredNav === item.id && (
                      <div className="absolute left-0 top-full pt-1.5">
                        <div className="w-72 rounded-2xl border border-[#E7E7E7] bg-white p-3 shadow-xl">
                          <p className="mb-2 border-b border-[#F3F3F3] pb-2 text-xs text-[#666666]">
                            {item.description}
                          </p>
                          <ul className="space-y-1">
                            {item.anchors.map((a) => (
                              <li key={a.hash}>
                                <Link
                                  to={`${item.path}${a.hash}`}
                                  onClick={() => setHoveredNav(null)}
                                  className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#3D3D3D] transition hover:bg-[#FFF3E8] hover:text-[#F47920]"
                                >
                                  {a.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                openConsultModal({
                  name: 'Tư vấn lắp đặt dịch vụ FPT',
                  summary: 'Internet Wi-Fi 6 / Combo Ngoại hạng Anh / FPT Camera AI',
                })
              }
              className="hidden rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F47920] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:brightness-105 sm:inline-flex"
            >
              Đăng ký tư vấn
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Mở menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E7E7] text-[#3D3D3D] lg:hidden"
            >
              <span className="text-lg font-bold">☰</span>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        isActiveService={isActiveService}
      />
    </>
  );
}
