# Bảng Rà Soát Điều Hướng & Liên Kết Nội Bộ (Navigation Audit)

Ngày thực hiện: 2026-11-15
Phiên bản: Nacencomm CA2 Web 2026 Redesign (`feat/ag-visual-richness`)

## 1. Kết quả Rà soát Nguồn thông tin "Top 10 Tổng cục Thuế" & "Thành viên Tập đoàn Hanel"
- **"Top 10 Tổng cục Thuế"**:
  - **Nội dung công bố**: "CA2 eInvoice nằm trong Top 10 Hóa đơn điện tử đầu tiên đạt chuẩn Tổng cục Thuế".
  - **Nguồn chứng minh thực tế**: Trang chính thức của Nacencomm tại `https://nacencomm.vn/product/hoa-don-dien-tu`.
  - **Trích dẫn nguyên văn**:
    > *"TOP 10 - Phần mềm HDDT được Cục Thuế khuyến khích sử dụng"*
    > *"Giải pháp CA2-eINVOICE được vinh danh nằm trong TOP 10 Hóa đơn điện tử đầu tiên đạt chuẩn của Tổng cục Thuế, là đơn vị trung gian kết nối và truyền nhận dữ liệu trực tiếp với Cơ quan Thuế."*
  - **Đánh giá**: Có nguồn gốc xác thực 100% từ hồ sơ công bố dịch vụ của Nacencomm, được giữ lại và chuẩn hóa trong nội dung sản phẩm.
- **"Thành viên Tập đoàn Hanel từ 1996"**:
  - **Kiểm tra nguồn**: Trang `https://nacencomm.vn/introduce` ghi nhận Nacencomm thành lập từ ngày 04/06/1996 (tiền thân thuộc Bộ Khoa học và Công nghệ) và là công ty thành viên Tập đoàn Hanel, nhưng không ghi là thành viên Hanel từ năm 1996.
  - **Xử lý**: Đã bỏ cụm `"từ 1996"` cạnh tên Tập đoàn Hanel tại `TrustBanner.tsx` (chuyển thành `"Đơn vị thành viên"`), chỉ giữ thông tin thành lập năm 1996 ở phần lịch sử hình thành Nacencomm.

---

## 2. Danh mục Liên kết Nội bộ, Mega Menu & Kiểm tra Trạng thái (HTTP 200 / Anchor Hợp lệ)

| Thành phần nguồn | Liên kết (`href`) | Loại điều hướng | Trạng thái kiểm thử tự động |
| :--- | :--- | :--- | :--- |
| `Header.tsx` / `Footer.tsx` | `/` | Logo về trang chủ (`scrollTo({top: 0})`) | **200 OK (PASS)** |
| `Header.tsx` | `/#solutions` | Anchor cuộn tới Giải pháp (`scroll-mt: 72px`) | **200 OK + Anchor Hợp lệ (PASS)** |
| `Header.tsx` | `/#compare-section` | Anchor cuộn tới Bảng so sánh (`scroll-mt: 72px`) | **200 OK + Anchor Hợp lệ (PASS)** |
| `Header.tsx` | `/#knowledge-news` | Anchor cuộn tới Tin tức (`scroll-mt: 72px`) | **200 OK + Anchor Hợp lệ (PASS)** |
| `Header.tsx` / `FloatingContactHub.tsx` | `/#consult-form` | Anchor cuộn tới Form tư vấn (`scroll-mt: 72px`) | **200 OK + Anchor Hợp lệ (PASS)** |
| `HeroCarousel.tsx` | `/#pricing-section` | Anchor cuộn tới Bảng giá (`scroll-mt: 96px`) | **200 OK + Anchor Hợp lệ (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 1) | `/product/chu-ky-so-tu-xa` | Trang chi tiết CA2 Remote Signing | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 1) | `/product/chu-ky-so-usb-token` | Trang chi tiết USB Token CA2 | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 1) | `/product/chu-ky-so-hsm-1` | Trang chi tiết Chữ ký số HSM | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 1) | `/product/nen-tang-ky-so` | Trang chi tiết CA2 Sign Platform | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 1) | `/product/dich-vu-dau-thoi-gian` | Trang chi tiết CA2 TSA | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 1) | `/product/chu-ky-so-cho-website` | Trang chi tiết Chứng thư số SSL | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 2) | `/product/hoa-don-dien-tu` | Trang chi tiết CA2 eInvoice | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 2) | `/product/phan-mem-ke-toan` | Trang chi tiết Phần mềm Kế toán CA2 | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 2) | `/product/ke-khai-bao-hiem-xa-hoi` | Trang chi tiết BHXH điện tử eBH (`Đối tác`) | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 2) | `/product/ca2-co-van` | Trang chi tiết Hải quan điện tử CO-VAN | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 3) | `/product/bitdefender` | Trang chi tiết Bitdefender (`Đối tác`) | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Nhóm 3) | `/product/tppos` | Trang chi tiết Phần mềm TPPOS (`Đối tác`) | **200 OK (PASS)** |
| `Header.tsx` (Mega Menu Callout) | `/quote` | Trang Yêu cầu báo giá | **200 OK (PASS)** |
| `Header.tsx` / `Footer.tsx` | `/support` | Trang Trung tâm hỗ trợ & Tra cứu | **200 OK (PASS)** |
| `Footer.tsx` | `/support?tab=agents-list` | Tra cứu danh sách điểm cung cấp dịch vụ | **200 OK (PASS)** |
| `Footer.tsx` | `/introduce` | Trang Giới thiệu Nacencomm | **200 OK (PASS)** |
| `Footer.tsx` | `/policy` | Trang Chính sách & Quy chế chứng thực | **200 OK (PASS)** |
| `Footer.tsx` / `NewsCarousel.tsx` | `/news-list` | Trang Cẩm nang & Tin tức | **200 OK (PASS)** |
| `NewsCarousel.tsx` | `/news/hoa-don-dien-tu-nacencomm-giai-phap-ca2-einvoice` | Bài viết chi tiết | **200 OK (PASS)** |
| `NewsCarousel.tsx` | `/news/bitdefender-bao-mat-uu-dai-nacencomm` | Bài viết chi tiết | **200 OK (PASS)** |
| `NewsCarousel.tsx` | `/news/tppos-giai-phap-quan-ly-ban-hang-cho-nha-hang` | Bài viết chi tiết | **200 OK (PASS)** |
| `Header.tsx` (Feature Flag) | `/tien-ich` | Ẩn trên Production (`NEXT_PUBLIC_SHOW_TOOLS !== "true"` trả về 404); bật trên Preview | **404 trên Prod / 200 trên Preview (PASS)** |

---

## 3. Tổng kết Rà soát
- Tổng số tuyến nội bộ & neo kiểm tra tự động: **26/26 đạt chuẩn (100% PASS)**.
- Liên kết chết (`href="#"` hoặc lỗi 404 ngoài ý muốn): **0**.
- **Độ cuộn neo (`scroll-margin-top`)**: Tất cả các section có `#id` trên trang chủ (`#solutions`, `#compare-section`, `#pricing-section`, `#register-steps`, `#knowledge-news`, `#consult-form`) đều có `scroll-margin-top >= 72px`, đảm bảo khi cuộn không bị thanh Header dính (`72px`) che khuất tiêu đề.
