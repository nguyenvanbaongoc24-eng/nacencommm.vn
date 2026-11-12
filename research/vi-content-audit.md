# Báo cáo Rà soát Chất lượng Nội dung Tiếng Việt & Tính Nhất quán

> **Thời điểm thực hiện**: 12/11/2026  
> **Phạm vi kiểm tra**: Toàn bộ các trang công khai (`/`, `/product/*`, `/solution/*`, `/quote`, `/support`, `/introduce`, `/partner`, `/policy`, `/not-found`), các tệp dữ liệu mẫu (`data/mock/*.json`) và các component giao diện.

---

## 1. Kết quả Rà soát Chính tả & Dấu Tiếng Việt
- **Bộ mã ký tự**: 100% sử dụng UTF-8 chuẩn, hiển thị đầy đủ dấu tiếng Việt, không có ký tự lỗi replacement character (`\uFFFD`).
- **Typography & Font**: Sử dụng `Plus Jakarta Sans` cho tiêu đề và `Be Vietnam Pro` cho nội dung thân bài (subset `vietnamese`), đảm bảo mọi dấu thanh (hỏi, ngã, nặng, sắc, huyền) hiển thị đều nét, không bị lỗi font nhảy chữ.
- **Thuộc tính ngôn ngữ HTML**: Xác nhận `<html lang="vi">` đã được thiết lập tại `app/layout.tsx`.

---

## 2. Giọng văn Doanh nghiệp (Enterprise B2B Tone of Voice)
- Giữ phong cách trang trọng, chuẩn mực pháp lý và chuyên nghiệp trong lĩnh vực công nghệ an ninh mật mã:
  - Sử dụng đúng thuật ngữ chuyên ngành: *Chứng thực chữ ký số công cộng*, *Chữ ký số từ xa (Remote Signing)*, *Hạ tầng khóa công khai (PKI)*, *Quy chế chứng thực (CP/CPS)*, *Hóa đơn điện tử*.
  - Tuân thủ các quy định văn bản nhà nước: Trích dẫn chính xác *Nghị định 130/2018/NĐ-CP*, *Thông tư 16/2019/TT-BTTTT*, *Giấy phép số 414/GP-BTTTT*.

---

## 3. Tính Nhất quán của Lời Kêu gọi Hành động (Call-to-Action - CTA)
- **Hành động chuyển đổi chính (Primary CTA)**:
  - Header & Hero: `"Nhận báo giá"` / `"Yêu cầu báo giá"` -> Chuyển hướng tập trung về `/quote`.
- **Hành động tìm hiểu (Secondary CTA)**:
  - Bảng so sánh sản phẩm: `"Xem bảng so sánh"` -> Cuộn mượt về `#compare-section`.
  - Giới thiệu giải pháp: `"Khám phá giải pháp"` -> Điều hướng tới `/product/chu-ky-so-tu-xa` hoặc `/solution/*`.
- **Hỗ trợ & Tiếp xúc trực tiếp**:
  - Hotline thống nhất trên Header, Footer và Support: `"Hotline 24/7: 1900 54 54 07"`.
  - Hộp thư kỹ thuật: `"support@cavn.vn"`.

---

## 4. Kiểm soát Khẳng định Thực tế (Claims Verification)
- Không có bất kỳ tuyên bố hoặc số liệu mới nào được tự ý đưa vào.
- Toàn bộ 19 mục trong `research/claims-register.md` được tuân thủ nghiêm ngặt: Các mục chưa có nguồn kiểm toán độc lập (`200.000+ doanh nghiệp`, `50 triệu lượt ký`, `99.98% uptime`) được gắn cờ `TODO xác nhận` và ẩn hoàn toàn khỏi giao diện người dùng.
