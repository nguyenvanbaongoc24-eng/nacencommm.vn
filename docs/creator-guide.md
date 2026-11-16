# Hướng dẫn Creator — Content Studio

1. Đăng nhập Strapi development/staging bằng tài khoản Creator.
2. Chọn đúng Content Type, tạo entry mới và dùng nội dung đã được duyệt. Với dữ
   liệu kiểm thử, luôn bắt đầu bằng nhãn `[MẪU]`.
3. **Save** chỉ lưu **Draft**: nội dung chưa xuất hiện trên website. Role Creator
   không tự publish, unpublish hoặc xóa entry; gửi draft cho Editor/Admin duyệt.
   Với Editor/Admin, **Publish** đưa bản nội dung công khai lên website và
   **Unpublish** gỡ bản công khai. Sau thao tác Publish/Unpublish/Delete, Preview
   được làm mới tự động, mục tiêu trong 60 giây. Nếu quá thời gian này, ghi lại
   content type, slug và thời điểm cho vận hành; không gửi token hay dữ liệu khách
   hàng vào ticket.
4. Với Document, đính kèm file chính xác, nhập version, ngày hiệu lực, owner,
   người duyệt và checksum SHA-256. Trường workflow là `documentStatus` (không
   dùng `status` vì Strapi dành tên đó cho Draft & Publish). Không thay file sau
   khi checksum đã duyệt.
5. Gửi document ID/link draft cho Editor hoặc Admin để rà soát. Không gửi dữ
   liệu khách hàng, giá thật hoặc token qua phần nội dung.
6. Dùng nút Preview chỉ sau khi đã Save. Preview chỉ là kiểm tra; không đồng
   nghĩa với Publish. Admin cần bật `PREVIEW_ENABLED=true`, đặt `CLIENT_URL` và
   cùng `PREVIEW_SECRET` ở CMS/Next trước khi nút Open preview hoạt động.

## Khách hàng & Đối tác; Giải thưởng & Chứng nhận

1. Creator chỉ được tạo hoặc cập nhật Draft. Không tự thêm logo, tên khách,
   giải thưởng hoặc chứng nhận từ nguồn chưa được phê duyệt.
2. Với **Partner — Khách hàng & Đối tác**, Admin hoặc Editor phải xác nhận quyền
   sử dụng logo/tên, đặt `consentStatus = confirmed`, điền người và thời điểm
   duyệt, bỏ cờ `needsReview`, rồi mới có thể Publish và bật `publicVisible`.
   Đủ cả ba điều kiện Published + `publicVisible` + `confirmed` thì website mới
   nhận dữ liệu.
3. Với **Award — Giải thưởng & Chứng nhận**, Admin hoặc Editor phải kiểm chứng
   chứng cứ gốc, đặt `verifiedStatus = confirmed`, điền người/thời điểm duyệt
   và bỏ `needsReview` trước Publish. Không suy ra năm, đơn vị trao hoặc phạm
   vi chứng nhận từ tên ảnh.
   Bản song ngữ là **một** entry sau khi được duyệt: `title` là tiêu đề chính,
   `subtitle` là bản dịch/phụ đề. Chỉ nhập `validFrom`, `validUntil` và
   `certificateNumber` từ chứng cứ gốc; entry hết hạn, chưa tới hạn hoặc chưa
   xác nhận không được adapter công khai trả về như chứng nhận đang hiệu lực.
4. Ảnh kế thừa độ phân giải thấp, không có alt text, hoặc chưa rõ bản quyền phải
   giữ Draft. Không phóng to, chỉnh sửa hoặc đưa vào thư mục `public/` cho tới
   khi có tài sản gốc/quyền sử dụng đã xác nhận.
5. Import legacy chỉ được chạy bằng dry-run: `node cms/scripts/migrate/import-partners-awards.mjs --source <thư-mục-curated-ngoài-Git>`. Công cụ không gửi
   request tới Strapi; report tạo ngoài Git để Admin/Editor duyệt.

## Thiết lập website

**Thiết lập website** là single type dùng chung cho ContactDock, footer và CTA.
Nó không có Draft & Publish: Save có hiệu lực ngay và website được yêu cầu làm
mới cache tự động. Chỉ **Admin** hoặc người dùng **Sales** được Admin cấp riêng
quyền cập nhật single type này mới được sửa; Creator và Editor không được tự
sửa thông tin liên hệ dùng chung.

- Nhập số điện thoại, nhãn hotline, email hỗ trợ, địa chỉ và giờ làm việc sau
  khi đã được xác nhận. Giá trị `[TODO xác nhận]` chỉ là placeholder development,
  không phải thông tin để công bố.
- Zalo chỉ chấp nhận URL `https://zalo.me/...`; Messenger chỉ chấp nhận
  `https://m.me/...` hoặc `https://facebook.com/...`; social link khác phải là
  HTTPS có domain hợp lệ. Liên kết `tel:` chỉ chứa 6–15 chữ số (có thể có `+`).
- Không nhập URL HTTP, URL có tài khoản/mật khẩu, URL rút gọn chưa xác minh hay
  đường dẫn nhận tin nhắn chứa dữ liệu khách hàng. Sau Save, kiểm tra Preview
  trong tối đa 60 giây và báo vận hành nếu giá trị chưa đổi.

Nếu CSV import báo lỗi, không sửa tay dữ liệu trong CMS. Sửa tệp CSV đã được
phê duyệt, chạy dry-run lại, rồi nhờ Editor/Admin dùng chế độ `--apply`.
