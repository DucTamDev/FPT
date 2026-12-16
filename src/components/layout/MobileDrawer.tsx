import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import navJson from '../../data/common/navigation.json';
import type { NavigationData } from '../../types/common';

const navData = navJson as NavigationData;

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  isActiveService: (id: string) => boolean;
}

export function MobileDrawer({ open, onClose, isActiveService }: MobileDrawerProps) {
  const { city, openLocationModal, openConsultModal } = useAppContext();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto bg-white p-5 shadow-2xl">
        <div className="mb-5 flex items-center justify-between border-b border-[#EFEFEF] pb-4">
          <img src={navData.brand.logo} alt={navData.brand.name} className="h-8 w-auto" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng menu"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F3F3] text-sm font-bold"
          >
            ✕
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            openLocationModal();
          }}
          className="mb-5 flex items-center justify-between rounded-xl border border-[#E7E7E7] bg-[#FAFAFA] px-3.5 py-2.5 text-sm font-medium"
        >
          <span>Khu vực: <strong>{city.name}</strong></span>
          <span className="text-xs font-semibold text-[#F47920]">Đổi</span>
        </button>

        <nav className="flex-1 space-y-4">
          {navData.navItems.map((item) => {
            const active = isActiveService(item.id);
            return (
              <div key={item.id} className="border-b border-[#F3F3F3] pb-3">
                <Link
                  to={item.path}
                  onClick={onClose}
                  className={`block rounded-lg px-2 py-2 text-base font-bold ${
                    active ? 'text-[#F47920]' : 'text-[#170F07]'
                  }`}
                >
                  {item.label}
                </Link>
                <div className="mt-1 space-y-1 pl-3">
                  {item.anchors.map((a) => (
                    <Link
                      key={a.hash}
                      to={`${item.path}${a.hash}`}
                      onClick={onClose}
                      className="block py-1 text-sm text-[#666666] hover:text-[#F47920]"
                    >
                      {a.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              openConsultModal({
                name: 'Tư vấn lắp đặt dịch vụ FPT',
                summary: 'Internet Wi-Fi 6 / Combo Ngoại hạng Anh / FPT Camera AI',
              });
            }}
            className="w-full rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F47920] py-3 text-sm font-bold text-white"
          >
            Đăng ký tư vấn ngay
          </button>
          <p className="text-center text-xs text-[#888888]">
            Tổng đài hỗ trợ: <strong>{navData.brand.hotline}</strong>
          </p>
        </div>
      </aside>
    </div>
  );
}
