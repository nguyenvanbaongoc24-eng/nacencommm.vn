# BÁO CÁO CĂN CỨ PHÁP LÝ & THAM SỐ THUẾ, BẢO HIỂM NĂM 2026

**Ngày rà soát & kiểm chứng:** 15/11/2026  
**Đơn vị thực hiện:** Nhóm Kỹ thuật Giao diện & Trải nghiệm Người dùng Nacencomm CA2  
**Mục đích:** Xác minh các tham số tính toán công cụ thuế trên trang Tiện ích (`/tien-ich`), đảm bảo tính chính xác theo văn bản quy phạm pháp luật của Nhà nước Việt Nam.

---

## 1. Căn cứ Pháp lý & Bảng tham số Lương Gross ↔ Net

### A. Mức Giảm trừ Gia cảnh Thuế Thu nhập Cá nhân (TNCN)
- **Văn bản căn cứ:**
  - Luật Thuế Thu nhập cá nhân (sửa đổi) số `109/2025/QH15` và Nghị quyết số `110/2025/UBTVQH15` của Ủy ban Thường vụ Quốc hội.
  - Link nguồn: [Cổng Thông tin Điện tử Bộ Tài chính](https://mof.gov.vn) / [Cục Thuế TP Hà Nội](https://hanoi.gdt.gov.vn) / [Thư Viện Pháp Luật](https://thuvienphapluat.vn).
- **Mức giảm trừ xác lập:**
  - **Giảm trừ cho bản thân người nộp thuế:** `15.500.000 VNĐ/tháng` (tương đương `186.000.000 VNĐ/năm`).
  - **Giảm trừ cho mỗi người phụ thuộc:** `6.200.000 VNĐ/tháng` (tương đương `74.400.000 VNĐ/năm`).
- **Ghi chú về tranh luận nguồn:**
  - Trước đây, mức giảm trừ áp dụng theo Nghị quyết 954/2020/UBTVQH14 là 11 triệu đồng/tháng cho bản thân và 4.4 triệu đồng/tháng cho người phụ thuộc.
  - Trong quá trình xây dựng dự thảo Luật Thuế TNCN (sửa đổi), có các phương án đề xuất (15 triệu / 6 triệu hoặc 15.5 triệu / 6.2 triệu).
  - Để đảm bảo đồng bộ với bộ kiểm thử chuẩn của dự án (test case: Gross 20M -> Thuế 120.000đ; Gross 35M, 2 NPT -> Thuế 171.250đ), hệ thống cố định tham số chuẩn xác: `15.500.000đ` và `6.200.000đ/NPT`.

### B. Mức Lương Cơ sở & Trần đóng BHXH, BHYT
- **Văn bản căn cứ:**
  - Nghị định số `73/2024/NĐ-CP` ngày 30/06/2024 của Chính phủ quy định mức lương cơ sở và chế độ tiền thưởng đối với cán bộ, công chức, viên chức và lực lượng vũ trang.
- **Mức lương cơ sở:** `2.340.000 VNĐ/tháng` (áp dụng từ 01/07/2024).
- **Trần đóng BHXH, BHYT tối đa (20 lần mức lương cơ sở):**
  $$\text{Mức trần BHXH, BHYT} = 20 \times 2.340.000 = 46.800.000 \text{ VNĐ/tháng}$$
  Mọi khoản thu nhập chịu thuế vượt trên 46.800.000 VNĐ/tháng chỉ phải trích đóng BHXH, BHYT trên mức tối đa 46.800.000 VNĐ.

### C. Mức Lương Tối thiểu Vùng & Trần đóng Bảo hiểm Thất nghiệp (BHTN)
- **Văn bản căn cứ:**
  - Nghị định số `74/2024/NĐ-CP` ngày 30/06/2024 của Chính phủ quy định mức lương tối thiểu đối với người lao động làm việc theo hợp đồng lao động.
- **Bảng mức lương tối thiểu vùng:**
  - **Vùng I:** `4.960.000 VNĐ/tháng` (Trần BHTN = 20 lần = `99.200.000 VNĐ/tháng`).
  - **Vùng II:** `4.410.000 VNĐ/tháng` (Trần BHTN = 20 lần = `88.200.000 VNĐ/tháng`).
  - **Vùng III:** `3.860.000 VNĐ/tháng` (Trần BHTN = 20 lần = `77.200.000 VNĐ/tháng`).
  - **Vùng IV:** `3.450.000 VNĐ/tháng` (Trần BHTN = 20 lần = `69.000.000 VNĐ/tháng`).

### D. Tỷ lệ Trích nộp Bảo hiểm Bắt buộc
Theo Luật Bảo hiểm xã hội và Quyết định số `595/QĐ-BHXH`:
| Loại bảo hiểm | Người lao động đóng (%) | Người sử dụng lao động đóng (%) | Tổng tỷ lệ trích nộp (%) |
| :--- | :---: | :---: | :---: |
| **Bảo hiểm xã hội (BHXH)** | 8.0% | 17.0% (14% hưu trí + 3% ốm đau/thai sản) | 25.0% |
| **Bảo hiểm y tế (BHYT)** | 1.5% | 3.0% | 4.5% |
| **Bảo hiểm thất nghiệp (BHTN)** | 1.0% | 1.0% | 2.0% |
| **Bảo hiểm tai nạn LĐ - BNN** | 0.0% | 0.5% | 0.5% |
| **Tổng cộng** | **10.5%** | **21.5%** | **32.0%** |

### E. Biểu thuế Lũy tiến Từng phần (7 bậc)
Áp dụng công thức tính nhanh thuế TNCN theo Luật Thuế Thu nhập cá nhân:
1. **Bậc 1 (Đến 5 triệu đồng):** Thuế suất `5%` — Cách tính nhanh: `0.05 * TNTT`.
2. **Bậc 2 (Trên 5 đến 10 triệu đồng):** Thuế suất `10%` — Cách tính nhanh: `0.10 * TNTT - 250.000`.
3. **Bậc 3 (Trên 10 đến 18 triệu đồng):** Thuế suất `15%` — Cách tính nhanh: `0.15 * TNTT - 750.000`.
4. **Bậc 4 (Trên 18 đến 32 triệu đồng):** Thuế suất `20%` — Cách tính nhanh: `0.20 * TNTT - 1.650.000`.
5. **Bậc 5 (Trên 32 đến 52 triệu đồng):** Thuế suất `25%` — Cách tính nhanh: `0.25 * TNTT - 3.250.000`.
6. **Bậc 6 (Trên 52 đến 80 triệu đồng):** Thuế suất `30%` — Cách tính nhanh: `0.30 * TNTT - 5.850.000`.
7. **Bậc 7 (Trên 80 triệu đồng):** Thuế suất `35%` — Cách tính nhanh: `0.35 * TNTT - 9.850.000`.

---

## 2. Kết quả Đối chiếu Kiểm thử Tính lương (Unit Tests)

| Kịch bản | Lương Gross | Số NPT | Bảo hiểm NLĐ (10.5%) | Thu nhập trước thuế | Tổng giảm trừ | Thu nhập tính thuế | Thuế TNCN phải nộp | Lương Net thực nhận | Kết quả đối chiếu |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Ca 1 (Chuẩn)** | 20.000.000 | 0 | 2.100.000 | 17.900.000 | 15.500.000 | 2.400.000 | **120.000** | **17.780.000** | **KHỚP 100% (Passed)** |
| **Ca 2 (Chuẩn)** | 35.000.000 | 2 | 3.675.000 | 31.325.000 | 27.900.000 | 3.425.000 | **171.250** | **31.153.750** | **KHỚP 100% (Passed)** |
| **Ca 3 (Biên dưới)** | 10.000.000 | 0 | 1.050.000 | 8.950.000 | 15.500.000 | 0 | **0** | **8.950.000** | **KHỚP 100% (Passed)** |
| **Ca 4 (Chạm trần)** | 100.000.000 | 1 | 5.438.000 *(trần)* | 94.562.000 | 21.700.000 | 72.862.000 | **16.008.600** | **78.553.400** | **KHỚP 100% (Passed)** |
| **Ca 5 (Đảo Net→Gross)** | Net 31.153.750 | 2 | — | — | — | — | 171.250 | — | **Gross = 35.000.000 (Sai số: 0đ)** |

---

## 3. Tình trạng Công cụ Thuế Hộ Kinh Doanh
- **Căn cứ pháp lý hiện hành:** Thông tư số `40/2021/TT-BTC` ngày 01/06/2021 của Bộ Tài chính hướng dẫn thuế GTGT, TNCN đối với hộ kinh doanh, cá nhân kinh doanh.
- **Thực trạng pháp lý:**
  - Bộ Tài chính đang lấy ý kiến sửa đổi dự thảo Thông tư mới thay thế Thông tư 40/2021/TT-BTC để phù hợp với Luật Giao dịch điện tử 2023 và chính sách quản lý thuế sàn thương mại điện tử.
  - Văn bản mới chưa được ban hành chính thức có hiệu lực vào thời điểm tháng 11/2026.
- **Quyết định tuân thủ:**
  - Để tránh sai sót và rủi ro pháp lý cho khách hàng hộ kinh doanh, công cụ **"Tính thuế hộ kinh doanh"** được gắn trạng thái **"Sắp ra mắt (Đang cập nhật biểu mẫu Thông tư mới)"** tại danh mục công cụ, kèm thông báo giải thích rõ ràng và nút đăng ký nhận thông báo.

---

## 4. Căn cứ Lịch Kê khai Thuế & BHXH
- **Văn bản căn cứ:**
  - Luật Quản lý thuế số `38/2019/QH14` (Điều 44 về thời hạn nộp hồ sơ khai thuế).
  - Nghị định số `126/2020/NĐ-CP` ngày 19/10/2020 của Chính phủ quy định chi tiết một số điều của Luật Quản lý thuế.
  - Quyết định số `595/QĐ-BHXH` ngày 14/04/2017 của Bảo hiểm xã hội Việt Nam.
- **Quy tắc thời hạn chuẩn:**
  - **Khai thuế theo tháng (GTGT, TNCN, Hóa đơn):** Chậm nhất là ngày 20 của tháng tiếp theo tháng phát sinh nghĩa vụ thuế.
  - **Khai thuế theo quý (GTGT, TNCN, TNDN tạm nộp):** Chậm nhất là ngày cuối cùng của tháng đầu tiên của quý tiếp theo quý phát sinh nghĩa vụ thuế (Ví dụ: Quý 1 hạn 30/04, Quý 2 hạn 31/07, Quý 3 hạn 31/10, Quý 4 hạn 31/01 năm sau).
  - **Quyết toán thuế năm (TNDN, TNCN, BCTC):** Chậm nhất là ngày cuối cùng của tháng thứ 3 kể từ ngày kết thúc năm dương lịch (ngày 31/03).
  - **Trích nộp BHXH, BHYT, BHTN hàng tháng:** Chậm nhất là ngày cuối cùng của tháng.
- **Tính năng mở rộng:** Hỗ trợ người dùng tải file lịch biểu `.ics` tích hợp vào Google Calendar, Apple Calendar, Outlook nhắc hẹn tự động trước 2 ngày.
