import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const db = getDatabase()
    const body = await request.json()
    
    const { email, password } = body
    
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }
    
    // Simple authentication (in production, use proper password hashing)
    const user = db.prepare(`
      SELECT id, email, display_name, is_publisher
      FROM users 
      WHERE email = ? AND password = ?
    `).get(email, password)
    
    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }
    
    // Generate simple session token (in production, use JWT)
    const sessionToken = `session_${user.id}_${Date.now()}`
    
    return NextResponse.json({
      token: sessionToken,
      user: {
        id: user.id,
        email: user.email,
        display_name: user.display_name,
        is_publisher: user.is_publisher
      }
    })
  } catch (error) {
    console.error("Error during login:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
