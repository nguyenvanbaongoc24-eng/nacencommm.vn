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
| News + News-category | 0 + 5 | Post + category | 0 | `News` trả `not-found`; không tạo Post hoặc category từ taxonomy rỗng. |
| Support Download / Template / User Guide / Product-HLPL | 44 / 61 / 15 / 16 | Document | 0/136 đủ điều kiện tạo | Thiếu checksum SHA-256, version, effectiveDate, owner và approver bắt buộc. |
| Home Banner | 14 | Banner | 0/14 đủ điều kiện tạo | Cần duyệt loại banner, thời gian hiển thị, CTA và quyền dùng ảnh trước khi tạo Draft. |
| PriceByBill / Duration / TimeWithMaintain / TimeWithPackage | 7 / 3 / 13 / 6 | PricingPlan | 0/29 đủ điều kiện tạo | Thiếu Product được duyệt, ngày hiệu lực, người duyệt, approvalStatus, VAT và publicVisible. Không suy diễn hoặc công bố giá. |
| Home Footer + Support Store | 0 + 0 | Site Settings / địa điểm | 0 | `Home Footer` export thất bại; `Support Store` trả `not-found`. Không lấy thông tin liên hệ từ nguồn khác. |

Tổng cộng có 309 bản ghi trong nguồn đã xuất. Đợt 1 không có bản ghi nào được
ghi sang CMS mới; con số `0` là kết quả có chủ ý của các khóa xác nhận, không
phải lỗi mạng hay lỗi quyền ghi.

## Ánh xạ trường dự kiến

| Nguồn | Trường nguồn đã quan sát | Đích đề xuất | Trường cần quyết định/không ánh xạ tự động |
| --- | --- | --- | --- |
| Product | title, summary, content, category, subCategory, display, rank, banner, avatar, background, SEO và các relation giá/FAQ/tài liệu | name, description, slug, coverImage, seo, pricingPlans, faq | shortName, tagline, category enum mới, audience, highlights, technicalSpecs, solution relation, chính sách chọn một ảnh chính |
| Product-FAQ | title, answer, rank, locale | Product.faq.question, Product.faq.answer | Link Product và locale; không copy FAQ không có parent đã duyệt |
| Solution-Highlight | title, rank, avatar, locale | Solution.name/summary hoặc section riêng | Không có Solution parent do single type thiếu; không tự biến highlight thành Solution |
| News-category | title, rank | Post.category | Đề xuất enum độc lập: `tin-tuc`, `huong-dan`, `thong-bao`, `cau-chuyen-khach-hang`; chỉ dùng loại cuối khi khách hàng đồng ý. Chưa đổi schema vì thiếu News nguồn. |
| Support* + Product-HLPL | title, category, subCategory, rank, file | Document.title, type, file | version, effectiveDate, checksumSha256, documentStatus, owner, approver và quy tắc phân loại `type` |
| Home Banner | link, rank, file | Banner content/link/schedule/media | Kiểu banner, nhãn CTA, thời gian hiển thị, status và quyền ảnh |
| PriceBy* | duration/maxBill, title/type, price/new/maintain, rank | PricingPlan name, durationMonths, priceVnd/priceDisplay, relation Product | Không có date hiệu lực, phê duyệt, VAT, public visibility hoặc mapping Product an toàn. Giá chỉ được nhập qua CSV đã phê duyệt. |
| Home Footer / Support Store | Không có raw record | Site Settings | phone, email, địa chỉ, giờ làm việc và social links chỉ dùng placeholder `[TODO xác nhận]` cho tới khi có nguồn doanh nghiệp được duyệt. |

## Chất lượng dữ liệu và kiểm chứng

- Không thấy slug Product rỗng hoặc trùng trong 20 record đã xuất. Redirect chỉ
  được lập sau khi người duyệt chọn mapping `old slug -> new slug`; chưa sinh
  redirect production.
- Không có lỗi tải media được manifest đánh dấu, nhưng có relation media trống:
  Product-HLPL 3, Support Download 3 và Support User Guide 2. Không thay ảnh
  thiếu bằng ảnh khác.
- `News`, `Support Laws Document`, `Support Store` trả `not-found`; `Home Footer`
  và `Solution` thất bại ở export. Đây là khoảng trống nguồn, không phải dữ liệu
  được phép suy ra từ website cũ.
- Các trường nội dung có dấu hiệu số liệu/cam kết được tìm thấy ở Product, FAQ,
  Solution-Highlight, Prize và Support*. Mỗi bản ghi phải đối chiếu
  `research/claims-register.md` trước khi nhập, nhất là số lượng, thời gian,
  phần trăm, tiêu chuẩn/chứng nhận và tuyên bố dịch vụ. Dry-run không nâng trạng
  thái claim nào thành đã xác thực.

## Quyết định cần duyệt trước đợt import thật

1. Quy tắc ghép Product-FAQ và các bảng giá với Product bằng source ID/slug đã
   được kiểm tra thủ công.
2. Bản đồ category mới cho Post và việc có cần migration schema hay không.
3. Nguồn doanh nghiệp đã duyệt cho Site Settings và từng field Footer/Store.
4. Chủ sở hữu, ngày hiệu lực, người duyệt và checksum cho từng Document.
5. Bảng giá CSV chính thức; không dùng giá export legacy làm dữ liệu công khai.
6. Quyền sử dụng của từng banner, logo, ảnh, giải thưởng và tài liệu trước khi
   upload/publish.
