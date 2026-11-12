# Báo cáo đối chiếu dữ liệu thực tế (Fact-check) — nacencomm.vn

- Ngày đối chiếu: 12/11/2026
- Phương thức: Trình duyệt truy cập trực tiếp website chính thức `https://nacencomm.vn`, trang giới thiệu `/introduce`, chân trang và đọc trực tiếp các văn bản pháp lý / file PDF đính kèm từ máy chủ lưu trữ tài liệu `https://strapi.nacencomm.vn`.
- Trạng thái: Các mục có tài liệu kiểm chứng đã được cập nhật chính xác theo văn bản gốc; các mục không tìm thấy số liệu trên site đã được đánh dấu `TODO xác nhận` và tạm thời ẩn khỏi giao diện khách hàng.

---

## 1. Bảng đối chiếu chi tiết từng mục

| Hạng mục ban đầu | Kết quả đối chiếu thực tế | URL nguồn kiểm chứng | Xử lý trong mã nguồn & giao diện |
|---|---|---|---|
| **Số khách hàng** ("200.000+ doanh nghiệp" / "280.000+ khách hàng") | **KHÔNG TÌM THẤY SỐ LIỆU** trên trang chủ lẫn `/introduce`. Trang chính thức chỉ nêu: *"63 Tỉnh thành phố"*, *"20+ Sản phẩm dịch vụ"*, *"9 Giải thưởng, chứng chỉ"*. | `https://nacencomm.vn/introduce` | Đặt `"TODO xác nhận"` trong `homepage.json`; Ẩn số liệu chưa xác nhận khỏi thẻ thống kê. Thay bằng số liệu đã xác minh: **63 Tỉnh thành phố** và **20+ Sản phẩm dịch vụ**. |
| **Giấy phép số 142** | **SAI SỐ GIẤY PHÉP**. Bản scan Giấy phép chính thức có chữ ký Thứ trưởng Nguyễn Thành Hưng và con dấu Bộ TT&TT ghi rõ: **Số 414/GP-BTTTT**, cấp ngày 31/08/2020, có thời hạn 10 năm (đến 31/08/2030). *(Lưu ý: trong tài liệu CP/CPS có đoạn ghi 375/GP-BTTTT)*. | [2_GIAY_PHEP_CUNG_CAP_DICH_VU_CKS_2020_6b4ddc3dca.pdf](https://strapi.nacencomm.vn/uploads/2_GIAY_PHEP_CUNG_CAP_DICH_VU_CKS_2020_6b4ddc3dca.pdf) | Sửa thành: **Giấy phép số 414/GP-BTTTT do Bộ TT&TT cấp ngày 31/08/2020**. |
| **ISO 27001 Tayllorcox UK** | **CHÍNH XÁC VỀ TIÊU CHUẨN ISO/IEC 27001:2013** (có logo `ic_iso.png` ở footer). Tuy nhiên tên đơn vị cấp chứng nhận "Tayllorcox UK" **không được ghi rõ** trên website. | `https://nacencomm.vn` (footer `ic_iso.png`) & CP/CPS CA2 v1.6 | Giữ nguyên tiêu chuẩn: **Hệ thống Quản lý An toàn Thông tin ISO/IEC 27001:2013**. Ghi chú đơn vị cấp: `"TODO xác nhận"` và không hiển thị chữ "Tayllorcox UK" trên UI. |
| **Nghị định 130** | **CHÍNH XÁC**. Nghị định 130/2018/NĐ-CP và Thông tư 16/2019/TT-BTTTT được trích dẫn trong văn bản cấp phép và quy chế dịch vụ. | `https://strapi.nacencomm.vn/uploads/CP_CPS_CA_2_V1_5_47730273ce.pdf` | Giữ nguyên: **Nghị định 130/2018/NĐ-CP & Thông tư 16/2019/TT-BTTTT**. |
| **eIDAS, ETSI, EU Trust Mark, CMMI** | **CHÍNH XÁC**. Footer có logo **EU Trust Mark**, **CMMI**, **ETSI**, **ISO 27001**, **Sectigo**, **Bộ Công Thương**. Trong Quy chế CKS từ xa nêu rõ tuân thủ eIDAS SCAL2 (Sole Control Assurance Level 2), EN 419 221-5 (mức CC EAL 4+), EN 419 241-2, ETSI TS 119 431, ETSI EN 319 401... | Footer `https://nacencomm.vn` và [Quy chế vận hành CKS từ xa CA2](https://strapi.nacencomm.vn/uploads/Quy_che_van_hanh_Dich_vu_CKS_tu_xa_CA_2_Remote_Signing_28c63db630.pdf) | Giữ nguyên và bổ sung đầy đủ bộ chứng nhận chuẩn quốc tế. |
| **15+ năm kinh nghiệm** | **KHÔNG CÓ CON SỐ NÀY**. Trang giới thiệu ghi: **"25 Năm phát triển"** (thành lập từ 1996 thuộc Bộ KH&CN). Trong CP/CPS ghi dịch vụ CKS CA2 cung cấp **hơn 10 năm qua** (từ đầu năm 2010). | `https://nacencomm.vn/introduce` | Cập nhật theo trang giới thiệu chính thức: **25+ Năm phát triển** (tiền thân thành lập năm 1996) hoặc **10+ Năm cung cấp dịch vụ CKS CA2**. |
| **50 triệu lượt ký/năm** | **KHÔNG TÌM THẤY NGUỒN**. Website và các tài liệu không công bố số lượt ký này. | Không tìm thấy trên website | Đặt `"TODO xác nhận"` trong JSON; Tạm ẩn khỏi giao diện khách hàng. Thay bằng chỉ số đã công bố: **9 Giải thưởng & Chứng chỉ uy tín**. |
| **99.98% uptime** | **KHÔNG TÌM THẤY TỶ LỆ PHẦN TRĂM CỤ THỂ**. Website chỉ cam kết hệ thống vận hành và hỗ trợ **24/7**. | `https://nacencomm.vn` & Điều kiện chung | Đặt `"TODO xác nhận"` trong JSON; Hiển thị thông điệp trung tính đã kiểm chứng: **Vận hành & Hỗ trợ kỹ thuật 24/7**. |
| **Nhận chứng thư sau 15 phút** | **KHÔNG CÓ CON SỐ 15 PHÚT**. Trong Quy chế chứng thực CP/CPS Mục 4.2.3 quy định thời gian xử lý: *"Trong vòng 5 ngày làm việc CA2 sẽ trả lời về việc chấp nhận đơn yêu cầu cấp và cấp phát CKS"*; công bố trong vòng 8 giờ làm việc. | [CP_CPS_CA_2_V1_5_47730273ce.pdf Mục 4.2.3](https://strapi.nacencomm.vn/uploads/CP_CPS_CA_2_V1_5_47730273ce.pdf) | Đặt `"TODO xác nhận"` cho cam kết thời gian nhanh. Trên UI đổi thành nội dung chuẩn mực: **"Quy trình thẩm định và cấp chứng thư số theo quy định của Bộ TT&TT"**. |
| **Hotline & Địa chỉ** | Hotline chính: **1900 54 54 07** (Hỗ trợ 24/7). Line hỗ trợ: 0915 88 54 07, 0911 38 54 07, (028) 3554 0282. Trụ sở VPGD: Tầng 3, tòa nhà Bohemia, số 25 Nguyễn Huy Tưởng, Q. Thanh Xuân, Hà Nội; CN TP.HCM: Tầng 3, TTTM Building, 16 Sông Thao, Q. Tân Bình. Email: `support@cavn.vn`. | Footer `https://nacencomm.vn` & [Điều kiện chung](https://strapi.nacencomm.vn/uploads/DIEU_KIEN_CHUNG_V4_1_d863f28e71.pdf) | Cập nhật địa chỉ và email `support@cavn.vn` chuẩn xác vào Header/Footer. |
| **Thẻ tài liệu Hero** | Đang hiển thị tên và số serial trông giống thật (`Nguyễn Văn Bảo Ngọc`, `54:02:1B:...`). | Yêu cầu thiết kế | Thêm nhãn rõ ràng **"MẪU MINH HỌA GIAO DIỆN KÝ SỐ"**; Đổi tên người ký thành **"NGUYỄN VĂN MẪU"**, số serial thành **"00:00:00:00:00:00:00:00"**, tên tài liệu thành **"Mau_hop_dong_dien_tu_demo.pdf"**. |

---

## 2. Danh sách mục cần người có thẩm quyền trong Nacencomm xác nhận
1. **Số lượng khách hàng chính xác hiện tại**: Cần số liệu thống kê nội bộ chính thức (doanh nghiệp / khách hàng cá nhân / tổ chức).
2. **Số lượng văn bản / lượt ký số thực tế hàng năm**: Nếu muốn đưa vào chỉ số quy mô trên website mới.
3. **Đơn vị đánh giá và cấp chứng chỉ ISO 27001 hiện tại**: Xác nhận tổ chức chứng nhận (để ghi chính xác tên tổ chức nếu muốn hiển thị).
4. **Cam kết SLA thời gian cấp phát chữ ký số nhanh**: Xác nhận quy trình thực tế cấp CKS từ xa và Token (ví dụ: cấp trong ngày / cấp sau khi hoàn thiện hồ sơ thẩm định).
