import { siteConfig } from "../../config/site-config"
import { Icon } from "@/lib/icons"

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Our {siteConfig.serviceType} Services
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            Professional {siteConfig.serviceType.toLowerCase()} solutions for
            homeowners and businesses in {siteConfig.city} and surrounding areas.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, i) => (
            <div
              key={i}
              className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition"
            >
              <div
                className="mb-4 inline-flex rounded-lg p-3"
                style={{ backgroundColor: siteConfig.primaryColor + "10", color: siteConfig.primaryColor }}
              >
                <Icon name={service.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                {service.description}
              </p>
              <a
                href="#lead-form"
                className="inline-flex items-center text-sm font-semibold transition hover:gap-2"
                style={{ color: siteConfig.primaryColor }}
              >
                Get a Free Quote
                <span className="ml-1">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
