# Phase 1: Website Analysis — Clone FPT Service Websites (Landing-Focused Scope)

> **Tài liệu phân tích kỹ thuật (Phase 1 — Đã cập nhật theo phản hồi phạm vi)**  
> Tập trung hoàn toàn vào **3 trang Landing Page dịch vụ FPT** và các **trang chi tiết gói cước / sản phẩm** đi kèm. **Loại bỏ hoàn toàn** các thành phần thừa như Login, Register/Checkout riêng, và các liên kết ngoài phạm vi 3 dịch vụ.

---

## 1. Website Overview & Visual Design System

Ba trang dịch vụ mục tiêu trên `fpt.vn`:
1. **Internet gia đình (`https://fpt.vn/internet/gia-dinh`)** — Next.js App Router + Tailwind CSS (nền sáng `#F3F3F3` / `#FFFFFF`, nhấn cam `#F47920` và xanh dương `#0073FF` / `#191E67`).
2. **Ngoại hạng Anh (`https://fpt.vn/ngoai-hang-anh/`)** — EPL Dark/Purple Landing Theme (nền tối `#320338` / `#3C175A` / `#191E67`, nhấn cam `#F68300`, vàng `#FFF370` / `#FBB83B`, xanh neon `#00FF85` / `#03F2FD`).
3. **FPT Camera (`https://fpt.vn/camera`)** — Next.js App Router + Tailwind CSS (nền sáng `#F3F3F3` / `#FFFFFF`, nhấn cam `#F47920` / `#FF4F1A`, xanh dương `#0073FF`).

### Typography & Responsive
- **Fonts (nội bộ `.woff2`):** `SF Pro Display` (`sfProDisplay`) & `Be Vietnam Pro` (`beVietnam`).
- **Container:** Max-width `1280px` / `1440px` (hero full-bleed `1920px`).
- **Breakpoints:** Mobile (`< 768px`), Tablet (`768px – 1023px`), Desktop (`>= 1024px`).

---

## 2. Total Page Count & Unique Page Templates

### Tổng số trang: **23 trang dịch vụ** (+ `/` redirect và `*` 404 = **25 routes**)
- **3 trang Landing chính:**
  - `/internet/gia-dinh`
  - `/ngoai-hang-anh` (tích hợp Lịch thi đấu / Kết quả / Bảng xếp hạng ngay trong Tabs trên trang, không tách trang con)
  - `/camera`
- **15 trang chi tiết gói Internet & Combo (`/internet/:slug`):**
  - 5 gói Internet lẻ trên carousel: `goi-giga-f1`, `goi-sky-f1`, `goi-sky-f2`, `goi-meta`, `goi-meta-f1`
  - 4 gói Combo Internet + V.VIP trên Internet gia đình / NHA: `combo-internet-giga-vvip-lite`, `combo-internet-sky-vvip-lite`, `combo-internet-meta-vvip-lite`, `combo-internet-speedx1-vvip-lite`
  - 6 gói Combo Internet + Camera trên FPT Camera: `goi-giga-eyes3-iq4s`, `goi-giga-eyes3-play4`, `goi-sky-eyes3-iq4s`, `goi-sky-eyes3-play4`, `goi-sky-iq4s-an-tam-7`, `goi-sky-play4-an-tam-7-vip`
- **3 trang chi tiết sản phẩm Camera AI (`/camera/:slug`):**
  - `camera-play-4-cloud`, `camera-iq4s-cloud`, `combo-3-camera-cloud`
- **2 trang chi tiết gói FPT Play V.VIP (`/truyen-hinh-fpt-play/:slug`):**
  - `goi-vvip1`, `goi-vvip2`

### Số lượng Page Template duy nhất: **5 Templates** (+ `NotFoundPage`)
1. **T1 — Internet Gia Đình Landing Template** (`/internet/gia-dinh`)
2. **T2 — Ngoại Hạng Anh Landing Template** (`/ngoai-hang-anh`)
3. **T3 — FPT Camera Landing Template** (`/camera`)
4. **T4 — Internet & Combo Package Detail Template** (`/internet/:slug` — dùng chung cho 15 gói)
5. **T5 — Product & Subscription Detail Template** (`/camera/:slug` và `/truyen-hinh-fpt-play/:slug` — dùng chung cho 5 sản phẩm/gói)

---

## 3. Complete Route Inventory

