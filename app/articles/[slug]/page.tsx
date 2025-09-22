import { notFound } from "next/navigation"
import { getDatabase } from "@/lib/database"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, Eye, ArrowLeft, Share2 } from "lucide-react"
import Link from "next/link"

interface Article {
  id: string
  title: string
  slug: string
  short_description: string
  content: string
  published_at: string
  view_count: number
  categories: { name: string; slug: string }
  profiles: { display_name: string }
}

interface RelatedArticle {
  id: string
  title: string
  slug: string
  short_description: string
  published_at: string
  view_count: number
  categories: { name: string; slug: string }
  profiles: { display_name: string }
}

interface ArticlePageProps {
  params: {
    slug: string
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const db = getDatabase()
  
  // Get article by slug
  const article = db.prepare(`
    SELECT 
      a.id, a.title, a.slug, a.short_description, a.content, a.published_at, a.view_count,
      c.name as category_name, c.slug as category_slug,
      u.display_name as author_name
    FROM articles a
    JOIN categories c ON a.category_id = c.id
    JOIN users u ON a.author_id = u.id
    WHERE a.slug = ? AND a.is_published = 1
  `).get(params.slug) as Article | undefined

  if (!article) {
    notFound()
  }

  // Increment view count
  db.prepare("UPDATE articles SET view_count = view_count + 1 WHERE id = ?").run(article.id)

  // Get related articles from the same category
  const relatedArticles = db.prepare(`
    SELECT 
      a.id, a.title, a.slug, a.short_description, a.published_at, a.view_count,
      c.name as category_name, c.slug as category_slug,
      u.display_name as author_name
    FROM articles a
    JOIN categories c ON a.category_id = c.id
    JOIN users u ON a.author_id = u.id
    WHERE a.category_id = (SELECT category_id FROM articles WHERE slug = ?) 
      AND a.slug != ? 
      AND a.is_published = 1
    ORDER BY a.published_at DESC
    LIMIT 3
  `).all(params.slug, params.slug) as RelatedArticle[]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại trang chủ
          </Link>
        </div>

        {/* Article Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary">{article.category_name}</Badge>
            <div className="flex items-center text-sm text-gray-500">
              <Eye className="w-4 h-4 mr-1" />
              {article.view_count + 1} lượt xem
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {article.title}
          </h1>
          
          <p className="text-xl text-gray-600 mb-6">
            {article.short_description}
          </p>
          
          <div className="flex items-center justify-between text-sm text-gray-500 border-t border-b py-4">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-2" />
              <span>Tác giả: {article.author_name}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              <span>{new Date(article.published_at).toLocaleDateString('vi-VN')}</span>
            </div>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Chia sẻ
            </Button>
          </div>
        </div>

        {/* Article Content */}
        <Card className="mb-8">
          <CardContent className="pt-8">
            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                {article.content}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Bài viết liên quan</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <Card key={relatedArticle.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{relatedArticle.category_name}</Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <Eye className="w-4 h-4 mr-1" />
                        {relatedArticle.view_count}
                      </div>
                    </div>
                    <CardTitle className="text-lg">
                      <Link href={`/articles/${relatedArticle.slug}`} className="hover:text-blue-600">
                        {relatedArticle.title}
                      </Link>
                    </CardTitle>
                    <CardDescription>{relatedArticle.short_description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {relatedArticle.author_name}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(relatedArticle.published_at).toLocaleDateString('vi-VN')}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Category Link */}
        <div className="text-center">
          <Link href={`/categories/${article.category_slug}`}>
            <Button variant="outline" size="lg">
              Xem thêm bài viết trong {article.category_name}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
