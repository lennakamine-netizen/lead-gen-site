import { siteConfig } from "../../config/site-config"
import { Icon } from "@/lib/icons"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Business Info */}
          <div>
            <h3 className="text-lg font-bold mb-3">{siteConfig.businessName}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {siteConfig.city}&apos;s trusted {siteConfig.serviceType.toLowerCase()} professionals.
              Serving {siteConfig.serviceArea}.
            </p>
            <p className="mt-3 text-xs text-gray-500">{siteConfig.licenseNumber}</p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-3">Contact Us</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <a
                href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Icon name="phone" className="w-4 h-4" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 hover:text-white transition"
              >
                <span className="w-4 h-4 flex-shrink-0">✉</span>
                {siteConfig.email}
              </a>
              <p>{siteConfig.address}</p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-bold mb-3">Hours of Operation</h3>
            <p className="text-sm text-gray-400">{siteConfig.hoursOfOperation}</p>
            <p className="mt-3 text-sm text-gray-400">
              Serving {siteConfig.serviceArea}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
