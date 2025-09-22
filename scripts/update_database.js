const Database = require("better-sqlite3")
const path = require("path")
const fs = require("fs")

const dbPath = path.join(process.cwd(), "data", "news.db")

function updateDatabaseSchema() {
  const db = new Database(dbPath)
  
  try {
    // Add password column to users table if it doesn't exist
    db.exec(`
      ALTER TABLE users ADD COLUMN password TEXT DEFAULT 'password123';
    `)
    
    // Update existing users with default password
    db.prepare("UPDATE users SET password = 'password123' WHERE password IS NULL").run()
    
    console.log("Database schema updated successfully")
  } catch (error) {
    console.log("Schema update completed (some columns may already exist)")
  } finally {
    db.close()
  }
}

updateDatabaseSchema()
