import { NextRequest, NextResponse } from "next/server"
import { siteConfig } from "../../../../../config/site-config"

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json()

    if (password !== siteConfig.adminPassword) {
      return NextResponse.json({ error: "Invalid password" }, { status: 401 })
    }

    // Set a simple session cookie (httpOnly for security)
    const token = Buffer.from(`admin:${Date.now()}`).toString("base64")
    const response = NextResponse.json({ success: true })
    response.cookies.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24 hours
      path: "/",
    })

    return response
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
