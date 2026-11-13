# Phương án VPS cho Strapi staging

Chỉ dùng khi chủ dự án phê duyệt VPS riêng. Không dùng máy chủ, database, DNS,
secret, hay bucket của `nacencomm.vn`/production. Đây là phương án dự phòng nếu
Render không đáp ứng yêu cầu vận hành image riêng tư hoặc memory của Strapi.

## Thành phần

`docker compose` chạy ba dịch vụ tách biệt: Strapi image từ GHCR, PostgreSQL và
Caddy. Caddy cấp HTTPS tự động khi đã có hostname staging riêng; với Nginx, dùng
chứng chỉ TLS do tổ chức quản lý. Cloudinary là lựa chọn ưu tiên cho upload. Nếu
không dùng Cloudinary, phải gắn persistent volume riêng cho `/opt/strapi/public/uploads`
và đưa volume đó vào quy trình backup.

Ví dụ `compose.yaml` (biến thực đặt trong `.env` trên VPS, không commit):

```yaml
services:
  cms:
    image: ghcr.io/OWNER/nacencomm-cms:sha-REPLACE_ME
    restart: unless-stopped
    env_file: .env
    depends_on:
      postgres:
        condition: service_healthy
    expose: ["1337"]
  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_DB: ${POSTGRES_DB}
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes: ["postgres-data:/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U $$POSTGRES_USER -d $$POSTGRES_DB"]
      interval: 10s
      timeout: 5s
      retries: 5
  caddy:
    image: caddy:2-alpine
    restart: unless-stopped
    ports: ["80:80", "443:443"]
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy-data:/data
      - caddy-config:/config
volumes:
  postgres-data:
  caddy-data:
  caddy-config:
```

`Caddyfile` chỉ proxy hostname staging đến `cms:1337`; không thêm origin hoặc
hostname production. Trong `.env`, dùng PostgreSQL service nội bộ và các secret
mới, riêng cho staging. `CORS_ORIGINS` chỉ gồm frontend staging đã duyệt và
`http://localhost:3000` khi cần phát triển cục bộ.

## Sao lưu, khôi phục và cập nhật

1. Mỗi ngày chạy `pg_dump` từ container PostgreSQL sang storage/bucket đã mã hóa
   và có retention; kiểm thử khôi phục vào database **staging tạm** ít nhất mỗi
   quý. Nếu dùng local uploads, sao lưu volume cùng lúc.
2. Trước cập nhật: ghi image digest hiện tại, lấy backup thành công, và chạy
   `docker compose pull && docker compose up -d` với tag SHA mới. Không dùng
   tag mutable `latest`.
3. Kiểm `/admin`, health endpoint đã chọn, token read-only và upload thử sau
   cập nhật. Nếu lỗi, quay lại digest trước; không chạy reset/migration phá hủy.
4. Chỉ cho một người vận hành có SSH/MFA; firewall chỉ mở 80/443 và SSH quản trị
   bị giới hạn. PostgreSQL không public.
