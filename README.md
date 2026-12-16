# FPT Service Landing Websites Clone (Frontend-only)

Dự án frontend tĩnh mô phỏng giao diện và trải nghiệm 3 trang dịch vụ FPT Telecom:
1. **Internet gia đình** (`/internet/gia-dinh`)
2. **Ngoại hạng Anh** (`/ngoai-hang-anh`)
3. **FPT Camera** (`/camera`)

Kèm theo toàn bộ các trang chi tiết gói cước Internet/Combo (`/internet/:slug`), sản phẩm Camera AI (`/camera/:slug`), và gói FPT Play V.VIP (`/truyen-hinh-fpt-play/:slug`).

## Công nghệ sử dụng
- **React 18** + **TypeScript (strict)**
- **Vite 6**
- **Tailwind CSS v4**
- **React Router DOM v6**
- Dữ liệu tĩnh tách biệt hoàn toàn trong `src/data/*.json` và toàn bộ hình ảnh/icon/font `.woff2` lưu cục bộ trong `public/assets/`.
- Không sử dụng backend, database, API ngoài hay luồng login/register rời; các biểu mẫu tư vấn hoạt động mô phỏng phía client.

## Cài đặt & Chạy dự án

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
```

## Tài liệu dự án
- [docs/website-analysis.md](./docs/website-analysis.md) — Phân tích website nguồn & danh sách routes
- [docs/assets-inventory.md](./docs/assets-inventory.md) — Kiểm kê tài nguyên hình ảnh/font nội bộ
- [docs/architecture.md](./docs/architecture.md) — Kiến trúc component, JSON và templates
