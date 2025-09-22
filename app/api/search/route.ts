import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const db = getDatabase()
    const { searchParams } = new URL(request.url)
    
    const query = searchParams.get("q")
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "10")
    
    if (!query || query.trim().length === 0) {
      return NextResponse.json({ error: "Search query is required" }, { status: 400 })
    }
    
    const offset = (page - 1) * limit
    
    // Search using FTS
    const searchResults = db.prepare(`
      SELECT 
        a.id, a.title, a.slug, a.short_description, a.published_at, a.view_count,
        c.name as category_name, c.slug as category_slug,
        u.display_name as author_name,
        rank
      FROM articles_fts fts
      JOIN articles a ON fts.article_id = a.id
      JOIN categories c ON a.category_id = c.id
      JOIN users u ON a.author_id = u.id
      WHERE a.is_published = 1 AND articles_fts MATCH ?
      ORDER BY rank
      LIMIT ? OFFSET ?
    `).all(query, limit, offset)
    
    // Get total count
    const totalResult = db.prepare(`
      SELECT COUNT(*) as total
      FROM articles_fts fts
      JOIN articles a ON fts.article_id = a.id
      WHERE a.is_published = 1 AND articles_fts MATCH ?
    `).get(query) as { total: number }
    
    return NextResponse.json({
      results: searchResults,
      query,
      pagination: {
        page,
        limit,
        total: totalResult.total,
        totalPages: Math.ceil(totalResult.total / limit)
      }
    })
  } catch (error) {
    console.error("Error searching articles:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
