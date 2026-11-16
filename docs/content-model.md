# Content Model & Kiến trúc Dữ liệu — nacencomm.vn

> Tài liệu kỹ thuật định nghĩa cấu trúc nội dung (Content Schema) cho website Nacencomm.
> Đây là bản đặc tả thiết kế làm cơ sở để dựng **Strapi CMS (hoặc Headless CMS tương đương)** trong giai đoạn backend kế tiếp.
> Toàn bộ kiểu dữ liệu tương ứng được khai báo trong [`types/content.ts`](../types/content.ts).

---

## 1. Bản đồ Thực thể & Quan hệ (ER Diagram)

```mermaid
erDiagram
    Product ||--o{ PricingPlan : "has many"
    Product }o--o{ Solution : "belongs to"
    Product ||--o{ Post : "referenced in"
    Product ||--o{ Lead : "targeted in"
    PricingPlan ||--o{ Lead : "selected in"
    SalesRep ||--o{ Lead : "assigned to"
    Certificate ||--o{ Product : "guarantees"

    Product {
        string id PK
        string slug UK
        string name
        string shortName
        string tagline
        string category
        json technicalSpecs
        string metaTitle
        string metaDescription
    }

    PricingPlan {
        string id PK
        string productSlug FK
        string name
        int durationMonths
        float priceVnd
        string priceDisplay
        boolean isPopular
        json features
    }

    Solution {
        string id PK
        string slug UK
        string title
        string summary
        json challenges
        json solutionBenefits
        json recommendedProductSlugs
    }

    Post {
        string id PK
        string slug UK
        string title
        string category
        string summary
        text content
        date publishedDate
        string relatedProductSlug FK
    }

    Lead {
        string id PK
        string productSlug FK
        string pricingPlanId FK
        string companyName
        string taxId
        string representativeName
        string city
        string phoneNumber
        string email
        string preferredContactChannel
        string status
        string assignedRepId FK
    }

    Certificate {
        string id PK
        string name
        string issuer
        date issueDate
        string standardCode
        string documentUrl
        string status
    }

    SalesRep {
        string id PK
        string name
        string region
        string phone
        string email
        string department
        boolean isActive
    }
```

---

## 2. Chi tiết từng thực thể (Entity Specifications)

### 2.1 `Product` (Sản phẩm dịch vụ)
Đại diện cho các sản phẩm cốt lõi (CKS từ xa, USB Token, HSM Server, Hóa đơn điện tử, Dấu thời gian TSA...).

| Tên trường (Field) | Kiểu dữ liệu (Type) | Bắt buộc (Required) | Mô tả & Quy tắc nghiệp vụ |
|---|---|---|---|
| `id` | String (UUID / UID) | Có (Yes) | Mã định danh duy nhất |
| `slug` | String (Slug) | Có (Yes) | Định danh URL tĩnh duy nhất (`chu-ky-so-tu-xa`, `chu-ky-so-usb-token`...) |
| `name` | String | Có (Yes) | Tên sản phẩm chính thức |
| `shortName` | String | Có (Yes) | Tên ngắn gọn dùng trên menu/badge |
| `tagline` | String | Có (Yes) | Thông điệp cốt lõi ngắn gọn |
| `description` | Text / RichText | Có (Yes) | Mô tả chi tiết giải pháp |
| `category` | Enum | Có (Yes) | `digital-signature`, `electronic-invoice`, `security-solution` |
| `badge` | String | Không (Optional) | Nhãn nổi bật (VD: "Chuẩn eIDAS SCAL2") |
| `targetAudience` | Array of String | Có (Yes) | Nhóm khách hàng mục tiêu (Doanh nghiệp, Kế toán, Cá nhân...) |
| `highlights` | Array of String | Có (Yes) | 3–5 điểm ưu việt nổi bật |
| `technicalSpecs` | JSON Object | Không (Optional) | Chi tiết: mã hóa (RSA 2048), thiết bị, tiêu chuẩn pháp lý |
| `pricingPlans` | Relation (One-to-Many) | Có (Yes) | Danh sách các gói giá tương ứng với sản phẩm |
| `faq` | Component / Array | Không (Optional) | Bộ câu hỏi thường gặp của sản phẩm |
| `metaTitle` | String | Có (Yes) | Tiêu đề tối ưu hóa SEO |
| `metaDescription` | String | Có (Yes) | Thẻ mô tả tối ưu hóa SEO |

