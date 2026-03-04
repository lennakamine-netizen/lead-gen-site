"use client"

import { siteConfig } from "../../config/site-config"
import { Icon } from "@/lib/icons"
import { trackCallClick } from "@/lib/track-call"

export default function StickyCallButton() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <a
        href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
        onClick={trackCallClick}
        className="flex items-center justify-center gap-2 py-4 text-lg font-bold text-white shadow-2xl"
        style={{ backgroundColor: siteConfig.primaryColor }}
      >
        <Icon name="phone" className="w-5 h-5" />
        Call Now: {siteConfig.phone}
      </a>
    </div>
  )
}
