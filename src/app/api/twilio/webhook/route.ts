import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"
import { v4 as uuidv4 } from "uuid"
import { siteConfig } from "../../../../../config/site-config"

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
  // Only process if Twilio is configured
  if (!siteConfig.twilioAccountSid) {
    return NextResponse.json({ error: "Twilio not configured" }, { status: 404 })
  }

  try {
    const formData = await request.formData()

    const callRecord = {
      id: uuidv4(),
      type: "twilio",
      callSid: formData.get("CallSid") || "",
      callerNumber: formData.get("From") || "",
      calledNumber: formData.get("To") || "",
      callStatus: formData.get("CallStatus") || "",
      callDuration: formData.get("CallDuration") || "0",
      recordingUrl: formData.get("RecordingUrl") || "",
      direction: formData.get("Direction") || "",
      timestamp: new Date().toISOString(),
    }

    const calls = await readCalls()
    calls.push(callRecord)
    await writeCalls(calls)

    // Respond with TwiML to connect the call to the business number
    const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Dial>${siteConfig.phone.replace(/\D/g, "")}</Dial>
</Response>`

    return new NextResponse(twiml, {
      status: 200,
      headers: { "Content-Type": "text/xml" },
    })
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
