# Gọn · Quản lý công việc

[Website](https://todo-lap06.vercel.app) · [Báo cáo](docs/BAO_CAO.md) · [GitHub Actions](https://github.com/vuthaihoc20/todo-lap06/actions)

Ứng dụng React + Vite lưu danh sách trên trình duyệt theo khóa `todos`. Dữ liệu riêng cho từng trình duyệt và tên miền.

## Chạy trên máy với Node.js 24

```sh
npm ci
npx playwright install chromium
npm run dev
```

Dùng `npm test` cho Vitest, `npm run build` để tạo thư mục dist và `npm run test:e2e` để chạy Playwright. Dừng preview ở cổng 4173 trước khi kiểm thử để tránh dùng bản cũ.

## Firebase tùy chọn

1. Tạo Web app trong Firebase, bật Google Analytics và thiết lập Crashlytics Web trên dự án có hỗ trợ. Kiểm tra điều kiện thanh toán với người quản lý dự án trước khi bật.
2. Chép các **tên biến** từ [.env.example](.env.example) vào .env.local, giữ nguyên các biến khác nếu có. Điền cấu hình SDK Web tương ứng. Chỉ dùng cấu hình client, tuyệt đối không dùng khóa tài khoản dịch vụ.
3. Thêm cùng các biến trên Vercel cho Preview và Production rồi deploy lại. Khi thiếu cấu hình, chức năng Todo vẫn hoạt động.
4. Mở đường dẫn có `?debug=1`, bấm **Gây lỗi thử** và kiểm tra Issues theo mã commit. Dùng hồ sơ thử riêng khi sửa khóa todos thành `{hỏng` vì dữ liệu cũ có thể mất. Bản trước sửa nằm ở commit bfeefae. Dùng bản preview riêng nếu cần tái hiện.
5. Bật Google Analytics Debugger, kiểm tra năm sự kiện trong DebugView. Khai báo filter, reason và was_done trong Custom definitions. Sau khi có người thử, ghi nhận số liệu theo cùng khoảng thời gian.

## Demo CI/CD

Tạo nhánh mới từ main đã cập nhật, sửa một chi tiết giao diện kèm test, commit rồi push nhánh. Mở PR và so sánh Preview với Production. Kiểm tra cả hai job trước khi merge. Xác nhận Vercel cập nhật và xóa nhánh đã merge.
