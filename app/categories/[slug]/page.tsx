import { notFound } from "next/navigation"
import { getDatabase } from "@/lib/database"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, Eye, ArrowRight, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface Article {
  id: string
  title: string
  slug: string
  short_description: string
  published_at: string
  view_count: number
  categories: { name: string; slug: string }
  profiles: { display_name: string }
  category_name: string
  category_slug: string
  author_name: string
}

interface Category {
  id: string
  name: string
  slug: string
  description: string
}

interface CategoryPageProps {
  params: {
    slug: string
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const db = getDatabase()
  
  if (["the-thao", "chinh-tri", "sports", "politics"].includes(params.slug)) {
    notFound()
  }

  // Get category by slug
  const category = db.prepare(`
    SELECT id, name, slug, description
    FROM categories
    WHERE slug = ?
  `).get(params.slug) as Category | undefined

  if (!category) {
    notFound()
  }

  // Get articles in this category
  const articles = db.prepare(`
    SELECT 
      a.id, a.title, a.slug, a.short_description, a.published_at, a.view_count,
      c.name as category_name, c.slug as category_slug,
      u.display_name as author_name
    FROM articles a
    JOIN categories c ON a.category_id = c.id
    JOIN users u ON a.author_id = u.id
    WHERE a.category_id = ? AND a.is_published = 1
    ORDER BY a.published_at DESC
  `).all(category.id) as Article[]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-100 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                TinTức24h
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/" className="text-gray-700 hover:text-blue-600">
                  Trang chủ
                </Link>
                <Link href="/categories" className="text-gray-700 hover:text-blue-600">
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
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/categories" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại danh mục
          </Link>
        </div>

        {/* Category Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{category.name}</h1>
          <p className="text-lg text-gray-600 mb-4">{category.description}</p>
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="text-lg px-3 py-1">
              {articles.length} bài viết
            </Badge>
            <Link href="/">
              <Button variant="outline">
                Xem tất cả tin tức <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Articles Grid */}
        {articles.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500 text-lg">Chưa có bài viết nào trong danh mục này.</p>
              <p className="text-gray-400 mt-2">Hãy quay lại sau để xem tin tức mới!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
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
        )}

        {/* Related Categories */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Danh mục khác</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Công nghệ", slug: "technology" },
              { name: "Kinh doanh", slug: "business" },
              { name: "Giải trí", slug: "entertainment" },
              { name: "Sức khỏe", slug: "health" },
              { name: "Khoa học", slug: "science" },
              { name: "Thế giới", slug: "world" }
            ].filter(cat => cat.slug !== category.slug).slice(0, 4).map((cat) => (
              <Link key={cat.slug} href={`/categories/${cat.slug}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <h3 className="font-semibold text-gray-900">{cat.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
