<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Quy tắc cho agent — nacencomm.vn (redesign)

## Phạm vi
- **Chỉ sửa lớp giao diện**: `app/**` (page, layout, metadata), `components/**`, `lib/utils.ts`, `app/globals.css`, `public/**`, `data/mock/**`, tài liệu (`DESIGN.md`, `research/**`).
- **Không làm** (dành cho Codex/backend sau): kết nối Strapi/CMS, API server, route handler xử lý dữ liệu, phân quyền/đăng nhập, xử lý form phía server, Server Actions ghi dữ liệu.
- Dữ liệu hiển thị lấy từ `data/mock/*.json`. Giữ cấu trúc JSON ổn định để sau này thay bằng CMS.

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
