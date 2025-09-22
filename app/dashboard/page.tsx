"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calendar, User, Eye, Plus, Edit, Trash2, LogOut } from "lucide-react"
import Link from "next/link"

interface Article {
  id: string
  title: string
  slug: string
  short_description: string
  content: string
  published_at: string
  view_count: number
  is_published: number
  categories: { name: string; slug: string }
  profiles: { display_name: string }
}

interface Category {
  id: string
  name: string
  slug: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [articles, setArticles] = useState<Article[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingArticle, setEditingArticle] = useState<Article | null>(null)
  const router = useRouter()

  const [formData, setFormData] = useState({
    title: "",
    short_description: "",
    content: "",
    category_id: "",
    is_published: true,
  })

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (!token || !userData) {
      router.push("/auth/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)

    if (!parsedUser.is_publisher) {
      router.push("/")
      return
    }

    fetchArticles()
    fetchCategories()
  }, [])

  const fetchArticles = async () => {
    try {
      const response = await fetch("/api/articles")
      const data = await response.json()
      // Transform API data to match Article interface
      const transformedArticles = (data.articles || []).map(article => ({
        ...article,
        is_published: article.is_published || 1,
        categories: { 
          name: article.category_name, 
          slug: article.category_slug 
        },
        profiles: { 
          display_name: article.author_name 
        }
      }))
      setArticles(transformedArticles)
    } catch (error) {
      setError("Không thể tải danh sách bài viết")
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/categories")
      const data = await response.json()
      setCategories(data)
    } catch (error) {
      setError("Không thể tải danh mục")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      const token = localStorage.getItem("token")
      const url = editingArticle ? `/api/articles/${editingArticle.id}` : "/api/articles"
      const method = editingArticle ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
        ...formData,
        author_id: user?.id
      }),
      })

      if (response.ok) {
        setShowCreateForm(false)
        setEditingArticle(null)
        setFormData({
          title: "",
          short_description: "",
          content: "",
          category_id: "",
          is_published: true,
        })
        fetchArticles()
      } else {
        const data = await response.json()
        setError(data.error || "Có lỗi xảy ra")
      }
    } catch (error) {
      setError("Có lỗi xảy ra. Vui lòng thử lại.")
    }
  }

  const handleEdit = (article: Article) => {
    setEditingArticle(article)
    setFormData({
      title: article.title,
      short_description: article.short_description,
      content: article.content,
      category_id: article.categories?.slug || "",
      is_published: article.is_published === 1,
    })
    setShowCreateForm(true)
  }

  const handleDelete = async (articleId: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa bài viết này?")) return

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/articles/${articleId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        fetchArticles()
      } else {
        setError("Không thể xóa bài viết")
      }
    } catch (error) {
      setError("Có lỗi xảy ra")
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang tải...</p>
        </div>
      </div>
    )
  }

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
              <span className="text-sm text-gray-600">Xin chào, {user?.display_name}</span>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Đăng xuất
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bảng điều khiển Nhà xuất bản</h1>
          <p className="text-gray-600">Quản lý bài viết và nội dung của bạn</p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Bài viết của tôi</h2>
              <Button onClick={() => setShowCreateForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Tạo bài viết mới
              </Button>
            </div>

            {articles.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <p className="text-gray-500 text-lg">Bạn chưa có bài viết nào.</p>
                  <Button onClick={() => setShowCreateForm(true)} className="mt-4">
                    Tạo bài viết đầu tiên
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {articles.map((article) => (
                  <Card key={article.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary">{article.categories?.name}</Badge>
                            <Badge variant={article.is_published ? "default" : "outline"}>
                              {article.is_published ? "Đã xuất bản" : "Bản nháp"}
                            </Badge>
                          </div>
                          <CardTitle className="text-xl">
                            <Link href={`/articles/${article.slug}`} className="hover:text-blue-600">
                              {article.title}
                            </Link>
                          </CardTitle>
                          <CardDescription>{article.short_description}</CardDescription>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(article)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(article.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(article.published_at).toLocaleDateString('vi-VN')}
                        </div>
                        <div className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          {article.view_count} lượt xem
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Create/Edit Form */}
            {showCreateForm && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>
                    {editingArticle ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}
                  </CardTitle>
                  <CardDescription>
                    {editingArticle ? "Cập nhật thông tin bài viết" : "Điền thông tin để tạo bài viết mới"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Tiêu đề</label>
                      <Input
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Nhập tiêu đề bài viết"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Mô tả ngắn</label>
                      <Textarea
                        value={formData.short_description}
                        onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                        placeholder="Nhập mô tả ngắn"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Nội dung</label>
                      <Textarea
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        placeholder="Nhập nội dung bài viết"
                        rows={6}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Danh mục</label>
                      <Select
                        value={formData.category_id}
                        onValueChange={(value) => setFormData({ ...formData, category_id: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn danh mục" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.id} value={category.slug}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="is_published"
                        checked={formData.is_published}
                        onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                      />
                      <label htmlFor="is_published" className="text-sm">
                        Xuất bản ngay
                      </label>
                    </div>

                    <div className="flex space-x-2">
                      <Button type="submit" className="flex-1">
                        {editingArticle ? "Cập nhật" : "Tạo bài viết"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setShowCreateForm(false)
                          setEditingArticle(null)
                          setFormData({
                            title: "",
                            short_description: "",
                            content: "",
                            category_id: "",
                            is_published: true,
                          })
                        }}
                      >
                        Hủy
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Thống kê</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tổng bài viết:</span>
                    <span className="font-semibold">{articles.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Đã xuất bản:</span>
                    <span className="font-semibold">
                      {articles.filter(a => a.is_published).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bản nháp:</span>
                    <span className="font-semibold">
                      {articles.filter(a => !a.is_published).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tổng lượt xem:</span>
                    <span className="font-semibold">
                      {articles.reduce((sum, a) => sum + a.view_count, 0)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
