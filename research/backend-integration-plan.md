# Kế hoạch sẵn sàng Backend — Next.js ↔ Strapi

> Trạng thái: **kế hoạch, chưa triển khai API hoặc Strapi**  
> Ngày inventory: 12/11/2026 (ICT)  
> Nhánh làm việc: `feat/ag-backend-readiness`

## 1. Tóm tắt quyết định

- Giữ nguyên `DESIGN.md`, phần frontend hiện tại và dữ liệu mock. Không thay đổi production, không push.
- `AGENTS.md` **không được sửa trong sprint này**. Phần 2 chỉ là đề xuất để người quản lý duyệt.
- Strapi công khai trả header `X-Powered-By: Strapi`; đây là bằng chứng máy chủ Strapi đang chạy, **không xác định được phiên bản** từ header/trang chào mừng.
- Endpoint công khai `GET /api/products` trả `403`; endpoint thử theo tên `GET /api/pricing-plans` và `GET /api/certificates` trả `404`. Không có token/quyền quản trị nên schema, dữ liệu và quyền Strapi đều ở trạng thái **BLOCKED**.
- Next.js chưa gọi Strapi: Product đang đọc `data/mock/products.json`; wizard báo giá gọi `mockSubmitLead`; không có `app/api/**` trong repo.

## 2. Đề xuất cập nhật `AGENTS.md` — chờ phê duyệt

Thay thế phần **Phạm vi** hiện tại bằng nội dung sau sau khi người quản lý duyệt. Không áp dụng tự động trong sprint này.

```md
## Vai trò và phạm vi

### Antigravity
- Phụ trách UI, UX, responsive, component và style.
- Không sửa backend, database, authentication hoặc API server nếu không được giao trong task cụ thể.
- Không tự thay đổi thiết kế đã được duyệt trong `DESIGN.md`.

### Codex
- Phụ trách API, Strapi integration, data fetching, validation phía server, testing và SEO kỹ thuật.
- Có thể làm việc với backend khi được phê duyệt theo từng task cụ thể.
- Không tự thay đổi thiết kế đã được duyệt; tái sử dụng component và token UI hiện có.

### Quy tắc chung
- Giữ nguyên `DESIGN.md` trừ khi người quản lý yêu cầu thay đổi rõ ràng.
- Không commit `.env`, `.env.local`, token, khóa API hoặc dữ liệu bí mật.
- Không sửa production, không push/force-push nếu chưa được yêu cầu.
- Mọi tính năng mới phải có kiểm thử phù hợp và báo cáo kết quả thực thi.
- Không ghi đè hoặc đưa vào commit các thay đổi chưa commit của agent khác.
- Làm việc trên nhánh Git riêng `feat/ag-<tên-bước>`; chỉ gộp vào `main` khi chủ dự án duyệt.
- Ưu tiên mở rộng type, mock và component đã có trước khi tạo cấu trúc song song.
```

## 3. Backend inventory

### 3.1 Strapi và endpoint

| Hạng mục | Quan sát | Trạng thái |
|---|---|---|
| Máy chủ `https://strapi.nacencomm.vn/` | `200`, HTML chào mừng và `X-Powered-By: Strapi` | Có máy chủ |
| Phiên bản Strapi | Không được công bố trong header/trang chào mừng đã đọc; không truy cập admin | **BLOCKED** |
| `GET /api/products` | `403 Forbidden` | Collection hoặc route tồn tại, nhưng Public role không có quyền đọc hoặc cần token |
| `GET /api/pricing-plans` | `404 Not Found` | Không thể kết luận collection không tồn tại: có thể khác API ID/route hoặc bị tắt |
| `GET /api/certificates` | `404 Not Found` | Cùng giới hạn như trên |
| API Lead của Next.js | Không có `app/api/**` | Chưa triển khai |
| Kết nối Next.js ↔ Strapi | Không có fetch/client adapter; chỉ có URL PDF Strapi trong mock/policy | Chưa triển khai |

Không thử endpoint ghi dữ liệu, không truy cập `/admin`, và không dùng token.

### 3.2 Content types

