import { getDatabase } from "@/lib/database"
import { cache, CACHE_KEYS } from "@/lib/cache"

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  created_at: string
  updated_at: string
}

export interface Article {
  id: string
  title: string
  slug: string
  short_description: string
  content: string
  author_id: string
  category_id: string
  published_at: string
  created_at: string
  updated_at: string
  is_published: boolean
  view_count: number
  categories?: { name: string; slug: string }
  profiles?: { display_name: string }
}

export interface User {
  id: string
  email: string
  display_name: string
  is_publisher: boolean
  created_at: string
  updated_at: string
}

export async function getCachedCategories(): Promise<Category[]> {
  const cached = cache.get(CACHE_KEYS.CATEGORIES)
  if (cached) return cached

  const db = getDatabase()
  const categories = db.prepare("SELECT * FROM categories ORDER BY name").all() as Category[]

  if (categories) {
    cache.set(CACHE_KEYS.CATEGORIES, categories, 15 * 60 * 1000) // 15 minutes
  }

  return categories || []
}

export async function getCachedCategoryStats() {
  const cached = cache.get(CACHE_KEYS.CATEGORY_STATS)
  if (cached) return cached

  const db = getDatabase()
  const stats = db
    .prepare(`
    SELECT c.*, COUNT(a.id) as article_count
    FROM categories c
    LEFT JOIN articles a ON c.id = a.category_id AND a.is_published = 1
    GROUP BY c.id
    ORDER BY article_count DESC
  `)
    .all()

  if (stats) {
    cache.set(CACHE_KEYS.CATEGORY_STATS, stats, 10 * 60 * 1000) // 10 minutes
  }

  return stats || []
}

export async function getCachedTrendingArticles(limit = 6) {
  const cacheKey = `${CACHE_KEYS.TRENDING_ARTICLES}_${limit}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  const db = getDatabase()
  const articles = db
    .prepare(`
    SELECT a.*, c.name as category_name, c.slug as category_slug, u.display_name
    FROM articles a
    JOIN categories c ON a.category_id = c.id
    JOIN users u ON a.author_id = u.id
    WHERE a.is_published = 1
    ORDER BY a.view_count DESC, a.published_at DESC
    LIMIT ?
  `)
    .all(limit)

  // Transform to match expected format
  const transformedArticles = articles.map((article: any) => ({
    ...article,
    categories: { name: article.category_name, slug: article.category_slug },
    profiles: { display_name: article.display_name },
  }))

  if (transformedArticles) {
    cache.set(cacheKey, transformedArticles, 5 * 60 * 1000) // 5 minutes
  }

  return transformedArticles || []
}

export async function getFeaturedArticles(limit = 6): Promise<Article[]> {
  const cacheKey = `${CACHE_KEYS.FEATURED_ARTICLES}_${limit}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  const db = getDatabase()
  const articles = db
    .prepare(`
    SELECT a.*, c.name as category_name, c.slug as category_slug, u.display_name
    FROM articles a
    JOIN categories c ON a.category_id = c.id
    JOIN users u ON a.author_id = u.id
    WHERE a.is_published = 1
    ORDER BY a.published_at DESC
    LIMIT ?
  `)
    .all(limit)

  // Transform to match expected format
  const transformedArticles = articles.map((article: any) => ({
    ...article,
    categories: { name: article.category_name, slug: article.category_slug },
    profiles: { display_name: article.display_name },
  }))

  if (transformedArticles) {
    cache.set(cacheKey, transformedArticles, 3 * 60 * 1000) // 3 minutes
  }

  return transformedArticles || []
}

