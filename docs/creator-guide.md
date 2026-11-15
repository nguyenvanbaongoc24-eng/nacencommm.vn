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

Nếu CSV import báo lỗi, không sửa tay dữ liệu trong CMS. Sửa tệp CSV đã được
phê duyệt, chạy dry-run lại, rồi nhờ Editor/Admin dùng chế độ `--apply`.
