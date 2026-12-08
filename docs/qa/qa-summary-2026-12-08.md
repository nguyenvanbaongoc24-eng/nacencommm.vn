# TÓM TẮT QA SAU BATCH 1 P0 — NACENCOMM (2026-12-08)

## 1. Môi trường & Trạng thái nhánh
- **Nhánh làm việc:** `fix/batch-1-p0` (tạo từ `feat/ag-partners-awards`, chưa merge `main`, chưa push).
- **Xác minh bắt buộc (`npm run verify`):** `eslint` PASS (0 lỗi) • `tsc --noEmit` PASS (0 lỗi) • `next build` PASS (46/46 trang + `/api/leads` + `/cam-on`).
- **Playwright Batch 1 (`tests/qa/*.spec.ts`):** **10/10 PASS** (QA-001 parity, 5/5 PDF HTTP 200, axe-core forms 0 lỗi, `?product=slug` preselect + bỏ qua slug sai, CLS `/quote` ≤ 0.02 ở 768 & 1920).
- **POST `/api/leads`:** Invalid → `400`, Honeypot → `400`, Valid → `201` (lưu `ipHash` SHA-256 có muối, không lưu IP thô, `consentVersion: 2026-12-08-v1`).

## 2. Kết quả xử lý Batch 1 P0 (so với trước khi sửa)
- **QA-001 (P0 — Preview crash React #441):** **ĐÃ SỬA TRONG MÃ** (timeout 5s, retry 1 lần, fallback snapshot mock, `app/error.tsx`, `app/global-error.tsx`, `SectionErrorBoundary`). *Lưu ý:* Preview URL cũ trên Vercel chưa có commit này cho tới khi push.
- **QA-002 (P0 — PDF pháp lý 404):** **ĐÃ SỬA** (`DIEU_KIEN_CHUNG_V5_677b69030a.pdf` → **5/5 PDF HTTP 200**).
- **QA-003 (P0 — Thiếu ô đồng ý dữ liệu):** **ĐÃ SỬA** (`LeadConsentField` bắt buộc, không tích sẵn, lưu `consent_at` & `consent_version`, kèm `docs/privacy-notes.md`).
- **QA-004 (P1 — Form giả lập):** **ĐÃ SỬA** (`POST /api/leads`, `LeadStore` Postgres/Neon + FileStore dev, Resend email, webhook adapter, honeypot + Turnstile + rate-limit 5/giờ, trang `/cam-on` có sự kiện chuyển đổi).
- **QA-006 (P1 — CLS `/quote` 0.9+):** **ĐÃ SỬA** (`CLS > 0.1` toàn site giảm từ `2` → **`0`**; `/quote` ≤ `0.02` ở 768 & 1920).
- **QA-007 (P1 — `?product=slug`):** **ĐÃ SỬA** (preselect đúng trên `ClosingCta` & `/quote`, bỏ qua slug sai).
- **QA-008 (P1 — Axe Critical `/partner`):** **ĐÃ SỬA** (2 `<select>` đã gắn `<label htmlFor>`, axe Critical giảm về `0`).
- **QA-013 (P1 — Ảnh stock chưa có giấy phép):** **ĐÃ SỬA** (gỡ `person-it-engineer.webp` & `person-accountant-role.webp`, thay bằng ảnh đã cấp phép).
- **Chấm dứt email lỗi Vercel:** **ĐÃ XONG** (`npm run verify`, `.husky/pre-push`, `.github/workflows/ci.yml`, `.nvmrc` = `24`, `engines`, `vercel.json` + `scripts/vercel-ignore.sh`).

## 3. Lỗi còn lại cho Batch 2 (16 ID: 0 P0 cục bộ, 7 P1, 8 P2, 1 P3)
1. **QA-026 (P1):** Lighthouse Mobile trang chủ **Perf 64**, **LCP 8.8s** | `/` | Mobile 4G
2. **QA-005 (P1):** Ảnh `/brand/nacencomm-symbol.svg` 404 (avatar tin tức & fallback logo) | `/`, `/news-list`, `/studio` | All
3. **QA-009 (P1):** Axe Serious `aria-hidden-focus` trên `.animate-marquee-left` | `/`, `/introduce` | 1440, 375
4. **QA-010 (P1):** Axe Serious `color-contrast` trên `.text-slate-500` | `/product/chu-ky-so-tu-xa` | 1440
5. **QA-011 (P1):** Thiếu `Content-Security-Policy` header; `Access-Control-Allow-Origin: *` | Production `/` | All
6. **QA-012 (P1):** `npm audit` 1 Critical (`cross-spawn` 7.0.0–7.1.0) + 10 moderate | Repo | N/A
7. **QA-014 (P1):** PNG gốc 12.04 MB (`person-accountant-role.png`) & nhiều PNG >1MB thừa trong `public/` | `public/images/*` | N/A
8. **QA-017..025 (P2/P3):** Hero dot thiếu ARIA, tap target <44px mobile, ảnh lấp khung <75%, thiếu `CMMI`, `demo.ca2.vn` trong `SigningMomentDemo.tsx`, nhảy bậc heading, nhãn `uppercase`, cảnh báo `middleware` deprecated, `scroll-snap` section dài.

## 4. Điểm Lighthouse sau Batch 1 (Local: Mobile / Desktop)
- `/`: Perf **64 / 92** | A11y **96 / 96** | BP **77 / 77** | SEO **100 / 100** | LCP **8.8s / 1.8s** | CLS **0 / 0**
- `/product/chu-ky-so-tu-xa`: Perf **98 / 100** | A11y **96 / 96** | BP **81 / 81** | SEO **100 / 100** | LCP **1.9s / 0.5s** | CLS **0 / 0**
- `/news/hoa-don-dien-tu-...`: Perf **99 / 100** | A11y **98 / 98** | BP **77 / 77** | SEO **100 / 100** | LCP **1.9s / 0.5s** | CLS **0 / 0**
- `/support`: Perf **99 / 100** | A11y **100 / 100** | BP **81 / 81** | SEO **100 / 100** | LCP **1.6s / 0.5s** | CLS **0 / 0**

## 5. Tên biến môi trường cần cấu hình trên Vercel (CHỈ TÊN)
- **Scope Preview:** `CONTENT_SOURCE` (đặt `mock` nếu chưa có token Strapi chỉ đọc; hoặc `strapi` kèm `STRAPI_URL`, `STRAPI_API_TOKEN`).
- **Scope Production & Preview (cho `/api/leads`):** `DATABASE_URL`, `LEAD_IP_SALT`, `LEAD_RATE_LIMIT_PER_HOUR`, `RESEND_API_KEY`, `EMAIL_TO`, `EMAIL_FROM`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET`.

## 6. Trạng thái ảnh người còn dùng trên giao diện (4/4 đã cấp phép)
- `person-leader-phone.webp`, `person-accountant-laptop.webp`, `team-three-people.webp`, `person-consultant-headset.webp` — đều là tư liệu nội bộ Nacencomm đã cấp phép trong `docs/assets-license.md`.
- Đã gỡ hoàn toàn: `person-it-engineer.webp`, `person-accountant-role.webp`.
