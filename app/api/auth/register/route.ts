import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const db = getDatabase()
    const body = await request.json()
    
    const { email, password, display_name, is_publisher = false } = body
    
    if (!email || !password || !display_name) {
      return NextResponse.json({ error: "Email, password, and display name are required" }, { status: 400 })
    }
    
    // Check if user already exists
    const existingUser = db.prepare("SELECT id FROM users WHERE email = ?").get(email)
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 })
    }
    
    // Insert new user - convert boolean to integer for SQLite
    const insertUser = db.prepare(`
      INSERT INTO users (email, password, display_name, is_publisher)
      VALUES (?, ?, ?, ?)
    `)
    
    const result = insertUser.run(email, password, display_name, is_publisher ? 1 : 0)
    
    return NextResponse.json({
      id: String(result.lastInsertRowid),
      message: "User created successfully"
    })
  } catch (error) {
    console.error("Error during registration:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
