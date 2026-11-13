<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Quy tắc cho agent — nacencomm.vn (redesign)

## Phạm vi và phân công

### Antigravity
- Phụ trách UI, UX, responsive, component và style trong `app/**`, `components/**`, `lib/utils.ts`, `app/globals.css`, `public/**` và `data/mock/**`.
- Không sửa backend, database, authentication hoặc API server nếu không được giao trong task cụ thể.
- Sở hữu `components/**`, `app/globals.css`, `public/**`, `DESIGN.md` và mọi quyết định giao diện.

### Codex
- Phụ trách Strapi development/staging, data model, data fetching server-side, validation server-side, testing và SEO kỹ thuật khi chủ dự án phê duyệt task cụ thể.
- Chỉ được sửa `cms/**`, `lib/content/**`, `lib/api/**`, `app/api/**`, `scripts/**`, `tests/integration/**`, `docs/**`, `research/**`, `.env.example`; trong `app/**/page.tsx` chỉ được sửa phần lấy dữ liệu và metadata, không sửa giao diện.
- Không sửa `components/**`, `app/globals.css`, `public/**`, `DESIGN.md` hoặc giao diện đã được Antigravity duyệt. Nếu cần đổi giao diện, ghi yêu cầu trong `docs/` và chờ chủ dự án/Antigravity xử lý.
- Tuyệt đối không tác động `nacencomm.vn`, `strapi.nacencomm.vn` hay production dưới bất kỳ hình thức nào: không dùng secret/token/database/migration/endpoint ghi production, không deploy, đổi DNS/hosting hoặc push khi chưa được yêu cầu.
- Không commit secret hoặc `.env`; không xóa database development hay tài khoản Administrator; không tự điền giá hoặc số liệu pháp lý.

### Quy tắc chung
- Dữ liệu hiển thị giữ `data/mock/*.json` làm contract/fallback trong development cho đến khi integration được phê duyệt.
- Không triển khai route handler, Server Action hoặc form server-side nếu task chưa nêu rõ.
- Bảng giá và tài liệu thật chỉ được nhập qua script từ tệp CSV đã được Nacencomm phê duyệt.

## Bảo mật
- **Không bao giờ commit `.env`, `.env.local`, `.env.*`** (trừ `.env.example` chỉ chứa khóa rỗng/giá trị mẫu).
- Không đưa token, khóa API, mật khẩu vào mã nguồn hay mock data.

## Thiết kế
- **Mọi màu và chữ (font, cỡ, line-height, weight) lấy từ `DESIGN.md`**, thông qua token trong `app/globals.css` (`@theme` + biến shadcn). Không hard-code hex, không dùng màu Tailwind mặc định (`blue-500`, `gray-700`…) trong component.
- Font phải hiển thị đủ dấu tiếng Việt (subset `vietnamese`).
- Tương phản tối thiểu WCAG 2.1 AA (4.5:1 chữ thường, 3:1 chữ lớn ≥ 24px hoặc 18.66px đậm, và thành phần UI).
- Responsive kiểm tra ở 1440, 1024, 768, 390.
- Nội dung tiếng Việt, `<html lang="vi">`.
- Học cách tổ chức trang của MISA meInvoice / eSign nhưng **không sao chép nội dung, hình ảnh, câu chữ**.

## Quy trình Git
- Mỗi bước một nhánh `feat/ag-<tên-bước>`, một commit; chỉ gộp vào `main` khi chủ dự án duyệt.
- Không push / force-push khi chưa được yêu cầu.
- Trước khi commit: `npm run lint` và `npm run build` phải qua.
