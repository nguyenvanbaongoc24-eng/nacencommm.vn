# Backlog Tính năng Hoãn từ `main` (Chưa thực hiện trong Batch 1)

Các hạng mục dưới đây từng tồn tại trên nhánh thiết kế cũ `main` (`archive/main-2026-12-08`), đã được chủ dự án duyệt **hoãn sang giai đoạn sau** để giữ Batch 1 tập trung vào P0.

---

## 1. Mục B — Mẫu Landing Chiến dịch Khuyến mãi (`/uu-dai/[slug]`)
- **Commit gốc trên `main` (tag `archive/main-2026-12-08`):**
  - `883f7ea` — `feat(visual-g): Phần G - Hình ảnh tối ưu WebP, HeroPhotoStage, AudienceQuickSelect visual cards, nền trừu tượng ba5e7bf5 và landing chiến dịch /uu-dai/mau`
  - `b18844d` — `fix(visual-g): hoàn thiện Phần G-FIX theo phản hồi kiểm duyệt`
- **Tệp tham chiếu chính:** `app/uu-dai/[slug]/page.tsx`, `data/mock/campaigns.json`, `components/campaign/CampaignConsultForm.tsx` (khi triển khai lại sẽ thay bằng `components/forms/LeadForm.tsx` dùng chung nối `POST /api/leads`).
- **Ước lượng xung đột:** **Trung bình** — cần nối lại `LeadForm` mới, cập nhật đường dẫn ảnh WebP đang dùng trên `fix/batch-1-p0`, và kiểm tra quyền sở hữu ảnh nền chiến dịch.
- **Thứ tự đề xuất:** **Ưu tiên #1** khi đội marketing chuẩn bị chạy chiến dịch ưu đãi hoặc quảng cáo trả phí (Google Ads / Facebook Ads).

## 2. Mục C — Thư viện Tài liệu Kỹ thuật & Hướng dẫn (`/support/documents`)
- **Commit gốc trên `main` (tag `archive/main-2026-12-08`):**
  - `b046895` — `feat(ag-10): upgrade experience with primary cta pair, contact dock, document library, and solution taxonomy`
- **Tệp tham chiếu chính:** `app/support/documents/page.tsx`, `components/support/DocumentLibrary.tsx`, `data/mock/documents.json`.
- **Ước lượng xung đột:** **Thấp – Trung bình** — các file tương đối độc lập, chỉ cần rà soát link PDF/driver thật, đồng bộ `Header`/`Footer` và kiểm tra a11y/font-mono.
- **Thứ tự đề xuất:** **Ưu tiên #2** (sau khi hoàn tất tối ưu hiệu năng Mobile & a11y Batch 2).
