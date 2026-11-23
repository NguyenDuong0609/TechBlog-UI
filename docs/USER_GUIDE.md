# Hướng dẫn sử dụng website

## Hai khu vực của website

Portfolio và Technical Blog hiện là hai khu vực trong cùng một ứng dụng:

- **Portfolio:** trang chủ tại `/`.
- **Technical Blog:** bắt đầu tại `/blog`.

Khi chạy dự án local, thay đường dẫn tương đối bên dưới bằng `http://localhost:3000`. Khi dùng bản triển khai, thay bằng tên miền của website.

## Portfolio

### Trang chủ — `/`

Trang chủ là một trang dài gồm phần giới thiệu, thông tin cá nhân, dịch vụ, dự án, nhận xét và liên hệ. Dùng thanh điều hướng để chuyển đến các mục; trong phần **About**, chọn các tab **Personal Info**, **Qualifications** hoặc **Skills** để đổi nội dung.

Khu vực dự án có thể điều khiển bằng các nút chuyển trang của carousel. Chọn **View All Projects** để mở danh sách dự án đầy đủ.

### Dự án — `/projects`

- Chọn **All Projects**, **Backend**, **Full Stack** hoặc **DevOps & Infra** để lọc danh sách.
- Chọn **Case Study** trên một dự án để xem thông tin kiến trúc và chỉ số minh họa. Đóng cửa sổ bằng nút đóng hoặc phím `Esc`.
- Các liên kết ngoài, chẳng hạn GitHub, rời khỏi website hiện tại.

### Liên hệ — `/contact`

Trang này hiển thị các kênh email và điện thoại, cùng biểu mẫu gồm tên, email, mục đích liên hệ và nội dung tin nhắn. **Hiện tại biểu mẫu chỉ hiển thị trạng thái gửi thành công giả lập; dữ liệu không được gửi đi hoặc lưu lại.** Để liên hệ thật, hãy dùng liên kết email hoặc điện thoại trực tiếp trên trang.

### Giao diện

Nút biểu tượng mặt trời/mặt trăng trên thanh điều hướng chuyển giữa giao diện sáng và tối. Menu điều hướng cũng hỗ trợ trên màn hình nhỏ.

## Technical Blog

### Danh sách bài viết — `/blog`

Trang này hiển thị bài viết và có các lựa chọn sắp xếp:

- **Mới nhất:** theo ngày xuất bản.
- **Trending:** theo lượt xem.
- **Editors' Choice:** theo số lượt lưu được hiển thị.
- **Nổi bật:** xếp hạng từ lượt xem và bình luận.

Danh sách hiển thị tối đa 10 bài mỗi trang; dùng phân trang bên dưới để xem tiếp. Chọn tiêu đề hoặc thẻ của bài viết để mở nội dung hoặc xem các bài theo chủ đề.

### Chuyên mục và chủ đề

- Mở một chuyên mục từ menu **Chủ đề**, ví dụ `/blog/category/devops` hoặc `/blog/category/kubernetes`.
- Ở trang chuyên mục, bộ lọc bên cạnh cho phép chọn định dạng **Tất cả**, **Series**, **Lab** và một chuyên đề con. Chọn **Áp dụng bộ lọc** để cập nhật danh sách; **Xoá lọc** để trở về trạng thái ban đầu.
- Trang chủ đề có dạng `/blog/tag/<tên-chủ-đề>`.

### Series — `/series`

Chọn một trong các cách sắp xếp **Tất cả Series**, **Xem nhiều nhất** hoặc **Nhiều bài nhất**. Mỗi thẻ hiển thị thông tin series và một số bài viết; chọn bài viết hoặc **Khám phá Series** để bắt đầu đọc. Danh sách có phân trang khi cần.

### Đọc bài viết — `/blog/post/<slug>`

Trong trang bài viết, người đọc có thể:

- Xem tác giả, ngày đăng, thời gian đọc ước tính và chuyên mục.
- Dùng mục lục để chuyển đến các tiêu đề trong bài; thanh tiến trình cho biết vị trí đọc.
- Sao chép khối mã hoặc liên kết bài viết bằng các nút tương ứng. Chức năng sao chép cần quyền clipboard của trình duyệt.
- Nếu đã đọc bài trước đó trong cùng trình duyệt, có thể xuất hiện lời nhắc tiếp tục đọc tại vị trí đã lưu.
- Dùng danh sách bài trong series (nếu có) và liên kết bài trước/sau để tiếp tục đọc.

## Lưu ý về chức năng demo

Một số thành phần giao diện hiện chưa kết nối với backend hoặc tài khoản người dùng:

- Ô tìm kiếm, thông báo, đăng nhập, đăng ký và nút viết bài chưa thực hiện chức năng tương ứng.
- Theo dõi tác giả/chủ đề, thích và lưu bài chỉ thay đổi trạng thái giao diện; chưa đồng bộ lên máy chủ hoặc lưu bền vững.
- Khu vực bình luận chưa có chức năng gửi bình luận; nút bình luận chỉ cuộn xuống cuối trang.
- Đăng ký bản tin và biểu mẫu liên hệ chỉ mô phỏng thao tác, không gửi dữ liệu.
- Một số số liệu, chủ đề thịnh hành, tác giả và trang hồ sơ là dữ liệu mẫu; nội dung hiển thị phụ thuộc dữ liệu trong cơ sở dữ liệu và dữ liệu mock của giao diện.

## Chạy với dữ liệu mẫu

Để xem bài viết và series khi chạy local, cấu hình `.env`, tạo/cập nhật SQLite bằng `npx prisma db push`, sau đó nạp dữ liệu bằng `npm run seed`. Xem [README.md](../README.md) để biết đầy đủ các bước khởi chạy.
