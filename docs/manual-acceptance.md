# Nghiệm thu thủ công — Strapi Development và Next.js

Thời lượng dự kiến: 10 phút. Thao tác này chỉ dành cho CMS development đã có
tài khoản Administrator; không dùng production, không tạo/copy database khác và
không nhập dữ liệu thật.

## 1. Khởi động an toàn

Mở PowerShell thứ nhất. Lệnh dưới đây dùng CMS development hiện hữu và không
ghi token vào repository:

```powershell
$project = 'D:\NACENCOMM WEB 2026'
$cms = Join-Path $project 'cms'
Set-Location -LiteralPath $cms
$env:WEB_REVALIDATE_URL = 'http://127.0.0.1:3000/api/revalidate'
$env:REVALIDATE_SECRET = Read-Host 'Nhập revalidate secret local (dùng lại đúng giá trị ở Next.js)'
npm run develop
```

Mở PowerShell thứ hai. Nhập API token read-only khi được hỏi; PowerShell không
in giá trị nhập. Chỉ dùng URL local/staging đã duyệt.

```powershell
$project = 'D:\NACENCOMM WEB 2026'
Set-Location -LiteralPath $project
$env:CONTENT_SOURCE = 'strapi'
$env:STRAPI_URL = 'http://127.0.0.1:1337'
$env:STRAPI_API_TOKEN = Read-Host 'Nhập Strapi read-only development token'
$env:REVALIDATE_SECRET = Read-Host 'Nhập revalidate secret local'
$env:NEXT_PUBLIC_SITE_URL = 'http://localhost:3000'
npm run dev -- --port 3000
```

Không dùng `NEXT_PUBLIC_STRAPI_API_TOKEN`; không dán token vào chat, `.env`
hoặc Git.

## 2. Tạo dữ liệu hư cấu bằng Strapi Admin

1. Mở `http://127.0.0.1:1337/admin` và đăng nhập Administrator development.
2. Vào **Content Manager → Product → Create new entry**. Tạo slug riêng, ví dụ
   `mau-nghiem-thu-YYYYMMDD`; tất cả text phải có nhãn `[MẪU]`.
3. Điền các trường bắt buộc: Name, Short name, Slug, Tagline, Description,
   Category, Target audience, Highlights. Thêm ít nhất một FAQ `[MẪU]` và upload
   một ảnh thử nghiệm không nhạy cảm vào Cover image. Điền SEO title/description
   `[MẪU]`. **Save** nhưng không Publish.
4. Trong cửa sổ ẩn danh, mở
   `http://localhost:3000/product/mau-nghiem-thu-YYYYMMDD`. Kỳ vọng: **404**.
5. Tạo PricingPlan hư cấu liên kết Product đó: Name `[MẪU]`, Duration months
   `12`, Features `[MẪU]`, Price display `Liên hệ`, Approval status `Approved`,
   Public visible bật, VAT chọn đúng trạng thái thử nghiệm, Effective from là
   hôm nay hoặc sớm hơn, Effective to là hôm nay hoặc muộn hơn. Không nhập giá
   thật. Save và Publish PricingPlan.
6. Quay lại Product và **Publish** Product.

## 3. Revalidate và kiểm chứng public site

Khi lifecycle CMS có `WEB_REVALIDATE_URL` và `REVALIDATE_SECRET`, không chạy
lệnh revalidate tay: thao tác Publish/Unpublish/Delete tự gửi event server-side
đến route bảo vệ. Trong vòng **60 giây**, tải lại URL Product và xác nhận tên,
mô tả, FAQ, metadata SEO và PricingPlan `[MẪU]` xuất hiện. Giá thiếu phải hiện
`Liên hệ`; website không tự tính hoặc làm tròn giá.

1. Sửa title Product trong Admin và **Publish**. Xác nhận title mới xuất hiện
   trong 60 giây.
2. **Unpublish** Product. Xác nhận URL trả **404** trong 60 giây.
3. Publish lại rồi **Delete** Product. Xác nhận URL vẫn biến mất/404 trong 60
   giây.
4. Tạo hoặc sửa PricingPlan thành Draft, `approvalStatus=Draft`,
   `publicVisible=false` hoặc hết hạn. Publish Product, rồi xác nhận plan đó
   không hiện dù webhook đã làm mới cache.
5. Save một Product Draft mới, không Publish; xác nhận trang public không đổi.
   Chỉ Draft Mode đã cấu hình mới được phép xem draft.

Khi quá 60 giây, kiểm tra log Strapi cho status route và xác nhận URL là
`WEB_REVALIDATE_URL` của Preview/local. Không dùng secret qua query string,
không dán secret vào ticket. ISR 300 giây chỉ là dự phòng khi webhook lỗi.

## 4. Kiểm chứng lỗi CMS không fallback mock

1. Dừng Strapi bằng `Ctrl+C` ở PowerShell CMS.
2. Giữ Next.js ở `CONTENT_SOURCE=strapi`, tải lại URL Product.
3. Kỳ vọng: lỗi server (development là HTTP 500), **không** hiện product mock.

Ghi lại thời điểm, slug `[MẪU]`, trạng thái HTTP và ảnh chụp nếu cần vào ticket
nội bộ. Không thêm ảnh, token hay dữ liệu khách hàng vào Git.
