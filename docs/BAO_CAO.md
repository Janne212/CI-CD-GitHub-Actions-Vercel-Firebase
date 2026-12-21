# Báo cáo: CI/CD với GitHub Actions, Vercel và giám sát ứng dụng

## Thông tin

| | |
|---|---|
| Họ và tên | Phan Thị Thùy Trang |
| MSSV | 24521820 |
| Lớp | IE104.R11 |
| Repo GitHub | https://github.com/Janne212/todo-assignment-6 |
| Website production | https://todo-assignment-ruddy.vercel.app |

## Phần 1: Website đơn giản kèm test

Mã nguồn nằm trong thư mục [`todo-app/`](../todo-app).

| Mức | File | Số test |
|---|---|---|
| Unit | `src/lib/todo.test.js` | 8 |
| Giao diện | `src/App.test.jsx` | 4 |
| E2E | `e2e/todo.spec.js` | 3 |
| **Tổng** | | **15** |

`npm test` chạy 12 test unit và giao diện, `npm run test:e2e` chạy 3 test E2E.

> **Chưa có:** ảnh chạy `npm test` và `npm run test:e2e`.

## Phần 2: GitHub Actions chạy test tự động

Workflow chạy xanh cả hai job `unit-and-build` và `e2e`:

![Workflow CI chạy xanh cả unit-and-build và e2e](images/image.png)

Trên nhánh `thu-loi`, test đếm việc được cố ý sửa từ "Còn 1 việc" thành "Còn 2 việc". [Pull request #1](https://github.com/Janne212/todo-assignment-6/pull/1) bị CI báo đỏ ở `unit-and-build`, còn `e2e` bị bỏ qua vì chỉ chạy khi job trước đạt. Pull request này đã đóng, không merge.

![Pull request #1 bị CI báo đỏ do test sai](images/image-1.png)

Dòng test sai là `src/App.test.jsx` dòng 14.

> **Chưa có:** ảnh log chỉ ra dòng test sai.

## Phần 3: Pull request, bảo vệ nhánh main và merge

Nhánh `main` bắt buộc thay đổi phải qua pull request, nhánh phải cập nhật với `main`, và hai job `unit-and-build`, `e2e` phải xanh thì mới merge được.

> **Chưa có:** ảnh cấu hình bảo vệ nhánh.

> **Chưa có:** thông báo GitHub trả về khi push thẳng lên `main`.

Khi CI xanh, nút merge được mở:

![Pull request F3 có CI xanh, nút merge được mở](images/image-2.png)

Khi có test đỏ, nút merge bị khóa. Commit đầu của pull request #4 cố ý để sai một kỳ vọng để kiểm tra điều này; commit sau đã sửa lại:

![Pull request #4 có test đỏ, nút merge bị khóa](images/image-3.png)

Các pull request đã merge:

| Pull request | Nội dung |
|---|---|
| [#2](https://github.com/Janne212/todo-assignment-6/pull/2) | F3: Xóa công việc |
| [#3](https://github.com/Janne212/todo-assignment-6/pull/3) | F4: Lọc công việc |
| [#4](https://github.com/Janne212/todo-assignment-6/pull/4) | F6: Test lưu trữ |
| [#5](https://github.com/Janne212/todo-assignment-6/pull/5) | Đổi tiêu đề trang (thực nghiệm Phần 4) |

## Phần 4: Deploy lên Vercel

- **Bản production:** https://todo-assignment-ruddy.vercel.app
- **Bản preview** của pull request #5: https://todo-assignment-ifobbuyd1-trang-9e31.vercel.app

**Thời gian từ lúc merge đến lúc production cập nhật: khoảng 11 giây.** Số này tính từ mốc merge và trạng thái deploy do GitHub ghi lại cho pull request #5, ngày 21/12/2026:

| Mốc | Giờ | Sau khi merge |
|---|---|---|
| Merge pull request | 16:52:43 | 0 giây |
| Vercel bắt đầu deploy | 16:52:46 | 3 giây |
| Vercel báo deploy production xong | 16:52:54 | 11 giây |

Sau đó trang production đã đổi tiêu đề từ "Todo" thành "Công việc của tôi".

## Mở rộng A: Theo dõi lỗi bằng Firebase Crashlytics

> **Chưa thực hiện.**

## Mở rộng B: Quan sát hành vi người dùng bằng Firebase Analytics

> **Chưa thực hiện.**
