# Inventory dữ liệu Strapi cũ (read-only)

> Nguồn phân tích: gói export cục bộ do chủ dự án tự chạy tại thư mục ngoài Git.
> Thời điểm inventory: 2026-11-16. Không có yêu cầu HTTP nào tới Strapi cũ trong
> bước này. Tài liệu chỉ giữ cấu trúc, thống kê và quyết định migration; không
> chứa nội dung thô, media hay credential.

## Tóm tắt

| Hạng mục | Kết quả |
| --- | --- |
| Content type hoàn tất | 18 |
| Bản ghi đã xuất | 560 |
| Mục manifest chưa hoàn tất | 8 |
| Tham chiếu media | 1,411 |
| Tệp media duy nhất đã tải | 1,041 |
| Dung lượng tệp duy nhất | 726,699,083 bytes (khoảng 693 MiB) |
| Media thiếu / sai SHA-256 / lỗi tải | 0 / 0 / 0 |
| Nhóm checksum được tham chiếu lại | 336 (dùng lại cùng binary, không phải lỗi) |
| PII bị exporter chặn | 61 Support Store records bị giữ lại; 0 field nghi PII trong 18 loại đã xuất |

1,411 tham chiếu trỏ tới 1,041 tệp duy nhất. Có 336 checksum được nhiều record
tham chiếu (tối đa sáu lần); đây là dùng lại cùng binary, không phải lỗi tải.
Mọi tệp đã kiểm lại SHA-256 với manifest cục bộ.

## Kết quả theo loại

Các trường hệ thống `id`, `createdAt`, `updatedAt`, `publishedAt`, cùng metadata
media Strapi v4 được lược khỏi bảng để giữ tài liệu ở mức schema.

| API ID cũ | Số bản ghi | Locale quan sát | Trường nghiệp vụ suy ra | Media | Đánh giá migration |
| --- | ---: | --- | --- | ---: | --- |
| `applications` | 6 | vi: 3, en: 3 | `title`, `link`, `rank`, `category`, `subCategory`, `background`, `avatar` | 9 | Đợt 2: Application mới |
| `customer-and-partners` | 12 | không khai báo | `name`, `rank`, `avatar` | 24 | Đợt 2; tên/logo cần quyền sử dụng |
| `development-histories` | 25 | vi: 15, en: 10 | `title`, `summary`, `time`, `rank` | 0 | Đợt 2: timeline |
| `home-banners` | 14 | không khai báo | `link`, `rank`, `file` | 78 | Candidate `Banner`, chỉ draft/review |
| `news-list` | 251 | vi: 126, en: 125 | `title`, `slug`, `summary`, `content`, `author`, `backDate`, `rank`, `banner`, `avatar`, `seo`, `preventIndexing` | 1,053 | Candidate `Post`; nguồn không có trường/quan hệ category |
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

`Product.slug` có 20/20 giá trị duy nhất; `news-list.slug` có 251/251 giá trị
duy nhất. Không có collision nội bộ ở hai loại có slug. Chưa thể tạo redirect 301 cụ
thể: export không mang route cũ hoặc sitemap cũ, nên không được đoán tiền tố
URL cũ. Khi có inventory sitemap đã duyệt, giữ slug cũ và map sang
`/product/<slug>` sau khi xác nhận từng đường dẫn.

## Tám mục manifest chưa hoàn tất

| Tên hiển thị | API ID đã thử | Trạng thái | Hành động cần chủ dự án |
| --- | --- | --- | --- |
| About Us-Highlight | `about-us-highlights` | 404 | Xác nhận API ID trong Content-Type Builder, sau đó export lại riêng loại này |
| News (API ID cũ) | `news` | 404 | Đã có API ID thay thế `news-list` hoàn tất 251 bản ghi; không dùng endpoint cũ này nữa |
| Support Laws Document | `support-laws-documents` | 404 | Xác nhận API ID |
| Support Store (API ID cũ) | `support-stores` | 404 | Đã xác minh API ID thay thế `stores`; xem mục PII bên dưới |
| About Us | `about-us` | HTTP 500 | Chủ hệ thống cũ cần xử lý lỗi đọc hoặc cho export lại |
| Home Footer | `home-footer` | HTTP 500 | Chủ hệ thống cũ cần xử lý lỗi đọc hoặc cho export lại |
| Solution | `solution` | HTTP 500 | Chủ hệ thống cũ cần xử lý lỗi đọc hoặc cho export lại |
| Support Store (API ID thay thế) | `stores` | `excluded-pii`, đã đọc 61 record | Các `phone` nằm trong wrapper i18n `localizations`; gói export hiện tại không lưu raw/media của type này |

## Quyền riêng tư, claim và bản quyền

Exporter đã loại trừ cứng `User`, `Customer Contact Form` và mọi loại ngoài
allowlist. Heuristic theo tên trường không gặp `email`, `phone`, `mobile`,
`contact`, `address`, `tax` trong 18 loại được xuất. `stores` bị chặn trước khi
ghi raw vì có `phone`; ngoại lệ dữ liệu doanh nghiệp chưa được áp dụng vào gói
đã xuất. Đây không thay thế review:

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
- `products` có 20/20 và `news-list` có 250/251 record chứa ký tự số trong các
  trường văn bản được quét. Đây chỉ là tín hiệu review; không khẳng định số nào
  là sai, nhưng mọi số liệu/cam kết cần đối chiếu claims register trước Draft.

## Ngoại lệ liên hệ doanh nghiệp: đã duyệt nhưng chưa có raw

`Home Footer` không xuất được; `Support Store` bị chặn trước khi raw được lưu.
Chủ dự án đã duyệt ngoại lệ có kiểm soát cho đúng trường doanh nghiệp của hai
loại, nhưng dữ liệu chưa được đưa vào CMS. Exporter hiện nhận diện cùng leaf
field được duyệt khi nó nằm trong wrapper i18n Strapi v4; cần một token tạm mới
để rerun riêng `Support Store`. Token cũ đã thu hồi, nên không có request nào
tiếp theo trong bước inventory này. Ngoại lệ chỉ có thể theo quy trình sau:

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
