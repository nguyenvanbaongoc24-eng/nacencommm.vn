# Audit diff `feat/ag-visual-v2`

Kiểm tra chỉ đọc ngày 2026-11-14. Không checkout, sửa hay push bất kỳ nhánh
`feat/ag-*` nào.

## Tổng quan

`git diff --stat main..feat/ag-visual-v2` cho thấy **292 files changed,
321,059 insertions, 1,234 deletions**. Phần lớn dung lượng không phải source
runtime mà là dữ liệu Lighthouse và ảnh chụp kết quả kiểm thử.

| Nhóm | Files thay đổi | Dung lượng ở tip | Số dòng text |
| --- | ---: | ---: | ---: |
| `research/lighthouse-*.json` | 29 | 18,356,049 B | 252,797 |
| `research/**` khác (ảnh chụp, QA report, tài liệu) | 123 | 36,973,967 B | 57,215 |
| `public/**` | 44 | 455,809 B | 403 |
| `components/**` | 38 | 341,815 B | 7,701 |
| `package-lock.json` | 1 | 330,150 B | 9,455 |
| `app/**` | 19 | 127,720 B | 3,092 |
| `scripts/**` + `tests/**` | 24 | 137,849 B | 2,961 |

## 25 file lớn nhất theo dung lượng

`Lines` chỉ áp dụng cho text; `—` là binary image.

| File | Nhóm | Bytes | Lines |
| --- | --- | ---: | ---: |
| `research/visual-v2-screenshots/home-1440-after.png` | screenshot | 1,469,545 | — |
| `research/experience-screenshots/home-desktop-1440.png` | screenshot | 1,469,545 | — |
| `research/visual-v2-screenshots/home-390-after.png` | screenshot | 1,217,595 | — |
| `research/experience-screenshots/home-mobile-390.png` | screenshot | 1,217,595 | — |
| `research/experience-screenshots/product-remote-signing-desktop-1440.png` | screenshot | 1,091,426 | — |
| `research/visual-v2-screenshots/product-remote-signing-1440-after.png` | screenshot | 1,091,426 | — |
| `research/experience-screenshots/product-remote-signing-mobile-390.png` | screenshot | 950,708 | — |
| `research/visual-v2-screenshots/product-remote-signing-390-after.png` | screenshot | 950,708 | — |
| `research/lighthouse-f-product.json` | Lighthouse JSON | 925,433 | 10,165 |
| `research/dynamic-content-screenshots/empty-pricing-desktop-1440.png` | screenshot | 915,092 | — |
| `research/lighthouse-product-v2.json` | Lighthouse JSON | 904,941 | 10,430 |
| `research/dynamic-content-screenshots/empty-pricing-mobile-390.png` | screenshot | 806,982 | — |
| `research/lighthouse-f-solution.json` | Lighthouse JSON | 769,531 | 10,088 |
| `research/lighthouse-afix-support.json` | Lighthouse JSON | 760,301 | 9,828 |
| `research/qa-reports/lh-mobile-product.json` | Lighthouse JSON | 752,076 | 10,818 |
| `research/lighthouse-f-support.json` | Lighthouse JSON | 745,521 | 9,902 |
| `research/lighthouse-bfix-support.json` | Lighthouse JSON | 739,582 | 9,948 |
| `research/dynamic-content-screenshots/test-blocks-desktop-1440.png` | screenshot | 735,670 | — |
| `research/lighthouse-afix-solution.json` | Lighthouse JSON | 735,210 | 10,022 |
| `research/lighthouse-bfix-product.json` | Lighthouse JSON | 730,860 | 10,047 |
| `research/lighthouse-afix-remote.json` | Lighthouse JSON | 728,168 | 10,048 |
| `research/lighthouse-bfix-solution.json` | Lighthouse JSON | 721,550 | 10,122 |
| `research/lighthouse-f-home.json` | Lighthouse JSON | 702,150 | 10,518 |
| `research/lighthouse-support.json` | Lighthouse JSON | 700,617 | 7,933 |
| `research/qa-reports/lh-mobile-quote.json` | Lighthouse JSON | 700,617 | 10,584 |

