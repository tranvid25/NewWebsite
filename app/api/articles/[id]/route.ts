import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = getDatabase()
    const { id } = params
    
    const article = db.prepare(`
      SELECT 
        a.id, a.title, a.slug, a.short_description, a.content, a.published_at, a.view_count,
        c.name as category_name, c.slug as category_slug,
        u.display_name as author_name, u.id as author_id
      FROM articles a
      JOIN categories c ON a.category_id = c.id
      JOIN users u ON a.author_id = u.id
      WHERE a.id = ? AND a.is_published = 1
    `).get(id)
    
    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 })
    }
    
    // Increment view count
    db.prepare("UPDATE articles SET view_count = view_count + 1 WHERE id = ?").run(id)
    
    return NextResponse.json(article)
  } catch (error) {
    console.error("Error fetching article:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = getDatabase()
    const { id } = params
    const body = await request.json()
    
    const { title, short_description, content, category_id } = body
    
    if (!title || !short_description || !content || !category_id) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }
    
    // Generate new slug from title
    const slug = title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
    
    const updateArticle = db.prepare(`
      UPDATE articles 
      SET title = ?, slug = ?, short_description = ?, content = ?, category_id = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `)
    
    updateArticle.run(title, slug, short_description, content, category_id, id)
    
    // Update FTS index
    const updateFts = db.prepare(`
      UPDATE articles_fts 
      SET title = ?, short_description = ?, content = ?
      WHERE article_id = ?
    `)
    updateFts.run(title, short_description, content, id)
    
    return NextResponse.json({ message: "Article updated successfully" })
  } catch (error) {
    console.error("Error updating article:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = getDatabase()
    const { id } = params
    
    // Delete from FTS index first
    db.prepare("DELETE FROM articles_fts WHERE article_id = ?").run(id)
    
    // Delete article
    const result = db.prepare("DELETE FROM articles WHERE id = ?").run(id)
    
    if (result.changes === 0) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 })
    }
    
    return NextResponse.json({ message: "Article deleted successfully" })
  } catch (error) {
    console.error("Error deleting article:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
