# Quy ước build và Preview

1. Làm commit cục bộ nhỏ, có ý nghĩa; chưa push khi `npm run verify` chưa qua.
2. Trước khi push, cập nhật nhánh từ `main` theo quy trình nhóm (rebase hoặc
   merge được chủ dự án yêu cầu), giải quyết thay đổi của chính mình rồi chạy
   lại `npm run verify`.
3. Hook `pre-push` chạy `npm run verify`: ESLint, TypeScript và deploy build
   offline. CI Ubuntu chạy đúng lệnh này để bắt lỗi phân biệt hoa/thường của
   import và asset path.
4. `npm run build` chỉ dùng snapshot đã commit dưới `data/mock/`; không gọi CMS
   hay dịch vụ ngoài. Dùng `npm run build:next` chỉ cho kiểm thử có chủ đích
   với CMS/stub ở môi trường local hoặc CI.
5. Preview chỉ được tạo cho `main`, hoặc nhánh `feat/ag-*` / `feat/codex-*` có
   pull request. `scripts/vercel-ignore.sh` bỏ qua deployment nếu chỉ thay đổi
   CMS, backend, tài liệu, nghiên cứu hoặc các path không phục vụ web.

Danh sách allowlist hiện tại cho Preview nằm trong `vercel.json`:
`main`, `feat/ag-*`, `feat/codex-*`. Chỉ thay đổi danh sách đó khi chủ dự án
đồng ý.
