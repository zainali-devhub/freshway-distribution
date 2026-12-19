import {
  complianceHighlights,
  departmentMosaicCards,
  orderFlowSteps,
  quickCategoryLinks,
  tradeChannels,
  tradeMetrics,
} from "@/data/freshway-data"
import {
  fulfilmentFaqs,
  loadTierOptions,
} from "@/data/freshway-phase2-data"
import {
  corporateRegistryDetails,
  tradeGovernancePillars,
} from "@/data/freshway-phase3-data"
import { freshwayProducts } from "@/data/products-data"
import type {
  CmsPageConfig,
  CmsProductRecord,
  CmsSectionRecord,
  CmsSiteSettings,
} from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

export const defaultCmsSettings: CmsSiteSettings = {
  name: siteConfig.name,
  shortName: siteConfig.shortName,
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  companyNumber: siteConfig.companyNumber,
  sicCode: siteConfig.sicCode,
  sicDescription: siteConfig.sicDescription,
  address: { ...siteConfig.address },
  contact: {
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    hours: siteConfig.contact.hours,
  },
  branding: {
    logoLightUrl: "/images/logo-light.png",
    logoDarkUrl: "/images/logo-dark.png",
    headerCtaLabel: "Open Order Desk",
    headerCtaHref: "/order-desk",
    footerStatement: siteConfig.description,
    footerCtaLabel: "Submit Wholesale Stock Enquiry",
    footerCtaHref: "/order-desk",
    copyrightNote: "Incorporated in England & Wales.",
  },
  socials: [],
  footerLinksTitle: "Wholesale Divisions",
  footerLinks: quickCategoryLinks.map((c, idx) => ({
    id: `fl-fw-${idx}`,
    label: c.label,
    href: c.href,
    visible: true,
  })),
}

export const defaultCmsPages: CmsPageConfig[] = [
  {
    slug: "/",
    navLabel: "Home",
    metaTitle: `${siteConfig.name} | Birmingham FMCG Food, Beverage & Trade Wholesale`,
    metaDescription: siteConfig.description,
    visible: true,
    sortOrder: 0,
  },
  {
    slug: "/products",
    navLabel: "Products",
    metaTitle: "Products",
    metaDescription: `Search and filter soft drinks, confectionery, ambient pantry oils, catering lines, and licensed trade SKUs at ${siteConfig.name} in Birmingham.`,
    visible: true,
    sortOrder: 1,
  },
  {
    slug: "/fulfilment",
    navLabel: "Trade Fulfilment",
    metaTitle: "Trade Fulfilment",
    metaDescription: `Mixed carton picks, half-pallet consolidation, full pallet runs, and Birmingham B8 2TT trade collection workflows at ${siteConfig.name}.`,
    visible: true,
    sortOrder: 2,
  },
  {
    slug: "/company",
    navLabel: "Company & Compliance",
    metaTitle: "Company & Compliance",
    metaDescription: `Official Companies House registration (${siteConfig.companyNumber}), Birmingham depot operations, and SIC ${siteConfig.sicCode} trade verification standards at ${siteConfig.name}.`,
    visible: true,
    sortOrder: 3,
  },
  {
    slug: "/order-desk",
    navLabel: "Order Desk",
    metaTitle: "Order Desk",
    metaDescription: `Compile a mixed-case or pallet wholesale food, beverage, snacks, and licensed trade enquiry at ${siteConfig.name} in Birmingham.`,
    visible: true,
    sortOrder: 4,
  },
]

