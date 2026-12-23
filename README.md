# UTH · Two Experiences

Giao diện Next.js App Router và Tailwind CSS dựa trên màn hình [UTH – Two Experiences trong Stitch](https://stitch.google.com/projects/4434295099933453283). Bản máy tính có chín chủ đề. Bản điện thoại gộp các chủ đề theo mẫu di động. Cả hai dùng menu đặt trên ảnh và dẫn đến trang UTH Hub riêng.

## Chạy cục bộ

Dùng Node.js 24 và cài các phiên bản trong package-lock.json.

```sh
npm ci
npm run dev
```

Mở [localhost](http://localhost:3000). Để kiểm tra bản tối ưu, dừng máy chủ phát triển rồi chạy `npm run build` và `npm start`.

## Giao diện và chuyển động

- `app/ui/Intro.jsx` chứa hai mẫu giới thiệu. `app/ui/Hub.jsx`, `HubChrome.jsx`, `Services.jsx`, `Feeds.jsx` và `Overview.jsx` tạo cổng thông tin. Các biến thiết kế và kiểu dùng chung nằm trong `app/tokens.css` và `app/globals.css`.
- `app/ui/chapters.js` và `app/story.css` đặt các chủ đề vào một khung ảnh toàn màn hình. Vị trí cuộn điều khiển chuyển động ảnh. Mỗi lần đổi chủ đề, GSAP hoàn tất chuyển cảnh để chữ không bị chồng khi dừng cuộn. Các mục trong menu và liên kết chia sẻ cùng dùng vị trí cuộn tương ứng. Khi bật giảm chuyển động, màn hình quá thấp hoặc thiết bị tắt JavaScript, các mục được trình bày theo thứ tự đọc.
- `app/ui/Motion.jsx` điều phối GSAP, ScrollTrigger, liên kết theo mục và các liên kết cũ. `app/ui/Curtain.jsx` giữ hiệu ứng mở tròn khi chuyển giữa hai trang. Thời gian chuyển cảnh tham khảo UTH-Tour.mp4. Chế độ giảm chuyển động của hệ điều hành tắt các hiệu ứng này.
- Trang giới thiệu nằm ở `/`, còn trang dịch vụ nằm ở `/hub`. Dùng `/#topic-05` để mở một chủ đề. Liên kết cũ `/#uth-hub` sẽ chuyển đến `/hub`. Các trang chi tiết gồm `/tuyen-sinh`, `/don-vi`, `/tin-tuc` và `/dich-vu`.

## Nội dung

Các liên kết ảnh trong HTML Stitch yêu cầu đăng nhập Google. Ảnh thay thế được lấy từ tư liệu UTH-Hai-Trinh.html, bộ ảnh tin tức trong dự án và [ảnh phòng mô phỏng do UTH cung cấp](https://giaoduc.net.vn/nhieu-du-an-duong-sat-day-nhanh-tien-do-csgddh-chu-trong-dao-tao-nhan-luc-duong-sat-toc-do-cao-post257965.gd). Phim giới thiệu chỉ mở khi người dùng chọn xem.

`app/data.json`, `app/content.js`, `app/records.js` và `app/archive.json` chứa bản lưu tin, danh bạ, banner và liên kết của [trường](https://ut.edu.vn/). Tin tức chưa tự đồng bộ. Đối chiếu thông tin chương trình trong `app/ui/programs.json` với thông báo tuyển sinh trước khi dùng chính thức. Đăng nhập và tra cứu văn bằng mở cổng của trường. Biểu mẫu tư vấn tạo bản nháp email để người dùng tự gửi.

Bản minh họa tại [uth1.vercel.app](https://uth1.vercel.app/) tắt lập chỉ mục tìm kiếm.
