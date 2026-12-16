import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="rounded-full bg-[#FFF5EC] px-4 py-1.5 text-sm font-bold text-[#F47920]">
        404 — Không tìm thấy trang
      </div>
      <h1 className="mt-4 text-2xl font-extrabold text-[#170F07] md:text-4xl">
        Đường dẫn không tồn tại
      </h1>
      <p className="mt-3 text-sm text-[#666666] md:text-base">
        Vui lòng chọn một trong ba trang dịch vụ chính của FPT Telecom bên dưới:
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/internet/gia-dinh"
          className="rounded-xl bg-[#F47920] px-5 py-3 text-sm font-bold text-white shadow hover:brightness-105"
        >
          Internet gia đình
        </Link>
        <Link
          to="/ngoai-hang-anh"
          className="rounded-xl bg-[#191E67] px-5 py-3 text-sm font-bold text-white shadow hover:brightness-110"
        >
          Ngoại hạng Anh
        </Link>
        <Link
          to="/camera"
          className="rounded-xl border border-[#D1D1D1] bg-white px-5 py-3 text-sm font-bold text-[#3D3D3D] hover:border-[#F47920] hover:text-[#F47920]"
        >
          FPT Camera
        </Link>
      </div>
    </div>
  );
}
