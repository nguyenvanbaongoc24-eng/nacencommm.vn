# Thiết lập Strapi development cô lập

> Trạng thái: local development only. Không có deploy, DNS, migration hoặc ghi dữ liệu vào `nacencomm.vn`/Strapi production.
>
> Ngày: 12/11/2026 (ICT) · Nhánh: `feat/codex-isolated-strapi`

## Kết quả

Một ứng dụng Strapi TypeScript độc lập đã được tạo tại `cms/`. Nó dùng SQLite cục bộ, bind mặc định vào loopback `127.0.0.1:1337`, và không có URL, token hay database production trong cấu hình. CMS chưa có content type nghiệp vụ và không nhập dữ liệu production.

```text
NACENCOMM WEB 2026/
├─ app/ components/ data/mock/      # Next.js hiện hữu, không đổi UI
├─ cms/                             # Strapi development riêng
│  ├─ config/                       # server/database cấu hình local
│  ├─ src/                          # Strapi source
│  ├─ public/                       # static assets riêng của CMS
│  ├─ .env                          # local-only, ignored, chứa secrets sinh tự động
│  ├─ .env.example                  # mẫu an toàn, không có secret thật
│  └─ .tmp/data.db                  # SQLite runtime, ignored (sau khi Strapi chạy)
├─ .env.example                     # mẫu kết nối Next → local Strapi
└─ research/
```

## Phiên bản và database

| Thành phần | Giá trị |
|---|---|
| Node.js | `v24.14.0` |
| npm | `11.9.0` |
| Strapi | `5.61.1` |
| CMS language | TypeScript |
| Database | SQLite qua `better-sqlite3 12.11.1` |
| Database filename | `.tmp/data.db` (runtime local, không commit) |
| CMS address | `http://127.0.0.1:1337` |

Strapi `5.61.1` công bố dải Node `>=22.0.0 <=26.x.x`; Node local nằm trong dải này. Không phát hiện `sqlite3`, PostgreSQL, MySQL, MongoDB hay Docker local, vì vậy SQLite file là lựa chọn không phụ thuộc hạ tầng và không thể dùng chung database production.

## Chạy local

### Frontend Next.js

```powershell
npm run dev
```

Frontend vẫn dùng `data/mock` ở sprint này. `.env.example` chỉ chuẩn bị `STRAPI_URL=http://127.0.0.1:1337` và `CONTENT_SOURCE=mock`; chưa có code frontend nào fetch Strapi.

### CMS

```powershell
Set-Location cms
npm run develop
```

Mở `http://127.0.0.1:1337/admin` trên chính máy development. Lần đầu, Strapi hiển thị màn hình tạo administrator. Chủ dự án/developer phải tự tạo một tài khoản development mạnh trong giao diện đó; không gửi, ghi, commit hoặc dùng lại mật khẩu production. Tài khoản này chỉ tồn tại trong SQLite local. Không cần tạo tài khoản để khởi động và kiểm tra health của CMS.

Để reset riêng môi trường development, dừng CMS rồi xóa **chỉ** database runtime `cms/.tmp/data.db` sau khi xác minh đường dẫn. Thao tác này xóa administrator và toàn bộ content development, không ảnh hưởng production. Không thực hiện reset trong sprint này.

## Rào chắn độc lập

1. `cms/.env` có `HOST=127.0.0.1`, không lắng nghe mạng ngoài; cấu hình server cũng fallback về loopback.
2. `DATABASE_CLIENT=sqlite` và `DATABASE_FILENAME=.tmp/data.db`; không có connection string hoặc host database remote trong env local.
3. `cms/.gitignore` loại trừ `.env`, database/cache, dependencies và output generator (`.strapi`, `dist`, generated types); root ignore cũng loại trừ `.env*`.
4. `cms/.env.example` chỉ có placeholder `toBeModified`, không có token, mật khẩu hay khóa thực.
5. Không tạo API token, không đăng nhập/tác động `strapi.nacencomm.vn`, không import dữ liệu, không đổi DNS/hosting và không deploy.
6. Next.js chưa có adapter hay Route Handler Strapi nên local CMS không thể làm thay đổi nội dung trang public hiện hữu.

## Xác minh đã thực hiện

- `npm run develop` trong `cms/` khởi động Strapi `5.61.1` thành công; giao diện `/admin` trả HTTP `200`.
- Listener kiểm tra được là `127.0.0.1:1337`; SQLite được tạo tại `cms/.tmp/data.db` và `git check-ignore` xác nhận file đó bị ignore.
- Sau smoke test, tiến trình Strapi đã được dừng và cổng `1337` đóng.
- Không có tài khoản admin, API token hay content nghiệp vụ nào được tạo trong quá trình smoke test.

## Đề xuất cập nhật `AGENTS.md` — chờ phê duyệt

`AGENTS.md` **không bị chỉnh sửa** trong nhánh này. Đề xuất giữ nguyên mọi quy tắc hiện có và thay phần phạm vi bằng quy tắc vai trò sau:

```md
### Antigravity
- Phụ trách UI, UX, responsive, component và style.
- Không sửa backend, database, authentication hoặc API server nếu không được giao.

### Codex
- Phụ trách API, Strapi integration, data fetching, validation phía server, testing và SEO kỹ thuật.
- Có thể làm việc với backend khi được phê duyệt theo từng task cụ thể.
- Không tự thay đổi thiết kế đã được duyệt.

### Quy tắc chung
- Giữ nguyên DESIGN.md.
- Không commit secrets.
- Không sửa production.
- Mọi tính năng mới phải được kiểm thử.
- Không ghi đè code của agent khác.
- Làm việc trên nhánh Git riêng.
- Ưu tiên tái sử dụng cấu trúc hiện có.
```

Nên giữ nguyên khối hướng dẫn Next.js, các yêu cầu token/style, lệnh lint/build trước commit, và bổ sung rõ: “Backend của Codex chỉ là development/staging khi task đã phê duyệt; cấm dùng credential, database, migration hoặc endpoint ghi production.”

## Việc kế tiếp (chưa thực hiện)

1. Tạo Content Types trong CMS local: `Product`, `PricingPlan`, `Certificate`, `Post`, `Lead` theo hợp đồng trong `types/content.ts` và `research/backend-integration-plan.md`.
2. Thiết lập relation Product 1-N PricingPlan, Product N-N Certificate; xác định schema Post và Lead/retention trước khi tạo dữ liệu.
3. Tạo dữ liệu synthetic hoặc import có kiểm duyệt từ mock JSON, không trích xuất dữ liệu nhạy cảm production.
4. Chỉ sau contract test: viết adapter server-only Next ↔ Strapi, cache/ISR và `POST /api/leads` có validation/rate limit/test.
5. Chỉ bật source Strapi tại staging khi role Public/read và token server-side được security review. Production không được fallback âm thầm sang mock khi CMS lỗi.
