import { getDatabase } from "@/lib/database"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, Eye, ArrowRight } from "lucide-react"
import Link from "next/link"

export default async function CategoriesPage() {
  const db = getDatabase()
  
  // Get all categories with article counts
  const categories = db.prepare(`
    SELECT 
      c.id, c.name, c.slug, c.description,
      COUNT(a.id) as article_count
    FROM categories c
    LEFT JOIN articles a ON c.id = a.category_id AND a.is_published = 1
    GROUP BY c.id, c.name, c.slug, c.description
    ORDER BY c.name
  `).all()

  const excluded = new Set(["Thể thao", "Chính trị"])
  const filteredCategories = categories.filter((c: any) => !excluded.has(c.name))

  // Get latest articles from each category
  const latestArticles = db.prepare(`
    SELECT 
      a.id, a.title, a.slug, a.short_description, a.published_at, a.view_count,
      c.name as category_name, c.slug as category_slug,
      u.display_name as author_name
    FROM articles a
    JOIN categories c ON a.category_id = c.id
    JOIN users u ON a.author_id = u.id
    WHERE a.is_published = 1
    ORDER BY a.published_at DESC
    LIMIT 12
  `).all()

  const filteredLatestArticles = latestArticles.filter((a: any) => !excluded.has(a.category_name))

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-100 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-bold text-blue-600">
               <span className="bg-white text-blue-700 rounded px-2 py-1 shadow font-black">NEWS</span>
               <span className="text-cyan-200">24</span>
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/" className="text-gray-700 hover:text-blue-600">
                  Trang chủ
                </Link>
                <Link href="/categories" className="text-blue-600">
                  Danh mục
                </Link>
                <Link href="/about" className="text-gray-700 hover:text-blue-600">
                  Giới thiệu
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/login">
                <Button variant="outline">Đăng nhập</Button>
              </Link>
              <Link href="/auth/register">
                <Button>Tham gia</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Danh mục tin tức</h1>
          <p className="text-lg text-gray-600">
            Khám phá tin tức theo danh mục và tìm nội dung bạn quan tâm nhất
          </p>
        </div>

        {/* Categories Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Duyệt theo danh mục</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((category: { id: string; name: string; slug: string; description?: string; article_count: number }) => (
              <Card key={category.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{category.name}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <Badge variant="secondary">{category.article_count} bài viết</Badge>
                    <Link href={`/categories/${category.slug}`}>
                      <Button variant="outline" size="sm">
                        Xem tất cả <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Latest Articles */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Bài viết mới nhất</h2>
            <Link href="/">
              <Button variant="outline">
                Xem tất cả bài viết <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLatestArticles.map((article: { id: string; title: string; slug: string; short_description: string; published_at: string; view_count: number; category_name: string; category_slug: string; author_name: string }) => (
              <Card key={article.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{article.category_name}</Badge>
                    <div className="flex items-center text-sm text-gray-500">
                      <Eye className="w-4 h-4 mr-1" />
                      {article.view_count}
                    </div>
                  </div>
                  <CardTitle className="text-lg">
                    <Link href={`/articles/${article.slug}`} className="hover:text-blue-600">
                      {article.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>{article.short_description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {article.author_name}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(article.published_at).toLocaleDateString('vi-VN')}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
