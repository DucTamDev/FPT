import { useEffect, type ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidthClass?: string;
  dark?: boolean;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  maxWidthClass = 'max-w-lg',
  dark = false,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto rounded-2xl p-5 shadow-2xl md:p-6 ${
          dark
            ? 'border border-white/15 bg-[#191E67] text-white'
            : 'bg-white text-[#3D3D3D]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          {title ? (
            <h3 className="text-lg font-bold leading-snug md:text-xl">{title}</h3>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
              dark
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-[#F3F3F3] text-[#3D3D3D] hover:bg-[#E7E7E7]'
            }`}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
