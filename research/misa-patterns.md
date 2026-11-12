# Mẫu bố cục & luồng — MISA meInvoice, MISA eSign

- Ngày duyệt: 12/11/2026 · trình duyệt tích hợp · **không đăng nhập, không gửi form**
- Trang đã xem: `https://www.meinvoice.vn` (trang chủ, báo giá) và `https://esign.misa.vn` (trang chủ, báo giá)
- Chặn bot: **không gặp** CAPTCHA / Cloudflare trên cả hai site.
- Ảnh chụp lưu cục bộ tại `research/screenshots/misa/` (**không commit** — nội dung bên thứ ba, đã thêm vào `.gitignore`).

> [!IMPORTANT]
> Tài liệu này chỉ ghi **cấu trúc và luồng** ở mức trừu tượng. Không sao chép câu chữ, hình ảnh, màu nhận diện của MISA. Nacencomm dùng màu `#0055E6`, nội dung tự viết.

Độ tin cậy: ✅ = đã đối chiếu bằng ảnh chụp · ◻ = ghi nhận khi duyệt phần dưới trang, chưa có ảnh đối chiếu.

---

## 1. MISA meInvoice (hóa đơn điện tử)

### Header ✅
- Logo trái; menu ngang ~8 mục, nhiều mục có dropdown (Tính năng, Mua hàng, Tiện ích, Hỗ trợ) + mục tiện ích tra cứu đứng riêng.
- Hàng thứ hai bên phải: chọn ngôn ngữ · nút viền "Dùng thử" · nút đặc "Đăng nhập".
- Header dính khi cuộn, nền trắng, viền mảnh.
- Mobile: chỉ còn icon logo + ngôn ngữ + hamburger; có dải chữ chạy (thông báo) dưới header.

### Hero ✅
- **Căn giữa**: tiêu đề 2 dòng (~12 từ), dòng 2 nhấn màu gradient.
- Lưới 2×2 gạch đầu dòng có dấu tick (năng lực + tuân thủ nghị định/thông tư).
- **2 CTA**: chính (đặc, "dùng thử miễn phí") + phụ (viền, "mua ngay →").
- Dưới CTA: khối 2 cột — mockup giao diện sản phẩm (trái, rộng) + **form "đăng ký tư vấn" nhúng** (phải).
- Mobile: xếp dọc tiêu đề → tick → 2 CTA ngang hàng → mockup → (form).

### Phần dưới trang ◻ (theo thứ tự quan sát)
1. Dải số liệu 4 cột (số doanh nghiệp, số hóa đơn, uptime…).
2. Dải logo khách hàng.
3. Thẻ phân khúc đối tượng (doanh nghiệp / hộ kinh doanh / dịch vụ kế toán).
4. Lưới năng lực 4 cột (icon + tiêu đề + mô tả ngắn).
5. Hàng tính năng xen kẽ trái/phải (zig-zag) ×3.
6. Dải huy hiệu tuân thủ pháp lý & ISO.
7. Sơ đồ tích hợp hệ sinh thái (ERP, kế toán, POS).
8. Carousel lời chứng thực (ảnh, tên, chức vụ, logo).
9. Giải thưởng.
10. Kiến thức/tin 3 cột.
11. FAQ accordion.
12. Băng CTA cuối trang (màu đậm, lặp 2 CTA).
13. Footer nhiều cột + dấu tín nhiệm (Bộ Công Thương, Tín nhiệm mạng…).

### Trang báo giá ✅
- Hero nền gradient xanh: nhãn sản phẩm nhỏ → tiêu đề 2 dòng → 2 CTA (mua / dùng thử) · mockup đa thiết bị bên phải.
- Bên dưới: khối "Báo giá sản phẩm" (bảng gói).

### Luồng chuyển đổi
- "Dùng thử miễn phí" → trang đăng ký dùng thử riêng (form liên hệ). ◻
- "Mua ngay" → cửa hàng tập trung (domain store riêng, có tham số sản phẩm). ◻
- Dock nổi góc phải: Zalo · gọi hotline · "Chat ngay" (bong bóng lớn). ✅

---

## 2. MISA eSign (chữ ký số từ xa)

### Header ✅
- Logo + dòng mô tả nhỏ dưới tên ("dịch vụ chữ ký số").
- Menu ngang ~7 mục: Trang chủ · Báo giá · Kiến thức · Download · Hỗ trợ · Công cụ · Tính năng mới.
- Phải: nút đặc "Đăng nhập" · tìm kiếm · ngôn ngữ. Mục đang chọn gạch chân.
- Mobile: logo + ngôn ngữ + tìm kiếm + hamburger.

### Hero ✅
- **2 cột**: trái chữ, phải ảnh người thật + mockup điện thoại + huy hiệu nổi (eIDAS, chứng thư).
- Trái: nhãn sản phẩm → tên SP → tiêu đề nhấn màu → 3 tick lợi ích → **dòng tin cậy có biểu tượng cơ quan cấp phép + chuẩn quốc tế (có link)** → 2 CTA (viền "nhận tư vấn" + đặc "mua ngay →").
- Nền gradient nhạt.
- Ngay dưới hero: **băng khuyến mãi** ngang (nhãn HOT + ưu đãi + CTA).
- Mobile: chữ căn giữa, tick → huy hiệu → dòng tin cậy → 2 CTA ngang → ảnh.