---

### 2.2 `PricingPlan` (Gói cước / Bảng giá)
Bảng cước theo kỳ hạn 1 năm, 2 năm, 3 năm hoặc gói hóa đơn.

| Tên trường (Field) | Kiểu dữ liệu (Type) | Bắt buộc (Required) | Mô tả & Quy tắc nghiệp vụ |
|---|---|---|---|
| `id` | String | Có (Yes) | Mã định danh |
| `productSlug` | String (Relation) | Có (Yes) | Khóa ngoại liên kết `Product.slug` |
| `name` | String | Có (Yes) | Tên gói cước (VD: "Gói 1 Năm", "Gói 3 Năm") |
| `durationMonths` | Integer | Có (Yes) | Số tháng thuê bao (12, 24, 36...) |
| `priceVnd` | Number / Decimal | Không (Optional) | Đơn giá số VNĐ. Để `null` nếu cần báo giá riêng |
| `priceDisplay` | String | Có (Yes) | Chuỗi giá hiển thị ra giao diện. Nếu chưa xác nhận từ kinh doanh thì ghi rõ `"TODO xác nhận"` hoặc `"Liên hệ báo giá"` |
| `discountPercent` | Integer | Không (Optional) | Tỷ lệ % tiết kiệm nếu có |
| `isPopular` | Boolean | Không (Optional) | Cờ đánh dấu gói khuyên dùng / phổ biến |
| `features` | Array of String | Có (Yes) | Danh sách quyền lợi và tính năng đi kèm |
| `includedTokens` | String | Không (Optional) | Thiết bị phần cứng đi kèm (VD: 01 USB Token CA2) |

---

### 2.3 `Solution` (Giải pháp theo Ngành & Đối tượng)
Phân nhóm giải pháp theo quy mô hoặc nghiệp vụ (Doanh nghiệp SME, Tập đoàn, Ngân hàng, Hộ kinh doanh).

| Tên trường (Field) | Kiểu dữ liệu (Type) | Bắt buộc (Required) | Mô tả & Quy tắc nghiệp vụ |
|---|---|---|---|
| `id` | String | Có (Yes) | Mã định danh |
| `slug` | String (Slug) | Có (Yes) | URL giải pháp |
| `title` | String | Có (Yes) | Tiêu đề giải pháp |
| `subtitle` | String | Có (Yes) | Mô tả phụ |
| `summary` | Text | Có (Yes) | Tóm tắt giải pháp |
| `icon` | String | Có (Yes) | Icon đại diện |
| `challenges` | Array of String | Có (Yes) | Các bài toán khó của doanh nghiệp |
| `solutionBenefits` | Array of String | Có (Yes) | Lợi ích giải pháp Nacencomm mang lại |
| `recommendedProductSlugs` | Array of String | Có (Yes) | Các sản phẩm phù hợp đi kèm |
| `caseStudySnippet` | JSON Object | Không (Optional) | Đánh giá / trích dẫn khách hàng tiêu biểu |

---

### 2.4 `Post` (Kiến thức, Hướng dẫn & Tin tức)
Bài viết hỗ trợ kỹ thuật, chính sách thuế và nghiệp vụ ký số.

| Tên trường (Field) | Kiểu dữ liệu (Type) | Bắt buộc (Required) | Mô tả & Quy tắc nghiệp vụ |
|---|---|---|---|
| `id` | String | Có (Yes) | Mã định danh |
| `slug` | String (Slug) | Có (Yes) | URL bài viết chuẩn SEO |
| `title` | String | Có (Yes) | Tiêu đề bài viết |
| `category` | Enum | Có (Yes) | Danh mục (Bảo mật số, Remote Signing, Quy định Thuế...) |
| `summary` | Text | Có (Yes) | Đoạn trích dẫn ngắn |
| `content` | RichText / Markdown | Không (Optional) | Nội dung chi tiết bài viết |
| `thumbnailUrl` | Media / String | Không (Optional) | Ảnh đại diện bài viết |
| `publishedDate` | Date String | Có (Yes) | Ngày xuất bản |
| `readTime` | String | Có (Yes) | Thời lượng đọc (VD: "5 phút đọc") |
| `author` | String | Có (Yes) | Tác giả hoặc Ban biên tập |
| `tags` | Array of String | Có (Yes) | Các nhãn từ khóa |
| `relatedProductSlug` | String (Relation) | Không (Optional) | Sản phẩm liên quan |

