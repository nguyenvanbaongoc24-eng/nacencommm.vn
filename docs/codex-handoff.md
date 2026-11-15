# Tài liệu Bàn giao Kỹ thuật (Codex Handoff Specification)

> **Mục tiêu:** Hướng dẫn đội ngũ Backend / Codex tiếp nhận mã nguồn giao diện, tích hợp Strapi CMS, xây dựng API endpoint lưu trữ Leads, phân quyền người dùng và kết nối webhook CRM.
> **Quy chuẩn đối chiếu:** Kiểu dữ liệu TypeScript tại [`types/content.ts`](../types/content.ts) và đặc tả mô hình tại [`docs/content-model.md`](./content-model.md).

---

## 1. Trạng thái Hiện tại của Hệ thống (Mock vs Production Ready)

Hiện tại toàn bộ lớp giao diện (Frontend) đang hoạt động 100% dựa trên dữ liệu tĩnh được định kiểu nghiêm ngặt trong thư mục `data/mock/`.

### Danh sách các tệp Mock Data đang dùng:
1. `data/mock/homepage.json`: Dữ liệu cho trang chủ (Hero, Trust badges, 4 nhóm giải pháp, bảng so sánh 3 loại CKS, 3 bước quy trình, số liệu, CTA cuối).
2. `data/mock/products.json`: Danh mục 4 sản phẩm chính thức (`chu-ky-so-tu-xa`, `chu-ky-so-usb-token`, `chu-ky-so-hsm-1`, `hoa-don-dien-tu`) kèm danh sách `pricingPlans` và `faq`.
3. `data/mock/solutions.json`: Danh mục giải pháp chuyên biệt theo nhóm khách hàng (`doanh-nghiep-sme`, `tap-doan-tai-chinh`).
4. `data/mock/posts.json`: Danh mục bài viết kiến thức, hướng dẫn nghiệp vụ và thông cáo báo chí.
5. `data/mock/certificates.json`: Hồ sơ pháp lý, giấy phép Bộ TT&TT (GP 414), chứng nhận eIDAS, ISO/IEC 27001:2013.
6. `data/mock/sales-reps.json`: Danh sách đại lý và chuyên viên tư vấn hỗ trợ phân bổ lead.

### Vị trí cần thay thế hàm gửi giả lập:
- Tệp: [`components/quote/QuoteWizard.tsx`](../components/quote/QuoteWizard.tsx)
- Hàm hiện tại: `mockSubmitLead(formData)` được import từ [`lib/mock-submission.ts`](../lib/mock-submission.ts).
- Thay thế bằng: Lời gọi `fetch('/api/leads', { method: 'POST', body: JSON.stringify(formData) })` hoặc Next.js Server Action ghi trực tiếp vào cơ sở dữ liệu / Strapi Content API.

---

## 2. Hợp đồng API (API Contract): `POST /api/leads`

Endpoint xử lý tiếp nhận thông tin yêu cầu báo giá từ khách hàng doanh nghiệp.

> **Hợp đồng hiện hành (Lead API v2):** phần này thay thế payload/phản hồi cũ
> bên dưới khi Antigravity nối form. Route chỉ chạy server-side, ghi vào Strapi
> bằng `STRAPI_LEAD_API_TOKEN` có đúng quyền `create` Lead. Không có Server
> Action, không có gọi trực tiếp từ trình duyệt đến Strapi, không có fallback
> mock khi Strapi lỗi.

### 2.0 Hợp đồng cuối để nối form

`QuoteWizard`, form tư vấn trang chủ, form đối tác và từng landing chiến dịch gửi
JSON tới `/api/leads`, kèm header
`Content-Type: application/json` và một `Idempotency-Key` ngẫu nhiên 16–128 ký
tự cho mỗi lần bấm gửi. Header này phải được giữ lại khi UI retry cùng một lần
gửi, và tạo mới sau khi người dùng sửa rồi gửi lại.

```json
{
  "productSlug": "ma-san-pham-hop-le",
  "solutionInterests": ["ma-giai-phap-tuy-chon"],
  "companyName": "[MẪU] Doanh nghiệp",
  "taxId": "0101234567",
  "representativeName": "[MẪU] Người liên hệ",
  "city": "Hà Nội",
  "phoneNumber": "0912345678",
  "email": "demo@example.test",
  "preferredContactChannel": "phone",
  "notes": "[MẪU] Nội dung tùy chọn",
  "sourcePage": "/product/ma-san-pham-hop-le",
  "utm": { "source": "[MẪU]" },
  "turnstileToken": "token-tu-Cloudflare-widget",
  "website": "",
  "consent": true,
  "consentVersion": "gia-tri-tu-NEXT_PUBLIC_LEAD_CONSENT_VERSION"
}
```

Route tạm chấp nhận alias sẵn có `representativeName`, `phoneNumber`, `notes`
và `productSlug`; bản lưu canonical là `fullName`, `phone`, `message`,
`productInterests`. UI **cần bổ sung**, nhưng Codex không tự sửa giao diện:

