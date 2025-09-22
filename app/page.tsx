import { getDatabase } from "@/lib/database"
import NewsHomepage from "@/components/news-homepage"

export default async function HomePage() {
  const db = getDatabase()
  
  // Fetch featured articles
  const featuredArticles = db.prepare(`
    SELECT 
      a.id, a.title, a.slug, a.short_description, a.published_at, a.view_count,
      c.name as category_name, c.slug as category_slug,
      u.display_name as author_name
    FROM articles a
    JOIN categories c ON a.category_id = c.id
    JOIN users u ON a.author_id = u.id
    WHERE a.is_published = 1
    ORDER BY a.published_at DESC
    LIMIT 6
  `).all()

  // Fetch categories with article counts
  const categories = db.prepare(`
    SELECT 
      c.id, c.name, c.slug,
      COUNT(a.id) as article_count
    FROM categories c
    LEFT JOIN articles a ON c.id = a.category_id AND a.is_published = 1
    GROUP BY c.id, c.name, c.slug
    ORDER BY c.name
  `).all()

  return (
    <NewsHomepage 
      featuredArticles={featuredArticles} 
      categories={categories} 
    />
  )
}