Các JSON lớn nhất theo line count là `research/qa-reports/lh-devtools-home.json`
(12,085), `lh-test-home.json` (11,662) và `lh-mobile-home.json` (11,620).

## Đề xuất loại khỏi Git trước khi merge

Nên chuyển các artifact có thể tái tạo sang CI artifact hoặc storage review, rồi
thêm pattern ignore sau khi được AG/chủ dự án phê duyệt:

- `research/lighthouse-*.json` và `research/qa-reports/lh-*.json`: raw report
  lặp lại, ~18.4 MB chỉ riêng pattern Lighthouse ở tip.
- `research/**/*-screenshots/**/*.png`, `research/*screenshots/*.png`,
  `research/visual-before-after/*.png`: ảnh chụp review lớn và nhiều cặp trùng
  nội dung/độ phân giải.
- `motion-audits/nacencomm-web-2026-11-13-polish.html`: artifact audit phát sinh.
- Các route thử nghiệm `app/test-blocks/page.tsx`, `app/test-error/page.tsx` cần
  xem xét bỏ khỏi production route hoặc chỉ để trong test harness.

Không nên bỏ `package-lock.json`, source `app/**`/`components/**`, hay WebP/SVG
trong `public/**` chỉ vì audit dung lượng: đó là dependency lock và asset runtime
đã tối ưu. Các PNG 3D lớn trong `public/` đã là **deletion** trên nhánh này,
không phải asset mới cần loại bỏ.

## Audit remote `feat/ag-*`

`git ls-remote --heads origin 'feat/ag-*'` trả về 32 nhánh remote. GitHub Events
API hiện lưu 25 `CreateEvent` và **không có `PushEvent`** cho các ref này; actor
dưới đây là người tạo ref theo event còn giữ lại, không được suy diễn là người
push gần nhất nếu đã có update về sau.

| Branch | Event actor | Thời điểm event |
| --- | --- | --- |
| `feat/ag-audit` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:43 |
| `feat/ag-best-practices` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:42 |
| `feat/ag-brand-assets` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:45 |
| `feat/ag-claims-register` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:42 |
| `feat/ag-codex-handoff` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:43 |
| `feat/ag-content-model` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:43 |
| `feat/ag-design-system` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:44 |
| `feat/ag-design-tokens` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:41 |
| `feat/ag-fact-check` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:45 |
| `feat/ag-homepage` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:42 |
| `feat/ag-metadata-audit-fix` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:42 |
| `feat/ag-mock-data` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:45 |
| `feat/ag-motion-audit` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:44 |
| `feat/ag-product-page` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:45 |
| `feat/ag-qa-baseline` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:45 |
| `feat/ag-quote-form` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:43 |
| `feat/ag-redirects-301` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:42 |
| `feat/ag-remaining-pages` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:43 |
| `feat/ag-studio` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:44 |
| `feat/ag-studio-guard` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:41 |
| `feat/ag-support-real-lookup` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:44 |
| `feat/ag-taste-check` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:44 |
| `feat/ag-taste-eslint-audit` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:42 |
| `feat/ag-vi-content-quality` | `nguyenvanbaongoc24-eng` | 2026-11-12 07:12:42 |
| `feat/ag-visual-richness` | `nguyenvanbaongoc24-eng` | 2026-11-12 09:00:38 |

Bảy ref remote còn lại không có Create/Push event trong retention hiện tại. API chỉ
cho thấy commit tip, **không** cho biết người push. Commit author và thời điểm tip
(không phải bằng chứng pusher) là: `ag-deploy-docs` 2026-11-12 06:13:37,
`ag-e2e-tests` 07:07:41, `ag-init` 04:22:44, `ag-misa-research` 04:32:13,
`ag-motion` 05:30:01, `ag-perf-quote` 06:57:26 và `ag-seo-sitemap` 05:31:01;
tất cả đều có commit author `nguyenvanbaongoc24-eng`.
