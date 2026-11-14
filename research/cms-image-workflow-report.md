# Báo cáo sửa workflow image CMS

Ngày 2026-11-13. Phạm vi: workflow CI/CD của CMS development/staging. Không
triển khai Strapi, không thay đổi DNS, Render hay production.

## Sự cố ban đầu

Run GitHub Actions `43409291200` cho commit `938d263` có trạng thái
`completed / failure`, với `jobs: []`. Lệnh `gh run view 43409291200 --json ...`
trả về nguyên văn phần liên quan:

```json
{"conclusion":"failure","databaseId":43409291200,"jobs":[],"status":"completed","workflowName":".github/workflows/cms-image.yml"}
```

`gh api .../check-runs` không có annotation của workflow; endpoint log của run
trả HTTP `404`. Vì GitHub từ chối workflow trước khi tạo job, không có raw job
log nào để trích thêm. `actionlint` 1.17.0 tái hiện nguyên văn lỗi cấu hình:

```text
.github/workflows/cms-image.yml:50:13: context "secrets" is not allowed here. available contexts are "github", "inputs", "needs", "vars". see https://docs.github.com/en/actions/learn-github-actions/contexts#context-availability for more details [expression]
50 |     if: ${{ secrets.RENDER_DEPLOY_HOOK_URL != '' }}
   |             ^~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
```

## Kiểm tra dịch vụ GitHub

- Repository là private; owner là GitHub User.
- Actions đang bật: `enabled: true`, `allowed_actions: all`.
- Quyền workflow mặc định là `read`; workflow yêu cầu riêng `contents: read` và
  `packages: write`.
- Giữ log/artifact: 90 ngày.
- Endpoint Actions billing của user trả HTTP `404` cho token Git hiện có. Không
  có bằng chứng API về thông báo thanh toán/hạn mức, và cũng không khẳng định
  quota còn lại.

## Sửa đổi

Workflow đã bỏ `secrets` khỏi `job.if`. Job Render luôn chạy sau image job và
chỉ kiểm URL trong shell qua biến môi trường; nếu secret chưa đặt, nó in thông
báo skip và thành công. Token/URL không được echo. Image GHCR dùng tên lowercase,
tag SHA bất biến và tag theo nhánh (`baseline` hoặc `main`).

## Kết quả chạy sau sửa

Run thủ công `43423177663` cho commit `f5c5316` đã qua checkout, Buildx và
đăng nhập GHCR. `actionlint` 1.17.0 pass. Job build bắt đầu lúc 12:12:16 UTC và
kết thúc thất bại lúc 12:14:24 UTC (2 phút 08 giây); job Render bị skip do phụ
thuộc job build.

Nguyên văn lỗi CI quyết định kết quả là:

```text
src/seed/demo-content.ts:83:17 - error TS2353: Object literal may only specify known properties, and 'verificationStatus' does not exist in type 'Partial<Input<"api::certificate.certificate">>'.

src/seed/demo-content.ts:145:13 - error TS2353: Object literal may only specify known properties, and 'tagline' does not exist in type 'Partial<Input<"api::product.product">>'.

Found 2 error(s).
ERROR: process "/bin/sh -c npm run build && npm prune --omit=dev" did not complete successfully: exit code: 1
```

Vì build thất bại trước lệnh push, không có digest, kích thước image hay package
GHCR mới để kiểm tra privacy. Đây là lỗi type trong CMS seed, không phải lỗi
workflow. Nó nằm ngoài phạm vi cho phép sửa workflow của lượt này.

## Chẩn đoán và sửa type/seed

`cms/types/generated/**` không được Git theo dõi (`cms/.gitignore` bỏ qua
`types/generated/`). Schema thực sự có `Certificate.verificationStatus` và
`Product.tagline`; sau khi chạy `strapi ts:generate-types`, hai field đều có
trong generated declarations. Docker checkout sạch trước đó không sinh lại
file này, nên Strapi dùng declaration stale.

Dockerfile nay chạy `npm run strapi -- ts:generate-types` trước `npm run build`.
Generated types tiếp tục không commit; đây là source-of-truth từ schema trong mỗi
build sạch. Demo seed được chuyển sang `cms/scripts/seed/`, không còn import từ
`src/index.ts`, bị exclude khỏi CMS build, và chỉ chạy explicit bằng
`SEED_DEMO=1 npm run seed:demo` ngoài production. `npm run test:seed` xác nhận
`NODE_ENV=production` chặn trước khi Strapi được load.

Run `43577394661` sau thay đổi này đã qua type generation, nhưng dừng với
lỗi nguyên văn:

```text
Error: The upload folder (/opt/strapi/public/uploads) doesn't exist or is not accessible. Please make sure it exists.
```

`.dockerignore` cố ý không đưa local upload vào image context. Dockerfile tạo thư mục
rỗng `public/uploads` trong build stage trước type generation; không thêm media hay data
development vào image.
