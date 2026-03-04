import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"
import { v4 as uuidv4 } from "uuid"

const CALLS_FILE = path.join(process.cwd(), "data", "calls.json")

async function readCalls(): Promise<unknown[]> {
  try {
    const data = await fs.readFile(CALLS_FILE, "utf-8")
    return JSON.parse(data)
  } catch {
    return []
  }
}

async function writeCalls(calls: unknown[]) {
  await fs.mkdir(path.dirname(CALLS_FILE), { recursive: true })
  await fs.writeFile(CALLS_FILE, JSON.stringify(calls, null, 2))
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { phoneNumber, pageUrl, utm_source, utm_medium, utm_campaign } = body

    const userAgent = request.headers.get("user-agent") || ""
    const isMobile = /mobile|android|iphone|ipad/i.test(userAgent)

    const callRecord = {
      id: uuidv4(),
      type: "click",
      phoneNumber: phoneNumber || "",
      pageUrl: pageUrl || "",
      utm_source: utm_source || "",
      utm_medium: utm_medium || "",
      utm_campaign: utm_campaign || "",
      deviceType: isMobile ? "mobile" : "desktop",
      timestamp: new Date().toISOString(),
    }

    const calls = await readCalls()
    calls.push(callRecord)
    await writeCalls(calls)

    return NextResponse.json({ success: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}

// GET endpoint for admin dashboard
export async function GET(request: NextRequest) {
  const hasSession = request.cookies.get("admin_session")?.value
  if (!hasSession) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const calls = await readCalls()
  return NextResponse.json(calls)
}
