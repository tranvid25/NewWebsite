import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const db = getDatabase()
    const { searchParams } = new URL(request.url)
    
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "10")
    const category = searchParams.get("category")
    const search = searchParams.get("search")
    
    const offset = (page - 1) * limit
    
    let query = `
      SELECT 
        a.id, a.title, a.slug, a.short_description, a.published_at, a.view_count,
        c.name as category_name, c.slug as category_slug,
        u.display_name as author_name
      FROM articles a
      JOIN categories c ON a.category_id = c.id
      JOIN users u ON a.author_id = u.id
      WHERE a.is_published = 1
    `
    
    const params: any[] = []
    
    if (category) {
      query += " AND c.slug = ?"
      params.push(category)
    }
    
    if (search) {
      query += " AND a.id IN (SELECT article_id FROM articles_fts WHERE articles_fts MATCH ?)"
      params.push(search)
    }
    
    query += " ORDER BY a.published_at DESC LIMIT ? OFFSET ?"
    params.push(limit, offset)
    
    const articles = db.prepare(query).all(...params)
    
    // Get total count
    let countQuery = "SELECT COUNT(*) as total FROM articles a JOIN categories c ON a.category_id = c.id WHERE a.is_published = 1"
    const countParams: any[] = []
    
    if (category) {
      countQuery += " AND c.slug = ?"
      countParams.push(category)
    }
    
    if (search) {
      countQuery += " AND a.id IN (SELECT article_id FROM articles_fts WHERE articles_fts MATCH ?)"
      countParams.push(search)
    }
    
    const totalResult = db.prepare(countQuery).get(...countParams) as { total: number }
    
    return NextResponse.json({
      articles,
      pagination: {
        page,
        limit,
        total: totalResult.total,
        totalPages: Math.ceil(totalResult.total / limit)
      }
    })
  } catch (error) {
    console.error("Error fetching articles:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = getDatabase()
    const body = await request.json()
    
    // Extract user ID from token (simple approach for demo)
    const authHeader = request.headers.get('authorization')
    let author_id = body.author_id
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      // In a real app, verify JWT token here
      // For demo, extract user ID from localStorage user data
      author_id = body.author_id || '4c15c1a24b0baa9f9f981802e72f0119' // default to admin
    }
    
    const { title, short_description, content, category_id, is_published = true } = body
    
    if (!title || !short_description || !content || !category_id) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }
    
    // Get category ID from slug if needed
    let categoryId = category_id
    if (category_id && !category_id.match(/^[a-f0-9]{32}$/)) {
      const category = db.prepare("SELECT id FROM categories WHERE slug = ?").get(category_id)
      if (category) {
        categoryId = category.id
      }
    }
    
    // Generate slug from title
    const slug = title.toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '') // Remove accents
      .replace(/[^a-z0-9s-]/g, '')
      .replace(/s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
    
    const insertArticle = db.prepare(`
      INSERT INTO articles (title, slug, short_description, content, author_id, category_id, is_published)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)
    
    const result = insertArticle.run(title, slug, short_description, content, author_id, categoryId, is_published ? 1 : 0)
    
    // Add to FTS index
    const insertFts = db.prepare(`
      INSERT INTO articles_fts (title, short_description, content, article_id) VALUES (?, ?, ?, ?)
    `)
    insertFts.run(title, short_description, content, String(result.lastInsertRowid))
    
    return NextResponse.json({ 
      id: String(result.lastInsertRowid),
      slug,
      message: "Article created successfully" 
    })
  } catch (error) {
    console.error("Error creating article:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
