import { getDatabase } from "@/lib/database"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")

  if (!query || query.length < 2) {
    return NextResponse.json([])
  }

  const db = getDatabase()

  try {
    // Get article titles that match the query
    const articles = db
      .prepare(`
        SELECT title FROM articles 
        WHERE is_published = 1 AND title LIKE ? 
        LIMIT 5
      `)
      .all(`%${query}%`)

    // Get category names that match the query
    const categories = db
      .prepare(`
        SELECT name FROM categories 
        WHERE name LIKE ? 
        LIMIT 3
      `)
      .all(`%${query}%`)

    const suggestions = [
      ...(articles?.map((article: any) => ({ type: "article", text: article.title })) || []),
      ...(categories?.map((category: any) => ({ type: "category", text: category.name })) || []),
    ]

    return NextResponse.json(suggestions.slice(0, 8))
  } catch (error) {
    console.error("Search suggestions error:", error)
    return NextResponse.json([])
  }
}
