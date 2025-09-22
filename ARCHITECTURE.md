# Kiến trúc hệ thống News TV

## Tổng quan
Ứng dụng tin tức được thiết kế để xử lý hàng trăm triệu dòng dữ liệu với hiệu suất cao và khả năng mở rộng.

## Kiến trúc tổng thể

### Frontend
- **Framework**: Next.js 14 với React 18
- **UI Library**: Radix UI + Tailwind CSS
- **TypeScript**: Type safety và developer experience tốt hơn
- **Responsive Design**: Mobile-first approach

### Backend
- **API**: Next.js API Routes
- **Database**: SQLite với better-sqlite3
- **Authentication**: Simple session-based auth
- **Search**: SQLite FTS (Full-Text Search)

### Database Design

#### Bảng Categories
```sql
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

#### Bảng Users
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  display_name TEXT NOT NULL,
  is_publisher BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

#### Bảng Articles
```sql
CREATE TABLE articles (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  content TEXT NOT NULL,
  author_id TEXT NOT NULL REFERENCES users(id),
  category_id TEXT NOT NULL REFERENCES categories(id),
  published_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  is_published BOOLEAN DEFAULT TRUE,
  view_count INTEGER DEFAULT 0
)
```

#### Bảng FTS (Full-Text Search)
```sql
CREATE VIRTUAL TABLE articles_fts USING fts5(
  title, short_description, content, article_id
)
```

## Tối ưu hóa hiệu suất

### Database Indexing
- Index trên `published_at DESC` cho việc sắp xếp theo thời gian
- Index trên `category_id` cho việc lọc theo danh mục
- Index trên `author_id` cho việc quản lý bài viết của tác giả
- Index trên `slug` cho việc tìm kiếm URL
- Index trên `is_published` cho việc lọc bài viết đã xuất bản

### Caching Strategy
- In-memory caching cho các query thường xuyên
- Database connection pooling
- Static asset optimization

### Search Optimization
- SQLite FTS5 cho tìm kiếm full-text
- Search suggestions
- Pagination cho kết quả tìm kiếm

## API Endpoints

### Articles
- `GET /api/articles` - Lấy danh sách bài viết (có pagination, filter, search)
- `POST /api/articles` - Tạo bài viết mới
- `GET /api/articles/[id]` - Lấy chi tiết bài viết
- `PUT /api/articles/[id]` - Cập nhật bài viết
- `DELETE /api/articles/[id]` - Xóa bài viết

### Categories
- `GET /api/categories` - Lấy danh sách danh mục
- `POST /api/categories` - Tạo danh mục mới

### Search
- `GET /api/search?q=query` - Tìm kiếm bài viết

### Authentication
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/register` - Đăng ký

## Tính năng chính

### Cho người dùng thường
- Duyệt tin tức theo thứ tự thời gian
- Tìm kiếm tin tức
- Xem chi tiết bài viết
- Duyệt theo danh mục

### Cho publishers
- Đăng nhập/đăng ký
- Tạo bài viết mới
- Chỉnh sửa bài viết
- Xóa bài viết
- Dashboard quản lý

## Khả năng mở rộng

### Horizontal Scaling
- Database sharding theo thời gian
- CDN cho static assets
- Load balancer

### Vertical Scaling
- Database optimization
- Caching layers
- Query optimization

### Performance Monitoring
- Database query performance
- API response times
- User engagement metrics

## Security
- Input validation
- SQL injection prevention
- XSS protection
- CSRF protection
- Rate limiting (có thể thêm)

## Deployment
- Docker containerization
- Environment variables
- Database migrations
- Health checks
