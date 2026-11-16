# Xuất nội dung công khai từ Strapi v4 cũ — chỉ do người được ủy quyền chạy

Script này chỉ có nhiệm vụ **GET** dữ liệu công khai đã được duyệt từ Strapi v4
cũ ra một thư mục **ngoài Git**. Codex không chạy script với token thật, không
truy cập trang cũ và không ghi lên hệ thống cũ.

## Rào chắn có sẵn

- Chỉ có `GET`; mọi phương thức khác bị chặn trong mã.
- Chỉ các type trong allowlist ở `old-strapi-content-types.json` mới được gọi.
  `Customer Contact Form`, `User`, hoặc type lạ bị từ chối trước khi gọi API.
- Mỗi request dùng `pagination[pageSize]` tối đa 100, `populate=*`,
  `publicationState=preview`; script thử `locale=all`, tự thử lại không locale
  nếu instance không bật i18n.
- Có delay nhẹ, retry/backoff cho `429`/`5xx` và `progress.json` để resume.
- Nếu thấy tên field nghi dữ liệu cá nhân (email, phone, mobile, contact,
  first/last/full name), type đó bị dừng: chỉ manifest ghi **tên field**, không
  lưu JSON thô hoặc tải media của type đó.
- Ngoại lệ duy nhất đã được chủ dự án phê duyệt nằm ngay trong config:
  `approvedBusinessContactFields` ghi đầy đủ field doanh nghiệp được duyệt
  (Home Footer: liên hệ, địa chỉ, social, file chứng thư; Support Store: title,
  address, phone, rank), còn `piiFieldExceptions` là phần path nghi PII được
  phép đi qua bộ chặn. Đây không phải ngoại lệ cho tên người, form liên hệ,
  Customer Contact Form, User hay type khác. Mọi path nghi PII ngoài danh sách
  chính xác đó vẫn chặn toàn bộ type. Với i18n Strapi v4, cùng leaf field được
  duyệt có thể nằm dưới `attributes.localizations.data[*].attributes`; wrapper
  này không mở rộng quyền sang bất kỳ leaf field nào khác.
- Token không được ghi vào manifest, raw JSON, log hoặc Git. Không truyền token
  trên command line.
- Khi media nằm trên domain CDN khác, request tải media không gửi header token
  Strapi để không làm lộ credential sang bên thứ ba.

## Chuẩn bị token tạm thời

Người quản trị tự tạo token tại **Settings → API Tokens** của Strapi cũ:

1. Chọn **Custom**, đặt hạn dùng tối đa **7 ngày**.
2. Chỉ cấp `find` và `findOne` cho các type allowlist thực sự cần xuất.
3. Không cấp `create`, `update`, `delete`, `publish`, Upload, Users/Permissions
   hay quyền quản trị.
4. Sau khi xuất và kiểm inventory xong, **revoke** token ngay.

Nếu mapping 404, mở Content-Type Builder của hệ thống cũ, lấy đúng API ID số
nhiều/single, sửa riêng giá trị `apiId` tương ứng trong
`old-strapi-content-types.json`, rồi chạy lại. Không thêm type ngoài allowlist.

## Chạy trong PowerShell

Chọn thư mục mới hoàn toàn nằm ngoài repo, ví dụ `D:\Nacencomm-old-export`.
Không dùng URL `/admin`; script tự chấp nhận origin hoặc origin kết thúc `/admin`
và sẽ gọi `/api/...` read-only.

```powershell
$env:OLD_STRAPI_URL = 'https://old-strapi.example'
$env:OLD_STRAPI_TOKEN = Read-Host 'Dán token read-only 7 ngày'

node scripts/migration/export-old-strapi.mjs `
  --output 'D:\Nacencomm-old-export' `
  --config 'scripts/migration/old-strapi-content-types.json' `
  --page-size 100

Remove-Item Env:OLD_STRAPI_TOKEN -ErrorAction SilentlyContinue
Remove-Item Env:OLD_STRAPI_URL -ErrorAction SilentlyContinue
```

`manifest.json` ghi số record, mapping 404, type bị chặn PII, media tải được và
media lỗi. `raw/` chứa record Strapi chưa ánh xạ; `media/` chứa file theo SHA-256.
Chạy lại cùng thư mục sẽ resume từ `progress.json`, không tải lại page hoàn tất
hoặc media có checksum đúng.

### Chạy lại riêng News, Home Footer, Solution và Support Store

Sau khi cập nhật API ID đã xác minh, giữ nguyên `progress.json` và dùng `--only`
để script chỉ request bốn display name allowlist này. Collection dùng phân
trang; Home Footer và Solution là single type nên endpoint không nhận tham số
`pagination`.

```powershell
node scripts/migration/export-old-strapi.mjs `
  --output 'D:\old-strapi-export' `
  --config 'scripts/migration/old-strapi-content-types.json' `
  --page-size 100 `
  --only 'News,Home Footer,Solution,Support Store'

Get-Content 'D:\old-strapi-export\manifest.json' -Raw | ConvertFrom-Json |
  Select-Object -ExpandProperty types |
  Select-Object 'news-list','home-footer','solution','stores' |
  Format-List
```

Thành công khi mỗi mục có `status: complete`; kiểm tra `records`, `rawPath`,
`media` và `mediaErrors`. Nếu `excluded-pii`, chỉ xem `suspectedFields` trong
manifest và dừng; không mở rộng exception khi chưa có phê duyệt mới.

## Bước sau export

Không nhập ngay. Cung cấp **chỉ thư mục export ngoài Git** để thực hiện:

1. inventory schema và phân loại field;
2. bảng mapping cũ → Strapi mới để bạn duyệt;
3. importer dry-run idempotent bằng `sourceId`, media checksum/alt và draft
   `needsReview` trên **Strapi staging mới**.

Không commit raw JSON, media, `manifest.json` có dữ liệu thật, hoặc token.
