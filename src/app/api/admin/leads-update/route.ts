import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json")

function isAuthenticated(request: NextRequest): boolean {
  return !!request.cookies.get("admin_session")?.value
}

export async function PUT(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id, status } = await request.json()
    const validStatuses = ["New", "Contacted", "Qualified", "Won", "Lost"]

    if (!id || !validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 })
    }

    const data = await fs.readFile(LEADS_FILE, "utf-8")
    const leads = JSON.parse(data) as Array<{ id: string; status: string }>

    const leadIndex = leads.findIndex((l) => l.id === id)
    if (leadIndex === -1) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 })
    }

    leads[leadIndex].status = status
    await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2))

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
