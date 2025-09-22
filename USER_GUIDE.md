# Hướng dẫn sử dụng News TV

## Tổng quan
News TV là một ứng dụng tin tức hiện đại với khả năng xử lý dữ liệu lớn, được thiết kế để phục vụ hàng triệu người dùng trên toàn thế giới.

## Tính năng chính

### 1. Duyệt tin tức
- **Trang chủ**: Hiển thị các bài viết mới nhất theo thứ tự thời gian
- **Danh mục**: Duyệt tin theo từng chủ đề cụ thể
- **Chi tiết bài viết**: Xem nội dung đầy đủ của từng bài viết

### 2. Tìm kiếm
- **Tìm kiếm toàn văn**: Tìm kiếm trong tiêu đề, mô tả và nội dung bài viết
- **Gợi ý tìm kiếm**: Hệ thống tự động gợi ý từ khóa
- **Kết quả có phân trang**: Hiển thị kết quả theo trang để tối ưu hiệu suất

### 3. Quản lý nội dung (Cho Publishers)
- **Đăng nhập/Đăng ký**: Tạo tài khoản để đăng bài viết
- **Tạo bài viết**: Viết và đăng bài viết mới
- **Chỉnh sửa**: Cập nhật nội dung bài viết đã đăng
- **Xóa bài viết**: Gỡ bỏ bài viết không còn phù hợp
- **Dashboard**: Quản lý tất cả bài viết của bạn

## Hướng dẫn sử dụng

### Cho người đọc tin tức

#### 1. Xem tin tức trên trang chủ
- Truy cập `http://localhost:3000`
- Cuộn xuống để xem các bài viết mới nhất
- Click vào tiêu đề bài viết để đọc chi tiết

#### 2. Duyệt theo danh mục
- Click vào tên danh mục ở sidebar hoặc header
- Xem tất cả bài viết trong danh mục đó
- Sắp xếp theo thời gian đăng

#### 3. Tìm kiếm tin tức
- Sử dụng ô tìm kiếm ở header hoặc trang chủ
- Nhập từ khóa liên quan đến chủ đề bạn quan tâm
- Xem kết quả tìm kiếm với phân trang

### Cho publishers

#### 1. Đăng ký tài khoản
- Truy cập `/auth/register`
- Điền thông tin: tên, email, mật khẩu
- Chọn "I want to publish articles" nếu muốn đăng bài
- Click "Create Account"

#### 2. Đăng nhập
- Truy cập `/auth/login`
- Nhập email và mật khẩu
- Click "Sign In"

#### 3. Tạo bài viết mới
- Sau khi đăng nhập, truy cập `/dashboard`
- Click "New Article"
- Điền thông tin:
  - **Title**: Tiêu đề bài viết
  - **Short Description**: Mô tả ngắn
  - **Category**: Chọn danh mục phù hợp
  - **Content**: Nội dung đầy đủ
- Click "Create Article"

#### 4. Quản lý bài viết
- Trong dashboard, bạn có thể:
  - Xem danh sách tất cả bài viết
  - Click "Edit" để chỉnh sửa
  - Click "Delete" để xóa bài viết
  - Xem số lượt xem của mỗi bài viết

## Tài khoản demo

### Publisher Account
- **Email**: admin@example.com
- **Password**: password123

### Các tài khoản khác
- **Email**: reporter@example.com, journalist@example.com, writer@example.com
- **Password**: password123

## Tính năng kỹ thuật

### Hiệu suất cao
- **Database indexing**: Tối ưu hóa truy vấn với các index thông minh
- **Pagination**: Phân trang để xử lý dữ liệu lớn
- **Caching**: Cache kết quả truy vấn thường xuyên
- **FTS**: Full-text search với SQLite FTS5

### Khả năng mở rộng
- **Horizontal scaling**: Có thể mở rộng theo chiều ngang
- **Database sharding**: Chia nhỏ database theo thời gian
- **CDN**: Tối ưu hóa static assets
- **Load balancing**: Cân bằng tải cho nhiều server

### Bảo mật
- **Input validation**: Kiểm tra dữ liệu đầu vào
- **SQL injection prevention**: Ngăn chặn SQL injection
- **XSS protection**: Bảo vệ khỏi XSS attacks
- **Session management**: Quản lý phiên đăng nhập an toàn

## API Endpoints

### Public APIs
- `GET /api/articles` - Lấy danh sách bài viết
- `GET /api/articles/[id]` - Lấy chi tiết bài viết
- `GET /api/categories` - Lấy danh sách danh mục
- `GET /api/search?q=query` - Tìm kiếm bài viết

### Protected APIs (Cần đăng nhập)
- `POST /api/articles` - Tạo bài viết mới
- `PUT /api/articles/[id]` - Cập nhật bài viết
- `DELETE /api/articles/[id]` - Xóa bài viết
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/register` - Đăng ký

## Troubleshooting

### Lỗi thường gặp

#### 1. Không thể đăng nhập
- Kiểm tra email và mật khẩu
- Đảm bảo tài khoản đã được tạo
- Thử tạo tài khoản mới

#### 2. Không thể tạo bài viết
- Đảm bảo đã đăng nhập
- Kiểm tra tất cả trường bắt buộc
- Thử chọn danh mục khác

#### 3. Tìm kiếm không hoạt động
- Kiểm tra từ khóa tìm kiếm
- Thử từ khóa khác
- Đảm bảo có bài viết trong database

### Performance Issues
- Nếu ứng dụng chậm, kiểm tra:
  - Database có đủ index không
  - Có quá nhiều bài viết không
  - Server có đủ tài nguyên không

## Hỗ trợ

Nếu gặp vấn đề hoặc có câu hỏi:
1. Kiểm tra console logs
2. Xem tài liệu API
3. Tạo issue trên GitHub
4. Liên hệ team phát triển

## Cập nhật và bảo trì

### Database Maintenance
- Chạy `node scripts/check_data.js` để kiểm tra dữ liệu
- Chạy `node scripts/add_more_articles.js` để thêm dữ liệu mẫu
- Backup database thường xuyên

### Performance Monitoring
- Monitor database query performance
- Track API response times
- Monitor user engagement metrics
- Check error rates

### Security Updates
- Cập nhật dependencies thường xuyên
- Kiểm tra security vulnerabilities
- Cập nhật authentication mechanisms
- Review access controls
