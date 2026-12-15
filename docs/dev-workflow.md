# Quy trình Phát triển, CI/CD & Hợp nhất Nhánh (Dev Workflow)

## 1. Kiểm soát Build Vercel (`vercel.json` + `scripts/vercel-ignore.sh`)
Để chấm dứt email báo lỗi build Preview không cần thiết trên Vercel:
- `vercel.json` gắn `"ignoreCommand": "bash scripts/vercel-ignore.sh"`.
- **Quy tắc thoát (`exit code`):** `0` = Bỏ qua build, `1` = Tiến hành build.

### Kết quả mô phỏng thực tế (Git Bash, 2026-12-08)
| Kịch bản | `VERCEL_GIT_COMMIT_REF` | `VERCEL_GIT_PULL_REQUEST_ID` | Exit code | Hành vi Vercel |
|---|---|---|:---:|---|
| Push lên `main` (Production) | `main` | *(trống)* | **`1`** | **LUÔN BUILD** (không bao giờ bị bỏ qua) |
| Push nhánh `fix/*` chưa mở PR | `fix/batch-1-p0` | *(trống)* | **`0`** | Bỏ qua build (không gửi email) |
| Push nhánh `feat/*` chưa mở PR | `feat/new-feature` | *(trống)* | **`0`** | Bỏ qua build (không gửi email) |
| Nhánh có PR thay đổi mã nguồn | `fix/batch-1-p0` | `42` | **`1`** | Build Preview bình thường |
| Nhánh có PR chỉ đổi `docs/`, `tests/`, `research/`, `.github/`, `*.md` | `fix/docs-only` | `43` | **`0`** | Bỏ qua build |

## 2. Chốt chất lượng cục bộ & CI
- **Node version:** Khóa ở Node `24` qua `.nvmrc` và `package.json` (`"engines": { "node": ">=22 <25" }`).
- **Lệnh kiểm tra tổng hợp:** `npm run verify` chạy tuần tự `eslint` → `tsc --noEmit` → `next build`.
- **Husky pre-push:** `.husky/pre-push` tự chạy `npm run verify` trước mọi lần `git push`.
- **GitHub Actions CI:** `.github/workflows/ci.yml` chạy `npm ci` + `npm run verify` trên mọi `push` (`main`, `fix/**`, `feat/**`) và `pull_request` vào `main`.
- **Database Migration:** Chạy `npm run db:migrate` (idempotent, đọc `db/migrations/*.sql`) trước khi deploy hoặc khi đổi schema.

## 3. Phân tích Hợp nhất về 1 Nhánh duy nhất (`main` vs `feat/ag-partners-awards` / `fix/batch-1-p0`)
- **`git cherry -v feat/ag-partners-awards main`:** Toàn bộ **15 commit** chỉ có trên `main` (13 commit thường + 2 commit merge từ nhánh thiết kế cũ `feat/ag-visual-v2`: `HeroPhotoStage`, `/chon-giai-phap`, `/uu-dai/mau`, `ContactDock`) đều mang dấu `+` (chưa nằm trong `feat/ag-partners-awards`).
- **Kết quả thử merge `main` vào nhánh tạm `tmp/test-merge-main`:** Phát hiện **26 tệp xung đột lớn** (`CONFLICT (content)` và `CONFLICT (add/add)` tại `app/error.tsx`, `app/loading.tsx`, `app/page.tsx`, `Header.tsx`, `Footer.tsx`, `ClosingCta.tsx`, `QuoteWizard.tsx`, `PartnerForm.tsx`, `CustomerStories.tsx`, `package.json`, ...). Ngay cả `git merge -X ours` vẫn dừng do xung đột `add/add` và `delete/modify`.
- **Khuyến nghị khi chủ dự án cho phép hợp nhất:**
  1. Không merge trộn 2 thế hệ giao diện (`feat/ag-visual-v2` trên `main` vs `feat/ag-partners-awards` đang chạy Production).
  2. Chốt `fix/batch-1-p0` làm nguồn sự thật duy nhất (SSOT), dùng `git merge -s ours main` trên `fix/batch-1-p0` rồi fast-forward `main` lên (giữ 100% cây mã Production mới nhất mà vẫn sạch lịch sử Git), sau đó chỉ cherry-pick riêng các công cụ độc lập nếu cần.
