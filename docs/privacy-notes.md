# Ghi chú quyền riêng tư cho Lead

Trạng thái: **bản kỹ thuật local/development**. Chưa được dùng để xử lý dữ liệu
khách hàng thật, chưa kết nối CRM/email/Zalo và chưa là tư vấn pháp lý.

## Cơ chế đã có trong mã nguồn

- Lead là Strapi collection private, tắt Draft & Publish; Public role không có
  quyền Lead. Token `STRAPI_LEAD_API_TOKEN` chỉ cần quyền `create` cho Lead.
- API yêu cầu `consent: true` và `consentVersion`; thời điểm đồng ý do server
  ghi (`consentAt`), không tin timestamp do trình duyệt cung cấp.
- Khóa chống trùng và khoá rate limit được băm trước khi lưu trong bộ nhớ. Log
  vận hành/notification mô phỏng không chứa họ tên, số điện thoại, email, MST,
  tên công ty hoặc nội dung yêu cầu.
- `retentionUntil` được tính server-side. Mặc định local là 180 ngày chỉ là giá
  trị kỹ thuật tạm thời, không phải thời hạn đã được pháp chế duyệt.
- `accessLog` lưu sự kiện kỹ thuật tối thiểu trong Lead. Việc đọc/xuất/xóa phải
  bổ sung actor đã xác thực, timestamp, lý do và mã yêu cầu vào access log.
- `scripts/export-lead-request.mjs` và `scripts/delete-lead-request.mjs` chỉ
  có **dry-run** trên JSON local giả; không có chế độ ghi/xóa Strapi.

## Quyết định bắt buộc từ pháp chế/chủ dữ liệu

1. Câu chữ consent, phạm vi mục đích tư vấn/báo giá, phiên bản hóa và cách hiển
   thị link chính sách quyền riêng tư trên mọi form.
2. Thời hạn retention hợp lệ theo từng loại lead, mốc bắt đầu tính, quy tắc giữ
   lại khi có tranh chấp và cách xóa cả bản sao lưu.
3. Danh sách role/người được xem, sửa trạng thái, xuất hoặc xóa lead; quy trình
   xác minh danh tính khi có yêu cầu truy cập/xóa dữ liệu.
4. Cơ sở/chính sách trước khi chuyển dữ liệu ra email, Zalo, CRM hoặc nhà cung
   cấp ngoài Việt Nam; DPA, quyền truy cập tối thiểu và thời hạn lưu của từng bên.
5. Kế hoạch phản ứng sự cố, audit log bất biến, thông báo vi phạm và đầu mối
   tiếp nhận yêu cầu quyền riêng tư.

## Quy trình local thử nghiệm

Chỉ dùng tệp có nhãn `[MẪU]`. Ví dụ dry-run không in dữ liệu cá nhân ra màn hình:

```powershell
node scripts/export-lead-request.mjs --input .\tmp\leads-[MẪU].json --lead-key sample-key --dry-run
node scripts/delete-lead-request.mjs --input .\tmp\leads-[MẪU].json --lead-key sample-key --dry-run
```

Không chạy các script này với export Strapi, database production hoặc dữ liệu
khách hàng cho đến khi có quy trình được phê duyệt.
