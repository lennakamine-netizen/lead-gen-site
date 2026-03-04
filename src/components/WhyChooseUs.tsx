import { siteConfig } from "../../config/site-config"
import { Icon } from "@/lib/icons"

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Why Choose {siteConfig.businessName}
          </h2>
          <p className="mt-3 text-lg text-gray-600">
            Here&apos;s what sets us apart from the competition.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.differentiators.map((item, i) => (
            <div key={i} className="text-center">
              <div
                className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full"
                style={{ backgroundColor: siteConfig.primaryColor + "15", color: siteConfig.primaryColor }}
              >
                <Icon name={item.icon} className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
