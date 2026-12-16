# Phase 3: Architecture & Data Modeling

## 1. Kiến trúc tổng thể
Dự án là ứng dụng frontend tĩnh (SPA) sử dụng **React 18 + TypeScript (strict) + Vite + Tailwind CSS v4 + React Router DOM v6**, không phụ thuộc backend/CMS/API ngoài và 100% tài nguyên (ảnh, icon SVG, font `.woff2`) được phục vụ từ `public/assets/`.

## 2. Cấu trúc thư mục
```text
FPT/
├── docs/
│   ├── website-analysis.md       # Phase 1: Phân tích nguồn & Route inventory
│   ├── assets-inventory.md       # Phase 2: Kiểm kê toàn bộ assets cục bộ
│   └── architecture.md           # Phase 3: Kiến trúc & mô hình dữ liệu
├── public/
│   └── assets/
│       ├── common/               # Logo FPT, BCT, social icons, UI icons, fonts (.woff2)
│       ├── internet/             # Banners, card & hero từng gói Internet/Combo
│       ├── premier-league/       # Banners EPL, backgrounds, Combo V.VIP, news, 20 club crests
│       └── camera/               # Banners, gallery Camera Play 4 / IQ4S / Combo 3, combo cards
└── src/
    ├── components/
    │   ├── common/               # Accordion, Badge, Breadcrumb, Button, Carousel, Modal, Tabs, LocationModal, QuickConsultModal
    │   ├── layout/               # Header, MobileDrawer, PromoMarquee, Footer, MainLayout
    │   ├── package/              # PackageCard, PackageComparisonTable, StickyPriceBar
    │   ├── product/              # ProductCard, ProductGallery, VariantSelector, SpecsTable
    │   └── sections/             # HeroBanner, ConsultationFormSection, FAQSection, SportzoneSection, PressNewsSection
    ├── context/
    │   └── LocationContext.tsx   # Trạng thái tỉnh/thành & Modal tư vấn nhanh dùng chung toàn app
    ├── data/
    │   ├── common/               # navigation.json, locations.json
    │   ├── internet/             # landing.json, packages.json
    │   ├── premier-league/       # landing.json, packages.json, sportzone.json
    │   └── camera/               # landing.json, products.json, packages.json
    ├── pages/
    │   ├── internet/             # InternetLandingPage.tsx, InternetPackageDetailPage.tsx
    │   ├── premier-league/       # PremierLeagueLandingPage.tsx
    │   ├── camera/               # CameraLandingPage.tsx
    │   ├── shared/               # ProductPurchaseDetailPage.tsx (dùng chung Camera & V.VIP)
    │   └── NotFoundPage.tsx
    ├── routes/
    │   └── AppRouter.tsx         # Định nghĩa tập trung 25 routes
    ├── types/                    # TypeScript interfaces cho toàn bộ JSON
    └── utils/
        └── format.ts             # Định dạng tiền VND, validate số điện thoại VN
```

## 3. Chiến lược Template & Tái sử dụng
- **5 Page Templates** phục vụ toàn bộ 23 trang dịch vụ (không lặp component cho từng gói):
  1. `InternetLandingPage` (`/internet/gia-dinh`)
  2. `PremierLeagueLandingPage` (`/ngoai-hang-anh` — tích hợp Sportzone Lịch thi đấu / Kết quả / BXH dạng Tabs)
  3. `CameraLandingPage` (`/camera`)
  4. `InternetPackageDetailPage` (`/internet/:slug` — 15 gói Internet & Combo)
  5. `ProductPurchaseDetailPage` (`/camera/:slug` và `/truyen-hinh-fpt-play/:slug` — 3 sản phẩm Camera AI + 2 gói V.VIP 1/2)

## 4. Tương tác Frontend-only
- **LocationContext:** Cho phép người dùng đổi khu vực (`Hà Nội`, `Hồ Chí Minh`, `Đà Nẵng`, `Tỉnh/Thành khác`) ở Header; tự động cập nhật tiêu đề theo khu vực và giá hiển thị Tỉnh vs Nội thành HN/HCM ở bảng Ngoại hạng Anh.
- **QuickConsultModal & ConsultationFormSection:** Xác thực dữ liệu nhập (Họ tên bắt buộc, SĐT Việt Nam 10 chữ số, đồng ý điều khoản) và hiển thị xác nhận mô phỏng ngay trên trình duyệt (không gửi API ngoài).
- **VariantSelector:** Trên trang chi tiết Camera/V.VIP, tự động tính `Tạm tính = (Giá thiết bị + Giá gói Cloud) × Số lượng` theo chu kỳ `1/3/6/12 tháng`.