---

### 2.5 `Lead` (Yêu cầu Báo giá & Tư vấn Doanh nghiệp)
Lưu trữ thông tin khách hàng tiềm năng gửi từ Form báo giá 3 bước trên trang web.

| Tên trường (Field) | Kiểu dữ liệu (Type) | Bắt buộc (Required) | Mô tả & Quy tắc nghiệp vụ |
|---|---|---|---|
| `id` | String | Không (Auto) | Khóa chính sinh tự động |
| `createdAt` | DateTime | Không (Auto) | Thời điểm gửi yêu cầu |
| **Bước 1: Nhu cầu sản phẩm** | | | |
| `productSlug` | String (Relation) | Có (Yes) | Sản phẩm muốn đăng ký |
| `pricingPlanId` | String (Relation) | Không (Optional) | Gói cước đã chọn (1, 2, 3 năm) |
| `subscriptionYears` | Integer | Không (Optional) | Thời hạn đăng ký |
| `quantity` | Integer | Không (Optional) | Số lượng cần trang bị |
| **Bước 2: Thông tin doanh nghiệp** | | | |
| `companyName` | String | Có (Yes) | Tên doanh nghiệp / Đơn vị |
| `taxId` | String | Có (Yes) | Mã số thuế (Kiểm tra 10 hoặc 14 ký tự) |
| `representativeName` | String | Có (Yes) | Người đại diện / Người liên hệ |
| `jobTitle` | String | Không (Optional) | Chức danh công tác |
| `city` | String | Có (Yes) | Tỉnh / Thành phố hoạt động |
| **Bước 3: Kênh tiếp nhận** | | | |
| `phoneNumber` | String | Có (Yes) | Số điện thoại nhận tư vấn (Kiểm tra 10 chữ số) |
| `email` | String | Có (Yes) | Email nhận báo giá |
| `preferredContactChannel` | Enum | Có (Yes) | `phone`, `zalo`, `email` |
| `notes` | Text | Không (Optional) | Yêu cầu nghiệp vụ đặc thù |
| **Quản trị CRM** | | | |
| `status` | Enum | Không (Default: `new`) | `new`, `contacted`, `qualified`, `quoted`, `closed` |
| `assignedRepId` | String (Relation) | Không (Optional) | Chuyên viên kinh doanh tiếp nhận |

#### Contract backend hiện hành (Lead API v2)

Schema Strapi thực tế tại
[`cms/src/api/lead/content-types/lead/schema.json`](../cms/src/api/lead/content-types/lead/schema.json)
được ưu tiên hơn bảng legacy ở trên. Lead v2 tắt Draft & Publish và thêm bắt
buộc `consentVersion`, `consentAt`, `retentionUntil`, `idempotencyKey` private
và `accessLog` private. Trạng thái dùng các mã `new`, `contacted`,
`consulting`, `won`, `not_suitable`, `spam` (nhãn Admin lần lượt: Mới, Đã liên
hệ, Đang tư vấn, Chốt, Không phù hợp, Spam). Sản phẩm/giải pháp quan tâm được
lưu dưới `productInterests`/`solutionInterests`; nguồn là `sourcePage` + `utm`.

`assignedSalesUserId` là khóa scope quyền Sales, không được trả về form công
khai. Chi tiết payload form và validation nằm tại
[`docs/codex-handoff.md`](./codex-handoff.md); hướng dẫn retention/quyền riêng
tư nằm tại [`docs/privacy-notes.md`](./privacy-notes.md).

---

