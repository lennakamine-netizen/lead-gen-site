"use client"

import { useEffect } from "react"
import { siteConfig } from "../../../config/site-config"
import { Icon } from "@/lib/icons"
import { gtmEvent, fbPixelEvent } from "@/lib/tracking"

export default function ThankYou() {
  useEffect(() => {
    // Fire conversion events
    gtmEvent("conversion", { send_to: "lead_form_thank_you" })
    fbPixelEvent("Lead", { content_name: siteConfig.serviceType })

    // Auto-redirect after 10 seconds
    const timer = setTimeout(() => {
      window.location.href = "/"
    }, 10000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center">
        <div
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full"
          style={{ backgroundColor: siteConfig.primaryColor + "15", color: siteConfig.primaryColor }}
        >
          <Icon name="check" className="w-10 h-10" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Thank You!
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Your request has been received. One of our team members will call you
          within <strong>15 minutes</strong>.
        </p>

        <div className="rounded-xl bg-white p-6 shadow-md border border-gray-200 mb-6">
          <p className="text-sm text-gray-500 mb-2">Need immediate help?</p>
          <a
            href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
            className="inline-flex items-center gap-2 text-2xl font-bold transition hover:opacity-80"
            style={{ color: siteConfig.primaryColor }}
          >
            <Icon name="phone" className="w-6 h-6" />
            {siteConfig.phone}
          </a>
        </div>

        <p className="text-sm text-gray-400">
          Redirecting to homepage in 10 seconds...
        </p>
        <a
          href="/"
          className="mt-2 inline-block text-sm font-medium underline"
          style={{ color: siteConfig.primaryColor }}
        >
          Go back now
        </a>
      </div>
    </div>
  )
}
