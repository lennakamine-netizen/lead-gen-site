import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json")

function isAuthenticated(request: NextRequest): boolean {
  return !!request.cookies.get("admin_session")?.value
}

export async function GET(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const data = await fs.readFile(LEADS_FILE, "utf-8")
    const leads = JSON.parse(data)
    return NextResponse.json(leads)
  } catch {
    return NextResponse.json([])
  }
}
