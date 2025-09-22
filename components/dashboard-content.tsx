"use client"

import type React from "react"
import { Bar, Pie } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlusCircle, Edit, Trash2, Eye, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

interface Article {
  id: string
  title: string
  slug: string
  short_description: string
  content: string
  published_at: string
  is_published: boolean
  view_count: number
  categories: { name: string; slug: string }
}

interface Category {
  id: string
  name: string
  slug: string
}

interface User {
  id: string
  email: string
  display_name: string
  is_publisher: boolean
}

interface Profile {
  display_name: string
  is_publisher: boolean
}

interface DashboardContentProps {
  user: User
  profile: Profile
  articles: Article[]
  categories: Category[]
}

export default function DashboardContent({
  user,
  profile,
  articles: initialArticles,
  categories,
}: DashboardContentProps) {
  const [articles, setArticles] = useState(initialArticles)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingArticle, setEditingArticle] = useState<Article | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const [formData, setFormData] = useState({
    title: "",
    short_description: "",
    content: "",
    category_id: "",
    is_published: true,
  })
  const articlesByCategory = categories.map((cat) =>
    articles.filter((a) => a.categories.name === cat.name).length
  )
  const publishedCount = articles.filter((a) => a.is_published).length
  const draftCount = articles.length - publishedCount

  const barData = {
    labels: categories.map((cat) => cat.name),
    datasets: [
      {
        label: "Số bài viết",
        data: articlesByCategory,
        backgroundColor: "rgba(59,130,246,0.7)",
        borderRadius: 8,
      },
    ],
  }
  const pieData = {
    labels: ["Đã xuất bản", "Nháp"],
    datasets: [
      {
        data: [publishedCount, draftCount],
        backgroundColor: ["#22d3ee", "#a5b4fc"],
        borderWidth: 1,
      },
    ],
  }
  const handleSignOut = async () => {
    router.push("/")
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const slug = generateSlug(formData.title)
      const articleData = {
        ...formData,
        slug,
        author_id: user.id,
      }

      const method = editingArticle ? "PUT" : "POST"
      const url = editingArticle ? `/api/articles/${editingArticle.id}` : "/api/articles"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(articleData),
      })

      if (!response.ok) {
        throw new Error("Failed to save article")
      }

      const savedArticle = await response.json()

      if (editingArticle) {
        setArticles(
          articles.map((article) =>
            article.id === editingArticle.id
              ? {
                  ...article,
                  ...articleData,
                  categories: categories.find((cat) => cat.id === formData.category_id) || article.categories,
                }
              : article,
          ),
        )
      } else {
        const newArticle = {
          ...savedArticle,
          categories: categories.find((cat) => cat.id === formData.category_id) || { name: "", slug: "" },
        }
        setArticles([newArticle, ...articles])
      }

      setFormData({
        title: "",
        short_description: "",
        content: "",
        category_id: "",
        is_published: true,
      })
      setShowCreateForm(false)
      setEditingArticle(null)
    } catch (error) {
      console.error("Error saving article:", error)
      alert("Error saving article. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (article: Article) => {
    setFormData({
      title: article.title,
      short_description: article.short_description,
      content: article.content,
      category_id: categories.find((cat) => cat.name === article.categories.name)?.id || "",
      is_published: article.is_published,
    })
    setEditingArticle(article)
    setShowCreateForm(true)
  }

  const handleDelete = async (articleId: string) => {
    if (!confirm("Are you sure you want to delete this article?")) return

    try {
      const response = await fetch(`/api/articles/${articleId}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete article")
      }

      setArticles(articles.filter((article) => article.id !== articleId))
    } catch (error) {
      console.error("Error deleting article:", error)
      alert("Error deleting article. Please try again.")
    }
  }

  const togglePublished = async (articleId: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/articles/${articleId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ is_published: !currentStatus }),
      })

      if (!response.ok) {
        throw new Error("Failed to update article status")
      }

      setArticles(
        articles.map((article) => (article.id === articleId ? { ...article, is_published: !currentStatus } : article)),
      )
    } catch (error) {
      console.error("Error updating article status:", error)
      alert("Error updating article status. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">News Dashboard</h1>
              <p className="text-gray-600">Welcome back, {profile.display_name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => router.push("/")}>
                <Eye className="w-4 h-4 mr-2" />
                View Site
              </Button>
              <Button variant="outline" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="articles" className="space-y-6">
          <TabsList>
            <TabsTrigger value="articles">My Articles</TabsTrigger>
            <TabsTrigger value="create">Create Article</TabsTrigger>
          </TabsList>

          <TabsContent value="articles" className="space-y-6">
            {/* Modern Chart Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="col-span-2 flex flex-col items-center justify-center">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-blue-700">Bài viết theo danh mục</CardTitle>
                </CardHeader>
                <CardContent className="w-full">
                  <Bar data={barData} options={{
                    plugins: { legend: { display: false } },
                    responsive: true,
                    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
                  }} height={180} />
                </CardContent>
              </Card>
              <Card className="flex flex-col items-center justify-center">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-blue-700">Tỉ lệ trạng thái</CardTitle>
                </CardHeader>
                <CardContent>
                  <Pie data={pieData} options={{
                    plugins: { legend: { position: "bottom" } },
                    responsive: true,
                  }} width={180} height={180} />
                </CardContent>
              </Card>
            </div>

          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle>{editingArticle ? "Edit Article" : "Create New Article"}</CardTitle>
                <CardDescription>
                  {editingArticle ? "Update your article" : "Share your news with the world"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter article title"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={formData.category_id}
                      onValueChange={(value) => setFormData({ ...formData, category_id: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="short_description">Short Description</Label>
                    <Textarea
                      id="short_description"
                      value={formData.short_description}
                      onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                      placeholder="Brief description of your article"
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="content">Content</Label>
                    <Textarea
                      id="content"
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      placeholder="Write your article content here..."
                      rows={12}
                      required
                    />
                  </div>

                  <div className="flex items-center space-x-4">
                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? "Saving..." : editingArticle ? "Update Article" : "Create Article"}
                    </Button>
                    {showCreateForm && (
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
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
