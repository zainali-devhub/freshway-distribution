export type DepartmentSlug =
  | "all"
  | "beverages"
  | "snacks"
  | "licensed"
  | "pantry"
  | "catering"

export interface WholesaleLineItem {
  id: string
  department: Exclude<DepartmentSlug, "all">
  departmentLabel: string
  skuCode: string
  title: string
  summary: string
  packFormat: string
  channels: string[]
  image: string
  imageAlt: string
  restrictedNote?: string
}

export interface PackFormatSpec {
  format: string
  typicalContents: string
  idealFor: string
  stagingMethod: string
}

export interface LoadTierOption {
  id: "mixed-carton" | "half-pallet" | "full-pallet"
  badge: string
  title: string
  footprint: string
  summary: string
  bestFor: string
  handling: string[]
}

export interface FulfilmentFaqItem {
  id: string
  question: string
  answer: string
}

export const departmentTabs: { id: DepartmentSlug; label: string }[] = [
  { id: "all", label: "All Departments" },
  { id: "beverages", label: "Soft Drinks & Energy" },
  { id: "snacks", label: "Snacks & Confectionery" },
  { id: "licensed", label: "Licensed & Tobacco" },
  { id: "pantry", label: "Ambient Pantry & Oils" },
  { id: "catering", label: "Catering & Foodservice" },
]

