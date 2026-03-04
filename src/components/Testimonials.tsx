import { siteConfig } from "../../config/site-config"
import { Icon } from "@/lib/icons"

export default function Testimonials() {
  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            What Our Customers Say
          </h2>
          <div className="mt-3 flex items-center justify-center gap-2 text-gray-600">
            <div className="flex" style={{ color: siteConfig.accentColor }}>
              {[...Array(5)].map((_, i) => (
                <Icon key={i} name="star" className="w-5 h-5" />
              ))}
            </div>
            <span className="font-semibold">5.0</span>
            <span>on Google &amp; Yelp</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-xl bg-white p-6 shadow-md border border-gray-100"
            >
              <div className="flex mb-3" style={{ color: siteConfig.accentColor }}>
                {[...Array(t.rating)].map((_, j) => (
                  <Icon key={j} name="star" className="w-5 h-5" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="border-t pt-3">
                <p className="font-semibold text-gray-900">{t.name}</p>
                <p className="text-sm text-gray-500">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
