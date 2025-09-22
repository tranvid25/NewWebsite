const Database = require("better-sqlite3")
const path = require("path")

const dbPath = path.join(process.cwd(), "data", "news.db")

function addMoreArticles() {
  const db = new Database(dbPath)
  
  try {
    console.log("Adding more articles for demo...")
    
    // Get existing data
    const userIds = db.prepare("SELECT id FROM users").all()
    const categoryIds = db.prepare("SELECT id FROM categories").all()
    
    console.log(`Found ${userIds.length} users and ${categoryIds.length} categories`)
    
    if (userIds.length === 0 || categoryIds.length === 0) {
      console.log("No users or categories found. Please run init script first.")
      return
    }
    
    const insertArticle = db.prepare(`
      INSERT INTO articles (title, slug, short_description, content, author_id, category_id, view_count) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)
    
    const insertFts = db.prepare(`
      INSERT INTO articles_fts (title, short_description, content, article_id) VALUES (?, ?, ?, ?)
    `)
    
    // Add 5 more articles
      const articles = [
        ["Phục hồi kinh tế vượt ngoài mong đợi", "phuc-hoi-kinh-te-vuot-ngoai-mong-doi", "Dữ liệu kinh tế mới nhất cho thấy sự phục hồi mạnh mẽ hơn so với dự kiến.", "Dữ liệu kinh tế mới cho thấy quá trình phục hồi kinh tế toàn cầu đang diễn ra nhanh hơn...", userIds[0].id, categoryIds[1].id, 198],
      
        ["Các tập đoàn công nghệ lớn công bố quan hệ hợp tác mới về trí tuệ nhân tạo", "tap-doan-cong-nghe-hop-tac-ai", "Nhiều công ty công nghệ hàng đầu đã liên kết để thúc đẩy nghiên cứu AI.", "Các công ty công nghệ hàng đầu đã công bố một quan hệ hợp tác mang tính đột phá...", userIds[0].id, categoryIds[0].id, 156],
      
        ["Hội nghị Thượng đỉnh Khí hậu đạt được thỏa thuận lịch sử", "hoi-nghi-khi-hau-thoa-thuan-lich-su", "Các nhà lãnh đạo thế giới cam kết thực hiện những mục tiêu khí hậu mới đầy tham vọng.", "Hội nghị thượng đỉnh khí hậu quốc tế mới nhất đã kết thúc với một thỏa thuận mang tính lịch sử...", userIds[0].id, categoryIds[4].id, 234],
      
        ["Đột phá y học mới mang lại hy vọng", "dot-pha-y-hoc-hy-vong", "Phương pháp điều trị mang tính cách mạng cho thấy nhiều triển vọng đối với những căn bệnh nan y.", "Các nhà nghiên cứu y học đã công bố một đột phá có thể cách mạng hóa việc điều trị...", userIds[0].id, categoryIds[3].id, 189],
      
        ["Nhiệm vụ vũ trụ phát hiện nước trên Sao Hỏa", "vu-tru-phat-hien-nuoc-sao-hoa", "Sứ mệnh thám hiểm Sao Hỏa mới nhất phát hiện bằng chứng về nước lỏng.", "Sứ mệnh thám hiểm Sao Hỏa mới nhất của NASA đã đạt được một khám phá mang tính đột phá...", userIds[0].id, categoryIds[4].id, 267]
      ]
      
  
    let addedCount = 0
    
    for (const [title, slug, description, content, authorId, categoryId, viewCount] of articles) {
      try {
        const result = insertArticle.run(title, slug, description, content, authorId, categoryId, viewCount)
        insertFts.run(title, description, content, String(result.lastInsertRowid))
        addedCount++
        console.log(`Added: ${title}`)
      } catch (error) {
        console.log(`Skipped duplicate: ${title}`)
      }
    }
    
    console.log(`Successfully added ${addedCount} new articles!`)
    
    // Check total count
    const totalArticles = db.prepare("SELECT COUNT(*) as count FROM articles").get()
    console.log(`Total articles in database: ${totalArticles.count}`)
    
  } catch (error) {
    console.error("Error adding articles:", error)
  } finally {
    db.close()
  }
}

addMoreArticles()