export const wholesaleCatalogueLines: WholesaleLineItem[] = [
  {
    id: "bev-carbonated-cans",
    department: "beverages",
    departmentLabel: "Soft Drinks & Energy",
    skuCode: "FW-BEV-01",
    title: "330ml Carbonated & Energy Drink Trays",
    summary:
      "Fast-moving impulse cans including sparkling colas, citrus sodas, functional energy drinks, and sugar-free lines packed for fridge-front turnover.",
    packFormat: "24 × 330ml / 12 × 250ml Shrink Trays",
    channels: ["Convenience", "Forecourts", "Takeaways"],
    image: "/images/fw-beverages-cooler.jpg",
    imageAlt: "Illuminated retail drinks chiller filled with carbonated cans and energy drinks",
  },
  {
    id: "bev-pet-hydration",
    department: "beverages",
    departmentLabel: "Soft Drinks & Energy",
    skuCode: "FW-BEV-02",
    title: "500ml PET Bottles, Sports Hydration & Juices",
    summary:
      "Grab-and-go 500ml still and sparkling mineral waters, isotonic sports drinks, and multipack fruit beverages suited to high-footfall retail chillers.",
    packFormat: "12 × 500ml / 24 × 500ml Trade Cases",
    channels: ["Convenience", "Forecourts", "High-Street"],
    image: "/images/fw-grocery-aisle.jpg",
    imageAlt: "Bright convenience grocery aisle leading towards chilled dairy and beverage cases",
  },
  {
    id: "snk-confectionery-outers",
    department: "snacks",
    departmentLabel: "Snacks & Confectionery",
    skuCode: "FW-SNK-01",
    title: "Countline Chocolate, Sweets & Till-Point Outers",
    summary:
      "Popular everyday confectionery bars, sharing pouches, and pocket sugar confectionery supplied in clean counter-ready retail cases.",
    packFormat: "24 / 36 Countline Counter Boxes",
    channels: ["Convenience", "Forecourts", "Newsagents"],
    image: "/images/fw-confectionery-aisle.jpg",
    imageAlt: "UK convenience confectionery aisle stacked with chocolate bars, biscuits, and sweets",
  },
  {
    id: "snk-crisps-biscuits",
    department: "snacks",
    departmentLabel: "Snacks & Confectionery",
    skuCode: "FW-SNK-02",
    title: "Crisps, Savoury Snacks, Biscuits & Cereal Bars",
    summary:
      "Grab bags, price-marked sharing crisps, boxed tea biscuits, and breakfast snack bars ready for immediate shelf facing.",
    packFormat: "12–48 Bag Cartons & Shelf Trays",
    channels: ["Independent Retail", "Cafes", "Forecourts"],
    image: "/images/fw-confectionery-aisle.jpg",
    imageAlt: "Packaged biscuits, crisps, and sweet snacks on bright supermarket shelving",
  },
  {
    id: "lic-spirits-mixers",
    department: "licensed",
    departmentLabel: "Licensed & Tobacco",
    skuCode: "FW-LIC-01",
    title: "Duty-Paid Spirits, Ready-to-Drink & Bar Mixers",
    summary:
      "Commercial bottled spirits, RTD cans, and paired tonic and mixer cases supplied strictly to licensed hospitality and off-trade buyers.",
    packFormat: "6 × 70cl / 12 × 70cl Trade Cases",
    channels: ["Off-Licences", "Licensed Trade"],
    image: "/images/fw-licensed-trade.jpg",
    imageAlt: "Backlit commercial shelving holding licensed glass beverage and spirit bottles",
    restrictedNote: "UK Licensed & Trade Account Verification Required",
  },
  {
    id: "lic-tobacco-compliant",
    department: "licensed",
    departmentLabel: "Licensed & Tobacco",
    skuCode: "FW-LIC-02",
    title: "Compliant Tobacco & Rolling Lines (SIC 46390)",
    summary:
      "Track-and-trace compliant tobacco wholesale packs distributed exclusively to registered UK commercial outlets with valid EO/FID identifiers.",
    packFormat: "Verified Trade Outers Only",
    channels: ["Verified Retail", "Forecourts"],
    image: "/images/fw-pallet-depot.jpg",
    imageAlt: "High-bay Birmingham distribution depot organised for controlled trade picking",
    restrictedNote: "Strictly B2B Trade Only — No Public Sales",
  },
  {
    id: "pan-cooking-oils",
    department: "pantry",
    departmentLabel: "Ambient Pantry & Oils",
    skuCode: "FW-PAN-01",
    title: "Refined Vegetable, Rapeseed & Olive Cooking Oils",
    summary:
      "Retail bottled cooking oils alongside high-volume 5L and 20L commercial frying drums for both mini-market shelves and kitchens.",
    packFormat: "Retail Bottles & 5L / 20L Trade Containers",
    channels: ["Mini-Markets", "Takeaways", "Catering"],
    image: "/images/fw-cooking-oils.jpg",
    imageAlt: "Commercial shelf displaying rows of bottled pure and extra virgin cooking oils",
  },
  {
    id: "pan-hot-drinks-cereals",
    department: "pantry",
    departmentLabel: "Ambient Pantry & Oils",
    skuCode: "FW-PAN-02",
    title: "Tea, Instant Coffee, Breakfast Cereals & Grains",
    summary:
      "Everyday ambient grocery staples spanning family cereal boxes, tea bags, jarred coffee, rice, pulses, and dry pasta packs.",
    packFormat: "Standard 6–12 Unit Retail Outers",
    channels: ["Convenience", "Grocers", "Hospitality"],
    image: "/images/fw-grocery-aisle.jpg",
    imageAlt: "Stocked supermarket breakfast, coffee, tea, and cereal grocery aisle",
  },
  {
    id: "cat-kitchen-staples",
    department: "catering",
    departmentLabel: "Catering & Foodservice",
    skuCode: "FW-CAT-01",
    title: "Foodservice Sauces, Tinned Prep & Bulk Condiments",
    summary:
      "High-volume tomato bases, mayonnaise, marinades, spices, and A10 foodservice tins structured for takeaway kitchens and independent caterers.",
    packFormat: "A10 Tins, 2.27L / 5L Tubs & Cases",
    channels: ["Takeaways", "QSR", "Catering"],
    image: "/images/fw-foodservice-kitchen.jpg",
    imageAlt: "Commercial hospitality kitchen prep station with stocked culinary equipment",
  },
]

