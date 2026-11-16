# Inventory dữ liệu Strapi cũ (read-only)

> Nguồn phân tích: gói export cục bộ do chủ dự án tự chạy tại thư mục ngoài Git.
> Thời điểm inventory: 2026-11-16. Không có yêu cầu HTTP nào tới Strapi cũ trong
> bước này. Tài liệu chỉ giữ cấu trúc, thống kê và quyết định migration; không
> chứa nội dung thô, media hay credential.

## Tóm tắt

| Hạng mục | Kết quả |
| --- | --- |
| Content type hoàn tất | 17 |
| Bản ghi đã xuất | 309 |
| Cần xử lý API ID/lỗi nguồn | 7 |
| Tham chiếu media | 358 |
| Tệp media duy nhất đã tải | 228 |
| Dung lượng tệp duy nhất | 555,593,676 bytes (khoảng 530 MiB) |
| Media thiếu / sai SHA-256 / lỗi tải | 0 / 0 / 0 |
| Nhóm checksum trùng | 0 |
| PII bị exporter chặn | 0 trong 17 loại đã xuất |

358 tham chiếu trỏ tới 228 tệp duy nhất; đây là dùng lại cùng media, không phải
lỗi hoặc trùng binary. Mọi tệp đã kiểm lại SHA-256 với manifest cục bộ.

## Kết quả theo loại

Các trường hệ thống `id`, `createdAt`, `updatedAt`, `publishedAt`, cùng metadata
media Strapi v4 được lược khỏi bảng để giữ tài liệu ở mức schema.

| API ID cũ | Số bản ghi | Locale quan sát | Trường nghiệp vụ suy ra | Media | Đánh giá migration |
| --- | ---: | --- | --- | ---: | --- |
| `applications` | 6 | vi: 3, en: 3 | `title`, `link`, `rank`, `category`, `subCategory`, `background`, `avatar` | 9 | Đợt 2: Application mới |
| `customer-and-partners` | 12 | không khai báo | `name`, `rank`, `avatar` | 24 | Đợt 2; tên/logo cần quyền sử dụng |
| `development-histories` | 25 | vi: 15, en: 10 | `title`, `summary`, `time`, `rank` | 0 | Đợt 2: timeline |
| `home-banners` | 14 | không khai báo | `link`, `rank`, `file` | 78 | Candidate `Banner`, chỉ draft/review |
| `news-categories` | 5 | không khai báo | `title`, `rank` | 0 | Chỉ mapping taxonomy; không có bài News |
| `price-by-bills` | 7 | không khai báo | `maxBill`, `title`, `price`, `rank` | 0 | Candidate PricingPlan; cấm tự publish |
| `price-by-durations` | 3 | không khai báo | `duration`, `title`, `price`, `rank` | 0 | Candidate PricingPlan; cấm tự publish |
| `price-by-time-with-maintains` | 13 | không khai báo | `duration`, `new`, `maintain`, `type`, `rank` | 0 | Candidate PricingPlan; cấm tự publish |
| `price-by-time-with-packages` | 6 | không khai báo | `duration`, `price`, `type`, `rank` | 0 | Candidate PricingPlan; cấm tự publish |
| `prizes` | 18 | vi: 9, en: 9 | `title`, `rank`, `banner` | 20 | Đợt 2; chứng cứ/ quyền ảnh trước publish |
| `products` | 20 | vi: 10, en: 10 | `title`, `summary`, `content`, `category`, `subCategory`, `display`, `rank`, `bannerHighlight`, `priceDescription`, `priceDescriptionExtra`, `preventIndexing`, `slug`, `banner`, `avatar`, `background`, các quan hệ giá/FAQ/HLPL, `seo` | 106 | Đợt 1, draft + review |
| `product-faqs` | 38 | vi: 24, en: 14 | `title`, `answer`, `rank` | 0 | Đợt 1, gộp component FAQ của Product |
| `product-hlpls` | 16 | vi: 8, en: 8 | `title`, `rank`, `file` | 14 | Candidate Document; thiếu metadata bắt buộc |
| `solution-highlights` | 6 | vi: 3, en: 3 | `title`, `rank`, `avatar` | 6 | Candidate Solution, draft/review |
| `support-downloads` | 44 | vi: 25, en: 19 | `title`, `category`, `rank`, `file` | 41 | Candidate Document; thiếu metadata bắt buộc |
| `support-templates` | 61 | vi: 36, en: 25 | `category`, `subCategory`, `title`, `rank`, `file` | 40 | Candidate Document; thiếu metadata bắt buộc |
| `support-user-guides` | 15 | vi: 10, en: 5 | `category`, `title`, `rank`, `file` | 20 | Candidate Document; thiếu metadata bắt buộc |

