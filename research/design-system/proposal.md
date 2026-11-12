# Đề xuất design system — Nacencomm (bước 4)

Nguồn: skill **ui-ux-pro-max** (`uipro init --ai antigravity` → `.agent/skills/ui-ux-pro-max/`), chạy:

```bash
python .agent/skills/ui-ux-pro-max/scripts/search.py "Cybersecurity Platform" --design-system -p "Nacencomm" -f markdown
python .agent/skills/ui-ux-pro-max/scripts/search.py "B2B Service"            --design-system -p "Nacencomm" -f markdown
python .agent/skills/ui-ux-pro-max/scripts/search.py "vietnamese" --domain typography
```

Đầu ra thô: [`cybersecurity-platform.md`](./cybersecurity-platform.md), [`b2b-service.md`](./b2b-service.md), [`typography-vietnamese.txt`](./typography-vietnamese.txt). Kiểm tra tương phản: [`contrast.mjs`](./contrast.mjs) (`node research/design-system/contrast.mjs` → tất cả PASS).

---

## 1. Đối chiếu đầu ra & quyết định

| Hạng mục | Cybersecurity Platform | B2B Service | **Chọn cho Nacencomm** | Lý do |
|---|---|---|---|---|
| Pattern | App Store Landing / Enterprise Gateway | Feature-Rich Showcase + Trust | **Trust-first B2B**: hero 1 thông điệp → dải giấy phép → giải pháp theo nhu cầu → so sánh → quy trình → số liệu → kiến thức → CTA | Khớp audit + mẫu MISA (P1–P9) |
| Style | Cyberpunk UI (dark, neon, glitch) | **Trust & Authority** (badge, chứng nhận, số liệu) | **Trust & Authority**, mượn từ Cybersecurity chỉ *chi tiết*: lưới mờ, đường quét, nhãn mono kỹ thuật | Cyberpunk: tương phản/khả năng tiếp cận "Limited", không hợp khách hàng doanh nghiệp/kế toán |
| Màu | #00FF41 / #000 / #FF3333 | #0F172A / #334155 / CTA #0369A1 | **Primary #0055E6** (theo yêu cầu & logo) + ink navy + nền xám-xanh rất nhạt | Thương hiệu; AA đã kiểm |
| Heading | Share Tech Mono (❌ không có `vietnamese`) | **Plus Jakarta Sans** (✅ `vietnamese`) | **Plus Jakarta Sans** 600–800 | Hình học, gần wordmark logo |
| Body | Fira Code (❌ không có `vietnamese`) | Plus Jakarta Sans | **Be Vietnam Pro** 400–600 | Thiết kế riêng cho dấu tiếng Việt, dễ đọc đoạn dài |
| Mono (nhãn kỹ thuật) | Fira Code ❌ | — | **JetBrains Mono** (✅ `vietnamese`) | Số serial chứng thư, mã hash, nhãn "SHA-256" |
| Anti-pattern | Light mode (bỏ qua) | Playful, giấu chứng nhận, gradient tím/hồng AI | Không neon, không gradient tím, không chữ trong ảnh, không carousel hero | |

## 2. Bảng màu đề xuất (đã kiểm WCAG AA)

| Token | Hex | Dùng cho | Tương phản |
|---|---|---|---|
| `primary` | `#0055E6` | nút chính, link, nhấn | trắng trên nền này 6.10:1 ✅ · chữ trên trắng 6.10:1 ✅ |
| `primary-hover` | `#0046BF` | hover/active | trắng 7.99:1 ✅ |
| `primary-700` | `#003A9E` | chữ trên nền tint | trên `#EEF4FF` 9.06:1 ✅ |
| `primary-50` | `#EEF4FF` | nền tint, badge | primary trên nó 5.53:1 ✅ |
| `primary-300` | `#7FA8FF` | nhấn trên nền tối | trên navy 7.23:1 ✅ |
| `ink` (foreground) | `#0B1A33` | chữ chính | trên trắng 17.36:1 ✅ |
| `muted-foreground` | `#4A5877` | chữ phụ | trên trắng 7.11:1, trên surface 6.68:1 ✅ |
| `surface` | `#F5F8FC` | nền section xen kẽ | — |
| `navy` | `#0A1B3D` | section tối (CTA cuối, footer) | trắng 16.98:1 ✅ |
| `navy-muted` | `#B4C3DE` | chữ phụ trên navy | 9.54:1 ✅ |
| `accent` (cyan) | `#5CE1E6` | điểm nhấn "đã xác thực" **chỉ trên nền tối** | trên navy 10.81:1 ✅ |
| `success` | `#0B7A4B` | trạng thái hợp lệ | 5.39:1 ✅ |
| `warning` fg/bg | `#8A4B00` / `#FFF4E0` | cảnh báo | 6.24:1 ✅ |
| `destructive` | `#C8102E` | lỗi | 5.88:1 ✅ |
| `border` | `#DCE3EE` | viền trang trí (không yêu cầu 3:1) | — |
| `input` | `#76849C` | viền ô nhập (UI) | 3.78:1 ✅ |
| `ring` | `#0055E6` | focus | 6.10:1 ✅ |

## 3. Thang chữ đề xuất (desktop / mobile)

