# Danh sách mục giá chờ xác nhận & Hướng dẫn mở khóa nhanh

Tệp dữ liệu gốc: [data/pricing.ts](file:///d:/NACENCOMM%20WEB%202026/data/pricing.ts) (nguồn: `BÁO_GIÁ_SP_CA2.xlsx`).
Tất cả các mục dưới đây **CHƯA BẬT** hiển thị giá công khai (hiện đang hiển thị `"Liên hệ"` hoặc `"Liên hệ tư vấn"` trên giao diện và bị loại khỏi JSON-LD). Sau khi chủ dự án chốt từng con số, chỉ cần sửa đúng 1 dòng theo hướng dẫn dưới đây và chạy `npx tsx --test tests/unit/pricing.test.ts`.

---

## 1. Các mục sai lệch / lỗi định dạng trong file Excel (chờ chọn phương án)

| Mục | Ô nguồn Excel | Giá trị đang chờ chủ dự án quyết định | Cách mở khóa trong `data/pricing.ts` (1 dòng) |
|---|---|---|---|
| **VID Stamp Pro (2048b)** (01 / 02 / 03 năm) | `Sheet1!A77:E83` | Xác nhận VAT **8%**: `185.760đ` / `318.720đ` / `452.480đ` → Tổng gồm VAT: `2.507.760đ` / `4.302.720đ` / `6.108.480đ` (tiêu đề mục 3.2 tách khỏi HSM SE12 LAN). | Đổi `export const VID_STAMP_PRO_CONFIRMED = false;` → **`true`** (đã nối sẵn vào UI và JSON-LD). |
| **CA2-SP: `SP-500`** (500 HĐ) | `Sheet1!A93:E93` | Chọn **`1.100.000đ`** (`500 × 2.200đ`, khớp công thức) **hay** **`1.110.000đ`** (số ghi tại ô `E93`, lệch `10.000đ`). | Tại `id: "sp-500"`, cập nhật `totalPrice` theo số đã chốt và đổi `needsConfirmation: true` → **`false`**. |
| **HĐ MTT: `CA2eI-MTT 50.000`** (50.000 tờ) | `Sheet1!A133:F133` | Chọn đơn giá **`50đ/tờ`** (`packageAmount: 2.500.000đ`, tổng `3.000.000đ`) **hay** đơn giá **`60đ/tờ`** (`packageAmount: 3.000.000đ`, tổng `3.500.000đ` như ô `E133:F133`). | Tại `id: "mtt-50000"`, cập nhật `unitPrice` / `packageAmount` / `totalPayment` khớp phương án chọn và đổi `needsConfirmation: true` → **`false`**. |
| **CA2-IVM: `IVM-10.000`** (10.000 HĐ/năm) | `Sheet1!A145:E145` | Chọn **`1.999.000đ`** (số ghi tại ô `E145`, lệch `1.000đ`) **hay** **`2.000.000đ`** (`10.000 × 200đ`, khớp phép nhân). | Tại `id: "ivm-10000"`, cập nhật `packageAmount` & `totalPayment` theo số đã chốt và đổi `needsConfirmation: true` → **`false`**. |

---

## 2. Các gói vượt ngưỡng (mặc định giữ `"Liên hệ tư vấn"`)

| Mục | Ô nguồn Excel | Ghi chú |
|---|---|---|
| **CA2-SP: `SP-MAX`** | `Sheet1!A97:E97` | `≥ 10.000 HĐ`, đơn giá vượt `1.500đ/HĐ` — tính theo số lượng thực tế → giữ `"Liên hệ tư vấn"`. |
| **CA2-eInvoice: `CA2-eIExtra`** | `Sheet1!A126:F126` | `> 10.000 tờ`, đơn giá vượt `300đ/tờ` — tính theo số lượng vượt → giữ `"Liên hệ tư vấn"`. |
| **HĐ MTT: `CA2eI-MTT Extra`** | `Sheet1!A134:F134` | `> 50.000 tờ`, đơn giá vượt `50đ/tờ` — tính theo số lượng vượt → giữ `"Liên hệ tư vấn"`. |

---

## 3. Xác nhận chính sách thuế VAT bổ sung

- **Mục 3.1 (`HSM SE12 LAN`, `Sheet1!A73:E76`):** File Excel áp dụng **VAT 10%** (`12.400.000đ → VAT 1.240.000đ → 13.640.000đ`), khác mức 8% của USB Token/Remote Signing. Đề nghị xác nhận giữ nguyên **10%** (thuê thiết bị phần cứng).
- **Mục V (`EFY`, `Sheet1!A99:C116`) & Mục VIII (`E-BH Basic`, `Sheet1!A148:D150`):** File Excel không có cột VAT. Giao diện đang ghi trung tính `"Giá niêm yết (liên hệ xác nhận VAT nếu áp dụng)"`. Đề nghị xác nhận thuộc diện không chịu VAT hay áp dụng 8%/10%.
