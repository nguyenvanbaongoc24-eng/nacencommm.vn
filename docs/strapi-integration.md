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
`find` và `findOne` cho đúng bốn content types: Product, PricingPlan, Post và
Certificate. Không cấp create, update, delete, publish hoặc upload. Giữ Public
role không có quyền `find`/`findOne` đối với bốn loại này. Token không được lưu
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

## Revalidate có bảo vệ

Gọi từ webhook server-side đã tin cậy:

```powershell
Invoke-WebRequest -Method POST `
  -Headers @{ Authorization = 'Bearer <REVALIDATE_SECRET>' } `
  'http://localhost:3000/api/revalidate?scope=products'
```

Scope hợp lệ là `products`, `posts`, `certificates`. Thiếu/sai secret trả 401;
chưa cấu hình secret trả 503.

## Seeder thử nghiệm

Chỉ chạy explicit `SEED_DEMO=1 npm --prefix cms run seed:demo` để tạo data hư cấu
có nhãn `[MẪU]`. Seeder
idempotent và không chép dữ liệu khách hàng hoặc production. Không bật biến này
trên production.