1. Checkbox consent bắt buộc, link tới chính sách sau khi pháp chế duyệt và
   `consentVersion` đúng phiên bản câu chữ đang hiển thị.
2. Trường ẩn honeypot `website`, không điền từ UI hợp lệ; chỉ gửi nếu rỗng.
3. `sourcePage` lấy pathname hiện tại, UTM là các chuỗi tối đa 120 ký tự.
4. Trạng thái gửi/đã gửi/lỗi và chống bấm lặp; không hiện tên Sales, token,
   lỗi Strapi hoặc dữ liệu nội bộ.
5. Dùng **cùng một hằng build-time** `NEXT_PUBLIC_LEAD_CONSENT_VERSION` cho
   text/legal version và payload; production từ chối khi hằng này trống hoặc
   payload không khớp.
6. Render widget bằng `NEXT_PUBLIC_TURNSTILE_SITE_KEY`; callback thành công đặt
   `turnstileToken`, callback hết hạn/lỗi xóa token và yêu cầu người dùng làm
   mới challenge. Không gửi form khi chưa có token ở production.

Phản hồi thành công là `{ "success": true, "replayed": false, "message": "..." }`
với HTTP 201; retry có cùng khóa trả HTTP 200 và `replayed: true`. Lỗi input trả
400 cùng danh sách tên trường an toàn; `TURNSTILE_FAILED` là token hết hạn/không
hợp lệ; 409 `REQUEST_IN_PROGRESS` cần giữ trạng thái chờ rồi retry cùng key;
429 là giới hạn tần suất; 503 là lỗi dịch vụ chung. UI chỉ hiển thị `message`,
không suy luận nguyên nhân nội bộ.

Origin browser chỉ được chấp nhận khi nằm trong `LEAD_ALLOWED_ORIGINS`; local là
`http://localhost:3000`. CORS không thay thế kiểm soát truy cập server/proxy.

### 2.1 Request Schema
- **Method:** `POST`
- **Content-Type:** `application/json`
- **Kiểu dữ liệu:** Khớp 100% với interface `Lead` trong `types/content.ts`.

#### Payload Example:
```json
{
  "productSlug": "chu-ky-so-tu-xa",
  "pricingPlanId": "plan-rs-3y",
  "subscriptionYears": 3,
  "quantity": 1,
  "companyName": "Công ty Cổ phần Giải pháp An Tâm",
  "taxId": "0109876543",
  "representativeName": "Trần Minh Quân",
  "jobTitle": "Giám đốc Công nghệ",
  "city": "Hà Nội",
  "phoneNumber": "0912345678",
  "email": "quan.tran@antam.vn",
  "preferredContactChannel": "phone",
  "notes": "Cần kích hoạt và tích hợp ngay trong tuần cho 50 nhân viên"
}
```

### 2.2 Validation Rules (Server-side Enforcement)
1. `productSlug`: Bắt buộc, phải tồn tại trong danh mục `Product`.
2. `companyName`: Bắt buộc, độ dài từ 3 đến 255 ký tự.
3. `taxId`: Bắt buộc, biểu thức chính quy: `^[0-9]{10}(-[0-9]{3})?$`.
4. `representativeName`: Bắt buộc, từ 2 đến 100 ký tự.
5. `phoneNumber`: Bắt buộc, định dạng số điện thoại Việt Nam hợp lệ: `^(0[3|5|7|8|9])[0-9]{8}$`.
6. `email`: Bắt buộc, định dạng email chuẩn RFC 5322.
7. `preferredContactChannel`: Bắt buộc, thuộc enum `["phone", "zalo", "email"]`.

### 2.3 Response Formats

#### Thành công (`201 Created` hoặc `200 OK`):
```json
{
  "success": true,
  "leadId": "LEAD-20261112-9842",
  "message": "Yêu cầu báo giá của Quý khách đã được tiếp nhận thành công. Chuyên viên Nacencomm CA2 sẽ liên hệ tư vấn trong thời gian sớm nhất!",
  "assignedRep": {
    "name": "Tổng đài Tư vấn Khách hàng Doanh nghiệp Hà Nội",
    "phone": "1900 54 54 07",
    "region": "Miền Bắc"
  },
  "submittedAt": "2026-11-12T05:15:00.000Z"
}
```

#### Lỗi dữ liệu (`400 Bad Request`):
```json
{
  "success": false,
  "errorCode": "INVALID_INPUT",
  "message": "Dữ liệu gửi lên không đúng định dạng",
  "errors": {
    "taxId": "Mã số thuế không đúng định dạng 10 hoặc 13 chữ số",
    "phoneNumber": "Số điện thoại di động không hợp lệ"
  }
}
```

#### Lỗi hạn chế tần suất gửi (`429 Too Many Requests`):
```json
{
  "success": false,
  "errorCode": "RATE_LIMIT_EXCEEDED",
  "message": "Quý khách đã gửi yêu cầu quá nhiều lần. Vui lòng thử lại sau 15 phút hoặc gọi trực tiếp Hotline 1900 54 54 07."
}
```

