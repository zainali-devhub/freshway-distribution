export type FreshwayCategorySlug =
  | "all"
  | "beverages"
  | "snacks"
  | "licensed"
  | "pantry"
  | "catering"

export type FreshwayStockStatus = "In Stock" | "Trade Order" | "Allocation"

export interface FreshwayProduct {
  id: string
  sku: string
  name: string
  category: Exclude<FreshwayCategorySlug, "all">
  categoryLabel: string
  packSize: string
  unitsPerCase: number
  moqCases: number
  palletCases: number
  availability: FreshwayStockStatus
  storageZone: string
  channelFit: string
  image: string
  imageAlt: string
  description: string
  specs: string[]
  ageRestricted?: boolean
}

export const freshwayCategoryTabs: {
  id: FreshwayCategorySlug
  label: string
}[] = [
  { id: "all", label: "All Products" },
  { id: "beverages", label: "Soft Drinks & Energy" },
  { id: "snacks", label: "Snacks & Confectionery" },
  { id: "licensed", label: "Licensed & Tobacco" },
  { id: "pantry", label: "Ambient Pantry & Oils" },
  { id: "catering", label: "Catering & Kitchen" },
]

export const freshwayProducts: FreshwayProduct[] = [
  {
    id: "fw-bev-cola-330",
    sku: "FW-BEV-101",
    name: "Carbonated Cola & Citrus 330ml Impulse Trays",
    category: "beverages",
    categoryLabel: "Soft Drinks & Energy",
    packSize: "24 × 330ml Shrink-Wrapped Tray",
    unitsPerCase: 24,
    moqCases: 10,
    palletCases: 99,
    availability: "In Stock",
    storageZone: "Birmingham Bay A · Ambient Beverage",
    channelFit: "Convenience, Forecourts & Takeaways",
    image: "/images/fw-beverages-cooler.jpg",
    imageAlt: "Illuminated retail drinks fridge stocked with cans and bottled soft drinks",
    description:
      "Fast-moving 330ml carbonated cans curated for fridge-front impulse velocity and daily takeaway meal deal allocations.",
    specs: [
      "Tray shrink-film integrity checked prior to pallet wrap",
      "Standard 99-tray full-pallet height or mixed-layer picks",
      "Zero minimum per flavour when building mixed drink pallets",
    ],
  },
  {
    id: "fw-bev-energy-250",
    sku: "FW-BEV-104",
    name: "Functional Energy & Isotonic 250ml Cases",
    category: "beverages",
    categoryLabel: "Soft Drinks & Energy",
    packSize: "24 × 250ml Cans / 12 × 500ml PET",
    unitsPerCase: 24,
    moqCases: 6,
    palletCases: 108,
    availability: "In Stock",
    storageZone: "Birmingham Bay A · Chiller Ready",
    channelFit: "Forecourts, Petrol Stations & Kiosks",
    image: "/images/fw-beverages-cooler.jpg",
    imageAlt: "Convenience drinks coolers displaying carbonated energy cans and sports drinks",
    description:
      "High-margin stimulant energy cans and 500ml isotonic hydration lines built around forecourt and commuter traffic.",
    specs: [
      "Includes standard and sugar-free zero-calorie lines",
      "Compact 24-can outer footprint",
      "Ready for same-week Birmingham depot collection",
    ],
  },
  {
    id: "fw-bev-water-500",
    sku: "FW-BEV-108",
    name: "Still & Sparkling Mineral Water 500ml Multipacks",
    category: "beverages",
    categoryLabel: "Soft Drinks & Energy",
    packSize: "24 × 500ml Trade Cases",
    unitsPerCase: 24,
    moqCases: 10,
    palletCases: 72,
    availability: "Allocation",
    storageZone: "Birmingham Bay B · Bulk Liquids",
    channelFit: "Retail Counters, Cafés & Offices",
    image: "/images/fw-grocery-aisle.jpg",
    imageAlt: "Bright grocery aisle with bottled drinks and chilled beverage cases",
    description:
      "Reliable everyday 500ml screw-cap hydration cases suited to till-point grab shelves and hospitality event stock.",
    specs: [
      "Reinforced tray base for multi-tier transit stacking",
      "Compatible with mixed-drink pallet orders",
      "Steady commercial allocation year-round",
    ],
  },
  {
    id: "fw-snk-choc-24",
    sku: "FW-SNK-201",
    name: "Countertop Chocolate & Sweets Display Outers",
    category: "snacks",
    categoryLabel: "Snacks & Confectionery",
    packSize: "24 / 36 Countline Counter Boxes",
    unitsPerCase: 24,
    moqCases: 5,
    palletCases: 120,
    availability: "In Stock",
    storageZone: "Birmingham Zone C · Temperature Aware",
    channelFit: "Till Counters, Newsagents & Mini-Markets",
    image: "/images/fw-confectionery-aisle.jpg",
    imageAlt: "UK convenience confectionery aisle stocked with chocolates, biscuits, and cereal bars",
    description:
      "Core UK chocolate countlines and pocket confectionery packed inside perforated shelf-ready display cartons.",
    specs: [
      "Inspected date rotation before outbound release",
      "Stored away from direct heat sources",
      "High retail margin till-point impulse selection",
    ],
  },
  {
    id: "fw-snk-crisps-32",
    sku: "FW-SNK-206",
    name: "Savoury Grab-Bag Crisps & Sharing Cases",
    category: "snacks",
    categoryLabel: "Snacks & Confectionery",
    packSize: "32 × 45g Cartons / 15 × Sharing Bags",
    unitsPerCase: 32,
    moqCases: 6,
    palletCases: 42,
    availability: "In Stock",
    storageZone: "Birmingham Zone C · Light Dry Pick",
    channelFit: "Convenience Retail & Takeaways",
    image: "/images/fw-confectionery-aisle.jpg",
    imageAlt: "Packaged biscuits, crisps, and snack multipacks on supermarket shelving",
    description:
      "Rigid cardboard crisp outers protecting foil bags from compression during mixed-pallet haulage or van collection.",
    specs: [
      "Top-stacked lightly above heavy beverage cases",
      "Mixed flavour cartons across popular UK lines",
      "Perforated tear-front retail display format",
    ],
  },
  {
    id: "fw-lic-spirits-70",
    sku: "FW-LIC-301",
    name: "UK Duty-Paid Bottled Spirits & Mixers (70cl)",
    category: "licensed",
    categoryLabel: "Licensed & Tobacco",
    packSize: "6 × 70cl Divided Trade Cases",
    unitsPerCase: 6,
    moqCases: 3,
    palletCases: 80,
    availability: "In Stock",
    storageZone: "Controlled Vault D · B2B Verified (18+)",
    channelFit: "Off-Licences & Licensed Merchants",
    image: "/images/fw-licensed-trade.jpg",
    imageAlt: "Illuminated commercial shelves holding licensed glass spirit and mixer bottles",
    description:
      "Duty-paid house-pour spirit cases and glass tonic mixers distributed strictly to verified UK licensed retail accounts.",
    specs: [
      "Full UK duty-paid invoice documentation",
      "Partitioned divider cases protecting 70cl bottles",
      "Subject to account & licensing eligibility confirmation",
    ],
    ageRestricted: true,
  },
  {
    id: "fw-lic-tobacco-18",
    sku: "FW-LIC-305",
    name: "Compliant Tobacco & Rolling Master Outers",
    category: "licensed",
    categoryLabel: "Licensed & Tobacco",
    packSize: "10 × 20s Master Cartons / Rolling Boxes",
    unitsPerCase: 10,
    moqCases: 2,
    palletCases: 120,
    availability: "Trade Order",
    storageZone: "Controlled Vault D · SIC 46390 Track & Trace",
    channelFit: "Registered EO/FID UK Retail Accounts",
    image: "/images/fw-pallet-depot.jpg",
    imageAlt: "High-bay wholesale distribution racking organised for controlled trade picking",
    description:
      "Track-and-trace compliant tobacco wholesale lines strictly for verified B2B commercial outlets holding valid UK registrations.",
    specs: [
      "Mandatory Economic Operator & Facility ID check at Order Desk",
      "Zero public or walk-in consumer sales",
      "Consolidated invoicing alongside soft drinks & convenience lines",
    ],
    ageRestricted: true,
  },
  {
    id: "fw-pan-oils-1l",
    sku: "FW-PAN-401",
    name: "Retail Olive, Rapeseed & Sunflower Cooking Oils",
    category: "pantry",
    categoryLabel: "Ambient Pantry & Oils",
    packSize: "12 × 1L Retail Bottles (or 4 × 5L Containers)",
    unitsPerCase: 12,
    moqCases: 4,
    palletCases: 60,
    availability: "In Stock",
    storageZone: "Birmingham Bay B · Ambient Pantry",
    channelFit: "Independent Grocers & Mini-Markets",
    image: "/images/fw-cooking-oils.jpg",
    imageAlt: "Rows of bottled pure and extra virgin cooking oils on commercial shelf",
    description:
      "Shelf-ready retail cooking oil bottles alongside 5L culinary multi-pack drums supporting both corner grocers and local kitchens.",
    specs: [
      "Heavy-walled carton separators prevent transit leakage",
      "Available in both 1L retail packs and 5L catering bottles",
      "Clear best-before date coding per batch",
    ],
  },
  {
    id: "fw-pan-breakfast-12",
    sku: "FW-PAN-406",
    name: "Everyday Breakfast Cereals, Tea & Instant Coffee",
    category: "pantry",
    categoryLabel: "Ambient Pantry & Oils",
    packSize: "12 × Family Cereal Outers / 6 × Coffee Jars",
    unitsPerCase: 12,
    moqCases: 4,
    palletCases: 54,
    availability: "In Stock",
    storageZone: "Birmingham Bay B · Dry Goods",
    channelFit: "Corner Markets, Cafés & Hospitality",
    image: "/images/fw-grocery-aisle.jpg",
    imageAlt: "Stocked grocery aisle featuring cereals, tea, coffee, and store cupboard cartons",
    description:
      "Essential daily store cupboard boxes covering family cereals, boxed tea bags, and instant coffee jars for neighbourhood retailers.",
    specs: [
      "Mixed-case consolidation across pantry & beverage lines",
      "Dry-bay pallet protection against moisture",
      "Consistent everyday retail demand SKU mix",
    ],
  },
  {
    id: "fw-cat-sauces-a10",
    sku: "FW-CAT-501",
    name: "Foodservice A10 Tomatoes, Sauces & Bulk Drums",
    category: "catering",
    categoryLabel: "Catering & Kitchen",
    packSize: "6 × 2.55kg Tins / 2 × 5L & 20L Kitchen Tubs",
    unitsPerCase: 6,
    moqCases: 4,
    palletCases: 56,
    availability: "In Stock",
    storageZone: "Birmingham Bay E · Catering Bulk",
    channelFit: "Takeaways, Pizzerias & Catering Kitchens",
    image: "/images/fw-foodservice-kitchen.jpg",
    imageAlt: "Chef prepping fresh menu ingredients inside a commercial foodservice kitchen",
    description:
      "High-output catering prep essentials including crushed tomatoes, commercial frying drums, and bulk ambient sauces.",
    specs: [
      "Checked for dent-free seams prior to shrink-wrapping",
      "Supports consolidated weekly kitchen + drinks drops",
      "Ready for B8 2TT collection or commercial pallet dispatch",
    ],
  },
]
