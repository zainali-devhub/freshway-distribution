export interface TradeGovernancePillar {
  code: string
  title: string
  summary: string
  checks: string[]
}

export interface SelectOptionItem {
  label: string
  value: string | null
}

export interface OrderDepartmentOption {
  id: string
  label: string
  code: string
  note: string
}

export const corporateRegistryDetails = [
  { label: "Registered Company Name", value: "FRESHWAY DISTRIBUTION LTD" },
  { label: "Companies House Number", value: "17185040" },
  { label: "Legal Jurisdiction", value: "England & Wales Private Limited" },
  { label: "Primary UK SIC Code", value: "46390" },
  {
    label: "SIC Classification",
    value: "Non-specialised wholesale of food, beverages and tobacco",
  },
  {
    label: "Registered Office & Hub",
    value: "73 St. Agathas Road, Birmingham, England, B8 2TT",
  },
] as const

export const tradeGovernancePillars: TradeGovernancePillar[] = [
  {
    code: "GOV 01 · B2B ELIGIBILITY",
    title: "Strict Business-to-Business Verification",
    summary:
      "Every commercial customer passes a trading-premises and business verification check before account activation or dispatch.",
    checks: [
      "Trading outlet & postcode verification",
      "Director / buyer authorisation check",
      "No unverified retail public walk-ins",
    ],
  },
  {
    code: "GOV 02 · RESTRICTED LINES",
    title: "Age-Restricted Beverage & Tobacco Controls",
    summary:
      "Controlled goods under SIC 46390 require verified trade licensing, premise suitability, and valid UK track-and-trace records.",
    checks: [
      "Premises & licensing checks where applicable",
      "EO / FID registration validation for tobacco",
      "Duty-compliant commercial case documentation",
    ],
  },
  {
    code: "GOV 03 · SHELF & BATCH CARE",
    title: "Ambient Storage & Date Rotation Checks",
    summary:
      "Fast-moving drinks, confectionery, and pantry cases are rotated cleanly at Birmingham B8 2TT to protect outlet shelf life.",
    checks: [
      "Batch code & best-before window inspection",
      "Sealed outer carton check before shrink-wrap",
      "Heavy beverage base stacking over fragile items",
    ],
  },
  {
    code: "GOV 04 · COMMERCIAL RECORDS",
    title: "Itemised Single-Invoice Trade Paperwork",
    summary:
      "Combine soft drinks, snacks, oils, and licensed beverages on clear consolidated manifests aligned with UK business bookkeeping.",
    checks: [
      "Line-by-line SKU & case count breakdown",
      "VAT & company details mapped accurately",
      "Structured B2B audit trail per dispatch",
    ],
  },
]

export const orderDepartmentOptions: OrderDepartmentOption[] = [
  {
    id: "beverages",
    code: "DEPT 01",
    label: "Soft Drinks & Energy Cans",
    note: "330ml trays, 500ml PET bottles & hydration lines",
  },
  {
    id: "snacks",
    code: "DEPT 02",
    label: "Confectionery, Crisps & Biscuits",
    note: "Till-point chocolate boxes, grab bags & sharing cases",
  },
  {
    id: "licensed",
    code: "DEPT 03",
    label: "Licensed Beverages & Tobacco",
    note: "Trade-verified SIC 46390 accounts only",
  },
  {
    id: "pantry",
    code: "DEPT 04",
    label: "Ambient Pantry & Cooking Oils",
    note: "Everyday store cupboard groceries, tea, coffee & oils",
  },
  {
    id: "catering",
    code: "DEPT 05",
    label: "Catering & Foodservice Essentials",
    note: "5L/20L kitchen oil drums, A10 tins & prep condiments",
  },
]

export const orderVolumeTiers: SelectOptionItem[] = [
  { label: "Select estimated order volume", value: null },
  { label: "Mixed Carton & Case Order (10–25 Cases)", value: "mixed-carton" },
  { label: "Consolidated Half Mixed Pallet (25–45 Cases)", value: "half-pallet" },
  { label: "Full Single or Multi-Layer Pallet (50+ Cases)", value: "full-pallet" },
]

export const fulfilmentMethodOptions: SelectOptionItem[] = [
  { label: "Select collection or delivery option", value: null },
  { label: "Vehicle Collection — Birmingham B8 2TT", value: "b8-collection" },
  { label: "West Midlands Commercial Van / Pallet Drop", value: "midlands-drop" },
  { label: "UK-Wide Wrapped Pallet Dispatch", value: "uk-pallet" },
]

export const outletChannelOptions: SelectOptionItem[] = [
  { label: "Select your trade outlet type", value: null },
  { label: "Independent Convenience Store / Mini-Market", value: "convenience" },
  { label: "Petrol Forecourt / Transit Retail", value: "forecourt" },
  { label: "Off-Licence / Licensed Beverage Merchant", value: "licensed" },
  { label: "Takeaway, Cafe or Catering Kitchen", value: "catering" },
  { label: "Commercial Sub-Wholesaler / Distributor", value: "sub-wholesale" },
]
