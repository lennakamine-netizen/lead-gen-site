export const siteConfig = {
  // =========================================================
  // CLIENT CONFIGURATION TEMPLATE
  // Copy this file to /clients/<client-name>/site-config.ts
  // Fill in all values below, then run: ./deploy.sh <client-name>
  // =========================================================

  // ===== BUSINESS INFO =====
  // The client's business name as it should appear everywhere on the site
  businessName: "CHANGE ME — Business Name",

  // Primary phone number (formatted for display)
  phone: "(555) 000-0000",

  // Business email address
  email: "info@example.com",

  // City where the business is located (used in headlines and SEO)
  city: "Your City",

  // State abbreviation
  state: "TX",

  // Type of service — appears in headlines: "[City]'s #1 Rated [serviceType] Company"
  // Examples: "Roofing", "HVAC", "Plumbing", "Electrical", "Painting", "Landscaping"
  serviceType: "Roofing",

  // License number displayed in footer
  licenseNumber: "LIC #000000",

  // Full street address
  address: "123 Main St, Your City, TX 00000",

  // Service area description (shown in footer and SEO)
  serviceArea: "Your City and surrounding areas",

  // Hours of operation (shown in footer)
  hoursOfOperation: "Mon–Sat: 7AM–7PM | Sun: 9AM–5PM",

  // Year business was established
  yearEstablished: "2020",

  // ===== BRANDING =====
  // Primary brand color (hex) — used for header, buttons, backgrounds
  // Tools: https://coolors.co or https://colorhunt.co
  primaryColor: "#1e40af",

  // Accent color (hex) — used for CTAs and highlights
  accentColor: "#f59e0b",

  // ===== TRACKING =====
  // Google Tag Manager container ID — get from tagmanager.google.com
  googleTagManagerId: "GTM-XXXXXXX",

  // Facebook Pixel ID — get from business.facebook.com > Events Manager
  facebookPixelId: "000000000000000",

  // ===== NOTIFICATIONS =====
  // Email address to receive lead notifications
  notificationEmail: "owner@example.com",

  // Optional: Zapier/Make webhook URL to forward leads to a CRM
  // Leave empty string if not used
  webhookUrl: "",

  // Resend API key for email notifications — use env variable in production
  // Get from https://resend.com/api-keys
  resendApiKey: process.env.RESEND_API_KEY || "",

  // ===== ADMIN DASHBOARD =====
  // Password for /admin dashboard — use env variable in production
  adminPassword: process.env.ADMIN_PASSWORD || "changeme123",

  // ===== TWILIO (Optional Call Tracking) =====
  // Leave empty strings to use simple click tracking instead
  twilioAccountSid: process.env.TWILIO_ACCOUNT_SID || "",
  twilioAuthToken: process.env.TWILIO_AUTH_TOKEN || "",
  // Twilio phone number in E.164 format, e.g., "+15551234567"
  twilioNumber: "",

  // ===== SEO =====
  // Full production URL (no trailing slash)
  siteUrl: "https://www.example.com",

  // Page title tag — include city, service, and business name for SEO
  metaTitle: "Your City's #1 Rated Roofing Company | Free Estimates | Business Name",

  // Meta description — 150-160 characters, include phone number
  metaDescription:
    "Your City's most trusted roofing company. Licensed & insured. 5-star rated. Free estimates and same-day service. Call (555) 000-0000.",

  // Open Graph image path (relative to public/)
  ogImage: "/og-image.jpg",

  // ===== PROMO BANNER =====
  // Promotional text shown in the urgency banner
  promoText: "$250 Off Your First Service",

  // Disclaimer shown below the promo
  promoDisclaimer: "Limited time offer. Cannot be combined with other discounts.",

  // ===== SERVICES =====
  // 4-6 services with title, description, and icon name
  // Available icons: wrench, home, clipboard, cloud, droplet, building,
  //                  award, shield, users, dollar, phone, star, check
  services: [
    {
      title: "Service One",
      description: "Description of the first service you offer. Keep it to 1-2 sentences.",
      icon: "wrench",
    },
    {
      title: "Service Two",
      description: "Description of the second service. Focus on benefits, not just features.",
      icon: "home",
    },
    {
      title: "Service Three",
      description: "Description of the third service. Mention speed, quality, or guarantees.",
      icon: "clipboard",
    },
    {
      title: "Service Four",
      description: "Description of the fourth service.",
      icon: "cloud",
    },
    {
      title: "Service Five",
      description: "Description of the fifth service.",
      icon: "droplet",
    },
    {
      title: "Service Six",
      description: "Description of the sixth service.",
      icon: "building",
    },
  ],

  // ===== TESTIMONIALS =====
  // 3 customer testimonials with name, star rating (1-5), quote, and location
  testimonials: [
    {
      name: "Customer A.",
      rating: 5,
      quote: "Paste a real customer review here. Keep it authentic and specific.",
      location: "Your City, TX",
    },
    {
      name: "Customer B.",
      rating: 5,
      quote: "Another real review. Mention speed, quality, price, or professionalism.",
      location: "Nearby City, TX",
    },
    {
      name: "Customer C.",
      rating: 5,
      quote: "A third review. Try to highlight different selling points in each.",
      location: "Your City, TX",
    },
  ],

  // ===== WHY CHOOSE US =====
  // 3-4 differentiators with title, description, and icon
  differentiators: [
    {
      title: "XX+ Years Experience",
      description: "Brief description of this differentiator.",
      icon: "award",
    },
    {
      title: "100% Satisfaction Guarantee",
      description: "Brief description of the guarantee.",
      icon: "shield",
    },
    {
      title: "Background-Checked Crews",
      description: "Brief description of crew vetting.",
      icon: "users",
    },
    {
      title: "Financing Available",
      description: "Brief description of financing options.",
      icon: "dollar",
    },
  ],

  // ===== FAQs =====
  // 5 frequently asked questions relevant to the service type
  faqs: [
    {
      question: "How much does [service] cost?",
      answer: "Describe typical pricing ranges and mention free estimates.",
    },
    {
      question: "How long does [service] take?",
      answer: "Describe typical timelines.",
    },
    {
      question: "Do you work with insurance companies?",
      answer: "Describe your insurance process if applicable.",
    },
    {
      question: "What [materials/brands] do you offer?",
      answer: "List your options.",
    },
    {
      question: "Are you licensed and insured?",
      answer: "Confirm licensing, bonding, insurance coverage.",
    },
  ],
} as const

export type SiteConfig = typeof siteConfig
