# Nghiên cứu cấu trúc trang Bảng giá Chữ ký số (18 nhà cung cấp trên NEAC)

- **Nguồn danh sách:** [NEAC — Đăng ký ngay chữ ký số](https://neac.gov.vn/vi/tin-tuc-su-kien/detail/dang-ky-ngay-chu-ky-so-889.htm?typeInapp=1)
- **Ngày khảo sát:** 2026-12-15
- **Phương pháp:** Truy cập trực tiếp bằng Playwright ở 2 khung nhìn Desktop (`1440×900`) và Mobile (`375×812`), lưu ảnh chụp vào `docs/pricing-research/`. Chỉ phân tích **cấu trúc thông tin, bố cục và trải nghiệm**, không sao chép nội dung, hình ảnh, màu sắc hay câu chữ.

---

## 1. Danh sách 18 nhà cung cấp CKS từ bài NEAC

| # | Nhà cung cấp | URL trong bài NEAC | Trạng thái | Ảnh 1440 / 375 | Loại trang đích |
|---|---|---|---|---|---|
| 1 | Viettel-CA (MySign) | `https://mysign.com.vn/pricing-table` | Mở được (HTTP 200) | `viettel-ca-1440.png` / `-375.png` | Trang bảng giá thẻ ngang + tab đối tượng |
| 2 | VNPT SmartCA (oneSME) | `https://onesme.vn/enterprise/service/161/ky-so-tu-xa-vnpt-smartca?type=SERVICE` | Mở được (HTTP 200, nhưng SPA trả `Sản phẩm (undefined) 0đ`) | `vnpt-smartca-1440.png` / `-375.png` | Trang chi tiết dịch vụ trên sàn oneSME (lỗi tải dữ liệu) |
| 3 | BKAV-CA (Remote Signing) | `https://remotesigning.bkav.com/bang-gia` | Mở được (HTTP 200) | `bkav-ca-1440.png` / `-375.png` | Trang bảng giá dạng 12 bảng HTML xếp dọc |
| 4 | EasyCA (Softdreams) | `https://easyca.vn/bang-gia-chu-ky-so-ca-nhan/` | Mở được (HTTP 200) | `easyca-1440.png` / `-375.png` | Trang bảng giá cá nhân + form tư vấn cuối trang |
| 5 | ECA (Thái Sơn) | `https://eca.com.vn/bao-gia` | Mở được (HTTP 200) | `eca-1440.png` / `-375.png` | Trang báo giá + form đăng ký dài nhiều trường |
| 6 | FastCA (Newtel-CA) | `https://fastca.vn/bang-gia` | Mở được (HTTP 200) | `fastca-1440.png` / `-375.png` | Trang bảng giá đầy đủ: hero, bộ chọn 2 bước, bảng + thẻ, FAQ |
| 7 | IntrustCA | `https://intrustca.vn/landing-page/dang-ky-cks` | Mở được (HTTP 200) | `intrustca-1440.png` / `-375.png` | Landing đăng ký 4 bước, không công khai bảng giá ngay |
| 8 | SmartSign (Vina-CA) | `https://smartsign.com.vn/bang-gia/chu-ky-so/` | Mở được (HTTP 200) | `smartsign-1440.png` / `-375.png` | Trang bảng giá dài gồm 8 bảng xếp dọc theo đối tượng |
| 9 | WinCA | `https://winca.org/` | Mở được (HTTP 200, redirect `/en`) | `winca-1440.png` / `-375.png` | Trang chủ giới thiệu + form liên hệ (chưa có bảng giá công khai) |
| 10 | CMC-CA | `https://ca.cmc.vn/dich-vu-chung-thuc-chu-ky-so` | Mở được (HTTP 200) | `cmc-ca-1440.png` / `-375.png` | Trang sản phẩm kết hợp 6 bảng giá + form 4 trường |
| 11 | SafeCA (TS24) | `https://web.ts24.com.vn/safeca#attr=251,253,1180,265` | Mở được (HTTP 200) | `safeca-1440.png` / `-375.png` | Trang thương mại điện tử chọn thuộc tính gói |
| 12 | VNPAY-CA | `https://vnpayca.vn/bang-gia` | Mở được (HTTP 200) | `vnpay-ca-1440.png` / `-375.png` | Trang bảng giá thẻ dọc theo tab 3 đối tượng |
| 13 | EFY-CA | `https://efyca.vn/register/` | Mở được (HTTP 200) | `efy-ca-1440.png` / `-375.png` | Trang form đăng ký trực tiếp (MST, tỉnh/TP, liên hệ) |
| 14 | ONE-CA | `https://one-ca.net/` | Mở được (HTTP 200) | `one-ca-1440.png` / `-375.png` | Trang chủ tổng quan + form 4 trường (chưa có bảng giá) |
| 15 | MISA eSign | `https://store.misa.vn/quote?pid=700&lang=vi` | Mở được (HTTP 200) | `misa-esign-1440.png` / `-375.png` | Trang báo giá dạng 5 thẻ thời hạn song song + CTA nhận báo giá |
| 16 | NC-CA | `https://nc-ca.com.vn/san-pham/` | Mở được (HTTP 200) | `nc-ca-1440.png` / `-375.png` | Trang danh mục chia 3 tab đối tượng, mỗi tab tách Mới / Gia hạn |
| 17 | Mắt Bão (CA) | `https://matbao.in/kysodienthoai` | Mở được (HTTP 200) | `mat-bao-ca-1440.png` / `-375.png` | Trang sản phẩm + tab Theo thời gian / Theo lượt ký + FAQ + form ngắn |
| 18 | I-CA | `https://i-ca.vn/bang-gia/bang-gia-chu-ky-so-doanh-nghiep` | Mở được (HTTP 200) | `i-ca-1440.png` / `-375.png` | Trang bảng chi tiết tách rõ Giá dịch vụ, Token, Trước thuế, VAT 8%, Tổng |

> **Ghi chú:** Tất cả 18/18 đường dẫn đều phản hồi HTTP 200 khi khảo sát; tuy nhiên `VNPT SmartCA (oneSME)` bị lỗi dữ liệu SPA phía máy khách (`Sản phẩm (undefined)`), còn `IntrustCA`, `WinCA`, `EFY-CA`, `ONE-CA` là trang đăng ký/giới thiệu thay vì bảng giá chi tiết.

---

## 2. Phân tích cấu trúc các trang bảng giá tiêu biểu

### Nhóm bố cục thẻ (Card-first) + Tab đối tượng
- **Viettel-CA (MySign):** Đầu trang tối giản gồm breadcrumb, H1 và bộ chuyển `Tổ chức | Cá nhân` đặt ngay trên màn hình đầu tiên. Ba thẻ thời hạn `12 / 24 / 36 tháng` hiển thị rõ thời gian, lượt ký và tổng tiền; tuy nhiên thiếu chỉ báo rõ giá đã hay chưa gồm VAT và không có form nhận báo giá ngay trên trang.
- **VNPAY-CA:** Tách 3 tab `Cá nhân | Cá nhân thuộc tổ chức | Tổ chức` dạng pill. Mỗi thẻ chia các hàng thông số (thời hạn, lượt ký, giá dịch vụ), nhưng chiều cao thẻ lớn khiến phần giá bị đẩy xuống dưới nếp gấp màn hình ở laptop `1440×900`.
- **MISA eSign (MISA Store):** Đầu trang ngắn gọn với H1 + mô tả 1 dòng + nút phụ `"Nhận bảng báo giá"`. Dải 5 thẻ thời hạn (`1–5 năm`) nằm gọn trong khung nhìn đầu tiên, chữ số cỡ lớn dễ quét, mỗi thẻ có danh sách quyền lợi 2 dòng ngắn và 1 nút hành động duy nhất. Hạn chế: không có thanh chuyển VAT, không có FAQ hay phần so sánh giữa các dòng sản phẩm.

### Nhóm kết hợp Bộ lọc 2 bước + Thẻ + Bảng + FAQ
- **FastCA:** Tổ chức đầy đủ hành trình người mua: (1) Hero gọn với CTA cuộn xuống bảng giá và hotline; (2) Bộ chọn 2 bước tách `Đăng ký mới | Gia hạn` và đối tượng `Doanh nghiệp & Hộ kinh doanh | Cá nhân & CBNV`; (3) Thẻ giá theo thời hạn kèm bảng tóm tắt; (4) Quy trình 3 bước, FAQ và form tư vấn. Hạn chế trên mobile (`375px`): hộp đồng ý cookie chiếm ~40% màn hình che nút CTA ở lần vào đầu.
- **Mắt Bão (Matbao-Sign):** Có bộ chuyển giữa gói **Theo thời gian** và **Theo lượt ký**, bảng so sánh trực quan giữa ký số từ xa và USB Token, FAQ dạng accordion và form tư vấn ngắn 4 trường (Họ tên, SĐT, Email, Ghi chú).

### Nhóm Bảng chi tiết (Table-heavy)
- **I-CA:** Ưu điểm lớn là **minh bạch cấu phần giá**: tách rõ 5 dòng `Giá dịch vụ`, `Token`, `Giá trước thuế`, `VAT (8%)`, `Tổng thanh toán` cho từng kỳ hạn 1/2/3 năm và tách riêng bảng `Đăng ký mới` với `Gia hạn`. Nhược điểm: giao diện bảng truyền thống thiếu thẻ trực quan trên mobile, form đặt mua tới 10 trường (gồm cả ID UltraViewer) gây ngán khi điền.
- **BKAV-CA & SmartSign:** Xếp dọc 8–12 bảng nối tiếp nhau khiến trang rất dài, khó định vị nhóm sản phẩm; BKAV đặt phí khởi tạo trong dòng chú thích chữ đỏ nhỏ phía dưới bảng dễ khiến người mua hiểu nhầm tổng chi phí.
- **NC-CA:** Tách 3 tab đối tượng (`Doanh nghiệp`, `Cá nhân thuộc DN`, `Cá nhân`), bên trong tách 2 khối `Đăng ký mới` và `Gia hạn` rất rõ ràng về mặt thông tin, nhưng thiếu bộ lọc VAT và công cụ ước tính số lượng.

---

## 3. Kết luận thiết kế cho `/bang-gia` Nacencomm CA2

### 6 mẫu thiết kế tốt nhất cần áp dụng
1. **Hero ngắn gọn + định vị đối tượng ngay đầu trang (học từ FastCA & MISA eSign):** Tiêu đề rõ ràng, ghi rõ giá niêm yết & thời điểm cập nhật, có bộ chọn nhanh `"Bạn là ai?"` (`Doanh nghiệp` / `Cá nhân & Hộ kinh doanh`) tự chuyển tab tương ứng, 2 nút CTA (cuộn tới form và tải/xem nhanh), toàn bộ vừa gọn trong khung nhìn đầu tiên.
2. **Thanh điều hướng nhóm sản phẩm dính (Sticky sub-nav + Scroll-spy):** Vì Nacencomm có 6 nhóm sản phẩm (từ USB Token, Remote Signing, HSM đến Hợp đồng điện tử, Hóa đơn điện tử, E-BH), thanh anchor dính thu gọn giúp nhảy nhanh giữa các nhóm mà không phải cuộn qua hàng chục bảng dài như BKAV/SmartSign.
3. **Minh bạch cấu phần giá + nút chuyển `Chưa VAT / Đã gồm VAT` (học từ I-CA, nâng cấp bằng toggle):** Tách rõ `Đơn giá CTS`, `Phí Token` (hoặc `"Miễn phí Token"`), `VAT` và `Thành tiền` trên từng thẻ; đặt nút chuyển VAT dùng chung ở đầu trang (mặc định `Chưa VAT` cho doanh nghiệp và hiển thị nhãn rõ trên mọi thẻ giá).
4. **Segmented Control 2 chiều cho USB Token & Tab 4 đối tượng cho Remote Signing (học từ FastCA, NC-CA, Mắt Bão):** Tách rành mạch `Tổ chức/DN | Cá nhân/HKD` × `Cấp mới | Gia hạn` cho USB Token; tách `Cá nhân | Cá nhân thuộc tổ chức | Hộ kinh doanh | Doanh nghiệp` + thẻ riêng cho gói theo lượt `RS-C10` ở Remote Signing, kèm số tiền chuyển đổi mượt (`tabular-nums`).
5. **Công cụ ước tính theo số lượng cho Hợp đồng điện tử & Hóa đơn điện tử:** Khắc phục tình trạng khách phải tự dò 7–8 dòng gói (SP-100..SP-5000, eI300..eI10.000) bằng thanh kéo/ô nhập số lượng → tự động tô sáng gói phù hợp và tính đơn giá/hợp đồng hoặc đơn giá/hóa đơn.
6. **Khối `"Chọn gói nào?"` + Bảng so sánh gọn + FAQ ngắn + Form tư vấn 5–6 trường ngay cuối trang (học từ Mắt Bão & FastCA):** Không đẩy người dùng sang form 10 trường như ECA/I-CA; dùng form ngắn đã nối `POST /api/leads`, tự chọn sẵn sản phẩm khi bấm CTA từ từng thẻ hoặc từ `?product=slug`, lưu UTM từ link đối tác (như NEAC).

### 5 lỗi phổ biến cần tuyệt đối tránh
1. **Bảng quá dày, xếp chồng hàng chục bảng không có bộ lọc (BKAV, SmartSign):** Làm người mua mất phương hướng và tràn ngang trên mobile `375px`.
2. **Không rõ giá đã hay chưa gồm VAT / giấu phí khởi tạo bằng chữ nhỏ (Viettel MySign, MISA, BKAV):** Gây nghi ngờ khi báo giá thực tế chênh lệch 8%–10% hoặc cộng thêm phí khởi tạo/Token.
3. **Form đăng ký quá dài hoặc bắt buộc mã số thuế/tỉnh thành quá sớm (ECA, I-CA, EFY):** Làm giảm tỷ lệ gửi yêu cầu tư vấn trên điện thoại; chỉ giữ trường thiết yếu (Họ tên, SĐT bắt buộc; Email, Công ty, Nhóm SP, Ghi chú tùy chọn).
4. **Thẻ giá quá cao hoặc bảng vỡ trên mobile `375px`, banner cookie che mất CTA (VNPAY, FastCA mobile):** Thiết kế mobile-first: thẻ xếp dọc gọn, thanh CTA dính đáy có khoảng đệm an toàn không che nội dung, banner cookie (nếu bật GA4) đặt gọn không chặn vùng thao tác chính.
5. **Phụ thuộc API client gây trắng trang hoặc hiển thị `undefined` / `0đ` (oneSME VNPT):** Bảng giá phải render tĩnh từ dữ liệu nguồn đã kiểm chứng (`data/pricing.ts`), mọi mục chưa xác nhận hiển thị `"Liên hệ"` thay vì số sai hoặc `undefined`.
