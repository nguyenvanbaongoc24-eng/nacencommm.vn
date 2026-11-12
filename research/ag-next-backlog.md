# Danh Mục Công Việc Frontend Tiếp Theo (AG Next Backlog)

> **Dự án**: Nacencomm Website 2026 (`nacencomm.vn`)  
> **Cập nhật**: 12/11/2026 (Sau giai đoạn AG-07 Stabilization)  
> **Trạng thái**: Frontend hoàn toàn ổn định, sẵn sàng đón nhận dữ liệu từ Strapi Development  

---

## 1. Ưu Tiên Cao (P0 — Ngay khi Codex hoàn thành Strapi / API)

1. **Thay thế Client-side Mock Lead bằng API Client Thật**:
   - Khi Codex bàn giao `POST /api/leads` (theo hợp đồng [docs/codex-handoff.md](file:///d:/NACENCOMM%20WEB%202026/docs/codex-handoff.md)), chuyển đổi `mockSubmitLead` trong [lib/mock-submission.ts](file:///d:/NACENCOMM%20WEB%202026/lib/mock-submission.ts) sang `fetch('/api/leads')` với xử lý mã lỗi HTTP 400 (Validation), 429 (Rate Limit), 500 (Server Error).
   - Chuyển cờ thông báo `Mock Mode` sang chế độ `Production Submission` khi biến môi trường `NEXT_PUBLIC_API_READY=1`.
2. **Tích hợp Dynamic Content Fetching từ Strapi REST/GraphQL**:
   - Thay thế việc import tĩnh `data/mock/*.json` trong các Server Components (`app/product/[slug]`, `app/news/[slug]`, `app/solution/[slug]`) bằng hàm `fetch` có cache revalidation (`next: { revalidate: 3600 }`).

---

## 2. Ưu Tiên Trung Bình (P1 — Tinh chỉnh Hiệu năng & SEO nâng cao)

1. **Bộ đếm Tự Động cho Bảng So Sánh**:
   - Thêm bộ lọc tương tác trên bảng so sánh công nghệ ký số (`ComparisonSection.tsx`) giúp khách hàng lọc nhanh theo quy mô doanh nghiệp (Dưới 10 nhân sự, SME, Doanh nghiệp lớn).
2. **Tối ưu hóa Tài nguyên Font & Ảnh cục bộ**:
   - Chuyển ảnh minh họa SVG và sơ đồ chứng chỉ thành các định dạng vector tinh gọn, tối ưu kích thước tải ban đầu.
3. **Mở rộng kịch bản Playwright E2E**:
   - Bổ sung kiểm thử luồng biểu mẫu đối tác đại lý (`tests/e2e/partner-form.spec.ts`).
   - Bổ sung kiểm thử điều hướng các trang lỗi và redirect tự động (`tests/e2e/redirects.spec.ts`).

---

## 3. Ưu Tiên Thấp (P2 — Tính năng Hỗ trợ nội bộ)

1. **Chế độ Xem Trước (Live Preview) trong Content Studio**:
   - Cho phép biên tập viên xem trước bài viết tin tức ở chế độ Split-screen ngay khi đang soạn thảo trong `/studio` trước khi xuất bản lên website công khai.
2. **Xuất Báo Cáo Lead sang Excel/CSV (Client-side Export)**:
   - Thêm nút tải xuống tệp danh sách lead giả lập hoặc lead thật dưới dạng tệp `.xlsx` cho nhân viên kinh doanh.
