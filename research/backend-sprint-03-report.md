# Sprint Backend 03 — Strapi integration (Development)

Ngày kiểm tra: 2026-11-13. Nhánh: `feat/codex-strapi-integration`, tách từ
`integration/baseline@1c1ff42`. Không push, merge main, deploy, DNS, secret hay
database production nào được sử dụng.

## Phạm vi đã thực hiện

- Lớp server-side `lib/content` có `getProducts`, `getProductBySlug`,
  `getPostList`, `getPostBySlug`, `getCertificates`; `CONTENT_SOURCE=mock` là
  mặc định, `strapi` yêu cầu URL + token server-only và không fallback sang mock.
- REST Strapi 5 sử dụng `status=published`, populate field tường minh (không có
  `populate=*`), timeout 60 giây, tối đa 3 lần thử với backoff 1s/2s, cache tag
  và revalidate 300 giây.
- Mapping Strapi tách riêng tại `lib/content/strapi/mappers.ts` và không sửa
  `types/content.ts`, để tương thích contract hiện tại và thay đổi type của AG
  sau này.
- PricingPlan có `approvalStatus`, `effectiveFrom`, `effectiveTo`,
  `publicVisible`, `vatIncluded`. Mapper chỉ trả plan Published + Approved +
  public + còn hiệu lực. Không có `priceVnd` hoặc `priceDisplay` thì trả đúng
  chuỗi `Liên hệ`; không suy diễn hoặc làm tròn giá.
- Có remote pattern Strapi uploads, sitemap theo nguồn content, SEO metadata từ
  component SEO, route `POST /api/revalidate` bảo vệ bằng `REVALIDATE_SECRET`.
- Seeder chỉ opt-in, toàn bộ nội dung thử nghiệm mang nhãn `[MẪU]`.

## Bằng chứng nghiệm thu

| Mục | Bằng chứng thực tế | Kết quả |
| --- | --- | --- |
| A — Product Published hiển thị | Strapi 5.61.1 local tại `127.0.0.1:1338`, SQLite test riêng `cms/.tmp/integration-test.db`; token custom chỉ đọc trả 200. Trang `http://127.0.0.1:3001/product/demo-ky-so-noi-bo` trả 200; kiểm tra HTML đều `true`: tên, mô tả, FAQ, gói `[MẪU]`, metadata SEO. | Pass cho luồng REST → Next với dữ liệu hư cấu. Không dùng database Administrator gốc. |
| B — Unpublish + revalidate | Unpublish Product `[MẪU]` trong SQLite test, `POST /api/revalidate?scope=products` trả 200, request tiếp theo trả **404** và không còn tên Product. | Pass |
| C — Strapi tắt | Khởi động Next ở `CONTENT_SOURCE=strapi` khi CMS port 1338 dừng: `/product/demo-ky-so-noi-bo` trả **500**; kiểm tra chuỗi mock `Chữ ký số từ xa...` là `False`. | Pass, không fallback âm thầm. |
| D — Public API | `GET /api/products` không token trả **403**; cùng endpoint với token read-only thử nghiệm trả **200** và 1 Product published. Token được tạo custom chỉ có `find`/`findOne` cho Product, PricingPlan, Post, Certificate. | Pass |
| E — quality gate | `node --experimental-strip-types --test tests/integration/strapi-content.test.mjs`: **4/4 pass**; `npm --prefix cms run test:schemas`: pass; `npm run lint`: pass; `npm run build`: pass (28 static/partial pages); `npm --prefix cms run build`: pass. | Pass |

### Làm rõ A và đối chiếu Playwright

Mục A của Sprint 03 là **REST/seed cô lập**, không phải thao tác giao diện Strapi
Admin: Strapi local seed dữ liệu `[MẪU]`, API token custom đọc dữ liệu, rồi Next
render trang Product. Quy trình Admin đầy đủ 10 phút đã bổ sung tại
`docs/manual-acceptance.md`.

Đối chiếu test radio-focus của QuoteWizard (`keyboard-navigation.spec.ts`) bằng
production server và mock mode cho kết quả: `integration/baseline` **1/1 pass**,
`feat/codex-strapi-integration` **1/1 pass**. Lần trước fail chỉ khi chạy Next
dev/HMR và không tái hiện trên production build; không có regression từ
`lib/content` hoặc lý do để thay đổi giao diện Antigravity.

## Playwright

Chạy với mock mode, `STUDIO_DEMO=1`, local server `localhost:3001`: **4/5
pass**. Quote wizard, mobile menu và Studio guard pass. Test còn fail là
`keyboard-navigation.spec.ts`: radio button đầu tiên không nhận focus trong
Chromium (`toBeFocused`). Đây là component UI/khả năng truy cập thuộc
Antigravity và không bị thay đổi trong Sprint này; không tự sửa theo AGENTS.

Lần chạy ban đầu qua `127.0.0.1` có 3 lỗi do Next chặn cross-origin HMR. Chạy
lại qua đúng origin `localhost` loại bỏ hai lỗi không liên quan; chỉ còn lỗi
focus nêu trên.

## Phần chưa hoàn tất / cần chủ dự án hoặc Antigravity

1. `PricingTable` cần hiển thị `vatIncluded` và ngày hiệu lực nguyên văn. Yêu
   cầu đã ghi tại `docs/ui-handoff-pricing-display.md`; Codex không sửa
   `components/**` hay giao diện.
2. Product page hiện không render `coverImage` bằng `next/image`; Sprint đã cấu
   hình `remotePatterns` và mapper trả `coverImageUrl`, nhưng render ảnh là sửa
   giao diện nên chờ Antigravity.
3. Mục A dùng seeder `[MẪU]` vào SQLite test cô lập, không đăng nhập Admin và
   không ghi vào database có tài khoản Administrator của chủ dự án. Cần thao tác
   thủ công bởi người có phiên Admin trên CMS development gốc để xác nhận UI
   Admin create/edit/publish và upload ảnh thật đã duyệt.
4. API token production/staging chưa tạo; tài liệu chỉ hướng dẫn token Custom
   read-only cho bốn content type. Không mở Public role rộng.

## An toàn runtime

- SQLite test, token file và script unpublish đều ở `cms/.tmp/`, bị Git ignore;
  không sao chép/xóa database Administrator đã backup.
- Tất cả server thử nghiệm đã được dừng sau kiểm tra.
- Cảnh báo còn lại của Next về convention `middleware` deprecation là có sẵn;
  không sửa trong Sprint backend để tránh ảnh hưởng phạm vi AG.

## Quét Gitleaks trước merge/push

Gitleaks 8.30.1 đã quét toàn bộ lịch sử union của `main`,
`integration/baseline`, `feat/codex-isolated-strapi`,
`feat/codex-strapi-content-model`, `feat/codex-strapi-next-integration` và
`feat/codex-strapi-integration`: **45 commits scanned, 0 phát hiện**. Báo cáo
JSON chỉ nằm ngoài repository tại
`C:\Users\LENOVO\.codex\reports\nacencomm-gitleaks-20261113-post-sprint03.json`.
Không in hoặc commit giá trị bí mật. Không push đã được thực hiện.
