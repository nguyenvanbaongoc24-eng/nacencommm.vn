# Redirect inventory — fallback chờ xác nhận owner

Nguồn sitemap công khai chưa truy cập được trong bước chuẩn bị 15/11/2026; bảng
này sao chép fallback từ `docs/deploy.md`. “Đã test local” chỉ xác nhận mapping
trong build mới, **không** xác nhận URL từng tồn tại hay có backlink.

| URL cũ | URL mới | Trạng thái xác nhận |
| --- | --- | --- |
| `/news` | `/news-list` | Chờ owner/backlink inventory |
| `/product` | `/product/chu-ky-so-tu-xa` | Chờ owner/backlink inventory |
| `/tin-tuc` | `/news-list` | Chờ owner/backlink inventory |
| `/san-pham/chu-ky-so-tu-xa` | `/product/chu-ky-so-tu-xa` | Đã test local; chờ owner |
| `/san-pham/chu-ky-so-hsm-1` | `/product/chu-ky-so-tu-xa` | Đã test local; chờ owner |
| `/san-pham/ca2-co-van` | `/product/chu-ky-so-tu-xa` | Đã test local; chờ owner |
| `/san-pham/phan-mem-ke-toan` | `/product/hoa-don-dien-tu` | Đã test local; chờ owner |
| `/san-pham/dich-vu-dau-thoi-gian` | `/product/chu-ky-so-tu-xa` | Đã test local; chờ owner |
| `/san-pham/chu-ky-so-cho-website` | `/product/chu-ky-so-tu-xa` | Đã test local; chờ owner |
| `/giai-phap/doanh-nghiep-sme` | `/solution/doanh-nghiep-sme` | Đã test local; chờ owner |
| `/gioi-thieu` | `/introduce` | Đã test local; chờ owner |
| `/ho-tro` | `/support` | Đã test local; chờ owner |
| `/bao-gia`, `/lien-he` | `/quote` | Đã test local; chờ owner |
| `/dai-ly` | `/partner` | Đã test local; chờ owner |
| `/chinh-sach` | `/policy` | Đã test local; chờ owner |
| `/product/chu-ky-so-hsm-1`, `/product/ca2-co-van`, `/product/chu-ky-so-ca2` | `/product/chu-ky-so-tu-xa` | Đã test local; chờ owner |
| `/product/phan-mem-ke-toan` | `/product/hoa-don-dien-tu` | Đã test local; chờ owner |
| `/product/dich-vu-dau-thoi-gian`, `/product/chu-ky-so-cho-website` | `/product/chu-ky-so-tu-xa` | Đã test local; chờ owner |
| `/risk-of-information` | `/` | Đã test local; chờ owner |
