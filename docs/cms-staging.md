# Strapi Staging — image riêng tư, Render, Neon, Cloudinary

Tài liệu này mô tả staging độc lập. Không dùng production, không đặt secret vào
Git và không thay đổi DNS.

## 1. Neon PostgreSQL

1. Tạo project/database Neon mới dành riêng cho staging; không dùng database
   production hay SQLite development.
2. Lấy connection string PostgreSQL có SSL và đặt tại Render thành
   `DATABASE_URL`. Không đưa chuỗi này vào `.env.example`, Git hoặc chat.
3. Tại Render đặt `DATABASE_CLIENT=postgres`, `DATABASE_SSL=true` và
   `DATABASE_SSL_REJECT_UNAUTHORIZED=true`.

`cms/config/database.ts` đã đọc `DATABASE_URL` khi database client là
PostgreSQL. Strapi sẽ tạo schema riêng trong database Neon trống.

## 2. Cloudinary

1. Tạo Cloudinary environment riêng cho staging.
2. Trên Render đặt `UPLOAD_PROVIDER=cloudinary`, `CLOUDINARY_CLOUD_NAME`,
   `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
3. Package `@strapi/provider-upload-cloudinary` đã được pin cùng Strapi 5.61.1.
   Không commit hoặc gửi các giá trị trên.

## 3. Build image riêng tư trên GHCR

`cms/Dockerfile` là multi-stage: tầng build cài dependency và build Strapi Admin;
tầng runtime chỉ chứa dependency production, output `dist`, config và public,
chạy non-root. `.dockerignore` loại `.env`, SQLite `.tmp`, uploads và mọi output
phát triển khỏi build context.

Workflow `.github/workflows/cms-image.yml` chạy thủ công, trên pull request liên
quan, và khi có push thay đổi `cms/**`; nhánh phụ chỉ build/smoke, không publish.
Riêng push trên `integration/baseline` hoặc `main` sau smoke thành công mới đẩy
`ghcr.io/<owner>/nacencomm-cms:sha-<commit>` cùng tag `baseline`/`main`, rồi gọi
Render khi repository secret `RENDER_DEPLOY_HOOK_URL` đã được chủ dự án tạo.
Hook URL không có trong workflow, log hay Git. Sau lần push đầu, chủ dự án phải
đặt package GHCR ở **Private** trong GitHub Packages; workflow không tự thay đổi
visibility của package.

## 4. Render Web Service từ image GHCR

Trong Render Dashboard chọn **New → Web Service → Existing Image**, đặt image
SHA bất biến từ GHCR. Tại Workspace Settings thêm registry credential GitHub:

- Username: GitHub account hoặc service account;
- Personal access token: chỉ quyền `read:packages` cho package riêng tư.

Chọn credential đó cho service. Render tài liệu hóa việc kéo private image từ
GHCR và credential `read:packages`, nhưng kế hoạch miễn phí có thể thay đổi;
**chưa được xác nhận** gói miễn phí hiện hành của Render phù hợp với image-backed
service này. Xác minh trực tiếp trong dashboard/trang pricing trước khi triển
khai. Image-backed service cũng không có auto-deploy từ source, nên workflow
chỉ gửi deploy hook sau khi image mới đã được GHCR chấp nhận.

Command runtime dùng `CMD` của image:

```text
npm run start
```

Thêm biến bắt buộc: `HOST=0.0.0.0`, `PORT` do Render cấp, `APP_KEYS`,
`API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`,
`ENCRYPTION_KEY`, `CLIENT_URL`, `PREVIEW_SECRET`, `WEB_REVALIDATE_URL`,
`REVALIDATE_SECRET`. Tạo giá trị ngẫu nhiên trực tiếp trong Render.

## 5. CORS và xác nhận

Allowlist code mặc định chỉ gồm:

```text
https://nacencommmvn.vercel.app
http://localhost:3000
```

Đặt `CORS_ORIGINS` chính xác hai origin trên (phân cách bằng dấu phẩy). Không
dùng `*`. Sau deploy staging, kiểm tra unauthenticated `/api/products` trả 403,
token custom chỉ-read hoạt động và upload thử nghiệm đi Cloudinary.

## Kết quả build và RAM local (chưa deploy)

Ngày 2026-11-13, `NODE_OPTIONS=--max-old-space-size=460 npm run build` trong
`cms/` **không qua**: Node hết heap khi build admin panel. Biên dịch TypeScript
và build context đã qua trước khi OOM. Không tự tăng giới hạn trên Render hoặc
triển khai; chủ dự án cần chấp thuận mức memory thực tế của Render trước khi tạo
service staging. `notify-render` được giữ nguyên cho **staging**: hook phải là
hook của service staging, không phải production.

Docker Desktop/CLI không có trong máy kiểm tra, nên không thể chạy phép thử
`docker run -m 512m`. Thay thế bắt buộc là khởi động `npm run start` với SQLite
tạm hoàn toàn tách biệt và các key giả, đo `WorkingSet64` sau khi service sẵn
sàng, rồi dừng tiến trình. Ngày 2026-11-13 kết quả là **342.9 MiB RSS** và
**349.2 MiB private memory**, dùng Strapi 5.61.1/Node 24.14.0 với database
`.tmp/rss-measure-20261113.db` mới. Service đã khởi động thành công trước khi
đo; database này không phải database có tài khoản Administrator.

Kết luận: tiến trình local ổn định ở phép đo một lần và còn dưới 512 MiB, nhưng
đây **không phải** bằng chứng container `-m 512m` ổn định (khác OS/cgroup và
không có tải thật). Chỉ sau khi Docker có mặt, chạy image đúng `docker run -m
512m` dưới tải smoke mới có thể kết luận ổn định/OOM của container.

Nếu Render không phù hợp với image riêng tư hoặc mức memory, xem phương án cô
lập [cms-vps.md](cms-vps.md): Docker Compose gồm Strapi, PostgreSQL, Caddy,
backup hằng ngày và Cloudinary/persistent upload volume.

Nguồn vận hành: [Render — prebuilt private images](https://render.com/docs/deploying-an-image)
và [Render — web services](https://render.com/docs/web-services).

## Staging đang chạy và kiểm tra chỉ đọc

- URL: `https://nacencomm-cmsatsha256.onrender.com`
- Image đang chạy: `ghcr.io/nguyenvanbaongoc24-eng/nacencomm-cms:baseline`
- Manifest digest: `sha256:9a460dedf9b1dce273e1e253b6a75dbd70d5cc3ec1fc48441836aebfea4c4e74`
- Render Free: service có thể ngủ sau 15 phút không hoạt động; không dùng disk
  bền vững; media phải qua Cloudinary thay vì `public/uploads` cục bộ.

Sau mỗi deploy staging, chạy lệnh chỉ-đọc sau (không có token, không đăng nhập,
không tạo dữ liệu):

```powershell
node scripts/check-cms-staging.mjs https://nacencomm-cmsatsha256.onrender.com
```

Checker yêu cầu `GET /_health` trả contract an toàn và `GET /api/products`
không token trả `403`. Nếu service vừa ngủ, chờ Render đánh thức rồi chạy lại;
không thay đổi cấu hình chỉ để làm checker qua.

## Vercel Preview dùng Strapi staging; Production giữ mock

Chỉ đặt các biến sau ở **Preview** của Vercel. Không dùng tiền tố
`NEXT_PUBLIC_` cho token hoặc secret.

| Biến | Giá trị Preview | Production |
| --- | --- | --- |
| `CONTENT_SOURCE` | `strapi` | `mock` |
| `STRAPI_URL` | `https://nacencomm-cmsatsha256.onrender.com` | Không đặt |
| `STRAPI_API_TOKEN` | API token chỉ đọc của staging | Không đặt |
| `REVALIDATE_SECRET` | Secret server-only, khớp với CMS staging để xác thực webhook | Không đặt |

Với Production, `CONTENT_SOURCE=mock` là chủ đích: website không phụ thuộc CMS
staging. Không cấu hình token staging ở Production và không tự chuyển sang mock
khi Preview đã chọn `strapi` nhưng CMS lỗi.

## Revalidate từ CMS staging sang Vercel Preview

CMS lifecycle gọi `POST /api/revalidate` khi nội dung công khai được Publish,
Unpublish, Delete hoặc khi bản đã Publish được cập nhật. Không có webhook cho
Lead. CMS chỉ gửi `contentType` và `slug` (nếu có); website tự ánh xạ allowlist
tag/path, gồm trang chủ, list/detail phù hợp và sitemap. Nếu webhook thất bại,
Strapi log status và một đoạn phản hồi đã giới hạn để chẩn đoán; secret không
được log. ISR 300 giây vẫn là phương án dự phòng.

Đặt các biến này **chỉ ở Render staging**:

| Biến | Giá trị |
| --- | --- |
| `WEB_REVALIDATE_URL` | URL Preview ổn định của nhánh, cộng `/api/revalidate`; không dùng URL theo từng deployment. |
| `REVALIDATE_SECRET` | Cùng một secret server-only với Vercel Preview. |
| `VERCEL_AUTOMATION_BYPASS_SECRET` | Chỉ cần khi Preview bật Deployment Protection; giá trị Protection Bypass for Automation. |

Ở Vercel, đặt `REVALIDATE_SECRET` ở scope **Preview**. Nếu Preview được bảo vệ,
vào **Project Settings → Deployment Protection → Protection Bypass for
Automation**, tạo bypass secret và chỉ đặt bản sao tại Render staging dưới
`VERCEL_AUTOMATION_BYPASS_SECRET`. Vercel nhận header
`x-vercel-protection-bypass` từ CMS; không ghi giá trị này vào Git, chat, URL
query hay môi trường Production. Không đặt bypass secret ở Vercel vì nó là
credential của caller, không phải credential xử lý route.

### Tạo token đọc cho Preview

Trong Strapi staging: **Settings → API Tokens → Create new API Token**. Chọn
loại **Custom**, đặt tên mô tả môi trường Preview, và chỉ cấp `find` cùng
`findOne` cho Product, PricingPlan, Post, Certificate và Site Settings. Không cấp create,
update, delete, publish hoặc upload; giữ Public role không có quyền đọc năm
content type này. Sao chép token một lần vào biến Preview `STRAPI_API_TOKEN`
trong Vercel; không dán token vào Git, chat hay biến Production.

## Dữ liệu hư cấu tối thiểu cho Preview

Seeder chỉ được chạy explicit trong development:

```powershell
$env:SEED_DEMO = '1'
$env:NODE_ENV = 'development'
npm --prefix cms run seed:demo
```

Guard cố ý từ chối seed khi `NODE_ENV=production`; vì Render staging chạy
production, không được đổi `NODE_ENV` hoặc chạy seed trong container Render.
Để có nội dung Preview, dùng Strapi Admin staging tạo thủ công dữ liệu hư cấu
có nhãn `[MẪU]`, rồi Publish các bản ghi tối thiểu sau:

1. **Product**: `name`, `shortName`, `slug`, `tagline`, `description`,
   `category`; thêm FAQ/SEO/ảnh hư cấu nếu cần kiểm thử giao diện.
2. **PricingPlan** liên kết Product: `name`, `durationMonths`, `priceDisplay`
   (dùng `Liên hệ`, không nhập giá thật), `approvalStatus=Approved`,
   `effectiveFrom` không ở tương lai, `publicVisible=true`, `vatIncluded` và
   `features`; Publish plan lẫn Product. Thiếu điều kiện nào plan sẽ không hiện.
3. **Post** (nếu cần kiểm thử `/news`): `title`, `slug`, `category`, `summary`,
   nội dung Blocks hư cấu; Publish.
4. **Certificate** chỉ cần khi muốn kiểm thử liên kết/chứng nhận; dùng tên,
   issuer, ngày và mã hư cấu, rồi Publish.
5. **Thiết lập website**: tạo single type bằng placeholder `[TODO xác nhận]`;
   để trống URL Zalo/Messenger/social cho đến khi Sales/Admin có thông tin thật.
   Type này không Draft & Publish, nên chỉ người được phân quyền mới được Save.

Không dùng dữ liệu khách hàng, bảng giá thật, logo/ảnh khách hàng hoặc nội dung
pháp lý trong staging. Sau khi tạo nội dung, dùng checker ở trên và mở Vercel
Preview có `CONTENT_SOURCE=strapi` để xác nhận luồng hiển thị.
