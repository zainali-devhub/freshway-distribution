export interface TradeMetricItem {
  value: string
  label: string
  detail: string
}

export interface WholesaleDepartmentCard {
  id: string
  code: string
  badge: string
  title: string
  summary: string
  packNote: string
  image: string
  imageAlt: string
  highlights: string[]
  featured?: boolean
}

export interface OrderStepItem {
  step: string
  title: string
  summary: string
  detail: string
}

export interface TradeChannelItem {
  id: string
  badge: string
  title: string
  headline: string
  description: string
  image: string
  imageAlt: string
  supplyFocus: string[]
}

export const quickCategoryLinks = [
  { label: "Soft Drinks & Energy", href: "/products?category=beverages" },
  { label: "Snacks & Confectionery", href: "/products?category=snacks" },
  { label: "Licensed & Tobacco", href: "/products?category=licensed" },
  { label: "Ambient Pantry & Oils", href: "/products?category=pantry" },
  { label: "Catering & Foodservice", href: "/products?category=catering" },
] as const

export const tradeMetrics: TradeMetricItem[] = [
  {
    value: "SIC 46390",
    label: "UK Wholesale Classification",
    detail: "Non-specialised wholesale of food, beverages and tobacco.",
  },
  {
    value: "B8 2TT",
    label: "Birmingham Depot Base",
    detail: "Operating from 73 St. Agathas Road across Midlands & UK routes.",
  },
  {
    value: "Case → Pallet",
    label: "Flexible Trade Ordering",
    detail: "Mixed carton assortments scaled up to full single-line pallets.",
  },
  {
    value: "B2B Trade",
    label: "Verified Commercial Supply",
    detail: "Supplying convenience retail, forecourts, off-licences & catering.",
  },
]

export const departmentMosaicCards: WholesaleDepartmentCard[] = [
  {
    id: "beverages",
    code: "DEPT 01",
    badge: "High-Turn Chilled & Ambient",
    title: "Soft Drinks, Energy & Bottled Hydration",
    summary:
      "Fast-moving carbonated cans, multi-pack PET bottles, isotonic energy lines, and commercial juices curated for daily retail restocks.",
    packNote: "24-can trays, multi-packs & layered beverage pallets",
    image: "/images/fw-beverages-cooler.jpg",
    imageAlt: "Illuminated retail drinks fridge stocked with cans and bottled soft drinks",
    highlights: [
      "Impulse 330ml & 500ml price-marked and standard lines",
      "Chilled-ready hydration, energy cans & multipacks",
      "Steady replenishment for forecourts & convenience stores",
    ],
    featured: true,
  },
  {
    id: "snacks",
    code: "DEPT 02",
    badge: "Impulse & Till-Point",
    title: "Confectionery, Crisps & Grab-and-Go Snacks",
    summary:
      "Core UK biscuit brands, chocolate impulse counts, sharing bags, and cereal bars in trade-ready outers.",
    packNote: "Counter outers, shelf-ready cases & promotional shippers",
    image: "/images/fw-confectionery-aisle.jpg",
    imageAlt: "UK convenience aisle stocked with chocolate, biscuits, sweets, and cereal bars",
    highlights: [
      "High-margin till-point confectionery outers",
      "Multipack crisps, nuts & lunchtime snack lines",
    ],
  },
  {
    id: "licensed",
    code: "DEPT 03",
    badge: "Age-Restricted B2B Only",
    title: "Licensed Beverages & Compliant Tobacco Stock",
    summary:
      "Traceable bottled beverages, spirits, and compliant tobacco lines supplied strictly to verified UK age-restricted trade accounts.",
    packNote: "Duty-compliant trade cases · Verified B2B buyers only",
    image: "/images/fw-licensed-trade.jpg",
    imageAlt: "Illuminated commercial shelves holding licensed bottled spirits and beverages",
    highlights: [
      "UK duty-paid commercial beverage ranges",
      "Trade-only account verification under SIC 46390",
    ],
  },
  {
    id: "pantry",
    code: "DEPT 04",
    badge: "Ambient Retail & Bulk",
    title: "Dry Pantry, Cooking Oils, Coffee & Cereals",
    summary:
      "Dependable everyday store cupboard lines covering cooking oils, breakfast cereals, hot beverages, sauces, and tinned ambient staples.",
    packNote: "Retail shelf cases & bulk catering containers",
    image: "/images/fw-cooking-oils.jpg",
    imageAlt: "Rows of commercial extra virgin and pure cooking oil bottles on shelf",
    highlights: [
      "Cooking oils, vinegars, dry grains & store staples",
      "Tea, instant coffee & convenience breakfast ranges",
    ],
  },
  {
    id: "catering",
    code: "DEPT 05",
    badge: "Foodservice Ready",
    title: "Catering Ingredients & Kitchen Essentials",
    summary:
      "High-volume back-of-house pantry inputs and reliable ambient essentials supporting UK takeaways, cafes, and independent kitchens.",
    packNote: "Foodservice tins, drums, cases & mixed pallet builds",
    image: "/images/fw-foodservice-kitchen.jpg",
    imageAlt: "Chef preparing fresh menu ingredients inside a commercial foodservice kitchen",
    highlights: [
      "Bulk oils, dry goods & high-use sauces for commercial kitchens",
      "Consolidated weekly deliveries alongside beverage stock",
    ],
  },
]

