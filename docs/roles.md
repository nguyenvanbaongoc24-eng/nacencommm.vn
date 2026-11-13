# Vai trò Content Studio

Quyền này phải được cấu hình trong Strapi Development/Staging Admin, không được
ghi trực tiếp vào database production. Contract có thể kiểm bằng
`cms/config/content-studio-roles.json` và `npm --prefix cms run test:schemas`.

| Vai trò | Được phép | Không được phép |
| --- | --- | --- |
| Admin | Tạo, sửa, publish, xóa, cấu hình role/token/content type | Không dùng production secret trái quy trình |
| Editor | Tạo, sửa, publish nội dung đã được duyệt | Xóa hoặc cấu hình hệ thống/role/token |
| Creator | Tạo và sửa **draft của chính mình** | Publish, unpublish, xóa, cấp quyền, tạo token |

Trong Admin: **Settings → Administration Panel → Roles → Create new role**,
tạo Editor và Creator rồi cấp đúng matrix trên cho Content Manager. Với Creator,
chỉ bật collection/single type actions tương ứng cho draft; xác nhận nút Publish
và Delete không xuất hiện bằng tài khoản Creator thử nghiệm. Không dùng Review
Workflows trả phí để giả lập giới hạn này.