export const defaultCmsSections: CmsSectionRecord[] = [
  {
    id: "home.hero",
    pageSlug: "/",
    title: "Freshway Panoramic Hero",
    description: "Main headline, CTAs, category jump pills & Birmingham warehouse banner.",
    sortOrder: 0,
    visible: true,
    data: {
      badgePrimary: `SIC ${siteConfig.sicCode} · BIRMINGHAM WHOLESALE HUB`,
      badgeSecondary: "B2B TRADE ACCOUNTS ONLY",
      headline: "Fast-Moving Food, Drinks & Licensed Trade Stock.",
      description: `${siteConfig.name} distributes commercial beverages, impulse snacks, ambient pantry staples, and compliant licensed lines from Birmingham (${siteConfig.address.postcode}) for UK retail and foodservice buyers.`,
      primaryCtaLabel: "Browse Wholesale Products",
      primaryCtaHref: "/products",
      secondaryCtaLabel: "Request Trade Quote",
      secondaryCtaHref: "/order-desk",
      heroImage: "/images/fw-warehouse-aisle.jpg",
      heroImageAlt:
        "High-bay commercial wholesale warehouse aisle stacked with boxed goods and pallet racking",
      bannerMetaRight: "Mixed Cases → Full Pallets",
      jumpLinks: quickCategoryLinks.map((c) => ({ ...c })),
    },
  },
  {
    id: "home.metrics",
    pageSlug: "/",
    title: "Trade Metrics Operational Strip",
    description: "4-column operational credentials strip under the hero.",
    sortOrder: 1,
    visible: true,
    data: {
      items: tradeMetrics.map((m) => ({ ...m })),
    },
  },
  {
    id: "home.mosaic",
    pageSlug: "/",
    title: "Five Core Wholesale Divisions Mosaic",
    description: "Featured beverage showcase card + 4 division photo cards.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "Five Core Wholesale Divisions",
      headline:
        "Everything Fast-Moving Convenience & Catering Buyers Need.",
      ctaLabel: "Browse All Products",
      ctaHref: "/products",
      departments: departmentMosaicCards.map((d) => ({ ...d })),
    },
  },
  {
    id: "home.flow",
    pageSlug: "/",
    title: "Interactive 3-Step Order Flow",
    description: "Step-by-step interactive workflow from verification to dispatch.",
    sortOrder: 3,
    visible: true,
    data: {
      eyebrow: "Streamlined Wholesale Process",
      headline:
        "From Trade Verification to Mixed-Pallet Dispatch in Three Clear Steps.",
      ctaLabel: "Fulfilment & Pallet Guide",
      ctaHref: "/fulfilment",
      steps: orderFlowSteps.map((s) => ({ ...s })),
    },
  },
  {
    id: "home.channels",
    pageSlug: "/",
    title: "Commercial Channels Split Accordion",
    description: "Retail, forecourt, licensed & hospitality outlet switcher.",
    sortOrder: 4,
    visible: true,
    data: {
      eyebrow: "Commercial Channels Supported",
      headline:
        "Tailored Case Assortments for Every Type of Trade Outlet.",
      ctaLabel: "Build Order for This Channel",
      channels: tradeChannels.map((c) => ({ ...c })),
    },
  },
  {
    id: "home.dossier",
    pageSlug: "/",
    title: "Birmingham Hub Accountability Dossier",
    description: "Warehouse photo paired with 4 corporate compliance highlights.",
    sortOrder: 5,
    visible: true,
    data: {
      badge: "BIRMINGHAM TRADE ACCOUNTABILITY",
      headline: "Verified UK Wholesaler Operating from East Birmingham.",
      description: `${siteConfig.name} operates exclusively for commercial trade buyers under UK SIC ${siteConfig.sicCode}, ensuring transparent business documentation, clean date rotation, and dependable stock staging.`,
      image: "/images/fw-pallet-depot.jpg",
      imageAlt:
        "Organized high-bay picking bins and pallet racks inside commercial distribution depot",
      ctaLabel: "View Company & Compliance",
      ctaHref: "/company",
      highlights: complianceHighlights.map((h) => ({ ...h })),
    },
  },
  {
    id: "home.cta",
    pageSlug: "/",
    title: "Homepage Claret Dispatch CTA Band",
    description: "Bottom conversion band routing directly to Order Desk.",
    sortOrder: 6,
    visible: true,
    data: {
      badge: `BIRMINGHAM ORDER DESK · ${siteConfig.address.postcode}`,
      headline: "Need Mixed Cases or Full Pallets Quoted Today?",
      description: `Select the departments your shop or outlet carries and send your itemised trade enquiry directly to ${siteConfig.name}.`,
      primaryLabel: "Open Trade Order Desk",
      primaryHref: "/order-desk",
      secondaryLabel: "Pallet & Fulfilment Info",
      secondaryHref: "/fulfilment",
    },
  },
  {
    id: "products.header",
    pageSlug: "/products",
    title: "Products Page Header Banner",
    description: "Top banner on /products.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Products",
      eyebrow: `SIC ${siteConfig.sicCode} · WHOLESALE SKU DIRECTORY`,
      title: "Search Case Packs, Pallet Capacities & Wholesale Stock.",
      description:
        "Filter across soft drinks, snacks, ambient pantry oils, foodservice catering, and verified licensed lines — then queue cases directly into our Order Desk.",
    },
  },
  {
    id: "products.directory",
    pageSlug: "/products",
    title: "Products Directory & Popover Filters",
    description: "Underlined tabs, popover refine filters, pagination & order queue.",
    sortOrder: 1,
    visible: true,
    data: {
      searchPlaceholder: "Search SKU, product title, pack size or channel...",
    },
  },
  {
    id: "products.cta",
    pageSlug: "/products",
    title: "Products Bottom CTA Banner",
    description: "Bottom banner on /products.",
    sortOrder: 2,
    visible: true,
    data: {
      badge: "BIRMINGHAM TRADE DESK",
      title: "Need Specific Case Pricing or Mixed-Pallet Availability?",
      description:
        "Submit your SKU queue directly at our Birmingham B8 2TT Order Desk for a commercial quotation.",
    },
  },
  {
    id: "fulfilment.header",
    pageSlug: "/fulfilment",
    title: "Trade Fulfilment Header",
    description: "Top banner on /fulfilment.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Trade Fulfilment",
      eyebrow: "BIRMINGHAM B8 2TT · MIXED CASE TO PALLET",
      title:
        "Flexible Trade Fulfilment from Mixed Cartons to Wrapped Pallets.",
      description:
        "See how we pack, combine, and stage soft drinks, confectionery, ambient groceries, and licensed cases for Birmingham collection or UK commercial dispatch.",
    },
  },
  {
    id: "fulfilment.estimator",
    pageSlug: "/fulfilment",
    title: "Load Tier Interactive Estimator",
    description: "3-tier carton/half-pallet/full-pallet comparison widget.",
    sortOrder: 1,
    visible: true,
    data: {
      eyebrow: "Interactive Order Scale Selector",
      headline:
        "Compare Carton Picks, Mixed Half-Pallets & Full Pallet Formats.",
      tiers: loadTierOptions.map((t) => ({ ...t })),
    },
  },
  {
    id: "fulfilment.guide",
    pageSlug: "/fulfilment",
    title: "Birmingham Dispatch Guide & FAQs",
    description: "Collection & UK pallet info paired with fulfilment FAQ accordion.",
    sortOrder: 2,
    visible: true,
    data: {
      image: "/images/fw-warehouse-aisle.jpg",
      imageAlt:
        "Clean wholesale distribution aisles prepared for mixed case and pallet loading",
      collectionTitle: `Depot Collection (${siteConfig.address.postcode})`,
      collectionDetail: `Confirmed trade orders can be pre-picked and staged for fast van loading at ${siteConfig.address.street}, Birmingham.`,
      dispatchTitle: "Midlands & UK Pallet Dispatch",
      dispatchDetail:
        "Wrapped mixed-case and full-pallet orders dispatched to commercial premises once account details are verified.",
      faqBadge: "TRADE FULFILMENT FAQ",
      faqHeadline: "Common Ordering & Collection Questions.",
      faqs: fulfilmentFaqs.map((f) => ({ ...f })),
    },
  },
  {
    id: "fulfilment.cta",
    pageSlug: "/fulfilment",
    title: "Fulfilment Bottom CTA Banner",
    description: "Bottom banner on /fulfilment.",
    sortOrder: 3,
    visible: true,
    data: {
      badge: "PALLET & CASE STAGING",
      title: "Ready to Build a Consolidated Trade Order?",
      description:
        "Specify whether you want Birmingham B8 2TT collection or commercial delivery when submitting your department list.",
    },
  },
  {
    id: "company.header",
    pageSlug: "/company",
    title: "Company & Compliance Header",
    description: "Top banner on /company.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Company & Compliance",
      eyebrow: `CO. NO. ${siteConfig.companyNumber} · BIRMINGHAM`,
      title: "UK Corporate Accountability & Responsible Trade Controls.",
      description: `${siteConfig.name} operates exclusively as a registered B2B wholesaler from ${siteConfig.address.full} under UK SIC ${siteConfig.sicCode}.`,
    },
  },
  {
    id: "company.registry",
    pageSlug: "/company",
    title: "Company Registry Dossier",
    description: "Companies House table paired with Birmingham hub photo & pillars.",
    sortOrder: 1,
    visible: true,
    data: {
      badge: "VERIFIED UK ENTITY",
      subtitle:
        "Publicly registered UK wholesale food, beverage & tobacco company incorporated in England & Wales.",
      image: "/images/fw-pallet-depot.jpg",
      imageAlt:
        "Freshway Distribution organised wholesale racking and Birmingham picking floor",
      rows: corporateRegistryDetails.map((r) => ({ ...r })),
    },
  },
  {
    id: "company.standards",
    pageSlug: "/company",
    title: "Trade Governance Controls Grid",
    description: "4 compliance & date-rotation governance cards.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "Quality, Compliance & Trade Integrity",
      headline: "Four Governance Controls Backing Every Dispatch.",
      pillars: tradeGovernancePillars.map((p) => ({ ...p })),
    },
  },
  {
    id: "company.cta",
    pageSlug: "/company",
    title: "Company Bottom CTA Banner",
    description: "Bottom banner on /company.",
    sortOrder: 3,
    visible: true,
    data: {
      badge: "NEW TRADE ACCOUNTS",
      title: "Register Your Retail or Catering Business for Wholesale Supply.",
      description:
        "Submit your business profile and department requirements at the Order Desk to prepare your initial trade quotation.",
    },
  },
  {
    id: "orderDesk.header",
    pageSlug: "/order-desk",
    title: "Order Desk Header",
    description: "Top banner on /order-desk.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Order Desk",
      eyebrow: "BIRMINGHAM B8 2TT · B2B QUOTATION BUILDER",
      title: "Build Your Wholesale Order Brief.",
      description:
        "Select your required product divisions, choose mixed-case or pallet tier, and generate a clean commercial brief for our Birmingham distribution desk.",
    },
  },
  {
    id: "orderDesk.workspace",
    pageSlug: "/order-desk",
    title: "Interactive Order Desk Builder",
    description: "Multi-department quotation form & Birmingham hub card.",
    sortOrder: 1,
    visible: true,
    data: {
      formTitle: "Department Selection & Business Details",
      submitLabel: "Prepare Trade Order Brief",
    },
  },
]

export const defaultCmsProducts: CmsProductRecord[] = freshwayProducts.map(
  (item, idx) => ({
    ...item,
    visible: true,
    sortOrder: idx,
  })
)

export function cloneDefault<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}
