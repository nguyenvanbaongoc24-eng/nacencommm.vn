# Backend environment inventory — development isolation

> Ngày kiểm tra: 12/11/2026 (ICT) · Nhánh: `feat/codex-isolated-strapi`

## Hiện trạng xác minh

| Hạng mục | Kết quả | Ý nghĩa |
|---|---|---|
| OS/worktree | Windows, worktree riêng `C:\Users\LENOVO\.codex\worktrees\backend-readiness\NACENCOMM WEB 2026` | Không thao tác checkout đang hoạt động tại `D:\NACENCOMM WEB 2026` |
| Node / npm | `v24.14.0` / `11.9.0` | Tương thích Strapi 5.61.1 |
| Next.js / React | `16.4.6` / `19.3.0` | App Router hiện hữu; không đổi frontend trong task này |
| Strapi | `5.61.1`, TypeScript | Project mới, local-only trong `cms/` |
| Database engine | SQLite (`better-sqlite3 12.11.1`) | File database riêng; không dùng server DB hay credentials remote |
| Engine khác | Không thấy executable `sqlite3`, `psql`, `mysql`, `mongod`, `docker` | Không cần để chạy CMS SQLite |
| Ports 1337 / 3000 / 3001 | Không có listener tại thời điểm kiểm tra | `1337` sẵn sàng cho CMS; frontend chọn port khi chạy dev |
| Next ↔ Strapi | Chưa có fetch adapter / API route | Mock vẫn là nguồn dữ liệu hiện tại |

Scripts frontend hiện có: `dev`, `build`, `start`, `lint`, `test:redirects`, `test:e2e`. Scripts CMS: `develop`, `build`, `start`, `strapi`.

## Kết quả kiểm thử sprint này

| Lệnh / kiểm tra | Kết quả |
|---|---|
| `npm run lint` | PASS |
| `npm run build` | PASS, exit code `0` (Next cảnh báo migration `middleware` → `proxy`, không chỉnh trong task này) |
| `BASE_URL=http://127.0.0.1:3001 npm run test:redirects` | PASS `14/14` trên production build của worktree |
| Playwright với base URL loopback của worktree và `STUDIO_DEMO=1` | PASS `5/5` |
| `cms: npm run develop` | PASS; `/admin` HTTP `200`, SQLite local được tạo |

`test:redirects` và Playwright config mặc định cùng giả định port `3000` đã có server; vì port đó đang do một process ngoài worktree sử dụng, kiểm thử được chạy lại trên `127.0.0.1:3001` bằng server production build của chính worktree. File config Playwright tạm thời đã được xóa sau khi chạy.

## Biến môi trường

### Next.js

`.env.example` là mẫu duy nhất được theo dõi. Nó giữ URL site hiện tại và thêm endpoint local đã xác nhận:

| Biến | Mục đích | Phạm vi |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | metadata/canonical | public site config |
| `STUDIO_DEMO` | mở demo local/preview | local/preview |
| `STRAPI_URL` | `http://127.0.0.1:1337` | server-side future integration only |
| `STRAPI_API_TOKEN` | để trống | chỉ server-side, chỉ tạo khi có task/role phù hợp |
| `CONTENT_SOURCE` | gợi ý `mock` | explicit development source, chưa được code sử dụng |

Không đặt `STRAPI_API_TOKEN` dưới tiền tố `NEXT_PUBLIC_`. Không có fallback runtime nào được thêm trong task này; khi tích hợp thật, production phải báo lỗi quan sát được thay vì tự hiển thị mock khi Strapi hỏng.

### Strapi

`cms/.env` được generator tạo tại local và bị Git ignore. `cms/.env.example` chỉ mô tả names/placeholders: `HOST`, `PORT`, các key/salt Strapi, `DATABASE_CLIENT`, `DATABASE_FILENAME`, `DATABASE_SSL`.

Giá trị an toàn đã xác nhận: `HOST=127.0.0.1`, `PORT=1337`, `DATABASE_CLIENT=sqlite`, `DATABASE_FILENAME=.tmp/data.db`, `DATABASE_SSL=false`. Các key/salt thật là duy nhất cho database development, không hiển thị/commit/copy sang môi trường khác.

## Boundaries và điều chưa có

Đã có: source CMS tách riêng, dependency lock CMS, SQLite local, sample env, local address, cấu hình ignore và tài liệu khởi động.

Chưa có: content type nghiệp vụ, admin development (phải tự tạo lúc vào `/admin`), token, role permission, dữ liệu, migration/import, Next CMS adapter, ISR/webhook, Lead API, validation/rate limiting và integration tests.

Không được phép dùng Strapi production cho bất kỳ hạng mục chưa có nào. Nếu cần staging, phải có URL/database/token riêng do chủ dự án phê duyệt.

## Quy trình xác nhận trước tích hợp

1. Chạy CMS local và xác nhận listener chỉ là `127.0.0.1:1337`.
2. Xác nhận file SQLite mới nằm trong thư mục runtime đã ignore và không có remote connection string trong `cms/.env`.
3. Tạo admin bằng UI local, sau đó tạo roles/content types chỉ trong CMS này.
4. Tạo fixture synthetic và contract test mapper trước khi chạm `/product/[slug]`.
5. Chỉ sau approval, thêm `CONTENT_SOURCE=strapi` ở staging và token tối thiểu server-side; log/alert lỗi CMS.
6. Trước production: security review permissions, PII Lead, rate limit/anti-bot, backup/restore, webhook HMAC, ISR và failure-mode test.
