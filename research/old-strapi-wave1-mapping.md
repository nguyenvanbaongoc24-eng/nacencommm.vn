# Đợt 1 — Ánh xạ export Strapi cũ (dry-run, không ghi CMS)

Ngày kiểm kê: 2026-11-16. Nguồn duy nhất là thư mục export cục bộ ngoài Git
`D:\old-strapi-export`; tác vụ này không gọi API cũ, không dùng token và không
ghi một entry hay media nào vào Strapi mới.

## Phạm vi và kết quả dry-run

| Nguồn export | Số bản ghi | Đích dự kiến | Kết quả dry-run | Lý do chưa tạo bản nháp |
| --- | ---: | --- | --- | --- |
| Product | 20 | Product | 0/20 đủ điều kiện tạo | Cần duyệt quy tắc chuẩn hóa `category`, `shortName`, `tagline`, `targetAudience`, `highlights` và quan hệ solution trước khi ánh xạ bắt buộc. |
| Product-FAQ | 38 | Product.faq (component) | 0/38 gắn được | Quan hệ legacy chưa đủ để ghép an toàn mọi FAQ vào Product; không tạo FAQ rời. |
| Solution + Solution-Highlight | 0 + 6 | Solution | 0 | Single type `Solution` export thất bại; highlight không có parent Solution đã xác nhận. |
| News (`news-list`) + News-category | 251 + 5 | Post + category | 0/251 đủ điều kiện tạo | `news-list` có bài nhưng không có category/quan hệ category; enum Post hiện tại không nhận taxonomy cũ. Tất cả title/summary/content cần biên tập và đối chiếu claims trước Draft. |
| Support Download / Template / User Guide / Product-HLPL | 44 / 61 / 15 / 16 | Document | 0/136 đủ điều kiện tạo | Thiếu checksum SHA-256, version, effectiveDate, owner và approver bắt buộc. |
| Home Banner | 14 | Banner | 0/14 đủ điều kiện tạo | Cần duyệt loại banner, thời gian hiển thị, CTA và quyền dùng ảnh trước khi tạo Draft. |
| PriceByBill / Duration / TimeWithMaintain / TimeWithPackage | 7 / 3 / 13 / 6 | PricingPlan | 0/29 đủ điều kiện tạo | Thiếu Product được duyệt, ngày hiệu lực, người duyệt, approvalStatus, VAT và publicVisible. Không suy diễn hoặc công bố giá. |
| Home Footer + Support Store | 0 + 0 raw (61 Store đã đọc rồi bị chặn PII) | Site Settings / địa điểm | 0 | Home Footer thất bại; Store hiện chưa có raw vì `phone` nằm trong i18n wrapper. Không lấy thông tin liên hệ từ nguồn khác. |

Tổng cộng có 560 bản ghi trong nguồn đã xuất. Đợt 1 không có bản ghi nào được
ghi sang CMS mới; con số `0` là kết quả có chủ ý của các khóa xác nhận, không
phải lỗi mạng hay lỗi quyền ghi.

## Ánh xạ trường dự kiến

| Nguồn | Trường nguồn đã quan sát | Đích đề xuất | Trường cần quyết định/không ánh xạ tự động |
| --- | --- | --- | --- |
| Product | title, summary, content, category, subCategory, display, rank, banner, avatar, background, SEO và các relation giá/FAQ/tài liệu | name, description, slug, coverImage, seo, pricingPlans, faq | shortName, tagline, category enum mới, audience, highlights, technicalSpecs, solution relation, chính sách chọn một ảnh chính |
| Product-FAQ | title, answer, rank, locale | Product.faq.question, Product.faq.answer | Link Product và locale; không copy FAQ không có parent đã duyệt |
| Solution-Highlight | title, rank, avatar, locale | Solution.name/summary hoặc section riêng | Không có Solution parent do single type thiếu; không tự biến highlight thành Solution |
| News (`news-list`) + News-category | News: title, slug, summary, content, author, backDate, rank, banner/avatar, SEO; category: title, rank | Post + Post.category | News không tham chiếu category; 5 title taxonomy cũ không thể ép vào enum Post hiện tại. Đề xuất Editor duyệt từng bài sang `tin-tuc`, `huong-dan`, `thong-bao`, `cau-chuyen-khach-hang`; loại cuối chỉ khi khách hàng đồng ý. Chưa đổi schema. |
| Support* + Product-HLPL | title, category, subCategory, rank, file | Document.title, type, file | version, effectiveDate, checksumSha256, documentStatus, owner, approver và quy tắc phân loại `type` |
| Home Banner | link, rank, file | Banner content/link/schedule/media | Kiểu banner, nhãn CTA, thời gian hiển thị, status và quyền ảnh |
| PriceBy* | duration/maxBill, title/type, price/new/maintain, rank | PricingPlan name, durationMonths, priceVnd/priceDisplay, relation Product | Không có date hiệu lực, phê duyệt, VAT, public visibility hoặc mapping Product an toàn. Giá chỉ được nhập qua CSV đã phê duyệt. |
| Home Footer / Support Store | Home Footer không có raw; Store có 61 record bị chặn trước khi lưu raw | Site Settings / địa điểm | Giữ fallback `[TODO xác nhận]`; chỉ rerun Store bằng token tạm sau khi exporter nhận diện wrapper i18n, rồi review từng field doanh nghiệp đã duyệt. |

