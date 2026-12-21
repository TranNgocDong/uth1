# UTH · Two Experiences

Giao diện Next.js App Router và Tailwind CSS dựa trên màn hình [UTH – Two Experiences trong Stitch](https://stitch.google.com/projects/4434295099933453283). Bản máy tính có chín chủ đề. Bản điện thoại gộp các chủ đề theo mẫu di động. Cả hai đều dẫn đến UTH Hub ngay trên trang chủ.

## Chạy cục bộ

Dùng Node.js 24 và cài các phiên bản trong package-lock.json.

```sh
npm ci
npm run dev
```

Mở [localhost](http://localhost:3000). Để kiểm tra bản tối ưu, dừng máy chủ phát triển rồi chạy `npm run build` và `npm start`.

## Giao diện và chuyển động

- `app/ui/Intro.jsx` chứa hai mẫu giới thiệu. `app/ui/Hub.jsx`, `HubChrome.jsx`, `Compact.jsx`, `Services.jsx`, `Feeds.jsx` và `Overview.jsx` tạo cổng thông tin. Các biến thiết kế và kiểu dùng chung nằm trong `app/tokens.css` và `app/globals.css`.
- `app/ui/chapters.js` xác định điểm cuộn theo chiều cao thực của mỗi chủ đề. Máy tính có chuột dùng View Transitions để chuyển mờ giữa hai vị trí cuộn. Lenis hỗ trợ các trình duyệt khác. Trang giữ thao tác cuộn tự nhiên trên thiết bị cảm ứng và trong Hub.
- `app/ui/Motion.jsx` điều phối GSAP, ScrollTrigger, liên kết theo mục và hiệu ứng mở tròn khi vào hoặc rời Hub. Thời gian chuyển cảnh tham khảo UTH-Tour.mp4. Chế độ giảm chuyển động của hệ điều hành tắt các hiệu ứng này.
- Dùng `/#topic-05` để mở một chủ đề, `/#uth-hub` để vào Hub trên trang chủ hoặc `/hub` để mở riêng. Các trang chi tiết gồm `/tuyen-sinh`, `/don-vi`, `/tin-tuc` và `/dich-vu`.

## Nội dung

Các liên kết ảnh trong HTML Stitch yêu cầu đăng nhập Google. Ảnh thay thế được lấy từ tư liệu UTH-Hai-Trinh.html, bộ ảnh tin tức trong dự án và [ảnh phòng mô phỏng do UTH cung cấp](https://giaoduc.net.vn/nhieu-du-an-duong-sat-day-nhanh-tien-do-csgddh-chu-trong-dao-tao-nhan-luc-duong-sat-toc-do-cao-post257965.gd). Phim giới thiệu chỉ mở khi người dùng chọn xem.

`app/data.json`, `app/content.js`, `app/records.js` và `app/archive.json` chứa bản lưu tin, danh bạ, banner và liên kết của [trường](https://ut.edu.vn/). Tin tức chưa tự đồng bộ. Đối chiếu thông tin chương trình trong `app/ui/programs.json` với thông báo tuyển sinh trước khi dùng chính thức. Đăng nhập và tra cứu văn bằng mở cổng của trường. Biểu mẫu tư vấn tạo bản nháp email để người dùng tự gửi.

Bản minh họa tại [uth1.vercel.app](https://uth1.vercel.app/) tắt lập chỉ mục tìm kiếm.