`Product.slug` là trường slug duy nhất trong gói hiện có: 20/20 có giá trị,
20 giá trị duy nhất, không có collision nội bộ. Chưa thể tạo redirect 301 cụ
thể: export không mang route cũ hoặc sitemap cũ, nên không được đoán tiền tố
URL cũ. Khi có inventory sitemap đã duyệt, giữ slug cũ và map sang
`/product/<slug>` sau khi xác nhận từng đường dẫn.

## Bảy loại chưa có dữ liệu

| Tên hiển thị | API ID đã thử | Trạng thái | Hành động cần chủ dự án |
| --- | --- | --- | --- |
| About Us-Highlight | `about-us-highlights` | 404 | Xác nhận API ID trong Content-Type Builder, sau đó export lại riêng loại này |
| News | `news` | 404 | Xác nhận API ID; chưa có dữ liệu để tạo Post |
| Support Laws Document | `support-laws-documents` | 404 | Xác nhận API ID |
| Support Store | `support-stores` | 404 | Xác nhận API ID; chưa xét ngoại lệ phone/address |
| About Us | `about-us` | HTTP 500 | Chủ hệ thống cũ cần xử lý lỗi đọc hoặc cho export lại |
| Home Footer | `home-footer` | HTTP 500 | Chủ hệ thống cũ cần xử lý lỗi đọc hoặc cho export lại |
| Solution | `solution` | HTTP 500 | Chủ hệ thống cũ cần xử lý lỗi đọc hoặc cho export lại |

## Quyền riêng tư, claim và bản quyền

Exporter đã loại trừ cứng `User`, `Customer Contact Form` và mọi loại ngoài
allowlist. Heuristic theo tên trường không gặp `email`, `phone`, `mobile`,
`contact`, `address`, `tax` trong 17 loại được xuất. Đây không thay thế review:

- `customer-and-partners` có tên và logo, vì vậy từng record cần xác nhận
  quyền dùng tên/logo và đồng ý của khách hàng trước khi publish.
- `prizes`, `products`, `home-banners`, `applications`, `solution-highlights`
  có ảnh; tất cả giữ Draft/`needsReview` cho tới khi xác minh quyền ảnh.
- Bốn bảng giá là dữ liệu thương mại. Không suy diễn, chuẩn hóa hoặc publish
  giá; phải qua luồng PricingPlan đã phê duyệt và ngày hiệu lực.
- Các trường văn bản của Product, lịch sử và giải thưởng phải được biên tập
  đối chiếu với `research/claims-register.md` trước publish. Đặc biệt cần
  review mọi con số, thời hạn, khách hàng, chứng nhận, phạm vi dịch vụ và cam
  kết vận hành, kể cả khi bản quét heuristic không bắt được chuỗi đó.

## Ngoại lệ liên hệ doanh nghiệp: chưa áp dụng

`Support Store` và `Home Footer` không xuất được, nên hiện **không có ngoại lệ
nào được cấp**. Khi API ID/lỗi nguồn được xử lý, ngoại lệ chỉ có thể theo quy
trình sau:

1. Chủ dự án duyệt theo từng trường và từng source ID, ngoài Git; chỉ nhận số
   tổng đài doanh nghiệp, địa chỉ doanh nghiệp, email hỗ trợ công khai hoặc URL
   mạng xã hội công khai.
2. Tuyệt đối loại số di động cá nhân, tên người liên hệ, email cá nhân, dữ liệu
   form, lead hoặc khách hàng.
3. Kiểm tra định dạng URL/điện thoại; lưu vào Site Settings ở staging dưới
   trạng thái review/draft, kèm `sourceId` và `sourceUrl` nội bộ.
4. Admin/Sales xác nhận bằng chứng công khai rồi mới publish; không tự đẩy dữ
   liệu đó sang production.

## Điều kiện trước importer

Chưa chạy importer và chưa ghi vào Strapi mới. Schema hiện tại chưa có chung
`sourceId` và `needsReview`; một số content type đích còn bắt buộc trường mà
nguồn không có (ví dụ `PricingPlan.effectiveFrom`, approval/public visibility;
`Document.version`, `effectiveDate`, checksum, owner, approver;
`Banner.title`). Việc viết hoặc chạy importer trước khi chủ dự án duyệt mapping
sẽ buộc phải bịa dữ liệu, trái quy tắc dự án.

Importer ở đợt sau phải mặc định `--dry-run`, tạo báo cáo ngoài Git, và chỉ khi
được phê duyệt mới dùng token staging riêng để tạo record Draft có `sourceId`,
`sourceUrl`, `needsReview: true`. Không có record nào được publish tự động;
giá, logo/tên khách và giải thưởng bị chặn publish riêng.