## Chất lượng dữ liệu và kiểm chứng

- Không thấy slug Product rỗng hoặc trùng trong 20 record đã xuất. Redirect chỉ
  được lập sau khi người duyệt chọn mapping `old slug -> new slug`; chưa sinh
  redirect production.
- Không có lỗi tải media được manifest đánh dấu, nhưng có relation media trống:
  Product-HLPL 3, Support Download 3 và Support User Guide 2. Không thay ảnh
  thiếu bằng ảnh khác.
- `news-list` hoàn tất 251 bài; API ID `news` cũ vẫn `not-found`. Support Laws
  Document và API ID Store cũ vẫn `not-found`; Home Footer và Solution thất bại.
  Store API ID mới đã đọc 61 record nhưng bị chặn PII trước khi raw được lưu.
  Đây là khoảng trống nguồn, không phải dữ liệu được phép suy ra từ website cũ.
- Các trường nội dung có dấu hiệu số liệu/cam kết được tìm thấy ở Product, FAQ,
  Solution-Highlight, Prize và Support*. Mỗi bản ghi phải đối chiếu
  `research/claims-register.md` trước khi nhập, nhất là số lượng, thời gian,
  phần trăm, tiêu chuẩn/chứng nhận và tuyên bố dịch vụ. Dry-run không nâng trạng
  thái claim nào thành đã xác thực.

## Quyết định cần duyệt trước đợt import thật

1. Quy tắc ghép Product-FAQ và các bảng giá với Product bằng source ID/slug đã
   được kiểm tra thủ công.
2. Bản đồ category mới cho 251 Post và việc có cần migration schema hay không;
   nguồn không có relation News → News-category nên không có mapping tự động.
3. Nguồn doanh nghiệp đã duyệt cho Site Settings và từng field Footer/Store.
4. Chủ sở hữu, ngày hiệu lực, người duyệt và checksum cho từng Document.
5. Bảng giá CSV chính thức; không dùng giá export legacy làm dữ liệu công khai.
6. Quyền sử dụng của từng banner, logo, ảnh, giải thưởng và tài liệu trước khi
   upload/publish.

## Product–FAQ: quy tắc ghép đề xuất (chưa ghi)

| Độ tin cậy | Kết quả từ raw relation | Cách xử lý đề xuất |
| --- | --- | --- |
| Cao | 12 FAQ có đúng một Product parent qua `Product.product_faqs` | Chỉ tạo component FAQ dưới bản nháp Product tương ứng sau khi cả Product được duyệt. |
| Trung bình | 3 FAQ được tham chiếu bởi nhiều Product (18 relation refs cho 15 FAQ duy nhất) | Không nhân bản tự động; Editor chọn Product đích, kiểm tra locale và nội dung trước khi tạo. |
| Không đủ dữ kiện | 23/38 FAQ không có parent relation | Giữ review queue, không ghép theo slug/từ khóa/tiêu đề. |

Quan hệ Product cũ tham chiếu đủ 7/7 PriceByBill, 3/3 PriceByDuration,
6/13 PriceByTimeWithMaintain và 6/6 PriceByTimeWithPackage. Quan hệ chỉ dùng
để hỗ trợ review Product đích; không thay thế ngày hiệu lực, VAT, phê duyệt,
public visibility hoặc CSV bảng giá đã duyệt.
