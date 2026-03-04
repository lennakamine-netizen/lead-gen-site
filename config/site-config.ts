export const siteConfig = {
  // ===== BUSINESS INFO =====
  businessName: "ABC Roofing Co.",
  phone: "(555) 123-4567",
  email: "info@abcroofing.com",
  city: "Austin",
  state: "TX",
  serviceType: "Roofing",
  licenseNumber: "LIC #123456",
  address: "123 Main St, Austin, TX 78701",
  serviceArea: "Austin and surrounding areas",
  hoursOfOperation: "Mon–Sat: 7AM–7PM | Sun: 9AM–5PM",
  yearEstablished: "2004",

  // ===== BRANDING =====
  primaryColor: "#1e40af",  // Blue — change per client
  accentColor: "#f59e0b",   // Amber — change per client

  // ===== TRACKING =====
  googleTagManagerId: "GTM-XXXXXXX",
  facebookPixelId: "000000000000000",

  // ===== NOTIFICATIONS =====
  notificationEmail: "owner@abcroofing.com",
  webhookUrl: "",  // Optional: Zapier/Make webhook URL
  resendApiKey: process.env.RESEND_API_KEY || "",

  // ===== ADMIN =====
  adminPassword: process.env.ADMIN_PASSWORD || "changeme123",

  // ===== TWILIO (Optional) =====
  twilioAccountSid: process.env.TWILIO_ACCOUNT_SID || "",
  twilioAuthToken: process.env.TWILIO_AUTH_TOKEN || "",
  twilioNumber: "",  // e.g., "+15551234567"

  // ===== SEO =====
  siteUrl: "https://www.abcroofing.com",
  metaTitle: "Austin's #1 Rated Roofing Company | Free Estimates | ABC Roofing Co.",
  metaDescription:
    "Austin's most trusted roofing company. Licensed & insured. 5-star rated. Free estimates and same-day service. Call (555) 123-4567.",
  ogImage: "/og-image.jpg",

  // ===== PROMO =====
  promoText: "$250 Off Your First Roofing Service",
  promoDisclaimer: "Limited time offer. Cannot be combined with other discounts.",

  // ===== SERVICES =====
  services: [
    {
      title: "Roof Repair",
      description: "Fast, reliable repairs for leaks, storm damage, and general wear. We fix it right the first time.",
      icon: "wrench",
    },
    {
      title: "Roof Replacement",
      description: "Complete tear-off and replacement with premium materials and industry-leading warranties.",
      icon: "home",
    },
    {
      title: "Roof Inspection",
      description: "Thorough inspections with detailed reports. Perfect for home buyers and insurance claims.",
      icon: "clipboard",
    },
    {
      title: "Storm Damage",
      description: "Emergency storm damage repair and insurance claim assistance. We work directly with your insurer.",
      icon: "cloud",
    },
    {
      title: "Gutter Services",
      description: "Gutter installation, repair, and cleaning to protect your home's foundation and landscaping.",
      icon: "droplet",
    },
    {
      title: "Commercial Roofing",
      description: "Flat roofs, TPO, EPDM, and metal roofing for businesses and commercial properties.",
      icon: "building",
    },
  ],

  // ===== TESTIMONIALS =====
  testimonials: [
    {
      name: "Sarah M.",
      rating: 5,
      quote:
        "They replaced our entire roof in one day. Professional crew, fair price, and the roof looks amazing. Highly recommend!",
      location: "Austin, TX",
    },
    {
      name: "James R.",
      rating: 5,
      quote:
        "Called about a leak on Saturday and they were out within 2 hours. Fixed it on the spot. Best service I've ever had.",
      location: "Round Rock, TX",
    },
    {
      name: "Maria L.",
      rating: 5,
      quote:
        "They helped us navigate the insurance claim process and made everything stress-free. Our new roof is beautiful.",
      location: "Cedar Park, TX",
    },
  ],

  // ===== WHY CHOOSE US =====
  differentiators: [
    {
      title: "20+ Years Experience",
      description: "Two decades of trusted roofing service in the Austin area.",
      icon: "award",
    },
    {
      title: "100% Satisfaction Guarantee",
      description: "Not happy? We'll make it right — no questions asked.",
      icon: "shield",
    },
    {
      title: "Background-Checked Crews",
      description: "Every team member is vetted, insured, and trained to the highest standards.",
      icon: "users",
    },
    {
      title: "Financing Available",
      description: "Flexible payment plans so you can get the roof you need today.",
      icon: "dollar",
    },
  ],

  // ===== FAQs =====
  faqs: [
    {
      question: "How much does a new roof cost?",
      answer:
        "The cost depends on roof size, materials, and complexity. Most residential roofs in the Austin area range from $8,000–$25,000. We provide free, no-obligation estimates.",
    },
    {
      question: "How long does a roof replacement take?",
      answer:
        "Most residential roof replacements are completed in 1–2 days. Larger or more complex projects may take 3–5 days. We'll give you a clear timeline before we start.",
    },
    {
      question: "Do you work with insurance companies?",
      answer:
        "Yes! We have extensive experience working with all major insurance companies. We'll help you with the claims process from start to finish.",
    },
    {
      question: "What roofing materials do you offer?",
      answer:
        "We install asphalt shingles, metal roofing, tile, slate, and flat roof systems (TPO, EPDM). We'll help you choose the best material for your home and budget.",
    },
    {
      question: "Are you licensed and insured?",
      answer:
        "Absolutely. We are fully licensed, bonded, and insured. We carry general liability and workers' compensation coverage for your complete protection.",
    },
  ],
} as const

export type SiteConfig = typeof siteConfig