| # | Route (Local) | Source URL (`fpt.vn`) | Service | Page Name | Type | Template | Main Components |
|---|---|---|---|---|---|---|---|
| 1 | `/internet/gia-dinh` | `https://fpt.vn/internet/gia-dinh` | Internet | Internet gia đình FPT | Landing | T1 | Header, Breadcrumb, PromoMarquee, CategoryBanner, PackageCarousel, PromoCards, ConsultationForm, ComparisonTables, FAQAccordion, RichArticle, Footer |
| 2 | `/ngoai-hang-anh` | `https://fpt.vn/ngoai-hang-anh/` | Premier League | Xem Ngoại Hạng Anh 2026-27 trên FPT Play | Landing | T2 | Header, EplBreadcrumb, HeroSwiper, HighlightComparison, SportzoneTabs (Lịch/Kết quả/BXH), PackageCarousel, VvipCards, PromoSection, NewsCarousel, FAQAccordion, Footer |
| 3 | `/camera` | `https://fpt.vn/camera` | Camera | FPT Camera AI thông minh | Landing | T3 | Header, Breadcrumb, PromoMarquee, BannerWithProductGrid, DeviceRow, PackageCarousel, WhyChooseSection, AppFeaturesSection, HighlightTechGrid, AwardsGrid, Footer |
| 4–8 | `/internet/goi-giga-f1`, `goi-sky-f1`, `goi-sky-f2`, `goi-meta`, `goi-meta-f1` | `https://fpt.vn/internet/<slug>` | Internet | Chi tiết 5 gói Internet gia đình | Detail | T4 | Breadcrumb, DetailHero, BulletDetails, IncludedEquipment, PrivilegesGrid, PromoTag, FAQAccordion, ConsultationForm, StickyPriceBar |
| 9–12 | `/internet/combo-internet-{giga,sky,meta,speedx1}-vvip-lite` | `https://fpt.vn/internet/<slug>` | Internet / EPL | Chi tiết 4 gói Combo V.VIP | Detail | T4 | Same as T4 |
| 13–18 | `/internet/goi-{giga,sky}-eyes3-{iq4s,play4}`, `goi-sky-iq4s-an-tam-7`, `goi-sky-play4-an-tam-7-vip` | `https://fpt.vn/internet/<slug>` | Camera / Internet | Chi tiết 6 gói Combo Internet + Camera | Detail | T4 | Same as T4 |
| 19–21 | `/camera/camera-play-4-cloud`, `camera-iq4s-cloud`, `combo-3-camera-cloud` | `https://fpt.vn/camera/<slug>` | Camera | Chi tiết 3 sản phẩm Camera AI | Product | T5 | Breadcrumb, ProductGallery, VariantSelector (Cloud + Cycle + Qty), SpecsTabs, RichContent, StickyPriceBar |
| 22–23 | `/truyen-hinh-fpt-play/goi-vvip1`, `goi-vvip2` | `https://fpt.vn/truyen-hinh-fpt-play/<slug>` | Premier League | Chi tiết 2 gói V.VIP 1 & V.VIP 2 | Product | T5 | Breadcrumb, ProductGallery, CycleSelector (1/3/6/12 tháng), ProductInfo, StickyPriceBar |
| 24 | `/` | — | Common | Redirect -> `/internet/gia-dinh` | Redirect | — | Navigate |
| 25 | `*` | — | Common | Không tìm thấy trang | System | NotFound | NotFoundView |

---

## 4. Quy tắc điều hướng & Tương tác (Không Login / Register / Link thừa)

- **Header & Navigation:** Chỉ chứa logo FPT Telecom và điều hướng trực tiếp giữa 3 dịch vụ chính (`Internet gia đình`, `Ngoại hạng Anh`, `FPT Camera`) cùng nút `Chọn vị trí` (cập nhật giá hiển thị theo tỉnh/thành) và anchor cuộn tới các mục trong trang (`Bảng giá`, `Khuyến mãi`, `FAQ`, `Tư vấn`). **Không có nút Đăng nhập, Không có trang Register/Checkout riêng, Không có link tới dịch vụ ngoài phạm vi.**
- **Hành động CTA (`Đăng ký ngay` / `Mua ngay` / `Nhận tư vấn`):**
  - Mở **Modal Tư vấn nhanh** ngay trên trang (hiển thị gói/cấu hình đã chọn + form Họ tên, SĐT, Tỉnh/Thành — xác nhận demo phía client, không gửi backend) hoặc cuộn xuống form tư vấn có sẵn trên trang.
- **Ngoại hạng Anh Sportzone:** 3 tab `Lịch thi đấu`, `Kết quả`, `Bảng xếp hạng` hoạt động trực tiếp trên trang `/ngoai-hang-anh` bằng dữ liệu JSON nội bộ.
- **Các gói không có trang chi tiết riêng trên `fpt.vn`** (`goi-giga-f2`, `goi-giga-f3`, `goi-sky-f3`, `combo-internet-lux500-vvip-lite`, `combo-internet-lux800-vvip-lite` trong bảng so sánh): nút CTA mở **Modal Tư vấn gói đã chọn** thay vì chuyển sang trang đăng ký rời.
