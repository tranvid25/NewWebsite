const Database = require("better-sqlite3")
const path = require("path")

const dbPath = path.join(process.cwd(), "data", "news.db")

function addUsers() {
  const db = new Database(dbPath)
  
  try {
    console.log("Adding more users for demo...")
    
    const insertUser = db.prepare(`
      INSERT OR IGNORE INTO users (email, password, display_name, is_publisher) VALUES (?, ?, ?, ?)
    `)
    
    const users = [
      ["reporter@example.com", "password123", "Tech Reporter", 1],
      ["journalist@example.com", "password123", "Business Journalist", 1],
      ["writer@example.com", "password123", "Sports Writer", 1],
      ["reader@example.com", "password123", "Regular Reader", 0]
    ]
    
    let addedCount = 0
    
    users.forEach(([email, password, display_name, is_publisher]) => {
      try {
        insertUser.run(email, password, display_name, is_publisher)
        addedCount++
        console.log(`Added user: ${email} (${display_name})`)
      } catch (error) {
        console.log(`User already exists: ${email}`)
      }
    })
    
    console.log(`Successfully added ${addedCount} new users!`)
    
    // Check total count
    const totalUsers = db.prepare("SELECT COUNT(*) as count FROM users").get()
    console.log(`Total users in database: ${totalUsers.count}`)
    
  } catch (error) {
    console.error("Error adding users:", error)
  } finally {
    db.close()
  }
}

addUsers()
