# Báo cáo tích hợp Git — baseline CMS Development

- Cập nhật: 13/11/2026 (ICT).
- Nhánh baseline: `integration/baseline`.
- Base: `main@d616237` (cùng tip với `origin/main` khi kiểm kê).
- Phạm vi: Strapi **Development cô lập** và lịch sử Git cục bộ; không push, không deploy, không chạm `nacencomm.vn`, `strapi.nacencomm.vn`, DNS hay dữ liệu production.

## 0. Báo cáo nghiên cứu đã chốt

| Commit | Nội dung | Push |
| --- | --- | --- |
| `38fa37e` trên `research/codex-misa-rea` | `research/misa-feature-gap.md` | Không |

Ảnh MISA vẫn ở `research/screenshots/misa/`, bị gitignore và không có trong commit.

## 1. Kiểm kê trước hợp nhất

Đã chạy `git branch -a -vv`, `git log --graph --oneline --all --decorate`, `git branch --merged main`, cùng `git merge-base --is-ancestor` theo cả hai chiều cho toàn bộ 78 cặp không thứ tự trong danh sách yêu cầu.

| Nhánh | Tip commit | Tách từ đâu | Đã nằm trong `main`? | `AGENTS.md` có đổi so với `main`? |
| --- | --- | --- | --- | --- |
| `main` | `d616237` | Đích gốc; parent `4b7b0b0` | Có | Không áp dụng |
| `feat/ag-claims-register` | `dd3da40` | Parent `8144585`; chuỗi được main chứa | Có | Không |
| `feat/ag-support-real-lookup` | `5986d4e` | Parent `dd3da40`; chuỗi được main chứa | Có | Không |
| `feat/ag-studio-guard` | `e6457c9` | Parent `5986d4e`; chuỗi được main chứa | Có | Không |
| `feat/ag-taste-check` | `862ce18` | Parent `e6457c9`; chuỗi được main chứa | Có | Không |
| `feat/ag-qa-baseline` | `06ae74d` | Parent `862ce18`; chuỗi được main chứa | Có | Không |
| `feat/ag-motion-audit` | `4992b35` | Parent `06ae74d`; chuỗi được main chứa | Có | Không |
| `feat/ag-deploy-docs` | `9b43684` | Parent `4992b35`; chuỗi được main chứa | Có | Không |
| `feat/ag-motion-audit-v2` | `395057a` | Parent `1a3280e`; chuỗi được main chứa | Có | Không |
| `feat/codex-isolated-strapi` | `0100655` | Base `4b7b0b0`; chain bắt đầu `db2f013` | Không | Không |
| `feat/codex-strapi-content-model` | `fec0c34` | Kế thừa `0100655`; base `4b7b0b0` | Không | Có |
| `feat/ag-dynamic-content` | `6c2d27d` | Base `c55f9ce`; parent tip `942db31` | Không | Không |
| `feat/ag-visual-richness` | `942db31` | Base `c55f9ce`; còn đang làm | Không | Không |

Kết luận ancestry:

- Bảy nhánh AG được nêu và `feat/ag-motion-audit-v2` đều là tổ tiên của `main`; không merge lại.
- `feat/codex-isolated-strapi` là tổ tiên của `feat/codex-strapi-content-model`.
- `feat/ag-visual-richness` là tổ tiên của `feat/ag-dynamic-content`; vì vậy không merge nguyên dynamic-content vào baseline.
- Hai nhánh Codex CMS diverge khỏi `main` tại `4b7b0b0`; visual/dynamic diverge tại `c55f9ce`.

## 2. Sao lưu CMS Development trước merge

1. Xác định CMS đang chạy duy nhất tại `C:\Users\LENOVO\.codex\worktrees\backend-readiness\NACENCOMM WEB 2026\cms`.
2. Dừng đúng cây tiến trình `strapi develop` của worktree đó; xác nhận không còn process có command line thuộc thư mục CMS này.
3. Khi CMS đã quiescent, sao lưu ra ngoài mọi Git worktree:

```text
C:\Users\LENOVO\.codex\backups\nacencomm-cms-development-20261113-112139
├── .tmp/
├── .env
└── uploads/
```

