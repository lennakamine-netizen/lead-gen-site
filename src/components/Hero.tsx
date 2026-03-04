import { siteConfig } from "../../config/site-config"
import LeadForm from "./LeadForm"
import { Icon } from "@/lib/icons"

const trustBadges = [
  { text: "Licensed & Insured", icon: "shield" },
  { text: "5-Star Rated", icon: "star" },
  { text: "Free Estimates", icon: "check" },
  { text: "Same-Day Service", icon: "check" },
]

export default function Hero() {
  return (
    <section className="relative bg-gray-900 overflow-hidden">
      {/* Background overlay */}
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background: `linear-gradient(135deg, ${siteConfig.primaryColor} 0%, ${siteConfig.primaryColor}dd 50%, ${siteConfig.primaryColor}99 100%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="text-white">
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
              {siteConfig.city}&apos;s #1 Rated{" "}
              <span
                className="inline-block"
                style={{ color: siteConfig.accentColor }}
              >
                {siteConfig.serviceType}
              </span>{" "}
              Company
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/90 max-w-lg">
              Fast, reliable {siteConfig.serviceType.toLowerCase()} service you
              can trust. Licensed professionals, free estimates, and same-day
              service available.
            </p>

            {/* Click to call */}
            <a
              href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-4 text-lg font-bold shadow-lg hover:bg-gray-50 transition"
              style={{ color: siteConfig.primaryColor }}
            >
              <Icon name="phone" className="w-5 h-5" />
              Call Now: {siteConfig.phone}
            </a>

            {/* Trust badges */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {trustBadges.map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 backdrop-blur-sm"
                >
                  <Icon
                    name={badge.icon}
                    className="w-4 h-4 flex-shrink-0"
                  />
                  <span className="text-xs font-medium">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Lead form */}
          <div>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  )
}
