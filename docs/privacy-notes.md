# Ghi chú Xử lý & Bảo vệ Dữ liệu Cá nhân (Lưu hành nội bộ — Chờ Pháp chế duyệt)

**Phiên bản chính sách đồng ý (consent_version):** `2026-12-08-v1`  
**Áp dụng cho:** Biểu mẫu đăng ký tư vấn (`/#consult-form`), Yêu cầu báo giá (`/quote`), Đăng ký đối tác (`/partner`), và biểu mẫu trên trang chi tiết sản phẩm (`/product/[slug]`).

---

## 1. Dữ liệu thu thập qua `POST /api/leads`
- **Thông tin người dùng chủ động nhập:** Họ và tên (`name`), số điện thoại (`phone`), email tùy chọn (`email`), tên công ty (`company`), sản phẩm quan tâm (`product`), ghi chú (`message`).
- **Thông tin kỹ thuật tối thiểu:** URL nguồn (`source_url`), tham số chiến dịch (`utm`), trình duyệt (`user_agent`), thời điểm gửi (`created_at`), thời điểm và phiên bản đồng ý (`consent_at`, `consent_version`).
- **Địa chỉ IP:** **Không lưu IP thô.** Hệ thống băm một chiều SHA-256 có muối (`ip_hash`) chỉ dùng cho mục đích chống spam / giới hạn tần suất (5 yêu cầu/giờ).

## 2. Nơi lưu trữ & Vùng máy chủ
- **Môi trường Production:** Cơ sở dữ liệu PostgreSQL (Neon / Postgres thông qua biến môi trường `DATABASE_URL`), khuyến nghị chọn vùng máy chủ **Singapore (`ap-southeast-1`)** để tối ưu độ trễ và tuân thủ lưu trữ khu vực Đông Nam Á.
- **Môi trường phát triển cục bộ (Dev):** Tệp NDJSON cục bộ tại `.data/leads.ndjson` (đã loại trừ trong `.gitignore`, không đưa lên Git).
- **Thông báo kinh doanh:** Gửi email qua Resend (`RESEND_API_KEY`, `EMAIL_TO`) và chuyển tiếp webhook tùy chọn (`LEAD_WEBHOOK_URL`) sang CRM CA2 khi tích hợp.

## 3. Thời hạn lưu trữ (Đề xuất cho Pháp chế duyệt)
- **Đề xuất:** **24 tháng** kể từ thời điểm tiếp nhận (`created_at`), hoặc ngắn hơn nếu khách hàng yêu cầu xóa trước thời hạn.
- Sau 24 tháng, bản ghi hết nhu cầu chăm sóc sẽ được xóa hoặc ẩn danh hóa (xóa `name`, `phone`, `email`).

## 4. Quy trình xóa / rút lại sự đồng ý theo yêu cầu
- Khách hàng có thể yêu cầu xem, chỉnh sửa hoặc xóa thông tin liên hệ bất kỳ lúc nào qua:
  - Hotline: **1900 54 54 07**
  - Email hỗ trợ: **support@cavn.vn** (tiêu đề: *"Yêu cầu xóa dữ liệu cá nhân — [Mã yêu cầu hoặc SĐT]"*)
- Đội kỹ thuật/vận hành xác minh chủ thể và thực hiện xóa bản ghi khỏi bảng `leads` trong thời hạn tối đa **72 giờ làm việc** (chờ Pháp chế chốt thời hạn chính thức theo quy trình nội bộ).
