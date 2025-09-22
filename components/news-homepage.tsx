"use client"

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Calendar, User, Eye, ArrowRight, Cpu, Briefcase, Clapperboard, Image as ImageIcon } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

interface Article {
  id: string
  title: string
  slug: string
  short_description: string
  published_at: string
  view_count: number
  categories?: { name: string; slug: string }
  profiles?: { display_name: string }
}

interface Category {
  id: string
  name: string
  slug: string
  article_count: number
}

interface NewsHomepageProps {
  featuredArticles: Article[]
  categories: Category[]
}

export default function NewsHomepage({ featuredArticles, categories }: NewsHomepageProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const excludedCategoryNames = new Set(["Thể thao", "Chính trị"])
  const filteredFeaturedArticles = featuredArticles.filter((article) => !excludedCategoryNames.has(article.categories?.name || ""))
  const filteredCategories = categories.filter((category) => !excludedCategoryNames.has(category.name))

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-5">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
                <span className="bg-white text-blue-700 rounded px-2 py-1 shadow font-black">NEWS</span>
                <span className="text-cyan-200">24</span>
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/" className="text-white/90 hover:text-cyan-200 font-medium transition">Trang chủ</Link>
                <Link href="/categories" className="text-white/90 hover:text-cyan-200 font-medium transition">Danh mục</Link>
                <Link href="/about" className="text-white/90 hover:text-cyan-200 font-medium transition">Giới thiệu</Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <form onSubmit={handleSearch} className="hidden sm:flex">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-400 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Tìm kiếm tin tức..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64 bg-white/90 border-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
              </form>
              <Link href="/auth/login">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-700">Đăng nhập</Button>
              </Link>
              <Link href="/auth/register">
                <Button className="bg-cyan-400 hover:bg-cyan-500 text-white font-bold">Tham gia</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative text-white py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop"
            alt="Tin tức thế giới"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-700/60 to-cyan-500/40" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-lg">Khám phá Thế giới Tin Tức</h1>
          <p className="text-2xl md:text-3xl mb-10 text-cyan-100 drop-shadow">Tin tức mới nhất, nhanh nhất, đáng tin cậy nhất</p>
          <form onSubmit={handleSearch} className="max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-400 w-6 h-6" />
              <Input
                type="text"
                placeholder="Tìm kiếm tin tức, chủ đề hoặc danh mục..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-14 py-5 text-lg text-gray-900 rounded-full shadow-lg"
              />
              <Button type="submit" className="absolute right-2 top-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white font-bold px-6 py-2 shadow hover:from-blue-700 hover:to-cyan-500">
                Tìm kiếm
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-white/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-blue-800 mb-6">Khám phá chủ đề nổi bật</h2>
          <div className="mb-6 flex flex-wrap items-center gap-4 text-blue-700">
            <span className="text-sm font-medium text-blue-600 mr-2">Danh mục:</span>
            <Link href="/categories/cong-nghe" className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 hover:bg-cyan-100 transition-colors font-semibold">
              <Cpu className="w-4 h-4" />Công nghệ
            </Link>
            <Link href="/categories/kinh-doanh" className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 hover:bg-cyan-100 transition-colors font-semibold">
              <Briefcase className="w-4 h-4" />Kinh doanh
            </Link>
            <Link href="/categories/giai-tri" className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 hover:bg-cyan-100 transition-colors font-semibold">
              <Clapperboard className="w-4 h-4" />Giải trí
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              {
                src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop",
                label: "Thể thao"
              },
              {
                src: "https://images.unsplash.com/photo-1530076886461-ce58ea8abe24?q=80&w=1200&auto=format&fit=crop",
                label: "Chính trị"
              },
              {
                src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
                label: "Thế giới"
              },
              {
                src: "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?q=80&w=1200&auto=format&fit=crop",
                label: "Kinh doanh"
              }
            ].map((item, idx) => (
              <div key={idx} className="relative w-full h-40 sm:h-48 lg:h-56 overflow-hidden rounded-xl bg-blue-100 shadow hover:scale-105 transition-transform">
                <Image src={item.src} alt={item.label} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" className="object-cover" />
                <div className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-blue-700/80 to-cyan-400/80 text-white px-2 py-1 text-xs shadow">
                  <ImageIcon className="w-3.5 h-3.5" /> {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Articles */}
            <section className="mb-12">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-extrabold text-blue-800">Tin tức mới nhất</h2>
                <Link href="/articles">
                  <Button variant="outline" className="border-blue-400 text-blue-700 hover:bg-blue-50">
                    Xem tất cả <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
              {filteredFeaturedArticles.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-12">
                    <p className="text-blue-400 text-lg">Chưa có bài viết nào.</p>
                    <p className="text-blue-300 mt-2">Hãy quay lại sau để xem tin tức mới nhất!</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredFeaturedArticles.map((article, index) => (
                    <Card
                      key={article.id}
                      className={`hover:shadow-2xl transition-shadow border-0 ${index === 0 ? "md:col-span-2 bg-gradient-to-r from-blue-100 to-cyan-50 scale-105" : "bg-white"}`}
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <Badge className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white">{article.categories?.name || "Chưa phân loại"}</Badge>
                          <div className="flex items-center text-sm text-blue-400">
                            <Eye className="w-4 h-4 mr-1" />
                            {article.view_count}
                          </div>
                        </div>
                        <CardTitle className={`${index === 0 ? "text-3xl" : "text-xl"} font-bold overflow-hidden`}>
                          <Link href={`/articles/${article.slug}`} className="hover:text-cyan-600 block transition">
                            <span className="block overflow-hidden text-ellipsis whitespace-nowrap">
                              {article.title}
                            </span>
                          </Link>
                        </CardTitle>
                        <CardDescription className="overflow-hidden text-blue-700">
                          <span className="block overflow-hidden text-ellipsis whitespace-nowrap">
                            {article.short_description}
                          </span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm text-blue-400">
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
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Categories */}
            <Card className="rounded-2xl shadow-lg border-0 bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardHeader>
                <CardTitle className="text-blue-700">Danh mục</CardTitle>
                <CardDescription className="text-blue-400">Duyệt tin tức theo danh mục</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredCategories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/categories/${category.slug}`}
                      className="flex justify-between items-center p-3 rounded-lg hover:bg-cyan-50 transition-colors font-medium text-blue-700"
                    >
                      <span>{category.name}</span>
                      <Badge className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white">{category.article_count}</Badge>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-blue-700">Liên kết nhanh</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Link
                    href="/auth/register"
                    className="block p-3 rounded-lg bg-gradient-to-r from-cyan-100 to-blue-50 hover:from-cyan-200 hover:to-blue-100 transition-colors"
                  >
                    <div className="font-medium text-blue-900">Trở thành Nhà xuất bản</div>
                    <div className="text-sm text-blue-700">Chia sẻ tin tức của bạn với thế giới</div>
                  </Link>
                  <Link href="/about" className="block p-3 rounded-lg hover:bg-blue-50 transition-colors">
                    <div className="font-medium text-blue-700">Về chúng tôi</div>
                    <div className="text-sm text-blue-500">Tìm hiểu thêm về nền tảng của chúng tôi</div>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-extrabold mb-4">NEWS<span className="text-cyan-300">24</span></h3>
              <p className="text-cyan-100 mb-4">
                Nguồn tin tức đáng tin cậy của bạn từ các nhà xuất bản trên toàn thế giới. 
                Luôn cập nhật với những tin tức mới nhất về công nghệ, kinh doanh, thể thao và nhiều hơn nữa.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Liên kết nhanh</h4>
              <div className="space-y-2">
                <Link href="/" className="block text-cyan-100 hover:text-white">Trang chủ</Link>
                <Link href="/categories" className="block text-cyan-100 hover:text-white">Danh mục</Link>
                <Link href="/about" className="block text-cyan-100 hover:text-white">Giới thiệu</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Tài khoản</h4>
              <div className="space-y-2">
                <Link href="/auth/login" className="block text-cyan-100 hover:text-white">Đăng nhập</Link>
                <Link href="/auth/register" className="block text-cyan-100 hover:text-white">Đăng ký</Link>
                <Link href="/dashboard" className="block text-cyan-100 hover:text-white">Bảng điều khiển Nhà xuất bản</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-cyan-200">
            <p>&copy; 2025 NEWS24. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}