| Hạng mục xác nhận | Kết quả |
| --- | --- |
| `data.db` trong backup | Có |
| SHA-256 database backup | `E049479FAA8386A5E60A4B1D141C853CDF8E688B8294850696325C1146126EBB` |
| `.env` | Có; chỉ ghi hash nội bộ, không hiển thị secret |
| Upload files | 1 (placeholder) |
| `data.db-wal` / `data.db-shm` | Không tồn tại lúc đã dừng CMS |

Không reset/xóa database hoặc tài khoản Administrator; backup không được add vào Git.

## 3. Baseline và merge

Worktree mới:

```text
C:\Users\LENOVO\.codex\worktrees\integration-baseline\NACENCOMM WEB 2026
```

| Bước | Kết quả |
| --- | --- |
| Tạo `integration/baseline` từ `main@d616237` | Pass |
| Merge `feat/codex-isolated-strapi` (`0100655`) | Pass, không conflict; merge commit `3e7aadb` |
| Merge `feat/codex-strapi-content-model` (`fec0c34`) | Pass, không conflict; merge commit `8c9f688` |
| `feat/ag-visual-richness` | Không merge |
| `feat/ag-dynamic-content` nguyên nhánh | Không merge |

### Diff `AGENTS.md`: `main` → `fec0c34`

