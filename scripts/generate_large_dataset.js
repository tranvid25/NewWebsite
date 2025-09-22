const Database = require("better-sqlite3")
const path = require("path")

const dbPath = path.join(process.cwd(), "data", "news.db")

function generateLargeDataset() {
  const db = new Database(dbPath)
  
  try {
    console.log("Generating large dataset for performance demo...")
    
    // Get existing data
    const userIds = db.prepare("SELECT id FROM users").all()
    const categoryIds = db.prepare("SELECT id FROM categories").all()
    
    if (userIds.length === 0 || categoryIds.length === 0) {
      console.log("No users or categories found. Please run seed script first.")
      return
    }
    
    const insertArticle = db.prepare(`
      INSERT INTO articles (title, slug, short_description, content, author_id, category_id, view_count) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)
    
    const insertFts = db.prepare(`
      INSERT INTO articles_fts (title, short_description, content, article_id) VALUES (?, ?, ?, ?)
    `)
    
    // Generate 1000 articles for demo
    const articleTemplates = [
      {
        title: "Breaking News: {topic} Developments",
        description: "Latest updates on {topic} show significant progress.",
        content: "In a rapidly evolving landscape, {topic} continues to shape our understanding of modern challenges. Recent developments have highlighted the importance of staying informed about these critical issues.\n\nExperts suggest that the current trends in {topic} will have lasting implications for society. The data shows promising signs of improvement, though challenges remain.\n\nAs we move forward, it's crucial to monitor these developments closely and adapt our strategies accordingly."
      },
      {
        title: "Analysis: The Future of {topic}",
        description: "Comprehensive analysis of {topic} trends and predictions.",
        content: "The landscape of {topic} is undergoing profound changes that will reshape industries and societies. Our analysis reveals several key trends that stakeholders should monitor closely.\n\nTechnological advancements are driving much of this change, creating new opportunities while also presenting challenges. The integration of innovative solutions has shown remarkable potential for improving outcomes.\n\nLooking ahead, we expect to see continued evolution in this space, with new players entering the market and established organizations adapting their strategies."
      },
      {
        title: "Research Shows {topic} Impact",
        description: "New research reveals important insights about {topic}.",
        content: "Recent research has provided valuable insights into the complex dynamics of {topic}. The findings suggest that our previous understanding may need significant updates.\n\nThe study, conducted over several months, involved extensive data collection and analysis. Researchers used advanced methodologies to ensure accuracy and reliability of the results.\n\nThese findings have important implications for policy makers, industry leaders, and the general public. Understanding these dynamics is crucial for making informed decisions about the future."
      }
    ]
    
    const topics = [
      "Technology Innovation", "Climate Change", "Economic Recovery", "Healthcare Reform",
      "Education Technology", "Renewable Energy", "Artificial Intelligence", "Space Exploration",
      "Cybersecurity", "Digital Transformation", "Sustainable Development", "Global Trade",
      "Social Media", "Financial Technology", "Biotechnology", "Urban Planning",
      "Mental Health", "Remote Work", "Supply Chain", "Data Privacy"
    ]
    
    const categories = [
      "Technology", "Business", "Health", "Science", "Politics", "World", "Entertainment", "Sports"
    ]
    
    let articleCount = 0
    const targetCount = 1000
    
    console.log(`Generating ${targetCount} articles...`)
    
    for (let i = 0; i < targetCount; i++) {
      const template = articleTemplates[i % articleTemplates.length]
      const topic = topics[i % topics.length]
      const category = categories[i % categories.length]
      const user = userIds[i % userIds.length]
      const categoryData = categoryIds.find(c => c.id === categoryIds[i % categoryIds.length])
      
      const title = template.title.replace('{topic}', topic)
      const slug = title.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim() + `-${i}`
      
      const description = template.description.replace('{topic}', topic)
      const content = template.content.replace('{topic}', topic)
      const viewCount = Math.floor(Math.random() * 1000) + 10
      
      try {
        const result = insertArticle.run(title, slug, description, content, user.id, categoryData.id, viewCount)
        insertFts.run(title, description, content, String(result.lastInsertRowid))
        articleCount++
        
        if (articleCount % 100 === 0) {
          console.log(`Generated ${articleCount} articles...`)
        }
      } catch (error) {
        // Skip duplicate slugs
        continue
      }
    }
    
    console.log(`Successfully generated ${articleCount} articles!`)
    console.log("Large dataset ready for performance testing.")
    
  } catch (error) {
    console.error("Error generating dataset:", error)
  } finally {
    db.close()
  }
}

generateLargeDataset()
