import { useState } from 'react';
import { Link } from 'react-router-dom';
import navJson from '../../data/common/navigation.json';
import type { NavigationData } from '../../types/common';

const navData = navJson as NavigationData;

export function Footer() {
  const [openCol, setOpenCol] = useState<number | null>(0);

  return (
    <footer className="border-t border-[#E7E7E7] bg-white text-[#3D3D3D]">
      <div className="mx-auto max-w-[1440px] px-4 py-10 md:px-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Brand & Legal Info */}
          <div className="space-y-3 lg:col-span-5">
            <Link to="/internet/gia-dinh" className="inline-block">
              <img
                src={navData.brand.footerLogo || navData.brand.logo}
                alt={navData.brand.name}
                className="h-9 w-auto"
              />
            </Link>
            <div className="space-y-1.5 text-xs leading-relaxed text-[#666666] md:text-sm">
              <p className="font-bold text-[#170F07]">{navData.footer.companyName}</p>
              <p>{navData.footer.address}</p>
              <p>{navData.footer.representative}</p>
              <p>{navData.footer.businessLicense}</p>
              <p>{navData.footer.telecomLicense}</p>
              <p className="pt-1">
                Email: <strong>{navData.brand.email}</strong> · ĐT: <strong>{navData.brand.phone}</strong>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {navData.icons.facebook && (
                <img src={navData.icons.facebook} alt="Facebook FPT" className="h-7 w-7 object-contain" />
              )}
              {navData.icons.youtube && (
                <img src={navData.icons.youtube} alt="YouTube FPT" className="h-7 w-7 object-contain" />
              )}
              {navData.icons.zalo && (
                <img src={navData.icons.zalo} alt="Zalo FPT" className="h-7 w-7 object-contain" />
              )}
              {navData.icons.instagram && (
                <img src={navData.icons.instagram} alt="Instagram FPT" className="h-7 w-7 object-contain" />
              )}
              {navData.brand.bctBadge && (
                <img
                  src={navData.brand.bctBadge}
                  alt="Đã thông báo Bộ Công Thương"
                  className="h-8 w-auto object-contain"
                />
              )}
            </div>
          </div>

          {/* Link Columns (Accordion on mobile, 3 cols on desktop) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-7 lg:gap-8">
            {navData.footer.columns.map((col, idx) => {
              const isOpen = openCol === idx;
              return (
                <div key={col.title} className="border-b border-[#F0F0F0] pb-3 md:border-none md:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenCol(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between py-1 text-left text-sm font-bold text-[#170F07] md:pointer-events-none md:mb-3 md:text-base"
                  >
                    <span>{col.title}</span>
                    <span className="text-xs text-[#888888] md:hidden">{isOpen ? '−' : '+'}</span>
                  </button>
                  <div className={`${isOpen ? 'block' : 'hidden'} mt-2 space-y-2 md:block`}>
                    {col.links?.map((lk) => (
                      <Link
                        key={lk.path}
                        to={lk.path}
                        className="block text-sm text-[#555555] transition hover:text-[#F47920]"
                      >
                        {lk.label}
                      </Link>
                    ))}
                    {col.items?.map((txt) => (
                      <p key={txt} className="text-sm text-[#555555]">
                        {txt}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 border-t border-[#EFEFEF] pt-4 text-center text-xs text-[#888888]">
          Bản quyền giao diện mô phỏng tĩnh (Frontend-only Landing Showcase) — Dữ liệu tham khảo từ hệ thống dịch vụ FPT Telecom.
        </div>
      </div>
    </footer>
  );
}
