import { siteConfig } from "../../config/site-config"
import { Icon } from "@/lib/icons"

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 flex items-center justify-between h-16">
        <a href="/" className="text-xl font-bold" style={{ color: siteConfig.primaryColor }}>
          {siteConfig.businessName}
        </a>
        <div className="flex items-center gap-4">
          <a
            href="#lead-form"
            className="hidden sm:inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: siteConfig.accentColor }}
          >
            Free Estimate
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
            className="flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: siteConfig.primaryColor }}
          >
            <Icon name="phone" className="w-4 h-4" />
            <span className="hidden sm:inline">{siteConfig.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>
    </header>
  )
}