`docs/content-model.md` và `types/content.ts` đã định nghĩa hợp đồng mục tiêu: `Product`, `PricingPlan`, `Solution`, `Post`, `Lead`, `Certificate`, `SalesRep`.

| Type | Mock/type frontend | Xác minh Strapi | Việc còn thiếu |
|---|---|---|---|
| Product | Có `data/mock/products.json`, `Product` TS, route `/product/[slug]` | Endpoint có nhưng 403 | Xác minh schema, API ID, publish state và relation |
| PricingPlan | Nhúng trong mỗi Product mock, có `PricingPlan` TS | 404 theo tên dự kiến | Quyết định API ID, relation Product 1-N, migration/import |
| Certificate | Có `data/mock/certificates.json`, `Certificate` TS | 404 theo tên dự kiến | Xác minh collection/single type, media và relation Product |
| Lead | Có interface/form mock | Không được kiểm tra ghi | Tạo collection, server API, validation, anti-abuse và RBAC |
| Solution, Post, SalesRep | Có mock/type | Chưa xác minh | Dựng/đối chiếu sau nhóm Product/Lead |

### 3.3 Biến môi trường

| Biến | Tình trạng | Quyết định cần chốt |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Có trong `.env.example` | Giữ public; dùng canonical/metadata |
| `STUDIO_DEMO` | Có trong `.env.example` | Chỉ local/preview; không bật production |
| `STRAPI_URL` | Có placeholder trong `.env.example` | Chuẩn hóa tên hoặc đổi về `STRAPI_API_URL`; không duy trì hai tên |
| `STRAPI_API_TOKEN` | Có placeholder trong `.env.example`/deploy doc | Chỉ server-side, read-only và môi trường staging/production |
| `CONTENT_SOURCE` | Chưa có | Đề xuất enum `mock`/`strapi`, explicit theo môi trường |
| `STRAPI_REVALIDATE_SECRET` | Chưa có | Secret webhook HMAC cho revalidation, server-only |
| Anti-bot/rate limit config | Chưa có | Chốt nhà cung cấp và secret trước Lead API |

Không có file `.env*` thật trong repo được inventory; chỉ đọc `.env.example`.

## 4. Kiến trúc đề xuất

