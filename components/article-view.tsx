"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, Eye, ArrowLeft, Share2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface Article {
  id: string
  title: string
  slug: string
  short_description: string
  content: string
  published_at: string
  view_count: number
  categories: { name: string; slug: string }
  profiles: { display_name: string; bio?: string }
}

interface ArticleViewProps {
  article: Article
  relatedArticles: Article[]
}

export default function ArticleView({ article, relatedArticles }: ArticleViewProps) {
  const router = useRouter()

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.short_description,
          url: window.location.href,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert("Link copied to clipboard!")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              <span className="bg-white text-blue-700 rounded px-2 py-1 shadow font-black">NEWS</span>
              <span className="text-cyan-200">24</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button variant="outline" onClick={handleShare}>
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Article Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Badge variant="secondary">{article.categories.name}</Badge>
            <div className="flex items-center text-sm text-gray-500">
              <Eye className="w-4 h-4 mr-1" />
              {article.view_count + 1} views
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">{article.title}</h1>
          <p className="text-xl text-gray-600 mb-6">{article.short_description}</p>
          <div className="flex items-center justify-between border-b pb-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <User className="w-5 h-5 mr-2 text-gray-400" />
                <div>
                  <div className="font-medium">{article.profiles.display_name}</div>
                  {article.profiles.bio && <div className="text-sm text-gray-500">{article.profiles.bio}</div>}
                </div>
              </div>
            </div>
            <div className="flex items-center text-gray-500">
              <Calendar className="w-5 h-5 mr-2" />
              {new Date(article.published_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">{article.content}</div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="border-t pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <Card key={relatedArticle.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2">
                      {relatedArticle.categories.name}
                    </Badge>
                    <CardTitle className="text-lg line-clamp-2">
                      <Link href={`/articles/${relatedArticle.slug}`} className="hover:text-blue-600">
                        {relatedArticle.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className="line-clamp-3">{relatedArticle.short_description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {relatedArticle.profiles.display_name}
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {relatedArticle.view_count}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
