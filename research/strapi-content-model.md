# Strapi content model — Sprint Backend 02

> Phạm vi: Strapi `5.61.1` development local tại `127.0.0.1:1337`.
> Không có production connection, Lead, CRM, API nhận PII hay deploy trong sprint này.

## Mô hình đã triển khai

Tất cả bốn collection type đều bật **Draft & Publish**. Public role vẫn không có quyền đọc: `GET /api/products`, `/pricing-plans`, `/certificates` và `/posts` trả `403` trong kiểm thử local. Đây là cấu hình an toàn cho đến khi task integration/read permission được phê duyệt.

```text
Product 1 ── * PricingPlan
Product * ── * Certificate
Product 1 ── * Post (Post.relatedProduct là optional)

Product ── FAQ item[]
Product ── Technical specifications
Product / Certificate / Post ── SEO metadata
```

| Collection | API UID | Mục đích | Draft & Publish |
|---|---|---|---|
| Product | `api::product.product` | Catalogue sản phẩm công khai | Có |
| PricingPlan | `api::pricing-plan.pricing-plan` | Gói dịch vụ của đúng một Product | Có |
| Certificate | `api::certificate.certificate` | Chứng chỉ/giấy phép công khai | Có |
| Post | `api::post.post` | Tin tức hoặc bài viết kiến thức | Có |

## Trường chính

### Product

- Identity: `name`, `shortName`, `slug` (UID), `category`.
- Nội dung trang: `tagline`, `description`, `badge`, `targetAudience` (JSON), `highlights` (JSON), `relatedSolutionSlugs` (JSON).
- Component: `technicalSpecs` (một), `faq` (lặp lại), `seo` (một).
- Media: `coverImage` (image, optional).
- Relation: `pricingPlans`, `certificates`, `posts`.

### PricingPlan

- `name`, `durationMonths`, `priceVnd` (decimal, optional), `priceDisplay`, `discountPercent`, `isPopular`, `features` (JSON), `includedTokens`.
- `product` là relation bắt buộc many-to-one; vì vậy một gói không thể tồn tại mà không có Product.

### Certificate

- `name`, `issuer`, `issueDate`, `expiryDate`, `standardCode`, `description`, `badgeIcon`.
- `verificationStatus`: `active`, `expired`, `pending_verification`.
- `document` là media file optional; upload file từ Admin thay vì lưu URL production.
- `products` là relation many-to-many và có `seo` component.

`verificationStatus` được dùng thay vì `status`: `status` là tên dành riêng của Strapi Document Service khi Draft & Publish bật.

### Post

- `title`, `slug` (UID), `category`, `summary`, `content` (Strapi Blocks), `publishedDate`, `readTime`, `author`, `tags` (JSON).
- `thumbnail` là media image optional; `relatedProduct` optional; `seo` component.
- `publishedDate` là ngày biên tập hiển thị, còn `publishedAt` là thời điểm hệ thống thực sự publish.

## Components dùng chung

| Component | Dùng bởi | Nội dung |
|---|---|---|
| `shared.seo` | Product, Certificate, Post | meta title, meta description, canonical path, social share image |
| `product.faq-item` | Product | question, answer |
| `product.technical-specs` | Product | encryption, supported devices, compliance, hardware security |

## Dữ liệu demo và kiểm thử

Trước mọi thay đổi, SQLite đã được online-backup vào `cms/.tmp/backups/`; thư mục này bị Git ignore. Database Admin hiện có không bị reset hay xóa.

Seeder chỉ chạy khi `SEED_DEMO_CONTENT=true`, idempotent theo slug `demo-ky-so-noi-bo`, và chỉ tạo nội dung hư cấu có nhãn development:

- 1 Product minh họa, tạo ở trạng thái draft, được chỉnh tagline rồi publish.
- 1 PricingPlan liên kết Product.
- 1 Certificate liên kết Product.
- 1 Post dùng Blocks, liên kết Product, tạo draft rồi publish.

Không có tên khách hàng, giá thương mại, chứng chỉ thực, tệp production hoặc PII trong seed. Chạy Strapi bình thường không seed lại:

```powershell
Set-Location cms
npm run develop
```

Chỉ khi cần tạo dữ liệu demo ở database mới hoàn toàn trống:

```powershell
$env:SEED_DEMO_CONTENT = 'true'
npm run develop
```

## Quản lý trong Admin

1. Mở `http://127.0.0.1:1337/admin` và đăng nhập bằng Admin development.
2. Tại **Content Manager**, tạo Product trước, lưu draft; thêm FAQ, SEO và cover image nếu có.
3. Tạo PricingPlan, chọn Product trong relation bắt buộc; không nhập giá chưa được duyệt — dùng `priceDisplay` như “Liên hệ báo giá”.
4. Tạo Certificate, chọn `verificationStatus`, upload file demo/công khai đã được duyệt vào `document`, rồi nối Product.
5. Tạo Post, dùng Blocks editor, thumbnail/SEO tùy chọn và chọn related Product khi phù hợp.
6. Review preview dữ liệu, sau đó dùng **Publish**. Unpublish thay vì xóa khi cần gỡ nội dung public.

Không bật Public permission, API token, webhook, hoặc role cho Lead trong sprint này.
