const Database = require("better-sqlite3")
const path = require("path")

const dbPath = path.join(process.cwd(), "data", "news.db")

function checkData() {
  const db = new Database(dbPath)
  
  try {
    const users = db.prepare("SELECT COUNT(*) as count FROM users").get()
    const categories = db.prepare("SELECT COUNT(*) as count FROM categories").all()
    const articles = db.prepare("SELECT COUNT(*) as count FROM articles").get()
    
    console.log("Database status:")
    console.log(`Users: ${users.count}`)
    console.log(`Categories: ${categories[0].count}`)
    console.log(`Articles: ${articles.count}`)
    
    if (users.count > 0) {
      const userList = db.prepare("SELECT id, email, display_name FROM users LIMIT 5").all()
      console.log("Sample users:", userList)
    }
    
    if (categories[0].count > 0) {
      const categoryList = db.prepare("SELECT id, name FROM categories LIMIT 5").all()
      console.log("Sample categories:", categoryList)
    }
    
  } catch (error) {
    console.error("Error checking data:", error)
  } finally {
    db.close()
  }
}

checkData()