export const packFormatSpecs: PackFormatSpec[] = [
  {
    format: "Retail Outer / Counter Box",
    typicalContents: "12 to 48 individual impulse or grocery units",
    idealFor: "Confectionery, till-point snacks, rolling goods & spice packs",
    stagingMethod: "Sealed outer cardboard or counter display tray",
  },
  {
    format: "24-Can / 12-Bottle Case Tray",
    typicalContents: "Standard shrink-wrapped 330ml can or 500ml bottle trays",
    idealFor: "Soft drinks, energy cans, bottled water & RTD mixers",
    stagingMethod: "Stretch-wrapped trade trays checked for seal integrity",
  },
  {
    format: "Mixed Commercial Cage / Quarter Pallet",
    typicalContents: "Assorted cases combined across 2 to 5 departments",
    idealFor: "Weekly independent convenience store & cafe replenishment",
    stagingMethod: "Cross-stacked cartons at Birmingham B8 2TT with manifest",
  },
  {
    format: "Half or Full Wrapped UK Pallet",
    typicalContents: "25 to 70+ cases single-line or multi-layer consolidated",
    idealFor: "High-volume beverage runs, forecourt hubs & multi-site buyers",
    stagingMethod: "Machine-wrapped pallet with corner boards & dispatch note",
  },
]

export const loadTierOptions: LoadTierOption[] = [
  {
    id: "mixed-carton",
    badge: "TIER 01 · FLEXIBLE ASSORTMENT",
    title: "Mixed Carton & Case Order",
    footprint: "10–25 Mixed Trade Cases",
    summary:
      "Best suited to independent corner shops, off-licences, or takeaways topping up specific fast-moving lines without committing to single-SKU bulk quantities.",
    bestFor: "Single-branch convenience shops & cafes",
    handling: [
      "Mix drinks trays, snack outers & oils together",
      "Clean shelf-ready cartons checked for best-before dates",
      "Prepared for quick Birmingham B8 2TT van collection",
    ],
  },
  {
    id: "half-pallet",
    badge: "TIER 02 · CONSOLIDATED REPLENISHMENT",
    title: "Consolidated Half Mixed Pallet",
    footprint: "25–45 Assorted Cases",
    summary:
      "Heavy beverage cases stacked flat at pallet base with lighter crisp cartons and pantry boxes safely cushioned on top for weekly store restocks.",
    bestFor: "Busy convenience stores, forecourts & QSR outlets",
    handling: [
      "Heavy-at-bottom stacking to avoid crushed snack cartons",
      "Clear wrap-around manifest listing department breakdown",
      "Ready for depot collection or Midlands pallet drop",
    ],
  },
  {
    id: "full-pallet",
    badge: "TIER 03 · VOLUME & PALLET TRADE",
    title: "Full Single-Line or Layered Trade Pallet",
    footprint: "50–75+ Cases / Standard UK Footprint",
    summary:
      "Volume allocation on high-turnover soft drinks, cooking oil drums, or multi-department store deliveries structured on standard 1200×1000mm pallets.",
    bestFor: "Multi-site buyers, high-volume forecourts & sub-wholesalers",
    handling: [
      "Tightly film-wrapped with edge protection for transit",
      "Consistent batch codes across single-line layers",
      "Coordinated haulage dispatch or tail-lift commercial drop",
    ],
  },
]

export const fulfilmentFaqs: FulfilmentFaqItem[] = [
  {
    id: "faq-1",
    question: "Can we combine soft drinks, snacks, and cooking oils on one trade order?",
    answer:
      "Yes. Because FRESHWAY DISTRIBUTION LTD operates under non-specialised wholesale (SIC 46390), trade buyers regularly mix beverage trays, confectionery outers, licensed lines, and ambient foodservice containers onto one consolidated order desk request.",
  },
  {
    id: "faq-2",
    question: "Do you supply members of the general public?",
    answer:
      "No. Freshway Distribution operates strictly as a B2B commercial wholesaler for verified retail, hospitality, forecourt, and licensed trade customers.",
  },
  {
    id: "faq-3",
    question: "How are age-restricted beverages and tobacco orders verified?",
    answer:
      "All restricted orders under SIC 46390 require business trade verification, premises address confirmation, and where applicable valid UK track-and-trace identifiers before any release from our Order Desk.",
  },
  {
    id: "faq-4",
    question: "Can orders be collected directly from St. Agathas Road in Birmingham?",
    answer:
      "Yes. Confirmed trade orders can be prepared for vehicle loading at our Birmingham base (73 St. Agathas Road, B8 2TT) or quoted for commercial palletised UK delivery via the Order Desk.",
  },
]
