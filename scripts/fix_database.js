const Database = require("better-sqlite3")
const path = require("path")
const fs = require("fs")

const dbPath = path.join(process.cwd(), "data", "news.db")

function fixDatabaseSchema() {
  const db = new Database(dbPath)
  
  try {
    // Check if password column exists
    const columns = db.prepare("PRAGMA table_info(users)").all()
    const hasPassword = columns.some(col => col.name === 'password')
    
    if (!hasPassword) {
      console.log("Adding password column to users table...")
      db.exec(`
        ALTER TABLE users ADD COLUMN password TEXT DEFAULT 'password123';
      `)
      
      // Update existing users with default password
      db.prepare("UPDATE users SET password = 'password123' WHERE password IS NULL").run()
      console.log("Password column added successfully")
    } else {
      console.log("Password column already exists")
    }
    
    // Check if articles table has all required columns
    const articleColumns = db.prepare("PRAGMA table_info(articles)").all()
    const hasContent = articleColumns.some(col => col.name === 'content')
    
    if (!hasContent) {
      console.log("Adding content column to articles table...")
      db.exec(`
        ALTER TABLE articles ADD COLUMN content TEXT DEFAULT '';
      `)
      console.log("Content column added successfully")
    } else {
      console.log("Content column already exists")
    }
    
    console.log("Database schema fixed successfully")
    
  } catch (error) {
    console.error("Error fixing database schema:", error)
  } finally {
    db.close()
  }
}

fixDatabaseSchema()
