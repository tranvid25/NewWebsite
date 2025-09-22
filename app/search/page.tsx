"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, User, Eye, Search, ArrowRight } from "lucide-react"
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
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  
  const [searchQuery, setSearchQuery] = useState(query)
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (query) {
      performSearch(query)
    }
  }, [query])

  const performSearch = async (searchTerm: string) => {
    if (!searchTerm.trim()) return

    setLoading(true)
    setError("")

    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchTerm)}&page=1&limit=20`)
      const data = await response.json()

      if (response.ok) {
        setArticles(data.articles || [])
      } else {
        setError(data.error || "Có lỗi xảy ra khi tìm kiếm")
      }
    } catch (error) {
      setError("Không thể kết nối đến máy chủ")
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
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
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Tìm kiếm tin tức</h1>
          
          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Tìm kiếm tin tức, chủ đề hoặc từ khóa..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-20 py-3 text-lg"
              />
              <Button type="submit" className="absolute right-2 top-2">Tìm kiếm
              </Button>
            </div>
          </form>

          {query && (
            <p className="mt-4 text-gray-600">
              Kết quả tìm kiếm cho: <span className="font-semibold">"{query}"</span>
            </p>
          )}
        </div>

        {/* Search Results */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Đang tìm kiếm...</p>
          </div>
        )}

        {error && (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-red-600 text-lg">{error}</p>
            </CardContent>
          </Card>
        )}

        {!loading && !error && query && (
          <>
            {articles.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <p className="text-gray-500 text-lg">Không tìm thấy kết quả nào.</p>
                  <p className="text-gray-400 mt-2">Hãy thử với từ khóa khác hoặc kiểm tra chính tả.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Tìm thấy {articles.length} kết quả
                  </h2>
                </div>

                <div className="space-y-4">
                  {articles.map((article) => (
                    <Card key={article.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="secondary">{article.categories?.name}</Badge>
                          <div className="flex items-center text-sm text-gray-500">
                            <Eye className="w-4 h-4 mr-1" />
                            {article.view_count}
                          </div>
                        </div>
                        <CardTitle className="text-xl">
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
                            {article.profiles?.display_name || "Tác giả không xác định"}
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
            )}
          </>
        )}

        {!query && (
          <Card>
            <CardContent className="text-center py-12">
              <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Tìm kiếm tin tức</h3>
              <p className="text-gray-600 mb-6">
                Nhập từ khóa để tìm kiếm trong hàng triệu bài viết trên nền tảng của chúng tôi
              </p>
              <div className="space-y-2">
                <p className="text-sm text-gray-500">Gợi ý tìm kiếm:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["công nghệ", "thể thao", "kinh doanh", "chính trị", "giải trí", "sức khỏe"].map((term) => (
                    <Button
                      key={term}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSearchQuery(term)
                        window.location.href = `/search?q=${encodeURIComponent(term)}`
                      }}
                    >
                      {term}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
