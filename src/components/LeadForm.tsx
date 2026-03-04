"use client"

import { useState } from "react"
import { siteConfig } from "../../config/site-config"
import { gtmEvent, fbPixelEvent } from "@/lib/tracking"

export default function LeadForm({ id = "lead-form" }: { id?: string }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("submitting")
    setErrorMsg("")

    try {
      // Capture UTM params from URL
      const params = new URLSearchParams(window.location.search)
      const utmParams = {
        utm_source: params.get("utm_source") || "",
        utm_medium: params.get("utm_medium") || "",
        utm_campaign: params.get("utm_campaign") || "",
        utm_term: params.get("utm_term") || "",
        utm_content: params.get("utm_content") || "",
      }

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          sourceUrl: window.location.href,
          ...utmParams,
        }),
      })

      if (res.status === 429) {
        setStatus("error")
        setErrorMsg("Too many submissions. Please try again later.")
        return
      }

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Something went wrong")
      }

      setStatus("success")
      gtmEvent("lead_submitted", { service: siteConfig.serviceType })
      fbPixelEvent("Lead", { content_name: siteConfig.serviceType })

      // Redirect to thank-you page after brief delay
      setTimeout(() => {
        window.location.href = "/thank-you"
      }, 1500)
    } catch (err) {
      setStatus("error")
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please call us instead.")
    }
  }

  if (status === "success") {
    return (
      <div id={id} className="rounded-2xl bg-green-50 p-8 text-center border border-green-200">
        <div className="text-4xl mb-3">&#10003;</div>
        <h3 className="text-xl font-bold text-green-800 mb-2">
          Thanks {formData.name}!
        </h3>
        <p className="text-green-700">
          We&apos;ll call you within 15 minutes.
        </p>
      </div>
    )
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 md:p-8 shadow-xl border border-gray-100"
    >
      <h3 className="text-xl font-bold text-gray-900 mb-1 text-center">
        Get Your Free Estimate
      </h3>
      <p className="text-sm text-gray-500 mb-5 text-center">
        Fast response — usually within 15 minutes
      </p>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Your Name *"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
        />
        <input
          type="tel"
          placeholder="Phone Number *"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
        />
        <input
          type="email"
          placeholder="Email (optional)"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
        />
        <textarea
          placeholder="Briefly describe your project..."
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition resize-none"
        />
      </div>

      {status === "error" && (
        <p className="mt-3 text-sm text-red-600">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-4 w-full rounded-lg bg-[--accent-color] px-6 py-4 text-lg font-bold text-white shadow-lg hover:opacity-90 transition disabled:opacity-50"
        style={{ "--accent-color": siteConfig.accentColor } as React.CSSProperties}
      >
        {status === "submitting" ? "Sending..." : "Get My Free Estimate →"}
      </button>

      <p className="mt-3 text-xs text-gray-400 text-center">
        No spam. No obligation. 100% free.
      </p>
    </form>
  )
}