// Optimized search with SQLite FTS
export async function searchArticles({
  query,
  categoryId,
  page = 1,
  pageSize = 12,
}: {
  query?: string
  categoryId?: string
  page?: number
  pageSize?: number
}) {
  const db = getDatabase()
  const offset = (page - 1) * pageSize

  let sql = `
    SELECT a.*, c.name as category_name, c.slug as category_slug, u.display_name
    FROM articles a
    JOIN categories c ON a.category_id = c.id
    JOIN users u ON a.author_id = u.id
    WHERE a.is_published = 1
  `
  let countSql = `
    SELECT COUNT(*) as count
    FROM articles a
    WHERE a.is_published = 1
  `

  const params: any[] = []
  const countParams: any[] = []

  // Apply search filter with FTS
  if (query?.trim()) {
    sql = `
      SELECT a.*, c.name as category_name, c.slug as category_slug, u.display_name
      FROM articles_fts fts
      JOIN articles a ON fts.article_id = a.id
      JOIN categories c ON a.category_id = c.id
      JOIN users u ON a.author_id = u.id
      WHERE a.is_published = 1 AND articles_fts MATCH ?
    `
    countSql = `
      SELECT COUNT(*) as count
      FROM articles_fts fts
      JOIN articles a ON fts.article_id = a.id
      WHERE a.is_published = 1 AND articles_fts MATCH ?
    `
    params.push(query)
    countParams.push(query)
  }

  // Apply category filter
  if (categoryId) {
    sql += ` AND a.category_id = ?`
    countSql += ` AND a.category_id = ?`
    params.push(categoryId)
    countParams.push(categoryId)
  }

  // Apply pagination and ordering
  sql += ` ORDER BY a.published_at DESC LIMIT ? OFFSET ?`
  params.push(pageSize, offset)

  const articles = db.prepare(sql).all(...params)
  const countResult = db.prepare(countSql).get(...countParams) as { count: number }

  // Transform to match expected format
  const transformedArticles = articles.map((article: any) => ({
    ...article,
    categories: { name: article.category_name, slug: article.category_slug },
    profiles: { display_name: article.display_name },
  }))

  return {
    articles: transformedArticles || [],
    count: countResult.count || 0,
    totalPages: Math.ceil((countResult.count || 0) / pageSize),
  }
}

// Batch operations for better performance
export async function incrementViewCounts(articleIds: string[]) {
  if (articleIds.length === 0) return

  const db = getDatabase()
  const placeholders = articleIds.map(() => "?").join(",")

  try {
    db.prepare(`
      UPDATE articles 
      SET view_count = view_count + 1 
      WHERE id IN (${placeholders})
    `).run(...articleIds)
  } catch (error) {
    console.error("Error incrementing view counts:", error)
  }
}

// Additional utility functions for SQLite
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const db = getDatabase()
  const article = db
    .prepare(`
    SELECT a.*, c.name as category_name, c.slug as category_slug, u.display_name
    FROM articles a
    JOIN categories c ON a.category_id = c.id
    JOIN users u ON a.author_id = u.id
    WHERE a.slug = ? AND a.is_published = 1
  `)
    .get(slug)

  if (!article) return null

  return {
    ...article,
    categories: { name: (article as any).category_name, slug: (article as any).category_slug },
    profiles: { display_name: (article as any).display_name },
  } as Article
}

export async function getArticlesByCategory(categorySlug: string, limit = 12): Promise<Article[]> {
  const db = getDatabase()
  const articles = db
    .prepare(`
    SELECT a.*, c.name as category_name, c.slug as category_slug, u.display_name
    FROM articles a
    JOIN categories c ON a.category_id = c.id
    JOIN users u ON a.author_id = u.id
    WHERE c.slug = ? AND a.is_published = 1
    ORDER BY a.published_at DESC
    LIMIT ?
  `)
    .all(categorySlug, limit)

  return articles.map((article: any) => ({
    ...article,
    categories: { name: article.category_name, slug: article.category_slug },
    profiles: { display_name: article.display_name },
  }))
}

export async function createUser(email: string, displayName: string, isPublisher = false): Promise<User> {
  const db = getDatabase()
  const result = db
    .prepare(`
    INSERT INTO users (email, display_name, is_publisher) VALUES (?, ?, ?)
  `)
    .run(email || null, displayName || null, isPublisher ? 1 : 0)

  return db.prepare("SELECT * FROM users WHERE id = ?").get(result.lastInsertRowid) as User
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const db = getDatabase()
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email) as User | null
}
