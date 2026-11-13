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

Sau mỗi publish, sửa tiêu đề hoặc unpublish, chạy lệnh này ở PowerShell thứ ba.
Nó buộc cache tag/path được cập nhật ngay ở request tiếp theo, thay vì chờ chu
kỳ cache tối đa 300 giây.

```powershell
$revalidateSecret = Read-Host 'Nhập REVALIDATE_SECRET local'
Invoke-WebRequest -Method Post `
  -Headers @{ Authorization = "Bearer $revalidateSecret" } `
  -Uri 'http://localhost:3000/api/revalidate?scope=products'
```

Trong vòng 60 giây sau lệnh trên, tải lại trang Product và xác nhận: tên, mô tả,
FAQ, metadata SEO và PricingPlan `[MẪU]` xuất hiện. Giá thiếu phải hiện `Liên
hệ`; website không tự tính hoặc làm tròn giá.

Sửa title Product trong Admin, Publish lại, chạy revalidate và xác nhận title
mới hiển thị. Sau đó **Unpublish** Product, chạy revalidate và xác nhận URL trả
**404**.

## 4. Kiểm chứng lỗi CMS không fallback mock

1. Dừng Strapi bằng `Ctrl+C` ở PowerShell CMS.
2. Giữ Next.js ở `CONTENT_SOURCE=strapi`, tải lại URL Product.
3. Kỳ vọng: lỗi server (development là HTTP 500), **không** hiện product mock.

Ghi lại thời điểm, slug `[MẪU]`, trạng thái HTTP và ảnh chụp nếu cần vào ticket
nội bộ. Không thêm ảnh, token hay dữ liệu khách hàng vào Git.