---

## 3. Danh sách Việc Cần Làm cho Đội ngũ Codex / Backend

### 0. YÊU CẦU BẮT BUỘC TRƯỚC KHI TRIỂN KHAI: Hệ thống Đăng nhập & Phân quyền thật cho `/studio`
> [!IMPORTANT]
> Cổng quản trị `/studio` hiện tại chỉ là **bản nguyên mẫu giao diện (UI Prototype)**. Quyền truy cập đang bị chặn bởi `middleware.ts` trừ khi có biến môi trường `STUDIO_DEMO=1`.
> **Tuyệt đối không đưa vào sản xuất khi chưa hoàn thiện các bước sau:**
> 1. Xây dựng dịch vụ xác thực tài khoản nhân viên chính thức (Strapi Auth / JWT / NextAuth Session).
> 2. Phân quyền người dùng (RBAC) thực tế trên database/API cho 4 vai trò (Admin, Editor, Sales, Viewer) thay thế cho dropdown demo trên giao diện.
> 3. Cấu hình bảo vệ API route handler và Server Actions bằng middleware xác thực token; gỡ cờ tạm `STUDIO_DEMO=1`.

### 1. Dựng Strapi Content Types (Khớp với `types/content.ts`)
- [ ] Tạo Collection Type `Product` (slug duy nhất, Rich Text description, liên kết 1-N với `PricingPlan`).
- [ ] Tạo Collection Type `PricingPlan` (đơn giá số `priceVnd`, chuỗi hiển thị `priceDisplay`, `features` dạng JSON list).
- [ ] Tạo Collection Type `Solution` (slug duy nhất, JSON lists cho `challenges`, `solutionBenefits`).
- [ ] Tạo Collection Type `Post` (danh mục Enum, nội dung Markdown / Blocks, ảnh Media upload).
- [ ] Tạo Collection Type `Lead` (lưu trữ toàn bộ thông tin đăng ký báo giá và trạng thái xử lý `new/contacted/qualified/quoted/closed`).
- [ ] Tạo Collection Type `SalesRep` (khu vực Miền Bắc / Trung / Nam, hotline, email).
- [ ] Tạo Single / Collection Type `Certificate` (lưu văn bản scan pháp lý, mã hiệu, ngày cấp/hết hạn).

### 2. Thiết lập Phân quyền Người dùng (RBAC in Strapi & Studio)
- [ ] **Admin:** Toàn quyền quản trị hệ thống, cấu hình giá, quản lý người dùng, xuất dữ liệu Lead.
- [ ] **Editor:** Quản lý bài viết tin tức, kiến thức, cập nhật FAQ và banner quảng bá.
- [ ] **Sales (Kinh doanh):** Xem danh sách Lead được phân bổ, cập nhật trạng thái chăm sóc, gửi báo giá và ghi chú khách hàng (chỉ đọc nội dung bài viết, không sửa giá).
- [ ] **Viewer (Auditor):** Chỉ đọc báo cáo thống kê và dữ liệu công khai.

### 3. Logic Phân bổ Lead Thông minh (Lead Routing Rule)
- [ ] **Theo địa lý (City / Region):**
  - Khách hàng tại Hà Nội và các tỉnh phía Bắc -> Tự động gắn `assignedRepId` về Chi nhánh Hà Nội.
  - Khách hàng tại TP.HCM và các tỉnh phía Nam -> Gắn `assignedRepId` về Chi nhánh TP.HCM.
- [ ] **Theo loại sản phẩm:**
  - Khách hàng chọn gói `Ký số HSM` hoặc `Hóa đơn điện tử quy mô lớn` -> Đánh dấu ưu tiên cao (Priority: High) và chuyển cho Trưởng nhóm giải pháp doanh nghiệp.

### 4. Thông báo Tự động (Notifications & Webhooks)
- [ ] **Email tự động (SMTP / SendGrid):**
  - Gửi email xác nhận kèm cẩm nang dịch vụ và số tiếp nhận đến khách hàng (`lead.email`).
  - Gửi email thông báo Lead mới tức thì đến email chuyên viên tư vấn (`rep.email`).
- [ ] **Zalo ZNS / Notification:** Tích hợp gửi tin nhắn Zalo OA chăm sóc khách hàng tự động khi Lead được chuyển trạng thái "Đã liên hệ".
- [ ] **Webhook CRM:** Bắn sự kiện Webhook `lead.created` sang hệ thống CRM nội bộ (HubSpot, Salesforce hoặc Lark Suite) khi có đơn mới.

### 5. Kiểm thử & Bảo mật (Testing & Security)
- [ ] Cài đặt Rate Limiting (chống Spam bot bằng Cloudflare Turnstile hoặc IP Throttling).
- [ ] Viết bộ kiểm thử tự động (Unit Test / Integration Test) cho endpoint `POST /api/leads`.
- [ ] Chuẩn hóa biến môi trường: Đảm bảo không bao giờ commit `.env` chứa token bí mật của Strapi lên git.
