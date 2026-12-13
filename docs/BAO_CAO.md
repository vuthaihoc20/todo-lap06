# Bài thực hành CI/CD với GitHub Actions, Vercel và Firebase

**Vũ Thái Học · MSSV 24520577**

[Repo GitHub](https://github.com/vuthaihoc20/todo-lap06) · [Website production](https://todo-lap06.vercel.app)

## 1. Ứng dụng và kiểm thử

Gọn cho phép thêm, hoàn thành, xóa và lọc công việc. Tên sau khi bỏ khoảng trắng hai đầu phải dài từ 1 đến 100 ký tự. Bộ đếm luôn tính trên toàn bộ danh sách. Trình duyệt lưu các việc vào khóa `todos`.

![Đánh dấu hoàn thành sau khi tải lại trang production](images/production.png)

| Mức | Bản đầu | Bản cuối | Nội dung |
|---|---:|---:|---|
| Unit | 9 | 13 | Biên 0, 1, 100, 101 ký tự, biến đổi danh sách, lỗi lưu trữ |
| Giao diện | 3 | 4 | Thêm, báo lỗi, xóa, kiểm tra tham số Analytics bằng mock |
| E2E | 2 | 5 | Hoàn thành và lọc, tải lại, tiêu đề, debug, phục hồi dữ liệu |

Các ảnh kết quả dưới đây hiển thị đầu ra lệnh và dữ liệu GitHub API đã trích xuất. Đường dẫn thư mục máy cá nhân được rút gọn. Ảnh API cho biết trạng thái thực tế, không chụp giao diện Settings hay nút Merge.

![Kết quả npm test](images/test.png)
![Kết quả npm run test:e2e](images/e2e.png)

## 2. GitHub Actions

Trong [ci.yml](../.github/workflows/ci.yml), `on` kích hoạt workflow khi mở hoặc cập nhật PR và khi push lên main. `npm ci` cài đúng cây phụ thuộc trong package-lock.json và dừng nếu khai báo không khớp. Job e2e phụ thuộc unit-and-build qua `needs`. Bỏ dòng này thì hai job có thể chạy song song, kể cả khi unit test thất bại.

[Cả hai job trên main đã qua](https://github.com/vuthaihoc20/todo-lap06/actions/runs/49125259434).

![Workflow thành công](images/green.png)

![Trạng thái hai job từ GitHub](images/ci.png)

[PR #1](https://github.com/vuthaihoc20/todo-lap06/pull/1) cố ý tìm “Còn 2 việc” sau khi chỉ thêm một việc. [Log thất bại](https://github.com/vuthaihoc20/todo-lap06/actions/runs/49125311467/job/151115609647) chỉ đến `src/App.test.jsx:19:17`. GitHub bỏ qua e2e và trả về `mergeable_state = blocked`. PR đã đóng, không merge.

![PR thử lỗi đã đóng](images/pr.png)

![Workflow thất bại](images/failed.png)

![Trạng thái PR và log lỗi](images/red.png)

## 3. Bảo vệ nhánh và lịch sử merge

Main yêu cầu PR, 0 lượt duyệt, nhánh cập nhật với main và cả hai check thành công. Quy tắc áp dụng cho quản trị viên. Nếu vẫn merge được khi CI đỏ, cần kiểm tra phạm vi nhánh, tên check và quyền bỏ qua quy tắc.

![Cấu hình đọc từ API bảo vệ main](images/rules.png)

GitHub từ chối lần thử push trực tiếp một commit rỗng.

```text
remote: error: GH006: Protected branch update failed for refs/heads/main.
remote: - Changes must be made through a pull request.
remote: - 2 of 2 required status checks are expected.
 ! [remote rejected] HEAD -> main (protected branch hook declined)
```

Các PR đã merge sau khi CI thành công

- [#2 — Tiêu đề ứng dụng và test trình duyệt](https://github.com/vuthaihoc20/todo-lap06/pull/2)
- [#3 — Khởi tạo Crashlytics và chế độ thử lỗi](https://github.com/vuthaihoc20/todo-lap06/pull/3)
- [#4 — Phục hồi dữ liệu hỏng và test hồi quy](https://github.com/vuthaihoc20/todo-lap06/pull/4)

## 4. Triển khai Vercel

[Preview của PR #2](https://todo-lap06-git-feature-tieu-de-thaihoc.vercel.app) dùng để kiểm tra thay đổi trước khi merge và có thể yêu cầu đăng nhập Vercel. HTML của preview có tiêu đề “Gọn | Công việc của tôi”. [Production](https://todo-lap06.vercel.app) khi đó vẫn là “Công việc của tôi”.

Bản đầu triển khai bằng Vercel CLI. Với PR #2, đồng hồ bắt đầu ngay trước yêu cầu merge qua GitHub API. Cứ khoảng hai giây, chương trình tải lại HTML từ tên miền production với tham số truy vấn mới. Lần đầu quan sát được tiêu đề mới là sau **12,86 giây**, bao gồm thời gian chờ mạng và khoảng giữa hai lần kiểm tra.

## A. Lỗi dữ liệu trên trình duyệt

Bộ test ban đầu chỉ đọc dữ liệu trống hoặc do chính ứng dụng lưu. Trong một phiên Chromium riêng trên production, khi thay `todos` bằng `{hỏng` rồi tải lại, JSON.parse báo `Expected property name or '}' in JSON at position 1` và trang không còn nội dung. Lỗi chưa bắt làm gián đoạn render.

[Bản sửa #4](https://github.com/vuthaihoc20/todo-lap06/pull/4) kiểm tra cấu trúc dữ liệu và trả về danh sách rỗng nếu đọc thất bại. Khi có Firebase, ứng dụng gọi recordError với thông báo chung để tránh gửi nội dung JSON. Lỗi đã bắt cho phép người dùng tiếp tục thao tác. Test hồi quy kiểm tra cả JSON sai cú pháp và giá trị đúng cú pháp nhưng sai cấu trúc.

![Thêm việc sau khi nạp dữ liệu hỏng trên production](images/recovered.png)

Chưa có dữ liệu từ dashboard Crashlytics. Để xác nhận trên Firebase, cần so sánh issue chưa bắt của bản cũ với lỗi đã bắt của bản mới, đối chiếu trình duyệt và 7 ký tự đầu của mã commit Vercel. Nút **Gây lỗi thử** chỉ hiện với `?debug=1`. Chưa đo thời gian nhận issue hay có ảnh từ console.

## B. Analytics

Chưa có mẫu người dùng tham gia khảo sát và chưa thu thập số liệu Firebase. Test dùng mock chỉ xác minh lời gọi trong mã. Không đưa tên công việc vào tham số vì có thể chứa thông tin cá nhân.

| Sự kiện | Tham số | Số lần ghi nhận thực tế |
|---|---|---|
| add_task | title_length | Chưa đo |
| task_invalid | reason | Chưa đo |
| complete_task | Không có | Chưa đo |
| delete_task | was_done | Chưa đo |
| change_filter | filter | Chưa đo |

Chưa có ảnh DebugView hay cơ sở để rút ra ba kết luận. Sau khi cấu hình theo [README](../README.md), cần ít nhất 5 người dùng thử độc lập trong 5 phút và đọc báo cáo vào hôm sau. Ba phép phân tích dự kiến gồm

1. So sánh số sự kiện hoàn thành với số lần thêm trong cùng kỳ. Nếu tỷ số thấp, thử làm checkbox dễ nhận biết hơn. Đây là tỷ số sự kiện, một việc có thể được đánh dấu nhiều lần.
2. Đếm lượt đổi theo từng bộ lọc. Thử ưu tiên bộ lọc được chọn nhiều nhất.
3. So sánh lỗi empty với too_long. Nếu too_long phổ biến, thử hiển thị số ký tự khi nhập.