```text
Browser
  └─ Next.js App Router
       ├─ Server-only CMS adapter (`lib/cms/*`)
       │    ├─ mock adapter (development/explicit fallback)
       │    └─ Strapi REST adapter (server token only)
       ├─ `/product/[slug]` + metadata
       ├─ protected webhook revalidation endpoint
       └─ `POST /api/leads` (validation + anti-abuse)
              └─ Strapi Content API (Lead) → optional CRM/webhook
```

Tách **domain model** đang dùng ở `types/content.ts` khỏi DTO Strapi. Component chỉ nhận `Product`, `PricingPlan`, `Certificate`; adapter chịu trách nhiệm map `data.attributes`, relation và media URL. Nhờ vậy UI không phụ thuộc cấu trúc REST hay version Strapi.

### Product, PricingPlan, Certificate mapping

| Domain hiện tại | Strapi đề xuất | Quy tắc adapter |
|---|---|---|
| `Product.slug` | UID `slug` | URL identity duy nhất; query theo slug published |
| `Product.pricingPlans[]` | relation Product 1-N PricingPlan | populate có chọn field; sort theo `durationMonths` |
| `PricingPlan.productSlug` | không là nguồn sự thật | suy ra từ relation; chỉ giữ field trong domain adapter để không làm hỏng UI cũ |
| `priceVnd` / `priceDisplay` | decimal + display policy | giá chưa duyệt trả `null`; UI hiển thị “liên hệ” thay vì TODO ra public |
| `Product.faq[]` | component repeatable hoặc JSON được versioned | map sang array hiện có, không đổi component |
| `Certificate` | collection (hoặc single type nếu chỉ một hồ sơ) | `documentUrl` lấy từ media URL tuyệt đối; chỉ published/active mới public |
| `Product` ↔ `Certificate` | many-to-many | populate riêng, không đưa bí mật/chứng thư private về browser |

## 5. Mock fallback và rollout dữ liệu

1. Giữ JSON và TypeScript hiện tại là contract snapshot.
2. Tạo adapter `getProductBySlug`/`getProducts` có cùng output domain model trước khi đổi page.
3. Development mặc định `CONTENT_SOURCE=mock`; test integration dùng fixture Strapi hoặc mock HTTP.
4. Preview/staging chỉ bật Strapi khi schema, quyền read và dữ liệu sample đã qua contract test.
5. Production dùng `CONTENT_SOURCE=strapi`; không tự âm thầm fallback về mock khi CMS lỗi. Trả lỗi quan sát được/log server và giữ cache tốt gần nhất theo chính sách hosting.
6. Chạy script đối chiếu mock ↔ Strapi: unique slug, gói thuộc đúng product, field required, enum/status và URL media hợp lệ.

## 6. Cache, ISR và revalidation

- Chỉ áp dụng sau khi adapter Strapi hoạt động. JSON local hiện tại không cần ISR.
- Cache read Product với tag `products`, `product:<slug>`; Certificate dùng `certificates`, `certificate:<id>`.
- Chọn `revalidate` ban đầu 300 giây cho nội dung public; chỉ đổi sau khi thống nhất SLA nội dung và hosting.
- Dùng `generateStaticParams` cho slug đã publish để seed trang tĩnh. Cho phép slug mới render theo cache strategy đã kiểm thử, không hard-code danh sách.
- Tạo webhook Strapi → Next protected bằng secret/HMAC; endpoint chỉ gọi `revalidateTag`/`revalidatePath` sau khi xác thực chữ ký và event type. Không dùng token CMS trong client.
- Test cache gồm: cache hit, webook hợp lệ, secret sai, Product update và unpublish/404.

## 7. Lead API an toàn

`POST /api/leads` là backend task riêng, chưa tạo trong sprint này.

1. Parse JSON với giới hạn body; reject Content-Type khác `application/json`.
2. Validate server-side: product/pricing plan tồn tại, MST, email, phone, enum preferred channel, length/normalization. Client validation trong wizard chỉ là UX.
3. Kiểm tra PricingPlan thuộc Product trước khi ghi.
4. Anti-abuse trước khi gọi Strapi: rate limit theo IP + fingerprint phù hợp, honeypot/Turnstile theo quyết định vận hành, giới hạn payload và log không chứa PII đầy đủ.
5. Next Route Handler giữ write token ở server, tạo Lead với trạng thái `new`, trả response tối thiểu. Không browser nào gọi Strapi write API trực tiếp.
6. Mã lỗi ổn định: `400` invalid input, `415` media type, `429` rate limited, `502/503` CMS unavailable; không lộ chi tiết nội bộ.
7. Chốt retention, consent, quyền truy cập PII và audit log trước khi bật production.

## 8. Phân quyền

| Thành phần | Quyền tối thiểu |
|---|---|
| Public Strapi | Chỉ read nội dung `published` được phép công khai; không read Lead/SalesRep private |
| Next.js server token | Read Product/PricingPlan/Certificate; write Lead, giới hạn scope theo token riêng |
| Strapi Editor | Sửa nội dung public, không đọc/export Lead nếu không được giao |
| Sales | Đọc Lead được phân bổ và cập nhật trạng thái theo workflow |
| Admin | Quản trị roles, schema, token và audit |
| Webhook revalidation | Chỉ route ký HMAC; không là Strapi admin token |

`/studio` vẫn là demo cho đến khi auth/RBAC thật được triển khai và `STUDIO_DEMO` tắt trên production.

## 9. Kế hoạch kiểm thử sprint kế tiếp

| Lớp | Mục tiêu |
|---|---|
| Unit | Mapper Strapi → domain, normalization, missing relation/media, price policy |
| Contract | Fixture/Strapi staging schema khớp `Product`, `PricingPlan`, `Certificate` và mock snapshot |
| Route integration | `POST /api/leads`: valid, thiếu field, enum sai, Product/plan mismatch, Strapi 4xx/5xx, rate limit |
| ISR/revalidation | Tag/path đúng, HMAC valid/invalid, publish-update-unpublish |
| E2E | Wizard giữ luồng 3 bước, loading/error/retry, confirmation chỉ sau response thật |
| Regression | `npm run lint`, `npm run build`, `npm run test:redirects`, Playwright ở 1440/1024/768/390 |
| Security | Token không client bundle/log, Public role không đọc Lead, headers/CORS, payload/rate limit |

Hiện chỉ có Playwright E2E và script redirects; chưa có test runner/unit test hay test API Lead.

## 10. File cần sửa ở sprint tích hợp (chưa sửa)

- `AGENTS.md` — chỉ sau khi phê duyệt đề xuất role/scope.
- `.env.example` — chuẩn hóa tên biến, không thêm giá trị bí mật.
- `lib/cms/*` (mới) — adapter server-only, DTO/mapping/cache tags.
- `app/product/[slug]/page.tsx` — thay import JSON bằng adapter, giữ props/UI/metadata hiện có.
- `components/quote/QuoteWizard.tsx` — thay `mockSubmitLead` bằng `POST /api/leads`, thêm error/retry state.
- `app/api/leads/route.ts` (mới) — chỉ trong task backend được duyệt.
- `app/api/revalidate/route.ts` (mới) — webhook có xác thực.
- `types/content.ts`, `data/mock/*.json` — chỉ điều chỉnh có migration/contract test.
- `tests/**` và cấu hình test unit/integration — thêm cùng feature backend, không để route chưa test.

## 11. Việc có thể giao ngay cho Codex

1. Xác minh Strapi version, API IDs, schema và permissions bằng tài khoản staging read-only.
2. Lập migration/content-type cho Product, PricingPlan, Certificate; import mock snapshot vào staging.
3. Xây adapter read-only, mapper và contract tests trước khi chạm page.
4. Thiết kế `POST /api/leads` validation/rate limit và integration tests bằng token staging write-only.
5. Thiết lập Strapi webhook revalidation HMAC, tags và test publish/update/unpublish.
6. Thực hiện security review Public role, token scopes, Lead PII/retention và `/studio` auth roadmap.

## 12. Quyết định cần người quản lý phê duyệt

1. Nội dung đề xuất sửa `AGENTS.md` ở phần 2.
2. Strapi version, staging URL, API IDs và owner cấp quyền read-only cho inventory.
3. Tên biến chuẩn: `STRAPI_URL` hay `STRAPI_API_URL`; secret store/rotation owner.
4. Product/Certificate nào được Public read; PricingPlan có được hiển thị giá hay chỉ “liên hệ”.
5. Chọn anti-bot/rate-limit provider, consent/retention Lead, CRM/webhook đích và owner PII.
6. SLA cache/revalidation 300 giây, event webhook và chiến lược CMS outage.
7. Auth/RBAC production cho `/studio` trước mọi triển khai thật.

## 13. Xác minh sprint này

- Đã thực hiện: inventory repository, HTTP read-only tới Strapi, kiểm tra branch/worktree sạch.
- Không thực hiện: mutation Strapi, API route, thay đổi production, thay đổi `AGENTS.md`, push.
- Worktree kế hoạch không có `node_modules` riêng, do đó kiểm thử được chạy read-only tại checkout đang hoạt động có dependencies. Các thay đổi UI chưa commit ở checkout đó được giữ nguyên và không được đưa vào nhánh này.
- `npm run lint`: **PASS**.
- `npm run build`: **PASS**. Next.js báo cảnh báo migration có sẵn từ `middleware` sang `proxy`; không thay đổi trong sprint này.
- `npm run test:redirects`: **PASS 14/14**.
- `npm run test:e2e`: lần chạy không có server là **1/5 pass, 4/5 blocked** với `ERR_CONNECTION_REFUSED`; lần chạy có production server tạm thời đạt **4/5 pass**, còn test keyboard đầu tiên vẫn `ERR_CONNECTION_REFUSED` trước khi các test tiếp theo chạy. Đây là lỗi readiness của harness (Playwright không khai báo `webServer`), không phải lỗi assertion UI. Không kết luận bộ E2E pass hoàn toàn.
- Cần sửa cấu hình test ở sprint sau: khai báo `webServer` của Playwright hoặc lifecycle server ổn định trước khi khẳng định E2E green.
