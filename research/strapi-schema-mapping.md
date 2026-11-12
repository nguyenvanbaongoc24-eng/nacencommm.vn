# Mapping mock UI ↔ Strapi schema

> Trạng thái: mapping contract cho integration sau; frontend hiện tại vẫn đọc `data/mock/*.json`.

## Nguyên tắc adapter tương lai

Component Next.js chỉ nhận các kiểu trong `types/content.ts`. Adapter server-only sẽ map Strapi Document Service/REST DTO sang contract này; không truyền trực tiếp payload Strapi vào UI và không thay đổi giao diện trong Sprint Backend 02.

| Mock/UI hiện tại | Strapi | Quy tắc map |
|---|---|---|
| `Product.id` | `documentId` | Dùng `documentId` ổn định ở integration; không phụ thuộc numeric database id. |
| `Product.slug` | `Product.slug` UID | Query published theo slug. |
| `metaTitle`, `metaDescription` | `Product.seo.metaTitle`, `seo.metaDescription` | Fallback có chủ đích cho metadata, không silent fallback mock trên production. |
| `technicalSpecs` | component `product.technical-specs` | JSON arrays `supportedDevices`/`compliance` được validate trong mapper. |
| `faq[]` | component repeatable `product.faq-item[]` | Giữ `{ question, answer }`. |
| `pricingPlans[]` | relation Product → PricingPlan | Sort `durationMonths`; mapper thêm `productSlug` cho UI cũ. |
| `Certificate.documentUrl` | `Certificate.document` media | Adapter đổi media URL thành `documentUrl`; URL mock cũ không được import. |
| `Certificate.status` | `Certificate.verificationStatus` | Đổi tên vì `status` dành riêng cho Draft & Publish. |
| `Post.content` string | `Post.content` Blocks | Adapter serialize Blocks sang format hiển thị đã phê duyệt; không render Blocks thô. |
| `Post.relatedProductSlug` | `Post.relatedProduct.slug` | Populate relation có chọn field `slug`. |

## Coverage giao diện hiện hữu

| Nguồn mock | Hiện dùng tại | Schema đã bao phủ |
|---|---|---|
| `products.json` | `/product/[slug]`, QuoteWizard, sitemap, Solution pages | Product, PricingPlan, FAQ, SEO, relation Certificate/Post |
| `certificates.json` | `/introduce` | Certificate, media document, status, SEO |
| `posts.json` | `/news/[slug]`, studio demo, sitemap | Post, Blocks, thumbnail, SEO, Product relation |

Không thay đổi import JSON hoặc component nào trong sprint này. Đây là điểm chặn cố ý: khi CMS thiếu dữ liệu/permission, UI development tiếp tục ổn định từ mock; khi production được phê duyệt, `CONTENT_SOURCE=strapi` phải cho lỗi quan sát được thay vì âm thầm lùi về mock.

## Publish, media và cache đề xuất

- Adapter chỉ query bản `published`; draft không bao giờ đi ra public site.
- Product cần populate `pricingPlans`, `certificates`, `seo`, `faq`, `technicalSpecs`, `coverImage`; Post cần `thumbnail`, `seo`, `relatedProduct`.
- Media dùng Strapi Upload local trong development. Chưa upload/copy tài liệu từ production.
- Sau khi adapter được phê duyệt: cache tag `product:<slug>`, `products`, `post:<slug>`, `posts`, `certificates`; ISR ban đầu 300 giây; webhook HMAC là task riêng.

## Xác minh Sprint Backend 02

| Kiểm tra | Kết quả |
|---|---|
| Schema static contract | `npm run test:schemas` PASS |
| CMS production build | `npm run build` PASS (npm exit `0`) |
| Next.js lint and production build | `npm run lint` PASS; `npm run build` PASS (exit `0`) |
| Strapi startup/schema compile | PASS với Strapi `5.61.1` |
| Admin state sau restart | `/admin/init` HTTP 200, admin record vẫn có |
| Content API public role | Bốn endpoint trả 403 như mong muốn |
| Demo create/edit/publish | SQLite có một draft + một published revision cho từng Product, PricingPlan, Certificate, Post; Product tagline đã được edit trước publish |
| Relations | Join tables có record cho Product–PricingPlan, Product–Certificate, Post–Product |

## Ngoài phạm vi, giữ chặn

- `Lead`, CRM, API `/api/leads`, PII, rate limit, webhook hoặc token write.
- Strapi production/staging, migration/import production, DNS/hosting/deploy.
- Next.js fetch adapter, route handler, ISR/revalidation implementation, thay đổi UI Antigravity.
