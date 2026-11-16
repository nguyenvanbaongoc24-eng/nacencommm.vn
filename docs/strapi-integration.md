# Tích hợp Next.js với Strapi Development

## Phạm vi và an toàn

Chỉ dùng Strapi development/staging đã được phê duyệt. Không dùng URL, token,
database hoặc secret của production. Next.js gọi REST từ Server Component; token
chỉ dùng biến `STRAPI_API_TOKEN`, không có biến `NEXT_PUBLIC_*` tương ứng.

## Biến môi trường

Sao chép `.env.example` thành `.env.local` và đặt:

```text
CONTENT_SOURCE=mock
STRAPI_URL=http://127.0.0.1:1337
STRAPI_API_TOKEN=<read-only-development-token>
REVALIDATE_SECRET=<random-server-only-secret>
```

`mock` là mặc định. Chỉ đặt `CONTENT_SOURCE=strapi` khi CMS development đang
chạy và token có quyền đọc giới hạn. Ở chế độ `strapi`, lỗi CMS là lỗi rõ ràng;
hệ thống **không** lặng lẽ dùng mock data.

## Phân quyền API token

Trong Strapi Development Admin, tạo API Token loại **Custom**, chỉ cấp quyền
`find` và `findOne` cho đúng năm content types: Product, PricingPlan, Post,
Certificate và Site Settings. Không cấp create, update, delete, publish hoặc
upload. Giữ Public role không có quyền `find`/`findOne` đối với năm loại này. Token không được lưu
trong repository.

Kiểm tra Public API không token trả 403:

```powershell
Invoke-WebRequest http://127.0.0.1:1337/api/products -SkipHttpErrorCheck
```

## Query, cache và ISR

Lớp `lib/content` chỉ yêu cầu dữ liệu Published (`status=published`) và dùng
`populate` theo field cụ thể, không dùng `populate=*`. Request được cache với
ISR 300 giây qua cache fetch/tag (tương thích `cacheComponents` của Next 16). Nếu CMS miễn phí đang ngủ, client chờ tối thiểu 60 giây mỗi lần và
retry tối đa ba lần với backoff 1s, 2s.

Do điều kiện hiệu lực gói phụ thuộc thời gian hiện tại, trang product và sitemap
chờ `connection()` khi `CONTENT_SOURCE=strapi`; điều này tránh Next prerender
nhầm thời điểm kiểm tra hiệu lực. Các request CMS vẫn dùng cache/tag 300 giây và
được revalidate có chủ đích. Route product đặt `instant = false` theo yêu cầu
của Cache Components để chấp nhận boundary server blocking này.

PricingPlan chỉ đi qua mapper nếu Published, `approvalStatus=Approved`,
`publicVisible=true`, `effectiveFrom` đã đến và `effectiveTo` chưa qua. Nếu
`priceVnd` hoặc `priceDisplay` thiếu, mapper trả `Liên hệ`; không tính, suy ra
hoặc làm tròn giá.

## Site Settings dùng chung

`getSiteSettings()` trong `lib/content` là adapter cho ContactDock, footer và
CTA. Khi `CONTENT_SOURCE=mock`, nó đọc `data/config/site-settings.json`; khi
`CONTENT_SOURCE=strapi`, nó chỉ đọc single type `Thiết lập website` qua token
read-only với tag cache `strapi:site-settings`. Thiếu single type hoặc CMS lỗi
phải hiện lỗi rõ ràng, không lặng lẽ trả số/link mẫu.

Adapter chỉ trả `phoneHref` khi `phone` có thể biến thành liên kết `tel:` hợp lệ.
AG không được tự ghép link từ số điện thoại hoặc hard-code URL: dùng nguyên các
trường `phoneHref`, `zaloUrl`, `messengerUrl` và `socialLinks`. Giá trị
`[TODO xác nhận]` không tạo link. Token Preview cần thêm `find` cho Site Settings
và Public role vẫn không có quyền đọc.

## Revalidate có bảo vệ

Strapi lifecycle chạy bằng code cho `publish`, `unpublish`, `delete` và mọi cập
nhật của bản đã Publish trên Product, PricingPlan, Solution, Document, Audience,
Certificate, Banner, Promo Banner, Homepage Section và Post. Site Settings gọi
revalidation sau mỗi Save vì single type này không Draft & Publish. Media cập
nhật/xóa cũng làm mới các trang công khai liên quan. Lead không có lifecycle này
và không bao giờ gọi revalidate.

Strapi chỉ gửi event tối thiểu `{ contentType, slug? }` từ server-side tin cậy
qua `Authorization: Bearer <REVALIDATE_SECRET>`; không gửi secret qua query
string hay gửi dữ liệu nội dung/khách hàng. Route chỉ chấp nhận danh sách content
type, tag và path đã allowlist trong code, gồm trang danh sách/chi tiết phù hợp,
trang chủ khi liên quan và sitemap. PricingPlan vẫn bị mapper lọc theo trạng thái
Approved, publicVisible và thời hạn hiệu lực; webhook không bỏ qua các điều kiện
này.

Ví dụ local chỉ để chẩn đoán route (CMS tự gọi khi lifecycle chạy):

```powershell
Invoke-WebRequest -Method POST `
  -Headers @{ Authorization = 'Bearer <REVALIDATE_SECRET>' } `
  -ContentType 'application/json' `
  -Body '{"contentType":"product","slug":"mau-nghiem-thu"}' `
  'http://localhost:3000/api/revalidate'
```

Thiếu/sai secret trả `401`; content type/slug không hợp lệ trả `400`; vượt giới
hạn webhook trả `429`; cấu hình hay invalidation lỗi trả `503`. Các phản hồi này
không nêu chi tiết nội bộ.

## Seeder thử nghiệm

Chỉ chạy explicit `SEED_DEMO=1 npm --prefix cms run seed:demo` để tạo data hư cấu
có nhãn `[MẪU]`. Seeder
idempotent và không chép dữ liệu khách hàng hoặc production. Không bật biến này
trên production.
