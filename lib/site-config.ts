export const siteConfig = {
  name: "FRESHWAY DISTRIBUTION LTD",
  shortName: "Freshway Distribution",
  tagline: "Birmingham FMCG Food, Beverage & Licensed Trade Distribution",
  description:
    "Commercial B2B wholesale distribution of chilled and ambient groceries, soft drinks, confectionery, and licensed trade stock from St. Agathas Road, Birmingham across UK retail and hospitality outlets.",
  companyNumber: "17185040",
  sicCode: "46390",
  sicDescription: "Non-specialised wholesale of food, beverages and tobacco",
  address: {
    street: "73 St. Agathas Road",
    city: "Birmingham",
    region: "West Midlands",
    country: "England",
    postcode: "B8 2TT",
    full: "73 St. Agathas Road, Birmingham, England, B8 2TT",
  },
  contact: {
    phone: "",
    email: "",
    hours: "UK B2B Cash & Carry & Pallet Distribution",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Trade Fulfilment", href: "/fulfilment" },
    { label: "Company & Compliance", href: "/company" },
    { label: "Order Desk", href: "/order-desk" },
  ],
} as const

export type SiteConfig = typeof siteConfig
