"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Calendar, User, Eye, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"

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

interface Category {
  id: string
  name: string
  slug: string
}

interface SearchResultsProps {
  query: string
  categoryFilter: string
  articles: Article[]
  categories: Category[]
  currentPage: number
  totalPages: number
  totalResults: number
}

export default function SearchResults({
  query: initialQuery,
  categoryFilter: initialCategoryFilter,
  articles,
  categories,
  currentPage,
  totalPages,
  totalResults,
}: SearchResultsProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [categoryFilter, setCategoryFilter] = useState(initialCategoryFilter)
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    updateSearch(searchQuery, categoryFilter, 1)
  }

  const updateSearch = (query: string, category: string, page: number) => {
    const params = new URLSearchParams()
    if (query.trim()) params.set("q", query.trim())
    if (category) params.set("category", category)
    if (page > 1) params.set("page", page.toString())

    router.push(`/search?${params.toString()}`)
  }

  const handleCategoryChange = (category: string) => {
    setCategoryFilter(category)
    updateSearch(searchQuery, category, 1)
  }

  const handlePageChange = (page: number) => {
    updateSearch(searchQuery, categoryFilter, page)
  }

  // Update local state when URL params change
  useEffect(() => {
    setSearchQuery(initialQuery)
    setCategoryFilter(initialCategoryFilter)
  }, [initialQuery, initialCategoryFilter])

  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text

    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi")
    const parts = text.split(regex)

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 px-1 rounded">
          {part}
        </mark>
      ) : (
        part
      ),
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              NewsPortal
            </Link>
            <Button variant="outline" onClick={() => router.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Search News</h1>

          {/* Search Form */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        type="text"
                        placeholder="Search for news, topics, or keywords..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="sm:w-48">
                    <Select value={categoryFilter} onValueChange={handleCategoryChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.slug}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit">Search</Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Search Results Summary */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {totalResults > 0 ? (
                  <>
                    {totalResults} result{totalResults !== 1 ? "s" : ""}{" "}
                    {initialQuery && (
                      <>
                        for "<span className="text-blue-600">{initialQuery}</span>"
                      </>
                    )}
                    {initialCategoryFilter && (
                      <>
                        {" "}
                        in{" "}
                        <span className="text-blue-600">
                          {categories.find((c) => c.slug === initialCategoryFilter)?.name}
                        </span>
                      </>
                    )}
                  </>
                ) : (
                  "No results found"
                )}
              </h2>
              {totalResults > 0 && (
                <p className="text-gray-600">
                  Showing page {currentPage} of {totalPages}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Search Results */}
        {articles.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <div className="text-gray-500">
                <Search className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-semibold mb-2">No articles found</h3>
                <p className="mb-4">
                  {initialQuery
                    ? `No articles match your search for "${initialQuery}"`
                    : "Try searching for news topics, keywords, or browse by category"}
                </p>
                <div className="space-y-2">
                  <p className="text-sm">Suggestions:</p>
                  <ul className="text-sm space-y-1">
                    <li>• Try different keywords</li>
                    <li>• Check your spelling</li>
                    <li>• Use more general terms</li>
                    <li>• Browse by category instead</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {articles.map((article) => (
                <Card key={article.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{article.categories.name}</Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <Eye className="w-4 h-4 mr-1" />
                        {article.view_count}
                      </div>
                    </div>
                    <CardTitle className="line-clamp-2">
                      <Link href={`/articles/${article.slug}`} className="hover:text-blue-600">
                        {highlightText(article.title, initialQuery)}
                      </Link>
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {highlightText(article.short_description, initialQuery)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {article.profiles.display_name}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(article.published_at).toLocaleDateString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2">
                <Button variant="outline" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage <= 1}>
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>

                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum
                    if (totalPages <= 5) {
                      pageNum = i + 1
                    } else if (currentPage <= 3) {
                      pageNum = i + 1
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i
                    } else {
                      pageNum = currentPage - 2 + i
                    }

                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "outline"}
                        size="sm"
                        onClick={() => handlePageChange(pageNum)}
                      >
                        {pageNum}
                      </Button>
                    )
                  })}
                </div>

                <Button
                  variant="outline"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
