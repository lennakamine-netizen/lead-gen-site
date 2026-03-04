"use client"

import { siteConfig } from "../../config/site-config"

export function trackCallClick() {
  if (typeof window === "undefined") return

  const params = new URLSearchParams(window.location.search)

  // Fire and forget — don't block the call
  fetch("/api/calls", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      phoneNumber: siteConfig.phone,
      pageUrl: window.location.href,
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
    }),
  }).catch(() => {
    // Silently fail — don't block the call
  })
}
