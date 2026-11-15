# Vai trò Content Studio

Quyền này phải được cấu hình trong Strapi Development/Staging Admin, không được
ghi trực tiếp vào database production. Contract nội bộ tham khảo tại
`cms/config/content-studio-roles.json`; `npm --prefix cms run test:schemas`
chỉ kiểm schema, **không** tự áp quyền vào database.

## Khả năng đã xác minh — Strapi 5.61.1 Community

Strapi Community có RBAC quản trị ở gói Free. Ba role mặc định là **Author**,
**Editor** và **Super Admin**, đồng thời Administrator có thể tạo hoặc nhân bản
role tùy biến tại **Settings → Administration Panel → Roles → Add new role**.
Theo từng content type, role có thể được cấp riêng `create`, `read`, `update`,
`delete` và `publish`; điều kiện “creator” cũng có thể gắn cho quyền đã cấp.

Vì vậy, Author mặc định không phải bằng chứng rằng Creator không thể publish:
quyền thực tế phải xem ở ô `publish` trong role tại instance đang chạy. Trong
Strapi mới tạo, Author được mô tả là role tạo và quản lý nội dung của mình; không
được dựa vào mô tả đó để suy ra ma trận publish.

## Ma trận được đề xuất cho môi trường development/staging

| Vai trò | Cấu hình cần cấp | Cấu hình cần bỏ |
| --- | --- | --- |
| Admin | Toàn quyền quản trị theo nhu cầu; chỉ Super Admin quản lý role/token/content type | Không dùng production secret trái quy trình |
| Editor | `create`, `read`, `update`, `publish` cho nội dung được giao; Upload nếu cần | `delete`, quyền Role/User/API token, trừ khi có phê duyệt riêng |
| Creator (role tùy biến) | `create`, `read`, `update` với điều kiện **creator** cho bản nháp của mình; Upload create nếu cần | `publish`, `unpublish`, `delete`, Role/User/API token, Settings |

## Thiết lập và kiểm chứng bắt buộc

1. Trong Admin, tạo role **Creator** từ bản sao Author hoặc từ role rỗng; không
   dùng Author mặc định như một cam kết quyền hạn.
2. Với từng Content Studio type, chỉ bật `create`, `read`, `update`; mở phần
   Conditions của `read`/`update` và chọn điều kiện creator. Để trống
   `publish` và `delete`.
3. Tạo role **Editor** riêng: bật `publish` cho các type cần xuất bản, nhưng
   không cấp quyền Settings, role hay API token.
4. Mời một tài khoản thử nghiệm cho mỗi role. Creator tạo/sửa draft phải được;
   Creator không được thấy hoặc nhận quyền publish/delete. Editor publish được.
   Ghi lại kết quả trong ticket trước khi dùng staging.

Nếu phiên bản/giao diện instance không biểu lộ điều kiện creator như mong muốn,
thay thế an toàn là quy trình hai người: Creator dùng role Author chỉ để tạo và
sửa draft; Editor là tài khoản duy nhất có quyền publish. Không khẳng định
Author mặc định không publish cho đến khi đã kiểm matrix quyền của instance đó.

Nguồn khả năng nền tảng: [Strapi 5 RBAC](https://docs.strapi.io/cms/features/rbac).

## Lead — ma trận riêng, không phải quyền Content Studio

Lead chứa dữ liệu cá nhân nên không thừa hưởng Creator/Editor của Content Studio.
Contract tham khảo ở [`cms/config/lead-rbac.example.json`](../cms/config/lead-rbac.example.json)
và rule có test local tại `cms/src/api/lead/services/access-control.mjs`.

| Vai trò | Phạm vi Lead được phép |
| --- | --- |
| Admin | Xem và quản trị tất cả lead theo quy trình dữ liệu cá nhân đã duyệt. |
| Sales | Chỉ xem/cập nhật lead có `assignedSalesUserId` trùng ID admin của chính họ. |
| Editor, Creator | Không có quyền xem, tạo, sửa, xuất hay xóa Lead. |
| Public | Không có quyền Lead. |
| API token của Next.js | Chỉ `create` Lead; không có read/update/delete. |

Strapi Community cho phép role và condition tùy biến. CMS đăng ký condition
`lead-assigned-sales-user` khi khởi động tại [`cms/src/index.ts`](../cms/src/index.ts):
nó lọc `assignedSalesUserId === currentAdminUser.id`. Tuy nhiên schema JSON và
registration **không tự cấp quyền trong database**. Trước staging, Super Admin
phải gắn condition đó vào `read` và `update` của role Sales, rồi thử bằng ba tài
khoản giả Admin/Sales/Editor. Hiện cấu hình route mẫu vẫn dùng `assigneeKey` giả;
cần người quản lý duyệt bảng ánh xạ key này sang ID Sales thật trước khi bật
quyền Sales trên bất kỳ môi trường nào có dữ liệu thật.