### 2.6 `Certificate` (Giấy phép & Chứng chỉ Pháp lý)
Chứng chỉ, giấy phép vận hành dịch vụ được xác minh từ cơ quan quản lý.

| Tên trường (Field) | Kiểu dữ liệu (Type) | Bắt buộc (Required) | Mô tả & Quy tắc nghiệp vụ |
|---|---|---|---|
| `id` | String | Có (Yes) | Mã định danh |
| `name` | String | Có (Yes) | Tên văn bản (VD: "Giấy phép số 414/GP-BTTTT") |
| `issuer` | String | Có (Yes) | Cơ quan thẩm quyền cấp (Bộ TT&TT, Tayllorcox...) |
| `issueDate` | Date String | Có (Yes) | Ngày có hiệu lực |
| `expiryDate` | Date String | Không (Optional) | Ngày hết hiệu lực nếu có |
| `standardCode` | String | Không (Optional) | Chuẩn an toàn (ISO 27001, eIDAS, FIPS...) |
| `description` | Text | Có (Yes) | Nội dung chi tiết |
| `documentUrl` | String (URL) | Không (Optional) | Link scan bản gốc PDF |
| `status` | Enum | Có (Yes) | `active`, `expired`, `pending_verification` |

---

### 2.7 `SalesRep` (Chuyên viên tư vấn & Đại lý ủy quyền)
Đại diện hỗ trợ và mạng lưới đại lý phân phối trên 63 tỉnh thành.

| Tên trường (Field) | Kiểu dữ liệu (Type) | Bắt buộc (Required) | Mô tả & Quy tắc nghiệp vụ |
|---|---|---|---|
| `id` | String | Có (Yes) | Mã chuyên viên / Mã đại lý |
| `name` | String | Có (Yes) | Họ tên chuyên viên hoặc Tên đại lý |
| `region` | Enum | Có (Yes) | `Miền Bắc`, `Miền Trung`, `Miền Nam` |
| `city` | String | Có (Yes) | Tỉnh / Thành phố hoạt động |
| `phone` | String | Có (Yes) | Hotline / Di động trực tiếp |
| `email` | String | Có (Yes) | Email làm việc |
| `department` | Enum | Có (Yes) | Phòng ban tiếp nhận tư vấn |
| `isActive` | Boolean | Có (Yes) | Trạng thái đang hoạt động |

---

### 2.8 `Site Settings` (Thông tin liên hệ dùng chung)

Single type cho ContactDock, footer và CTA. `draftAndPublish` tắt để một thay
đổi đã được Sales/Admin xác nhận có hiệu lực ngay; Creator/Editor không được cấp
quyền sửa type này. Không nhập dữ liệu chưa xác nhận thành số điện thoại, email
hay URL thật.

| Tên trường | Kiểu dữ liệu | Bắt buộc | Quy tắc |
|---|---|---|---|
| `phone` | String | Có | Giá trị hiển thị. Adapter chỉ tạo `phoneHref` khi số tạo được `tel:` hợp lệ. |
| `hotlineLabel` | String | Có | Nhãn kênh hỗ trợ, được Sales/Admin xác nhận. |
| `zaloUrl` | String | Không | Chỉ URL `https://zalo.me/...`. |
| `messengerUrl` | String | Không | Chỉ URL `https://m.me/...` hoặc `https://facebook.com/...`. |
| `supportEmail` | String | Có | Email hỗ trợ đã xác nhận; placeholder development dùng `[TODO xác nhận]`. |
| `address` | Text | Có | Địa chỉ đã xác nhận. |
| `socialLinks` | Component lặp | Không | Mỗi phần tử gồm `label`, `url`; URL là HTTPS domain hợp lệ hoặc `tel:` 6–15 chữ số. |
| `workingHours` | Text | Có | Giờ làm việc đã xác nhận. |

Website dùng `getSiteSettings()`; `CONTENT_SOURCE=mock` đọc
`data/config/site-settings.json`. Chế độ Strapi không được fallback âm thầm nếu
single type bị thiếu hoặc CMS lỗi. Khi Settings được tạo/sửa, lifecycle Strapi
gọi revalidation tag `strapi:site-settings` để cache các trang dùng liên hệ được
làm mới.
