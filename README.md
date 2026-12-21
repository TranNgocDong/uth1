# Trang chủ UTH

Website Next.js App Router và Tailwind CSS. Bản này dùng video do người dùng cung cấp, UTH-Tour.mp4, làm mẫu cho phần giới thiệu và cổng thông tin. Các trang chức năng kế thừa bản Stitch trước đó.

## Chạy cục bộ

Dự án đã được thử với Node.js 24. Cài thư viện và khởi động trong thư mục dự án.

```sh
npm ci
npm run dev
```

Mở http://localhost:3000. Để thử bản tối ưu, dừng máy chủ dev, chạy `npm run build` và `npm start`. Không cần biến môi trường.

## Điều hướng

- `/` có chín cảnh. Cuộn, vuốt, dùng phím mũi tên, Home, End hoặc chọn vạch tiến trình. Nút tam giác chạy lần lượt đến cảnh cuối. Bấm “Bắt đầu” hoặc “UTH Hub” để vào cổng thông tin. Liên kết `/#topic-05` mở thẳng cảnh số 5.
- `/hub` có tìm kiếm, dịch vụ, bảng tin, liên kết và thông tin liên hệ. Menu ở góc phải cho phép đổi màu, mở phim, đi tới trang tiếng Anh và các nhóm điều hướng của UTH.
- `/tuyen-sinh`, `/don-vi`, `/tin-tuc` và `/dich-vu` giữ các chức năng chi tiết. Cổng sinh viên và tra cứu văn bằng mở hệ thống bên ngoài. Tư vấn dùng mailto, cần ứng dụng email và thao tác gửi của người dùng. Trang không lưu hồ sơ hay mật khẩu.

## Mã nguồn

- `app/ui/Tour.jsx` chứa trình tự cảnh, thời lượng, trạng thái phát, điều khiển và GSAP. Video nền chỉ phát ở cảnh hiện tại, tạm dừng khi ẩn tab hoặc mở hộp thoại. Khi giảm chuyển động, trang dùng ảnh tĩnh.
- `app/ui/TourHeader.jsx`, `app/ui/PortalSearch.jsx`, `app/ui/TourPortal.jsx` và `app/hub/page.jsx` tạo phần đầu trang và cổng thông tin. `app/ui/Motion.jsx` xử lý hiệu ứng chuyển trang, cuộn trong Hub và trang chức năng. `app/motion.js` xử lý danh sách và banner.
- `app/tour.css` và `app/tour-portal.css` định dạng giao diện theo video. `app/tokens.css`, `app/globals.css`, `app/media.css` chứa các kiểu dùng chung và trang con.
- `app/data.json` chứa 7 banner và danh sách liên kết lấy từ https://ut.edu.vn/. Giữ thứ tự liên kết vì menu và nhóm tiện ích dùng vị trí trong danh sách. `app/content.js` chứa menu, dịch vụ, đối tác và địa chỉ. `app/records.js` tập hợp dữ liệu và chỉ mục tìm kiếm. `app/archive.json` bổ sung tin, thông báo theo dạng [tiêu đề, URL]. Tin hiện là bản tĩnh.
- `app/ui/programs.json` lấy nội dung từ mẫu. Đối chiếu lại mã ngành, tổ hợp, thời lượng, số liệu và liên kết trước khi công bố. Mục Tin nội bộ dùng liên kết Webmail của bản cũ.

## Đối chiếu tư liệu

| Cảnh | Tư liệu sử dụng |
| --- | --- |
| 1, 2, 6, 7 | Trích bốn đoạn nền từ UTH-Tour.mp4 vào public/tour cùng ảnh dự phòng. Vùng chữ, nút và con trỏ của bản ghi được xử lý để đặt giao diện tương tác. |
| 3, 4 | Ảnh lịch sử, mô phỏng lái tàu có sẵn trong UTH-Hai-Trinh.html, trùng nội dung và bố cục video. |
| 5 | [Ảnh UTH đăng trên Giáo dục Việt Nam](https://giaoduc.net.vn/nhieu-du-an-duong-sat-day-nhanh-tien-do-csgddh-chu-trong-dao-tao-nhan-luc-duong-sat-toc-do-cao-post257965.gd) trùng khung phòng mô phỏng. |
| 8, 9 | Trích khung giảng đường và nhóm áo vàng trong UTH-Tour.mp4. |
| Cổng thông tin | Ảnh giảng đường từ UTH-Hai-Trinh.html, góc chụp khác khung video. Tin và logo từ dữ liệu dự án. Phim mở theo yêu cầu là UTH-Hai-Trinh.mp4. |

Đối chiếu nội dung với [lịch sử trường](https://ut.edu.vn/articles/lich-su-hinh-thanh-8.html), [cơ sở vật chất](https://ut.edu.vn/articles/co-so-vat-chat-17.html), [các chương trình hợp tác của IEC](https://iec.ut.edu.vn/vi/cac-chuong-trinh-thuc-hien/) và [trang chủ UTH](https://ut.edu.vn/). Nguồn nội dung không xác nhận danh tính từng người hay địa điểm quay trong clip. Các cảnh có dấu IEC được giữ theo video, không dùng để khẳng định đó là khuôn viên tại TP.HCM.

Bản demo tắt lập chỉ mục. Kiểm tra quyền sử dụng hình ảnh, phim và logo với chủ sở hữu trước khi công bố. Thay các trích đoạn bằng bản phim nền gốc khi có để cải thiện độ nét và tránh vết mờ từ bản quay màn hình.

