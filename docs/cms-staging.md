# Chuẩn bị Strapi Staging miễn phí — Render, Neon, Cloudinary

Tài liệu này chỉ chuẩn bị cấu hình. Không triển khai, không tạo tài khoản và
không đặt secret thay chủ dự án.

## 1. Neon PostgreSQL

1. Tạo project/database Neon mới dành riêng cho staging; không dùng database
   production hay SQLite development.
2. Lấy connection string PostgreSQL có SSL và đặt tại Render thành
   `DATABASE_URL`. Không đưa chuỗi này vào `.env.example`, Git hoặc chat.
3. Tại Render đặt `DATABASE_CLIENT=postgres`, `DATABASE_SSL=true` và
   `DATABASE_SSL_REJECT_UNAUTHORIZED=true`.

`cms/config/database.ts` đã đọc `DATABASE_URL` khi database client là
PostgreSQL. Strapi sẽ tạo schema riêng trong database Neon trống.

## 2. Cloudinary

1. Tạo Cloudinary environment riêng cho staging.
2. Trên Render đặt `UPLOAD_PROVIDER=cloudinary`, `CLOUDINARY_CLOUD_NAME`,
   `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
3. Package `@strapi/provider-upload-cloudinary` đã được pin cùng Strapi 5.61.1.
   Không commit hoặc gửi các giá trị trên.

## 3. Render Web Service

Tạo Web Service từ repository/branch staging đã được duyệt, root directory
`cms`, build command:

```text
NODE_OPTIONS=--max-old-space-size=460 npm run build
```

Start command:

```text
npm run start
```

Thêm biến bắt buộc: `HOST=0.0.0.0`, `PORT` do Render cấp, `APP_KEYS`,
`API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`,
`ENCRYPTION_KEY`, `CLIENT_URL`, `PREVIEW_SECRET`, `NEXT_REVALIDATE_URL`,
`NEXT_REVALIDATE_SECRET`. Tạo giá trị ngẫu nhiên trực tiếp trong Render.

## 4. CORS và xác nhận

Allowlist code mặc định chỉ gồm:

```text
https://nacencommmvn.vercel.app
http://localhost:3000
```

Đặt `CORS_ORIGINS` chính xác hai origin trên (phân cách bằng dấu phẩy). Không
dùng `*`. Sau deploy staging, kiểm tra unauthenticated `/api/products` trả 403,
token custom chỉ-read hoạt động và upload thử nghiệm đi Cloudinary.

## Kết quả kiểm tra local (chưa deploy)

Ngày 2026-11-13, `NODE_OPTIONS=--max-old-space-size=460 npm run build` trong
`cms/` **không qua**: Node hết heap khi build admin panel. Biên dịch TypeScript
và build context đã qua trước khi OOM. Không tự tăng giới hạn trên Render hoặc
triển khai; chủ dự án cần chấp thuận mức memory thực tế của Render trước khi tạo
service staging.
