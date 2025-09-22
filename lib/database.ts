import Database from "better-sqlite3"
import path from "path"
import fs from "fs"

const dbPath = path.join(process.cwd(), "data", "news.db")
let db: Database.Database | null = null

export function getDatabase() {
  if (!db) {
    const dataDir = path.dirname(dbPath)
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }

    db = new Database(dbPath)
    db.pragma("journal_mode = WAL")
    db.pragma("foreign_keys = ON")

    // Initialize database schema
    initializeDatabase(db)
  }
  return db
}

function initializeDatabase(db: Database.Database) {
  // Create categories table
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      name TEXT NOT NULL UNIQUE,
      slug TEXT NOT NULL UNIQUE,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // Create users table (simplified without auth)
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      email TEXT NOT NULL UNIQUE,
      display_name TEXT NOT NULL,
      is_publisher BOOLEAN DEFAULT FALSE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // Create articles table
  db.exec(`
    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      short_description TEXT NOT NULL,
      content TEXT NOT NULL,
      author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
      published_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      is_published BOOLEAN DEFAULT TRUE,
      view_count INTEGER DEFAULT 0
    )
  `)

  // Create indexes for performance
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_articles_published_at ON articles(published_at DESC);
    CREATE INDEX IF NOT EXISTS idx_articles_category_id ON articles(category_id);
    CREATE INDEX IF NOT EXISTS idx_articles_author_id ON articles(author_id);
    CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
    CREATE INDEX IF NOT EXISTS idx_articles_published ON articles(is_published);
  `)

  // Create FTS table for search
  db.exec(`
    CREATE VIRTUAL TABLE IF NOT EXISTS articles_fts USING fts5(
      title, short_description, content, article_id
    );
  `)

  // Seed initial data if tables are empty
  const categoryCount = db.prepare("SELECT COUNT(*) as count FROM categories").get() as { count: number }
  if (categoryCount.count === 0) {
    seedInitialData(db)
  }
}

function seedInitialData(db: Database.Database) {
  // Insert categories
  const insertCategory = db.prepare(`
    INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)
  `)

  const categories = [
    ["Technology", "technology", "Latest tech news and innovations"],
    ["Business", "business", "Business and finance news"],
    ["Sports", "sports", "Sports news and updates"],
    ["Health", "health", "Health and wellness news"],
    ["Science", "science", "Scientific discoveries and research"],
    ["Entertainment", "entertainment", "Entertainment and celebrity news"],
    ["Politics", "politics", "Political news and analysis"],
    ["World", "world", "International news and events"],
  ]

  categories.forEach(([name, slug, description]) => {
    insertCategory.run(name, slug, description)
  })

  // Insert sample user
  const insertUser = db.prepare(`
    INSERT INTO users (email, display_name, is_publisher) VALUES (?, ?, ?)
  `)
  insertUser.run("admin@example.com", "Admin User", 1)

  // Get user and category IDs for sample articles
  const user = db.prepare("SELECT id FROM users WHERE email = ?").get("admin@example.com") as { id: string }
  const techCategory = db.prepare("SELECT id FROM categories WHERE slug = ?").get("technology") as { id: string }

  // Insert sample articles
  const insertArticle = db.prepare(`
    INSERT INTO articles (title, slug, short_description, content, author_id, category_id, view_count) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)

  const sampleArticles = [
    [
      "Welcome to Our News Platform",
      "welcome-to-our-news-platform",
      "Discover the latest news from around the world on our comprehensive news platform.",
      "Welcome to our state-of-the-art news platform! Here you can find the latest breaking news, in-depth analysis, and expert opinions on topics that matter most to you. Our platform is designed to deliver high-quality journalism and keep you informed about current events from around the globe.",
      user.id,
      techCategory.id,
      150,
    ],
    [
      "The Future of Technology",
      "the-future-of-technology",
      "Exploring emerging technologies that will shape our tomorrow.",
      "Technology continues to evolve at an unprecedented pace. From artificial intelligence to quantum computing, we are witnessing innovations that will fundamentally change how we live, work, and interact with the world around us. This article explores the most promising technological developments and their potential impact on society.",
      user.id,
      techCategory.id,
      89,
    ],
  ]

  sampleArticles.forEach(([title, slug, description, content, authorId, categoryId, viewCount]) => {
    const result = insertArticle.run(title, slug, description, content, authorId, categoryId, viewCount)

    // Add to FTS index
    const insertFts = db.prepare(`
      INSERT INTO articles_fts (title, short_description, content, article_id) VALUES (?, ?, ?, ?)
    `)
    insertFts.run(title, description, content, String(result.lastInsertRowid))
  })
}

export function closeDatabase() {
  if (db) {
    db.close()
    db = null
  }
}
