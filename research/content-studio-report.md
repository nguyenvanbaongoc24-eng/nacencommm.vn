# Content Studio — kết quả phát triển cô lập

Nhánh: `feat/codex-content-studio`, từ `integration/baseline@5b4e3db`.
Không push, không deploy, không tạo Render/Neon/Cloudinary account, không dùng
secret hoặc database production.

## Đã triển khai

| Hạng mục | Trạng thái |
| --- | --- |
| Content types | Banner, PromoBanner, HomepageSection (dynamic zone), QuoteTemplate, Document, Audience; thêm Solution tối thiểu để có quan hệ N-N Audience–Solution. |
| Quan hệ | Audience N-N Product/Solution, QuoteTemplate N-N Audience; Product được bổ sung inverse Audience. |
| Document | checksum SHA-256, version, effectiveDate, file, owner, approver và `documentStatus`. Tên `status` không dùng vì Strapi 5 dành nó cho Draft & Publish. Lifecycle chặn publish nếu thiếu checksum/approver/effectiveDate/file hoặc chưa Approved. |
| Seed | Draft hư cấu `[MẪU]` cho content studio có thể seed không cần upload. Document được kiểm qua CSV sample/checksum vì schema bắt buộc file thật. |
| Import | `scripts/import-pricing.mjs`, `scripts/import-documents.mjs`; dry run, guard người duyệt/ngày/đơn giá/checksum, `--apply` chỉ dùng token import development/staging. |
| Roles | Contract Admin/Editor/Creator và hướng dẫn cấu hình manual; không ghi trực tiếp role vào database. |
| Preview | Strapi Preview config opt-in; `/api/preview` dùng `PREVIEW_SECRET`, Draft Mode và allowlist path; Product/Post preview noindex. |
| Revalidate | Lifecycle CMS gọi Next webhook khi cấu hình biến môi trường; Product/Post/Certificate/Banner/PromoBanner/HomepageSection map đúng scope. |
| Staging | Code cấu hình PostgreSQL URL, Cloudinary provider và CORS allowlist; tài liệu Render/Neon/Cloudinary không triển khai. |

## Kiểm thử thực tế

- `npm --prefix cms run test:schemas`: pass.
- Pricing sample dry-run: pass 1 PricingPlan `[MẪU]`, không ghi CMS.
- Document sample dry-run: pass 1 Document `[MẪU]`, SHA-256 thực khớp, không ghi CMS.
- `node --test tests/integration/content-studio-imports.test.mjs`: 2/2 pass (thiếu approver/ngày sai; checksum sai).
- `npm run lint`: pass.
- `npm run build`: pass, 29 static/partial pages; có `/api/preview` và `/api/revalidate`.
- `npm --prefix cms run build`: pass với memory mặc định.
- `NODE_OPTIONS=--max-old-space-size=460 npm --prefix cms run build`: fail OOM trong admin panel; không deploy.
- Preview route local: thiếu secret trả 401; secret đúng trả 307 về Product path và
  gửi Draft Mode cookie. Không dùng Strapi Admin/database thật trong test này.

## Cần thao tác/phê duyệt của chủ dự án

1. Tạo role Editor/Creator và kiểm thử bằng tài khoản thật theo `docs/roles.md`;
   đây là trạng thái database Admin, không tự seed vào CMS hiện có.
2. Đặt `PREVIEW_ENABLED`, `CLIENT_URL`, `PREVIEW_SECRET`, `NEXT_REVALIDATE_URL`,
   `NEXT_REVALIDATE_SECRET` tại development/staging rồi xác nhận nút Preview.
3. Tạo Render, Neon, Cloudinary và secret trực tiếp ở dashboard; quyết định mức
   memory Render vì 460 MB không đủ cho build admin trên máy kiểm tra.
4. Handoff UI cho VAT/ngày hiệu lực, cover image và trang download Document vẫn
   thuộc Antigravity theo AGENTS; không sửa `components/**`.

## Gitleaks sau commit

Gitleaks 8.30.1 quét union lịch sử `main`, `integration/baseline` và toàn bộ
`feat/codex-*` (bao gồm nhánh Content Studio): **47 commits scanned, 0 phát
hiện**. JSON report ở ngoài repository:
`C:\Users\LENOVO\.codex\reports\nacencomm-gitleaks-20261113-final.json`.
