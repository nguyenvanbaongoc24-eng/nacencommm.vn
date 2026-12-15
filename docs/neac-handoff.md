# Tài liệu bàn giao liên kết Bảng giá cho Landing NEAC

Tài liệu này dành cho đồng nghiệp phụ trách trang landing/bài giới thiệu gắn trên cổng **NEAC** để dẫn khách hàng trực tiếp về trang Bảng giá Nacencomm CA2 một cách thống nhất, đo lường được nguồn truy cập và không lệch giá.

---

## 1. Đường dẫn chuẩn cần gắn trên trang NEAC

- **Giai đoạn hiện tại (trước khi trỏ domain chính thức):**
  `https://nacencommmvn.vercel.app/bang-gia?utm_source=neac&utm_medium=referral&utm_campaign=chu-ky-so`
- **Sau khi chuyển sang domain chính thức `nacencomm.vn`:**
  `https://nacencomm.vn/bang-gia?utm_source=neac&utm_medium=referral&utm_campaign=chu-ky-so`
- **Gợi ý gắn sẵn sản phẩm cụ thể (tùy chọn):** thêm `&product=<slug>` để form cuối trang tự chọn sẵn sản phẩm, ví dụ:
  - USB Token: `...&product=chu-ky-so-usb-token`
  - Remote Signing: `...&product=chu-ky-so-tu-xa`
  - HSM: `...&product=chu-ky-so-hsm-1`
  - Hóa đơn điện tử: `...&product=hoa-don-dien-tu`

### Cách đặt link trên trang NEAC
- Nút CTA chính (ví dụ `"Xem bảng giá & Đăng ký CA2"`): trỏ trực tiếp tới URL có đầy đủ 3 tham số `utm_source=neac&utm_medium=referral&utm_campaign=chu-ky-so`.
- Không rút gọn link qua dịch vụ trung gian làm mất chuỗi query `utm_*`.
- Trang `/bang-gia` hoạt động **độc lập hoàn toàn** (không phụ thuộc phiên từ trang chủ); khi khách gửi form tư vấn, toàn bộ tham số `utm_*` tự động được lưu cùng bản ghi lead qua `POST /api/leads`.

---

## 2. Cấu trúc nội dung hiện có trên `/bang-gia` (6 nhóm dịch vụ)

1. **Chữ ký số USB Token (`VID Stamp 1024b`):** Tổ chức/DN & Cá nhân/HKD × Cấp mới & Gia hạn (12 / 24 / 36 tháng; miễn phí Token 500.000đ khi cấp mới 36 tháng; VAT 8%).
2. **Chữ ký số từ xa (`CA2 Remote Signing`):** 4 đối tượng (Cá nhân, Cá nhân thuộc tổ chức, Hộ kinh doanh, Doanh nghiệp) + gói theo lượt `RS-C10` (10 lượt/tháng, khách lẻ cá nhân); không phí khởi tạo; VAT 8%.
3. **Chữ ký số HSM:** Thuê thiết bị `HSM SE12 LAN` (01/02/03 năm, VAT 10%) và chứng thư `VID Stamp Pro (2048b)` *(đang hiện `"Liên hệ"` chờ xác nhận)*.
4. **Hợp đồng điện tử:** `CA2 Sign Platform` (`SP-Lite` miễn phí 10 HĐ dùng vĩnh viễn + các gói theo năm, không chịu VAT, có công cụ ước tính theo số HĐ) và `EFY` (Hợp đồng lao động & Hợp đồng thương mại, phí khởi tạo `2.000.000đ` thu 01 lần).
5. **Hóa đơn điện tử:** `CA2-eInvoice`, `Hóa đơn từ máy tính tiền (MTT)` (đã gồm phí khởi tạo `500.000đ` lần đầu) và `CA2-IVM` quản lý HĐ đầu vào (không phí khởi tạo); phần mềm không chịu VAT; có công cụ ước tính theo số hóa đơn/năm.
6. **Phần mềm bảo hiểm `E-BH Basic`:** 1 / 2 / 3 năm (dưới 100 lao động; gồm hỗ trợ từ xa, đào tạo sử dụng, hỗ trợ trực tiếp).

---

## 3. Quy tắc đồng bộ giá (tránh lệch giữa 2 trang)

- **Nguồn giá duy nhất (SSOT):** Toàn bộ con số trên `/bang-gia` chỉ lấy từ tệp `data/pricing.ts` (đối chiếu từng ô với `BÁO_GIÁ_SP_CA2.xlsx` và được khóa bằng unit test `tests/unit/pricing.test.ts`).
- Nếu landing NEAC có trích dẫn giá khởi điểm, **bắt buộc đối chiếu đúng với `data/pricing.ts`** và ghi rõ đã hay chưa gồm thuế VAT. Không tự thêm mức giảm giá hay ưu đãi ngoài dữ liệu đã duyệt.

## 4. Danh sách mục hiện đang hiển thị `"Liên hệ"` (chờ chủ dự án xác nhận)

Khi biên tập nội dung trang NEAC, **chưa công bố số tiền** cho các gói dưới đây cho tới khi có xác nhận chính thức:
- **HSM — Chứng thư `VID Stamp Pro (2048b)`** (01 / 02 / 03 năm)
- **CA2 Sign Platform — `SP-500`** (500 HĐ) và **`SP-MAX`** (≥ 10.000 HĐ)
- **Hóa đơn điện tử — `CA2-eIExtra`** (> 10.000 tờ)
- **Hóa đơn MTT — `CA2eI-MTT 50.000`** (50.000 tờ) và **`CA2eI-MTT Extra`** (> 50.000 tờ)
- **CA2-IVM — `IVM-10.000`** (10.000 HĐ/năm)
