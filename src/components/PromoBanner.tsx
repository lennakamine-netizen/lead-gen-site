import { siteConfig } from "../../config/site-config"

export default function PromoBanner() {
  return (
    <section
      className="py-12 md:py-16 text-white"
      style={{
        background: `linear-gradient(135deg, ${siteConfig.primaryColor} 0%, ${siteConfig.primaryColor}cc 100%)`,
      }}
    >
      <div className="mx-auto max-w-4xl px-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-white/70 mb-2">
          Limited Time Offer
        </p>
        <h2 className="text-3xl font-extrabold md:text-4xl mb-3">
          {siteConfig.promoText}
        </h2>
        <p className="text-white/80 mb-6">
          {siteConfig.promoDisclaimer}
        </p>
        <a
          href="#lead-form"
          className="inline-block rounded-lg px-8 py-4 text-lg font-bold shadow-lg transition hover:opacity-90"
          style={{ backgroundColor: siteConfig.accentColor, color: "#fff" }}
        >
          Claim This Offer →
        </a>
      </div>
    </section>
  )
}
