import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"
import { v4 as uuidv4 } from "uuid"
import { siteConfig } from "../../../../config/site-config"

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json")

// In-memory rate limit store (resets on server restart)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW = 60 * 60 * 1000 // 1 hour

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW })
    return false
  }

  entry.count++
  return entry.count > RATE_LIMIT_MAX
}

function isValidUSPhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, "")
  return cleaned.length === 10 || (cleaned.length === 11 && cleaned.startsWith("1"))
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

async function readLeads(): Promise<unknown[]> {
  try {
    const data = await fs.readFile(LEADS_FILE, "utf-8")
    return JSON.parse(data)
  } catch {
    return []
  }
}

async function writeLeads(leads: unknown[]) {
  await fs.mkdir(path.dirname(LEADS_FILE), { recursive: true })
  await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2))
}

async function sendEmailNotification(lead: Record<string, string>) {
  if (!siteConfig.resendApiKey) return

  try {
    const { Resend } = await import("resend")
    const resend = new Resend(siteConfig.resendApiKey)

    await resend.emails.send({
      from: `${siteConfig.businessName} Leads <onboarding@resend.dev>`,
      to: siteConfig.notificationEmail,
      subject: `New Lead: ${lead.name} — ${siteConfig.serviceType} in ${siteConfig.city}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: ${siteConfig.primaryColor}; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 20px;">New Lead Received</h1>
            <p style="margin: 5px 0 0; opacity: 0.8;">${siteConfig.businessName}</p>
          </div>
          <div style="padding: 20px; border: 1px solid #e5e7eb; border-top: 0; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #6b7280; width: 120px;">Name</td><td style="padding: 8px 0; font-weight: bold;">${lead.name}</td></tr>
              <tr><td style="padding: 8px 0; color: #6b7280;">Phone</td><td style="padding: 8px 0; font-weight: bold;"><a href="tel:${lead.phone}">${lead.phone}</a></td></tr>
              ${lead.email ? `<tr><td style="padding: 8px 0; color: #6b7280;">Email</td><td style="padding: 8px 0;"><a href="mailto:${lead.email}">${lead.email}</a></td></tr>` : ""}
              ${lead.message ? `<tr><td style="padding: 8px 0; color: #6b7280;">Message</td><td style="padding: 8px 0;">${lead.message}</td></tr>` : ""}
              <tr><td style="padding: 8px 0; color: #6b7280;">Source</td><td style="padding: 8px 0; font-size: 12px;">${lead.sourceUrl || "Direct"}</td></tr>
              ${lead.utm_source ? `<tr><td style="padding: 8px 0; color: #6b7280;">UTM Source</td><td style="padding: 8px 0; font-size: 12px;">${lead.utm_source} / ${lead.utm_medium} / ${lead.utm_campaign}</td></tr>` : ""}
            </table>
            <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #e5e7eb; text-align: center;">
              <a href="tel:${lead.phone}" style="display: inline-block; background: ${siteConfig.primaryColor}; color: white; padding: 10px 24px; border-radius: 6px; text-decoration: none; font-weight: bold;">Call ${lead.name} Now</a>
            </div>
          </div>
        </div>
      `,
    })
  } catch (err) {
    console.error("Failed to send email notification:", err)
  }
}

async function sendWebhook(lead: Record<string, unknown>) {
  if (!siteConfig.webhookUrl) return

  try {
    await fetch(siteConfig.webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    })
  } catch (err) {
    console.error("Failed to send webhook:", err)
  }
}

export async function POST(request: NextRequest) {
  // Rate limiting
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 }
    )
  }

  try {
    const body = await request.json()

    // Validate required fields
    const { name, phone, email, message, sourceUrl, utm_source, utm_medium, utm_campaign, utm_term, utm_content } = body

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 })
    }

    if (!phone || !isValidUSPhone(phone)) {
      return NextResponse.json(
        { error: "A valid US phone number is required" },
        { status: 400 }
      )
    }

    if (email && !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      )
    }

    // Build lead object
    const lead = {
      id: uuidv4(),
      name: name.trim(),
      phone: phone.trim(),
      email: email?.trim() || "",
      message: message?.trim() || "",
      sourceUrl: sourceUrl || "",
      utm_source: utm_source || "",
      utm_medium: utm_medium || "",
      utm_campaign: utm_campaign || "",
      utm_term: utm_term || "",
      utm_content: utm_content || "",
      ip,
      status: "New",
      timestamp: new Date().toISOString(),
    }

    // Store lead
    const leads = await readLeads()
    leads.push(lead)
    await writeLeads(leads)

    // Send notifications (don't await — fire and forget for faster response)
    sendEmailNotification(lead as unknown as Record<string, string>)
    sendWebhook(lead)

    return NextResponse.json(
      { message: `Thanks ${lead.name}! We'll call you within 15 minutes.`, id: lead.id },
      { status: 201 }
    )
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 })
}
