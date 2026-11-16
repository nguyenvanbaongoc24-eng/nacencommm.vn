# Đề xuất mapping Strapi cũ → Strapi mới

> Đề xuất kỹ thuật dựa trên inventory read-only ngày 2026-11-16. Đây không phải
> lệnh import và không phê duyệt bất kỳ nội dung nào để public.

## Đợt 1: dữ liệu có đích hiện hữu

| Nguồn cũ | Đích mới đề xuất | Mapping tối thiểu | Điều kiện chặn |
| --- | --- | --- | --- |
| Product | `Product` | `title` → `name`; giữ `slug`; `content` → `description`; `summary` chỉ là ứng viên `tagline`; một media đã duyệt → `coverImage`; FAQ/giá/HLPL nối sau | `shortName`, `tagline`, enum category, SEO, media và mọi claim cần review; tất cả Draft |
| Product-FAQ | component `Product.faq` | `title`/`answer` → question/answer sau khi nối theo quan hệ Product cũ | Không tạo FAQ mồ côi; bản nháp Product không được public |
| PriceByBill / Duration / TimeWithMaintain / TimeWithPackage | `PricingPlan` | Chỉ lập review queue theo source type + source ID; dùng relation Product khi đã xác nhận | Không nhập giá vào `priceVnd`, không cấp `Approved`, `publicVisible`, `effectiveFrom` hay publish tự động |
| Product-HLPL | `Document` (candidate) | title + file trở thành ứng viên tài liệu | Thiếu version, effectiveDate, checksum, owner, approver: không tạo Document public hoặc Approved |
| Support Download / Template / User Guide | `Document` (candidate) | title/category/file phục vụ review queue | Cùng điều kiện Document; tính SHA-256 lại từ tệp trước khi một record được tạo |
| Home Banner | `Banner` (candidate) | link/file/rank là input review | `Banner.title` bắt buộc nhưng nguồn không cung cấp; không tự đặt title, `publicVisible` luôn false |
| Solution Highlight | `Solution` (candidate) | title → `name`; slug chỉ sinh sau khi biên tập duyệt | Không suy ra summary/audience hoặc publish |
| News-category | category mapping cho `Post` | chỉ giữ bảng taxonomy dự kiến | Endpoint News 404; không có bài Post để import |

## Đợt 2: schema cần được duyệt trước

| Nguồn cũ | Schema đề xuất | Các trường tối thiểu | Rào chắn |
| --- | --- | --- | --- |
| About Us / About Us-Highlight | `CompanyProfile` single type hoặc `AboutSection` | title, body, media, locale, sourceId, needsReview | Không import khi endpoint hiện còn 404/500 |
| Development History | `TimelineMilestone` | title, summary, occurredAt/textDate, order, locale, sourceId, needsReview | Mốc thời gian/claim phải qua claims register |
| Prize | `Award` | title, issuer, awardedAt, evidence, image, sourceId, needsReview | Không public giải thưởng/ảnh khi chưa có bằng chứng và quyền dùng |
| Customer and Partner | `Partner` | organizationName, logo, relationshipType, permissionConfirmed, sourceId, needsReview | Cấm publish khi chưa có quyền logo/tên; không phải testimonial mặc định |
| Application | `ApplicationLink` | title, category, subCategory, url, icon/media, locale, sourceId, needsReview | Kiểm tra URL allowlist và quyền icon |
| Support Store | `SupportLocation` hoặc Site Settings có controlled fields | businessPhone, publicAddress, serviceArea, sourceId, needsReview | Chỉ theo ngoại lệ được chủ dự án duyệt từng trường; không chứa liên hệ cá nhân |

## Quy tắc importer khi được duyệt

1. Đọc gói export ngoài Git; không gọi lại Strapi cũ và không sao chép raw/media vào repository.
2. Mặc định `--dry-run`: tạo manifest kế hoạch gồm source ID, loại đích, field thiếu,
   checksum/size media, slug collision và cờ review.
3. Chế độ ghi chỉ sử dụng endpoint Strapi **staging**, token import riêng, idempotency
   theo `sourceId` + source type. Mỗi record mới: Draft, `needsReview: true`, kèm
   `sourceUrl`; không có thao tác publish.
4. Upload media chỉ từ tệp cục bộ đã kiểm SHA-256. Sai checksum, thiếu alt hoặc
   quyền sử dụng chưa rõ thì giữ lỗi trong manifest, không upload.
5. Không map giá đã xuất thành giá public; không map logo/tên khách hoặc giải
   thưởng thành public content; không nhập dữ liệu cá nhân.

## Redirect

Từ export chỉ xác nhận được 20 Product slug duy nhất. Chưa có URL/path cũ,
nên chưa được phép ghi `redirects` trong Next.js. Khi có sitemap/URL inventory
đã phê duyệt, importer sẽ lập bảng:

| URL cũ đã xác nhận | URL mới | Status | Ghi chú |
| --- | --- | --- | --- |
| chờ sitemap | `/product/<slug-đã-giữ>` | 301 sau cutover | kiểm tra một-hop và trang đích tồn tại |

Không suy đoán URL từ slug hoặc bật redirect trước UAT/cutover.
