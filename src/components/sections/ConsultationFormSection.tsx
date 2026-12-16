import { useState, type FormEvent } from 'react';
import { useAppContext } from '../../context/AppContext';
import { isValidVnPhone } from '../../utils/format';

interface ConsultationFormSectionProps {
  id?: string;
  heading: string;
  notice: string;
  submitLabel: string;
  contextLabel?: string;
}

export function ConsultationFormSection({
  id = 'tu-van',
  heading,
  notice,
  submitLabel,
  contextLabel,
}: ConsultationFormSectionProps) {
  const { city } = useAppContext();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError('Vui lòng nhập họ tên của bạn.');
      return;
    }
    if (!isValidVnPhone(phone)) {
      setError('Vui lòng nhập số điện thoại Việt Nam hợp lệ (VD: 0912345678).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id={id} className="mx-auto max-w-[1440px] px-4 py-6 md:px-8">
      <div className="rounded-2xl border border-[#FFD8B8] bg-gradient-to-r from-[#FFF7F0] via-white to-[#EEF4FF] p-5 shadow-sm md:p-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#FFEDDB] px-3 py-1 text-xs font-bold text-[#F47920]">
              Tư vấn miễn phí 24/7
            </span>
            <h2 className="mt-2.5 text-xl font-bold text-[#170F07] md:text-2xl">{heading}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#666666] md:text-sm">
              Khu vực hiện tại: <strong>{city.name}</strong>
              {contextLabel ? ` · Gói quan tâm: ${contextLabel}` : ''}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#888888]">{notice}</p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-bold text-emerald-800">
                    ✓ Đã ghi nhận yêu cầu tư vấn (Demo Frontend)
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-700">
                    Khách hàng <strong>{name}</strong> — {phone} ({city.name}). Biểu mẫu chỉ mô phỏng giao diện, không gửi dữ liệu ra ngoài.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                  }}
                  className="shrink-0 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                >
                  Nhập lại
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-12" noValidate>
                <div className="sm:col-span-4">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Họ tên *"
                    aria-label="Họ tên"
                    className="w-full rounded-xl border border-[#D1D1D1] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#F47920]"
                  />
                </div>
                <div className="sm:col-span-5">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Số điện thoại *"
                    aria-label="Số điện thoại"
                    className="w-full rounded-xl border border-[#D1D1D1] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#F47920]"
                  />
                </div>
                <div className="sm:col-span-3">
                  <button
                    type="submit"
                    className="h-full w-full rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F47920] px-5 py-3 text-sm font-bold text-white shadow transition hover:brightness-105"
                  >
                    {submitLabel}
                  </button>
                </div>
                {error && (
                  <p className="text-xs font-medium text-red-600 sm:col-span-12">{error}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
