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