| Token | Font | Cỡ / line-height | Weight |
|---|---|---|---|
| display (h1 hero) | Plus Jakarta Sans | 56/64 → 36/44 | 800 |
| h2 | Plus Jakarta Sans | 40/48 → 28/36 | 700 |
| h3 | Plus Jakarta Sans | 24/32 → 20/28 | 700 |
| h4 | Plus Jakarta Sans | 20/28 → 18/26 | 600 |
| lead | Be Vietnam Pro | 20/32 → 18/28 | 400 |
| body | Be Vietnam Pro | 16/26 | 400 |
| small | Be Vietnam Pro | 14/22 | 400–500 |
| overline / mono | JetBrains Mono | 12/16, tracking 0.08em, uppercase | 500 |

Line-height thân bài ≥ 1.6 để dấu tiếng Việt (ẩ, ỗ, ự…) không chạm dòng trên.

## 4. Khác
- Bo góc: 8px (input/nút), 12px (thẻ), 20px (khối lớn). Bóng: rất nhẹ, viền là chính.
- Container 1200px (`max-w-6xl`+), padding 24px mobile / 32px tablet.
- Icon: Lucide, nét 1.75, 24px. Không emoji.
- Chuyển động 150–250ms, tôn trọng `prefers-reduced-motion`. Không carousel hero.

---

## 5. Ba hướng hero — CHỜ CHỦ DỰ ÁN CHỌN

Chung cho cả 3: **một thông điệp** bằng chữ HTML (1 `h1`), 2 CTA — chính "Đăng ký chữ ký số", phụ "Nhận tư vấn" — và dòng tin cậy ngắn ngay dưới CTA. Không carousel, không chữ trong ảnh, minh họa dựng bằng HTML/SVG (nhẹ, LCP tốt).

### Hướng A — "Tài liệu đã ký" (sáng, chia 2 cột)
```
┌──────────────────────────────────────────────────────────────┐
│ [overline mono: CA CÔNG CỘNG ĐƯỢC CẤP PHÉP]                  │
│ H1: Ký số hợp pháp, an toàn          ┌──────────────────────┐ │
│     cho mọi giao dịch doanh nghiệp   │ [PDF] Hợp đồng.pdf    │ │
│ Lead 1–2 dòng                        │ ✓ Chữ ký hợp lệ      │ │
│ [Đăng ký chữ ký số] [Nhận tư vấn]    │ Chứng thư: Nacencomm │ │
│ ✓ Giấy phép CA · ISO 27001 · 24/7    │ Thời điểm ký (TSA)   │ │
│                                      └──────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```
- Nền trắng → `surface`, lưới chấm mờ. Bên phải là **thẻ "tài liệu đã ký" dựng bằng HTML** (trạng thái hợp lệ, serial chứng thư dạng mono, dấu thời gian).
- Ưu: rõ sản phẩm ngay, thân thiện kế toán/SME, LCP rất nhẹ, gần cách MISA làm (mockup sản phẩm) mà không sao chép.
- Nhược: ít "chất bảo mật" hơn hướng B.
- Mobile: chữ → CTA (xếp dọc full-width) → thẻ tài liệu thu nhỏ.

### Hướng B — "Lá chắn xanh đêm" (tối, căn giữa)
```
┌──────────────────────── nền navy #0A1B3D ─────────────────────┐
│              [overline mono: BẢO MẬT · CHỮ KÝ SỐ · HĐĐT]      │
│        H1: Nền tảng tin cậy số cho doanh nghiệp Việt          │
│                    Lead 1–2 dòng (navy-muted)                 │
│             [Đăng ký chữ ký số]  [Nhận tư vấn]                │
│   ── Ký số từ xa ── USB Token ── HSM ── Hóa đơn điện tử ──    │
│        (đường quét/lưới SVG mờ, điểm nhấn cyan "verified")    │
└───────────────────────────────────────────────────────────────┘
```
- Nền navy, lưới SVG + vệt sáng xanh `primary`, nhấn `accent` cyan. Dưới CTA là hàng "lối vào" 4 sản phẩm.
- Ưu: cảm giác an ninh mạng mạnh, khác biệt với đối thủ nền sáng; tương phản rất cao.
- Nhược: nặng cảm xúc, dễ "lạnh" với hộ kinh doanh; nền tối toàn màn đầu tiên cần cẩn thận với thương hiệu sáng hiện tại.
- Mobile: căn giữa, CTA dọc, hàng sản phẩm thành chip cuộn ngang.

### Hướng C — "Bạn cần gì?" (sáng tint, chọn lối vào)
```
┌──────────────────────── nền primary-50 ───────────────────────┐
│ H1: Một đối tác cho chữ ký số,     ┌────────┐ ┌────────┐      │
│     hóa đơn và bảo mật             │ Ký số  │ │Hóa đơn │      │
│ Lead                               │  →     │ │  →     │      │
│ [Đăng ký chữ ký số] [Nhận tư vấn]  └────────┘ └────────┘      │
│ ✓ Giấy phép CA · ISO 27001         ┌────────┐ ┌────────┐      │
│                                    │Bảo mật │ │Doanh   │      │
│                                    │  →     │ │nghiệp  │      │
│                                    └────────┘ └────────┘      │
└───────────────────────────────────────────────────────────────┘
```
- Mẫu "Enterprise Gateway / path selection" của ui-ux-pro-max: bên phải 4 thẻ lối vào theo nhu cầu.
- Ưu: định tuyến tốt cho danh mục 10 sản phẩm; giảm tải menu.
- Nhược: 4 thẻ cạnh tranh sự chú ý với thông điệp chính và trùng với section "4 nhóm giải pháp" ngay dưới.
- Mobile: thẻ thành lưới 2×2 dưới CTA (hero dài hơn).

**Khuyến nghị:** **A**, có thể mượn từ B dải navy cho CTA cuối trang/footer để vẫn có chất bảo mật.
