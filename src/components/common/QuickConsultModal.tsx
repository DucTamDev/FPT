import { useEffect, useState, type FormEvent } from 'react';
import { useAppContext } from '../../context/AppContext';
import { isValidVnPhone } from '../../utils/format';
import { Modal } from './Modal';

export function QuickConsultModal() {
  const { consultTarget, closeConsultModal, city, cities, setCityById } =
    useAppContext();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; agreed?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (consultTarget) {
      setSubmitted(false);
      setErrors({});
    }
  }, [consultTarget]);

  if (!consultTarget) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErr: { name?: string; phone?: string; agreed?: string } = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErr.name = 'Vui lòng nhập họ tên đầy đủ.';
    }
    if (!isValidVnPhone(phone)) {
      nextErr.phone = 'Số điện thoại Việt Nam chưa hợp lệ (VD: 0912345678).';
    }
    if (!agreed) {
      nextErr.agreed = 'Vui lòng đồng ý điều khoản tư vấn.';
    }
    setErrors(nextErr);
    if (Object.keys(nextErr).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <Modal
      open={Boolean(consultTarget)}
      onClose={closeConsultModal}
      title="Đăng ký tư vấn dịch vụ FPT"
      maxWidthClass="max-w-md"
    >
      <div className="mb-4 rounded-xl border border-[#F47920]/30 bg-[#FFF7F0] p-3.5">
        <div className="text-xs font-medium text-[#888888]">Gói / Sản phẩm đang chọn</div>
        <div className="mt-0.5 text-base font-bold text-[#191E67]">{consultTarget.name}</div>
        {consultTarget.priceText && (
          <div className="mt-0.5 text-sm font-bold text-[#F47920]">{consultTarget.priceText}</div>
        )}
        {consultTarget.summary && (
          <div className="mt-1 text-xs text-[#555555]">{consultTarget.summary}</div>
        )}
      </div>

      {submitted ? (
        <div className="space-y-4 py-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600">
            ✓
          </div>
          <h4 className="text-lg font-bold text-[#170F07]">Đã ghi nhận thông tin tư vấn (Demo)</h4>
          <p className="text-sm leading-relaxed text-[#555555]">
            Cảm ơn <strong>{fullName}</strong> ({phone}) tại khu vực <strong>{city.name}</strong> đã quan tâm gói{' '}
            <strong>{consultTarget.name}</strong>.
          </p>
          <p className="rounded-lg bg-[#F3F3F3] px-3 py-2 text-xs text-[#666666]">
            Lưu ý: Đây là bản mô phỏng giao diện frontend, biểu mẫu không gửi dữ liệu hay tạo đơn hàng thật tới máy chủ bên ngoài.
          </p>
          <button
            type="button"
            onClick={closeConsultModal}
            className="w-full rounded-xl bg-[#F47920] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#e06610]"
          >
            Đóng
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3D3D3D]">
              Họ tên <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nhập họ và tên"
              className="w-full rounded-xl border border-[#D1D1D1] px-3.5 py-2.5 text-sm outline-none transition focus:border-[#F47920]"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3D3D3D]">
              Số điện thoại <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="VD: 0912 345 678"
              className="w-full rounded-xl border border-[#D1D1D1] px-3.5 py-2.5 text-sm outline-none transition focus:border-[#F47920]"
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3D3D3D]">
              Khu vực lắp đặt
            </label>
            <select
              value={city.id}
              onChange={(e) => setCityById(e.target.value)}
              className="w-full rounded-xl border border-[#D1D1D1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#F47920]"
            >
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.zoneLabel})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3D3D3D]">
              Ghi chú thêm (không bắt buộc)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Khung giờ liên hệ thuận tiện..."
              className="w-full rounded-xl border border-[#D1D1D1] px-3.5 py-2.5 text-sm outline-none transition focus:border-[#F47920]"
            />
          </div>

          <label className="flex items-start gap-2 text-xs text-[#666666]">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 accent-[#F47920]"
            />
            <span>
              Đồng ý để FPT Telecom liên hệ tư vấn gói dịch vụ phù hợp (chế độ demo frontend, không gửi đơn thật).
            </span>
          </label>
          {errors.agreed && <p className="text-xs text-red-600">{errors.agreed}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F47920] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
          >
            Gửi yêu cầu tư vấn
          </button>
        </form>
      )}
    </Modal>
  );
}