### Phần dưới trang
1. "Phù hợp cho mọi đối tượng" — **tab theo đối tượng** (tổ chức / cá nhân trong tổ chức / cá nhân / hộ kinh doanh). ✅ (tiêu đề thấy trong ảnh)
2. Lưới tính năng 3–4 cột. ◻
3. Dải tích hợp (hóa đơn, thuế, hải quan, BHXH). ◻
4. Bảng giá theo thời hạn. ◻ (xem trang báo giá ✅)
5. Số khách hàng + logo theo ngành. ◻
6. Chứng thực từ chuyên gia/lãnh đạo ngành. ◻
7. Dải tuân thủ (eIDAS, giấy phép, mã hóa). ◻
8. Kiến thức 3 cột. ◻
9. Băng CTA cuối "tư vấn miễn phí". ◻
10. Footer + huy hiệu ISO / tín nhiệm. ◻

### Trang báo giá ✅
- Tiêu đề căn giữa → **tab đối tượng** (4 tab dạng pill) → dòng ưu đãi.
- **5 thẻ giá theo thời hạn** (1→5 năm); thẻ giữa nổi bật ("khuyên dùng", viền màu); góc thẻ có ruy-băng "tiết kiệm x%".
- Mỗi thẻ: thành phần gói → giá lớn trong hộp → nút "Mua ngay" → danh sách tick tính năng (dòng đầu nhấn màu).

### Luồng chuyển đổi
- "Nhận tư vấn" → form đăng ký tư vấn. ◻
- "Mua ngay" → cửa hàng tập trung. ◻
- "Đăng nhập" → web app ký số riêng. ◻
- Dock nổi: trái (form tư vấn, gọi) + phải (Zalo, "chat ngay" có badge số). ✅

---

## 3. Mẫu tái sử dụng cho Nacencomm (trừu tượng hóa)

| # | Mẫu | Áp dụng cho Nacencomm |
|---|---|---|
| P1 | **Hero 2 CTA: tự phục vụ + có tư vấn** (đặc + viền) | "Đăng ký chữ ký số" (chính) + "Nhận tư vấn" (phụ) |
| P2 | **Dòng tin cậy ngay dưới CTA** (cơ quan cấp phép, chuẩn quốc tế, số khách hàng) | "Được Bộ … cấp phép CA công cộng · ISO 27001 · …" dạng chữ HTML + icon |
| P3 | **Dải giấy phép/chứng nhận ngay sau hero** | Section 2 trang chủ — dải badge |
| P4 | **Phân khúc theo đối tượng** (tab / thẻ) | 4 nhóm giải pháp: Doanh nghiệp · Hộ kinh doanh/cá nhân · Ngân hàng–tài chính · Cơ quan nhà nước (hoặc theo sản phẩm) |
| P5 | **Thẻ giá theo thời hạn**, thẻ giữa nổi bật | Trang sản phẩm sau này; trang chủ dùng **bảng so sánh** từ xa / USB Token / HSM |
| P6 | **Hàng tính năng zig-zag** | Trang sản phẩm |
| P7 | **Dải số liệu 4 cột** | Section "số liệu khách hàng" |
| P8 | **Kiến thức 3 cột** (thumbnail, tag, ngày) | Section "tin kiến thức" |
| P9 | **Băng CTA cuối trang** màu đậm, lặp 2 CTA | Section CTA cuối |
| P10 | **Dock liên hệ nổi** (Zalo, hotline, chat) | Giữ (Nacencomm đã có), gọn hơn, không che nội dung mobile |
| P11 | **Header**: menu ngắn + CTA phụ/chính bên phải; mobile hamburger | Thêm CTA "Đăng ký" lên header (hiện thiếu) |
| P12 | **Mobile hero**: chữ trước, CTA ngang hàng, hình sau | Áp dụng; không để chữ trong ảnh |

### Điều không nên học
- Quá nhiều widget nổi (MISA dùng 4–5 nút nổi ở 2 bên) → che nội dung ở 390px.
- Băng khuyến mãi gradient sặc sỡ ngay dưới hero làm loãng thông điệp chính.
- Hero căn giữa + form nhúng làm hero rất cao; Nacencomm nên giữ hero gọn, form đặt ở trang riêng (form phía server để Codex làm sau).
- Ảnh người mẫu stock — Nacencomm nên dùng minh họa sản phẩm/biểu tượng bảo mật nhẹ, tối ưu LCP.

### Quan sát hệ thống thị giác (chỉ để tham khảo, không dùng)
- meInvoice: xanh dương chủ đạo + gradient tím ở chữ nhấn; nền trắng/xám rất nhạt; nút bo ~8px.
- eSign: tím/indigo chủ đạo, gradient tím nhạt nền hero; nút pill; thẻ bo 12–16px, bóng mềm.
- Cả hai: sans-serif hiện đại hỗ trợ tiếng Việt, tiêu đề 36–48px, thân 16px, icon tick tròn.