export const orderFlowSteps: OrderStepItem[] = [
  {
    step: "01",
    title: "Register Business Details",
    summary: "Quick B2B verification at our Birmingham Order Desk.",
    detail:
      "Confirm trading status, registered address, and any licensing eligibility for restricted beverage or tobacco categories.",
  },
  {
    step: "02",
    title: "Build Mixed-Case or Pallet List",
    summary: "Combine fast-moving stock across all five departments.",
    detail:
      "Mix carbonated drinks trays, snack outers, cooking oils, and licensed cases on a single consolidated trade quotation.",
  },
  {
    step: "03",
    title: "B8 2TT Collection or Trade Dispatch",
    summary: "Picked, wrapped, and batch-checked at St. Agathas Road.",
    detail:
      "Collect directly from our Birmingham depot or schedule palletised Midlands and national commercial drop-offs.",
  },
]

export const tradeChannels: TradeChannelItem[] = [
  {
    id: "convenience",
    badge: "Retail Shops",
    title: "Independent Convenience Stores & Corner Markets",
    headline: "Fast shelf turnaround across drinks, snacks & ambient essentials",
    description:
      "Independent grocers and high-street mini-markets rely on steady availability of price-marked snacks, soft drinks, cereals, and everyday store staples without tying up capital in single-product full loads.",
    image: "/images/fw-grocery-aisle.jpg",
    imageAlt: "Clean modern grocery aisle stocked with cereals, hot drinks, and chilled dairy coolers",
    supplyFocus: [
      "Mixed-case grocery + impulse snack replenishment",
      "Core UK soft drink multipacks & single grab cans",
      "Clear best-before rotation on all outbound cases",
    ],
  },
  {
    id: "forecourts",
    badge: "Forecourts",
    title: "Petrol Forecourts & Transit Kiosks",
    headline: "High-margin impulse lines built for driver & commuter footfall",
    description:
      "Forecourt shops depend on high-turn chilled drinks, energy cans, counter confectionery, and bottled water packed cleanly for rapid restocking throughout peak trading hours.",
    image: "/images/fw-beverages-cooler.jpg",
    imageAlt: "Forecourt-style backlit beverage fridges filled with energy drinks and soft drinks",
    supplyFocus: [
      "High-velocity energy, isotonic & carbonated beverage trays",
      "Countertop chocolate, gum & bagged snack outers",
      "Consistent weekly allocation on fast-moving SKUs",
    ],
  },
  {
    id: "licensed",
    badge: "Licensed Outlets",
    title: "Off-Licences & Licensed Beverage Merchants",
    headline: "Compliant SIC 46390 sourcing strictly for verified trade accounts",
    description:
      "We supply commercial spirits, mixers, ready-to-drink lines, and compliant tobacco categories exclusively to bona-fide commercial buyers following account verification.",
    image: "/images/fw-licensed-trade.jpg",
    imageAlt: "Commercial glass beverage and spirit bottles displayed on backlit steel shelving",
    supplyFocus: [
      "UK trade-only compliant stock under SIC 46390",
      "Mixers, soft drinks & bar pantry paired on one invoice",
      "Strict business eligibility & record verification",
    ],
  },
  {
    id: "hospitality",
    badge: "Catering & QSR",
    title: "Independent Takeaways, Cafes & Catering Kitchens",
    headline: "Commercial cooking oils, dry staples & cold drink trays together",
    description:
      "Reduce supplier fragmentation by pairing bulk cooking oils, pantry ingredients, and canned drinks into one reliable order desk workflow from Birmingham.",
    image: "/images/fw-pallet-depot.jpg",
    imageAlt: "High-bay wholesale warehouse racking organised for mixed commercial case assembly",
    supplyFocus: [
      "Bulk cooking oils, pantry tins & foodservice dry goods",
      "330ml takeaway drink trays in unified case picks",
      "Scheduled weekly drop-offs or depot collection",
    ],
  },
]

export const complianceHighlights = [
  {
    code: "REG 17185040",
    title: "Companies House Registered Entity",
    description:
      "Incorporated in England & Wales as FRESHWAY DISTRIBUTION LTD with full public registry accountability.",
  },
  {
    code: "SIC 46390",
    title: "Non-Specialised Food, Drink & Tobacco Trade",
    description:
      "Structured strictly for B2B commercial supply across grocery, beverage, and verified licensed lines.",
  },
  {
    code: "BATCH CHECKED",
    title: "Date & Seal Integrity Before Dispatch",
    description:
      "Case seals, ambient storage conditions, and best-before windows are checked prior to wrapping every order.",
  },
  {
    code: "B8 2TT HUB",
    title: "Birmingham St. Agathas Road Operations",
    description:
      "Positioned inside East Birmingham with straightforward road access across the West Midlands and UK routes.",
  },
]
