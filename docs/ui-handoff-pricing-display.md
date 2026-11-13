# Yêu cầu UI — thông tin hiệu lực bảng giá

Người phụ trách: Antigravity. Lý do: `components/product/PricingTable.tsx` thuộc
phạm vi giao diện, Codex không sửa component này.

Khi Content Studio cung cấp `PricingPlan` đã được xuất bản, duyệt và công khai,
component cần hiển thị nguyên văn từ dữ liệu:

- trạng thái **đã gồm VAT** hoặc **chưa gồm VAT** theo `vatIncluded`;
- ngày hiệu lực từ `effectiveFrom` và (nếu có) `effectiveTo`;
- `priceDisplay` nguyên văn; khi lớp nội dung trả `Liên hệ` thì không suy ra,
  định dạng lại hoặc làm tròn giá.

Không thay đổi bố cục/kiểu đã duyệt nếu chưa có duyệt thiết kế riêng. Lớp nội
dung của Codex đã lọc trước các plan chưa Published, chưa Approved, không công
khai, chưa đến ngày hiệu lực, hết hạn hoặc thiếu giá chuẩn.
