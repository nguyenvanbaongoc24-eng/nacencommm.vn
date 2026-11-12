# Nhật Ký Sửa Đổi Frontend (Frontend Fix Log)

> **Mã công việc**: AG-07 Frontend Stabilization & Regression  
> **Nhánh**: `feat/ag-frontend-stabilization`  
> **Thời gian**: 12/11/2026  

---

## 1. Tóm Tắt Các Tệp Đã Sửa Đổi

| Tệp tin | Mục đích sửa đổi |
| :--- | :--- |
| [app/not-found.tsx](file:///d:/NACENCOMM%20WEB%202026/app/not-found.tsx) | Thay liên kết hỏng `/product/chu-ky-so-ca2` bằng đường dẫn chính thức `/product/chu-ky-so-tu-xa`. |
| [next.config.ts](file:///d:/NACENCOMM%20WEB%202026/next.config.ts) | Bổ sung quy tắc chuyển hướng 308 cho `/product/chu-ky-so-ca2 -> /product/chu-ky-so-tu-xa`. |
| [scripts/test-redirects.mjs](file:///d:/NACENCOMM%20WEB%202026/scripts/test-redirects.mjs) | Bổ sung ca kiểm thử chuyển hướng cho `/product/chu-ky-so-ca2`. |
| [lib/mock-submission.ts](file:///d:/NACENCOMM%20WEB%202026/lib/mock-submission.ts) | Cập nhật thông điệp tiếp nhận giả lập, làm rõ môi trường thử nghiệm frontend. |
| [components/quote/QuoteWizard.tsx](file:///d:/NACENCOMM%20WEB%202026/components/quote/QuoteWizard.tsx) | Bổ sung nhãn Mock Mode, hộp cảnh báo dữ liệu giả định, số điện thoại hotline hỗ trợ, thuộc tính trợ năng `aria-invalid` & `aria-describedby`. |
| [components/home/ClosingCta.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/ClosingCta.tsx) | Bổ sung nhãn mô phỏng và lưu ý dữ liệu chưa chuyển CRM vào trạng thái gửi form thành công. |
| [components/partner/PartnerForm.tsx](file:///d:/NACENCOMM%20WEB%202026/components/partner/PartnerForm.tsx) | Bổ sung nhãn mô phỏng và lưu ý liên hệ trực tiếp cho biểu mẫu đối tác. |
| [components/studio/StudioApp.tsx](file:///d:/NACENCOMM%20WEB%202026/components/studio/StudioApp.tsx) | Thêm banner cảnh báo dữ liệu giả lập trong Hộp thư Lead, nhãn `Demo Mock` trong modal chi tiết, và empty states cho bài viết/banner. |
| [components/layout/Footer.tsx](file:///d:/NACENCOMM%20WEB%202026/components/layout/Footer.tsx) | Đồng bộ văn bản `alt="Nacencomm CA2 Logo"` cho hình ảnh nhận diện thương hiệu. |

---

## 2. Chi Tiết Thay Đổi Kỹ Thuật

### 2.1. Khắc phục Broken Link 404
- **Vấn đề**: Người dùng truy cập trang 404 và bấm "Dịch vụ Chữ ký số" bị rơi vào một trang 404 khác do sai slug `/product/chu-ky-so-ca2`.
- **Giải pháp**: Sửa `href` thành `/product/chu-ky-so-tu-xa` đồng thời thiết lập 308 Permanent Redirect trong `next.config.ts`.
- **Kiểm chứng**: Kiểm tra HTTP request trả về 200 tại trang đích và 308 nếu truy cập link cũ.

### 2.2. Minh bạch hóa Mock Submission
- **Vấn đề**: Thông báo gửi form thành công trước đây không nêu rõ hệ thống đang chạy chế độ giả lập, có thể gây ngộ nhận cho người dùng hoặc kiểm toán viên.
- **Giải pháp**: Thêm nhãn màu hổ phách `Môi trường thử nghiệm giao diện (Mock Mode)` cùng khối khuyến cáo người dùng gọi hotline `1900 54 54 07` nếu có nhu cầu ký số thật.
- **Tương thích E2E**: Giữ nguyên chuỗi tiêu đề `Tiếp nhận Yêu cầu Thành công!` và cấu trúc mã `LEAD-...` để duy trì tỷ lệ vượt qua 100% của bộ kiểm thử Playwright.

### 2.3. Cảnh báo Dữ liệu Khách hàng Giả lập tại Studio
- **Vấn đề**: Thông tin doanh nghiệp và MST trong danh sách lead của Studio có thể bị hiểu nhầm là dữ liệu bảo mật bị lộ.
- **Giải pháp**: Bổ sung thông điệp cảnh báo nổi bật màu hổ phách giải thích rõ đây là `Synthetic Mock Leads` tạo tự động phục vụ dựng giao diện.