```diff
@@
-## Phạm vi
-- **Chỉ sửa lớp giao diện**: `app/**` (page, layout, metadata), `components/**`, `lib/utils.ts`, `app/globals.css`, `public/**`, `data/mock/**`, tài liệu (`DESIGN.md`, `research/**`).
-- **Không làm** (dành cho Codex/backend sau): kết nối Strapi/CMS, API server, route handler xử lý dữ liệu, phân quyền/đăng nhập, xử lý form phía server, Server Actions ghi dữ liệu.
-- Dữ liệu hiển thị lấy từ `data/mock/*.json`. Giữ cấu trúc JSON ổn định để sau này thay bằng CMS.
+## Phạm vi và phân công
+
+### Antigravity
+- Phụ trách UI, UX, responsive, component và style trong `app/**`, `components/**`, `lib/utils.ts`, `app/globals.css`, `public/**` và `data/mock/**`.
+- Không sửa backend, database, authentication hoặc API server nếu không được giao trong task cụ thể.
+
+### Codex
+- Phụ trách Strapi development/staging, data model, data fetching server-side, validation server-side, testing và SEO kỹ thuật khi chủ dự án phê duyệt task cụ thể.
+- Không tự thay đổi giao diện đã được duyệt, `DESIGN.md`, hoặc ghi đè thay đổi của Antigravity.
+- Cấm dùng credential, database, token, migration hoặc endpoint ghi của production; không deploy, DNS/hosting hoặc push nếu chưa được yêu cầu.
+
+### Quy tắc chung
+- Dữ liệu hiển thị giữ `data/mock/*.json` làm contract/fallback trong development cho đến khi integration được phê duyệt.
+- Không triển khai route handler, Server Action hoặc form server-side nếu task chưa nêu rõ.
```

Đây là diff lịch sử được merge, không phải chỉnh sửa AGENTS mới trong mốc này.

## 4. Kiểm tra an toàn và dependency

| Kiểm tra | Kết quả thực |
| --- | --- |
| `git ls-files` lọc `.env`, `.db`, `.sqlite`, `uploads`, `.tmp` | Không có `.env` thật, database, SQLite hoặc `.tmp` được track. Có đúng một ngoại lệ không nhạy cảm: `cms/public/uploads/.gitkeep`; `.env.example` và `cms/.env.example` là template không secret. |
| Root ESLint scope | `eslint app components lib types`; không quét `cms/`. |
| ESLint config riêng trong `cms/` | Không có; CMS được kiểm bằng schema test + Strapi build. |
| Root `npm ci` | Pass; audit báo 12 vulnerabilities (2 low, 10 moderate), không chạy `npm audit fix`. |
| CMS `npm ci` | Pass; audit báo 38 vulnerabilities (2 low, 12 moderate, 24 high), không chạy `npm audit fix`. |
| `gitleaks` | Cài bằng Winget: `Gitleaks.Gitleaks` 8.30.1. |
| Fallback secret scan | `git grep -l` và `git log -G` chỉ theo **tên** biến secret, không in giá trị. Current tree chỉ có template/config/docs hợp lệ; history chỉ trả các commit template/setup (`5271048`, `0100655`, `db2f013`, `9b43684`, `53c625a`). Không có `.env` thật trong lịch sử path scan, chỉ `.env.example`. |

`cms/types/generated/` được Strapi ignore theo `cms/.gitignore`. Root build lần đầu sau merge content model fail vì worktree mới chưa có artifact type này; chạy CLI chính thức `strapi ts:generate-types --silent` tạo artifact local, sau đó root build pass. Không add generated types vào Git.

### Gitleaks — quét lịch sử sau khi cài

Ngày 2026-11-13, Gitleaks 8.30.1 quét union lịch sử của `main`,
`integration/baseline`, `feat/codex-isolated-strapi`,
`feat/codex-strapi-content-model` và `feat/codex-strapi-next-integration` bằng
`gitleaks git --redact=100`. Kết quả: **42 commits scanned, 0 phát hiện**.
File report JSON nằm ngoài repository tại
`C:\Users\LENOVO\.codex\reports\nacencomm-gitleaks-20261113.json`; không ghi
giá trị bí mật vào tài liệu hoặc Git.

## 5. Kiểm thử baseline

| Lệnh / kiểm tra | Kết quả |
| --- | --- |
| `npm run lint` sau merge `0100655` | Pass |
| `npm run build` sau merge `0100655` | Pass sau khi cài CMS dependencies; 27 static/partial pages được tạo |
| `npm run lint` sau merge `fec0c34` | Pass |
| `npm run build` sau merge `fec0c34` | Pass sau `strapi ts:generate-types`; 27 static/partial pages + `sitemap.xml` dynamic + Proxy |
| `npm run test:e2e` không có server | 1/5 pass, 4 fail `ERR_CONNECTION_REFUSED` (config không có `webServer`) — không phải regression |
| `STUDIO_DEMO=1 npm run dev` + `npm run test:e2e` | **5/5 pass** |
| `npm --prefix cms run test:schemas` | **Pass**: Product, PricingPlan, Certificate, Post |
| `npm --prefix cms run build` | **Pass**: TypeScript và admin panel |

Số route baseline từ output production build: 16 route patterns, tạo 27 trang static/partial do static params; `sitemap.xml` là dynamic, Proxy/Middleware hiện diện.

## 6. Rebase riêng dynamic content — không đưa vào baseline

Worktree riêng:

```text
C:\Users\LENOVO\.codex\worktrees\ag-dynamic-content\NACENCOMM WEB 2026
```

| Hành động | Kết quả |
| --- | --- |
| Tạo copy branch từ `feat/ag-dynamic-content` | Pass: `integration/ag-dynamic-content` |
| `git rebase --onto integration/baseline feat/ag-visual-richness integration/ag-dynamic-content` | Pass, không conflict |
| Commit riêng sau rebase | `62a0fd7` |
| Đụng nhánh gốc `feat/ag-dynamic-content` | Không |
| Đụng `feat/ag-visual-richness` | Không |
| Merge/cherry-pick vào baseline | Không |
| Lint + build | Pass; 28 static/partial pages (thêm `/test-blocks`) |
| Playwright với Next dev local | **8/8 pass** |

Không có conflict UI hoặc E2E, nên không cần dừng xử lý conflict. Nhánh rebase chỉ để chủ dự án/Antigravity xem xét riêng; baseline vẫn chỉ gồm hai merge CMS.

Theo quyết định đã duyệt, **không merge** `integration/ag-dynamic-content` vào
`integration/baseline`. Nhánh này được giữ làm dự phòng; chỉ khi Antigravity
hoàn tất chuỗi `visual-v2` thì xem xét merge cả chuỗi trong một đợt.

## Trạng thái bàn giao

- Không push, force-push, xóa branch hoặc deploy.
- Bước cập nhật phạm vi `AGENTS.md` và Sprint Backend 03 chỉ được thực hiện sau
  quét Gitleaks sạch nêu trên.
- Không triển khai Content Studio, import pricing/documents, Lead API hay production integration.
- CMS Development gốc vẫn đang dừng sau backup; không tự khởi động lại để tránh ghi database ngoài phạm vi test/build.
