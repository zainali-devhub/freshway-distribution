"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import {
  ArrowRightIcon,
  BoxIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
  FilterIcon,
  LayersIcon,
  LayoutGridIcon,
  ListIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  ShieldAlertIcon,
  ShoppingBasketIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  freshwayCategoryTabs,
  freshwayProducts,
  type FreshwayCategorySlug,
  type FreshwayProduct,
  type FreshwayStockStatus,
} from "@/data/products-data"
import { cn } from "@/lib/utils"

type StatusFilter = "all" | FreshwayStockStatus
type ScaleFilter = "all" | "low-moq" | "pallet-scale" | "restricted"
type SortOption = "featured" | "name-asc" | "moq-asc" | "units-desc"

const PAGE_SIZE = 6

const statusOptions: { label: string; value: StatusFilter }[] = [
  { label: "All Stock Statuses", value: "all" },
  { label: "In Stock Only", value: "In Stock" },
  { label: "Trade Order Only", value: "Trade Order" },
  { label: "Allocation Lines", value: "Allocation" },
]

const scaleOptions: { label: string; value: ScaleFilter }[] = [
  { label: "All Order Scales", value: "all" },
  { label: "Low MOQ (≤5 Cases)", value: "low-moq" },
  { label: "Pallet-Scale (70+ Cases)", value: "pallet-scale" },
  { label: "Licensed Only (18+)", value: "restricted" },
]

const sortOptions: { label: string; value: SortOption }[] = [
  { label: "Sort: Featured SKU Mix", value: "featured" },
  { label: "Product Name (A–Z)", value: "name-asc" },
  { label: "Lowest Case MOQ", value: "moq-asc" },
  { label: "Units / Case (High → Low)", value: "units-desc" },
]

const validCategories = new Set<string>(freshwayCategoryTabs.map((t) => t.id))

function statusBadgeStyle(status: FreshwayStockStatus): string {
  if (status === "In Stock") {
    return "border-emerald-600/25 bg-emerald-600/12 text-emerald-700 dark:text-emerald-300"
  }
  if (status === "Trade Order") {
    return "border-primary/30 bg-primary/10 text-primary"
  }
  return "border-amber-600/30 bg-citrus/25 text-citrus-foreground"
}

interface FreshwayProductsDirectoryProps {
  products?: FreshwayProduct[]
  data?: Record<string, unknown>
}

export function FreshwayProductsDirectory({
  products,
}: FreshwayProductsDirectoryProps) {
  const catalogItems = products ?? freshwayProducts
  const searchParams = useSearchParams()
  const rawCategory = searchParams.get("category") ?? searchParams.get("dept")
  const initialCategory: FreshwayCategorySlug =
    rawCategory && validCategories.has(rawCategory)
      ? (rawCategory as FreshwayCategorySlug)
      : "all"

  const [category, setCategory] =
    React.useState<FreshwayCategorySlug>(initialCategory)
  const [prevRawCat, setPrevRawCat] = React.useState(rawCategory)
  const [query, setQuery] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all")
  const [scaleFilter, setScaleFilter] = React.useState<ScaleFilter>("all")
  const [sortBy, setSortBy] = React.useState<SortOption>("featured")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [currentPage, setCurrentPage] = React.useState(1)
  const [activeProduct, setActiveProduct] =
    React.useState<FreshwayProduct | null>(null)
  const [basket, setBasket] = React.useState<Record<string, number>>({})

  if (rawCategory !== prevRawCat) {
    setPrevRawCat(rawCategory)
    setCategory(
      rawCategory && validCategories.has(rawCategory)
        ? (rawCategory as FreshwayCategorySlug)
        : "all"
    )
    setCurrentPage(1)
  }

  const activeFacetCount =
    (statusFilter !== "all" ? 1 : 0) +
    (scaleFilter !== "all" ? 1 : 0) +
    (sortBy !== "featured" ? 1 : 0)

  const hasFilters =
    category !== "all" || query.trim() !== "" || activeFacetCount > 0

  function resetFilters() {
    setCategory("all")
    setQuery("")
    setStatusFilter("all")
    setScaleFilter("all")
    setSortBy("featured")
    setCurrentPage(1)
  }

  function updateBasket(product: FreshwayProduct, delta: number) {
    setBasket((prev) => {
      const current = prev[product.id] ?? 0
      const next =
        current === 0 && delta > 0
          ? product.moqCases
          : Math.max(0, current + delta)
      if (next === 0) {
        const rest = { ...prev }
        delete rest[product.id]
        return rest
      }
      return { ...prev, [product.id]: next }
    })
  }

  function removeItem(productId: string) {
    setBasket((prev) => {
      const rest = { ...prev }
      delete rest[productId]
      return rest
    })
  }

  const filteredProducts = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = catalogItems.filter((item) => {
      if (category !== "all" && item.category !== category) return false
      if (statusFilter !== "all" && item.availability !== statusFilter) {
        return false
      }
      if (scaleFilter === "low-moq" && item.moqCases > 5) return false
      if (scaleFilter === "pallet-scale" && item.palletCases < 70) return false
      if (scaleFilter === "restricted" && !item.ageRestricted) return false

      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.packSize.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.channelFit.toLowerCase().includes(q)
      )
    })

    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === "moq-asc") {
      return [...list].sort((a, b) => a.moqCases - b.moqCases)
    }
    if (sortBy === "units-desc") {
      return [...list].sort((a, b) => b.unitsPerCase - a.unitsPerCase)
    }
    return list
  }, [catalogItems, category, query, statusFilter, scaleFilter, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  )

  const basketEntries = React.useMemo(() => {
    return Object.entries(basket)
      .map(([id, cases]) => ({
        product: catalogItems.find((p) => p.id === id),
        cases,
      }))
      .filter(
        (entry): entry is { product: FreshwayProduct; cases: number } =>
          Boolean(entry.product && entry.cases > 0)
      )
  }, [basket, catalogItems])

  const totalCases = basketEntries.reduce((sum, item) => sum + item.cases, 0)

  const orderDeskHref = React.useMemo(() => {
    if (basketEntries.length === 0) return "/order-desk"
    const deptIds = Array.from(
      new Set(basketEntries.map((e) => e.product.category))
    )
    const lines = basketEntries.map(
      (e) =>
        `• ${e.product.sku} | ${e.product.name} (${e.product.packSize}) — ${e.cases} cases`
    )
    const params = new URLSearchParams()
    params.set("depts", deptIds.join(","))
    params.set("notes", `Selected Wholesale SKUs:\n${lines.join("\n")}`)
    return `/order-desk?${params.toString()}`
  }, [basketEntries])

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-8">
        {/* Clean Editorial Underline Category Strip + Popover Utility Bar (Style #2) */}
        <div className="flex flex-col gap-5">
          {/* Row 1: Underlined Horizontal Department Switcher */}
          <div className="flex flex-wrap items-center gap-2 border-b pb-3">
            {freshwayCategoryTabs.map((tab) => {
              const count =
                tab.id === "all"
                  ? catalogItems.length
                  : catalogItems.filter((p) => p.category === tab.id).length
              const isActive = category === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setCategory(tab.id)
                    setCurrentPage(1)
                  }}
                  className={cn(
                    "relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 font-semibold text-primary"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "rounded-md px-1.5 py-0.5 font-mono text-[11px]",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Row 2: Search Input + Popover Filter Button + Layout Switch */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setCurrentPage(1)
                }}
                placeholder="Search Freshway SKU, product name, or pack size..."
                aria-label="Search Freshway wholesale products"
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Popover Filter Trigger */}
              <Popover>
                <PopoverTrigger
                  render={<Button type="button" variant="outline" size="default" />}
                >
                  <FilterIcon data-icon="inline-start" />
                  Refine &amp; Sort
                  {activeFacetCount > 0 && (
                    <Badge variant="citrus" className="ml-1 font-mono text-[10px]">
                      {activeFacetCount}
                    </Badge>
                  )}
                </PopoverTrigger>
                <PopoverContent align="end" className="w-80 p-4">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b pb-2">
                      <span className="font-mono text-xs font-semibold text-primary uppercase">
                        Refine Directory
                      </span>
                      {activeFacetCount > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setStatusFilter("all")
                            setScaleFilter("all")
                            setSortBy("featured")
                            setCurrentPage(1)
                          }}
                          className="text-xs font-medium text-muted-foreground hover:text-foreground"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="font-mono text-[11px] text-muted-foreground uppercase">
                        Stock Availability
                      </span>
                      <Select
                        value={statusFilter}
                        onValueChange={(val) => {
                          setStatusFilter((val ?? "all") as StatusFilter)
                          setCurrentPage(1)
                        }}
                        items={statusOptions}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {statusOptions.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="font-mono text-[11px] text-muted-foreground uppercase">
                        Order Scale
                      </span>
                      <Select
                        value={scaleFilter}
                        onValueChange={(val) => {
                          setScaleFilter((val ?? "all") as ScaleFilter)
                          setCurrentPage(1)
                        }}
                        items={scaleOptions}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {scaleOptions.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="font-mono text-[11px] text-muted-foreground uppercase">
                        Sort Order
                      </span>
                      <Select
                        value={sortBy}
                        onValueChange={(val) => {
                          setSortBy((val ?? "featured") as SortOption)
                          setCurrentPage(1)
                        }}
                        items={sortOptions}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {sortOptions.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              <div className="inline-flex rounded-xl border bg-porcelain-tint p-1">
                <Button
                  type="button"
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGridIcon data-icon="inline-start" />
                  Cards
                </Button>
                <Button
                  type="button"
                  variant={viewMode === "table" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("table")}
                >
                  <ListIcon data-icon="inline-start" />
                  SKU Ledger
                </Button>
              </div>
            </div>
          </div>

          {/* Removable Active Filter Chips + Count */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-muted-foreground">
                Showing{" "}
                <strong className="text-foreground">
                  {filteredProducts.length === 0
                    ? 0
                    : (safePage - 1) * PAGE_SIZE + 1}
                  –{Math.min(safePage * PAGE_SIZE, filteredProducts.length)}
                </strong>{" "}
                of {filteredProducts.length} SKUs
              </span>

              {statusFilter !== "all" && (
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter("all")
                    setCurrentPage(1)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-porcelain-tint px-3 py-1 font-medium text-foreground hover:bg-muted"
                >
                  Status: {statusFilter}
                  <XIcon className="size-3" />
                </button>
              )}
              {scaleFilter !== "all" && (
                <button
                  type="button"
                  onClick={() => {
                    setScaleFilter("all")
                    setCurrentPage(1)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-porcelain-tint px-3 py-1 font-medium text-foreground hover:bg-muted"
                >
                  Scale:{" "}
                  {scaleOptions.find((o) => o.value === scaleFilter)?.label}
                  <XIcon className="size-3" />
                </button>
              )}
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-semibold text-primary hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Empty State vs Cards / Ledger Table */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-3xl border bg-card px-6 py-16 text-center">
            <p className="type-h3 text-foreground">
              No Freshway SKUs Matched Your Selection
            </p>
            <p className="max-w-lg text-sm text-muted-foreground">
              Clear active filters to browse all five divisions or request
              custom brand lines at the Order Desk.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={resetFilters}>
                Reset Filters
              </Button>
              <Button
                variant="default"
                render={<Link href="/order-desk" />}
                nativeButton={false}
              >
                Go to Order Desk
              </Button>
            </div>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {paginatedProducts.map((product) => {
              const queued = basket[product.id] ?? 0
              return (
                <div
                  key={product.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge
                          variant="outline"
                          className="border-white/30 bg-claret-deep/90 font-mono text-[11px] text-white backdrop-blur-xs"
                        >
                          {product.sku}
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge
                          variant="outline"
                          className={cn(
                            "bg-card/95 text-[11px] font-semibold backdrop-blur-xs",
                            statusBadgeStyle(product.availability)
                          )}
                        >
                          {product.availability}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 p-6">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold text-primary uppercase">
                          {product.categoryLabel}
                        </span>
                        <span className="font-mono text-muted-foreground">
                          {product.moqCases} cs min
                        </span>
                      </div>

                      <h2 className="type-h3 text-foreground">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="text-left transition-colors hover:text-primary"
                        >
                          {product.name}
                        </button>
                      </h2>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {product.description}
                      </p>

                      <dl className="grid grid-cols-2 gap-2.5 rounded-xl border bg-porcelain-tint p-3.5 text-xs">
                        <div>
                          <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                            Pack Size
                          </dt>
                          <dd className="mt-0.5 font-semibold text-foreground">
                            {product.packSize}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                            Pallet Capacity
                          </dt>
                          <dd className="mt-0.5 font-semibold text-foreground">
                            {product.palletCases} Cases / Plt
                          </dd>
                        </div>
                      </dl>

                      {product.ageRestricted && (
                        <div className="flex items-center gap-2 rounded-lg border border-primary/25 bg-primary/8 px-3 py-2 text-xs font-medium text-primary">
                          <ShieldAlertIcon className="size-4 shrink-0" />
                          <span>Verified B2B Trade Only (SIC 46390)</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/30 px-6 py-4">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setActiveProduct(product)}
                    >
                      <EyeIcon data-icon="inline-start" />
                      Specs
                    </Button>

                    {queued === 0 ? (
                      <Button
                        type="button"
                        variant="default"
                        size="sm"
                        onClick={() => updateBasket(product, 1)}
                      >
                        <PlusIcon data-icon="inline-start" />
                        Queue {product.moqCases} Cases
                      </Button>
                    ) : (
                      <div className="inline-flex items-center gap-1 rounded-lg border bg-card p-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => updateBasket(product, -1)}
                        >
                          <MinusIcon />
                        </Button>
                        <span className="min-w-14 text-center font-mono text-xs font-bold text-primary">
                          {queued} cs
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => updateBasket(product, 1)}
                        >
                          <PlusIcon />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border bg-card shadow-xs">
            <Table>
              <TableHeader>
                <TableRow className="bg-porcelain-tint hover:bg-porcelain-tint">
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    SKU
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Product &amp; Buyer Fit
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Pack Format
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    MOQ / Pallet
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Status
                  </TableHead>
                  <TableHead className="px-4 py-3.5 text-right font-mono text-xs uppercase">
                    Queue
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedProducts.map((product) => {
                  const queued = basket[product.id] ?? 0
                  return (
                    <TableRow key={product.id}>
                      <TableCell className="px-4 py-4 font-mono text-xs font-semibold text-primary">
                        {product.sku}
                      </TableCell>
                      <TableCell className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="text-left font-semibold text-foreground hover:text-primary hover:underline"
                        >
                          {product.name}
                        </button>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {product.categoryLabel} · {product.channelFit}
                        </p>
                      </TableCell>
                      <TableCell className="px-4 py-4 text-xs font-medium text-foreground">
                        {product.packSize}
                      </TableCell>
                      <TableCell className="px-4 py-4 font-mono text-xs text-muted-foreground">
                        {product.moqCases} cs / {product.palletCases} plt
                      </TableCell>
                      <TableCell className="px-4 py-4">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[11px] font-semibold",
                            statusBadgeStyle(product.availability)
                          )}
                        >
                          {product.availability}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-4 py-4 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => setActiveProduct(product)}
                          >
                            <EyeIcon />
                          </Button>
                          {queued === 0 ? (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => updateBasket(product, 1)}
                            >
                              <PlusIcon data-icon="inline-start" />
                              Add ({product.moqCases})
                            </Button>
                          ) : (
                            <div className="inline-flex items-center gap-1 rounded-lg border bg-background p-0.5">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => updateBasket(product, -1)}
                              >
                                <MinusIcon />
                              </Button>
                              <span className="min-w-12 text-center font-mono text-xs font-bold text-primary">
                                {queued} cs
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => updateBasket(product, 1)}
                              >
                                <PlusIcon />
                              </Button>
                            </div>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-6">
            <span className="font-mono text-xs text-muted-foreground">
              Page {safePage} of {totalPages}
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeftIcon data-icon="inline-start" />
                Previous
              </Button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1
                return (
                  <Button
                    key={pageNum}
                    type="button"
                    variant={pageNum === safePage ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className="min-w-9 font-mono"
                  >
                    {pageNum}
                  </Button>
                )
              })}
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
              >
                Next
                <ChevronRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Product Spec Modal */}
      <Dialog
        open={Boolean(activeProduct)}
        onOpenChange={(open) => {
          if (!open) setActiveProduct(null)
        }}
      >
        {activeProduct && (
          <DialogContent className="max-h-[90vh] overflow-y-auto p-6 sm:max-w-2xl">
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="font-mono text-xs">
                  {activeProduct.sku}
                </Badge>
                <Badge variant="citrus" className="text-xs">
                  {activeProduct.categoryLabel}
                </Badge>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs font-semibold",
                    statusBadgeStyle(activeProduct.availability)
                  )}
                >
                  {activeProduct.availability}
                </Badge>
              </div>
              <DialogTitle className="pt-2 font-heading text-2xl text-foreground">
                {activeProduct.name}
              </DialogTitle>
              <DialogDescription className="text-sm leading-relaxed">
                {activeProduct.description}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-2 sm:grid-cols-12">
              <div className="relative aspect-16/10 overflow-hidden rounded-2xl border bg-muted sm:col-span-5 sm:aspect-square">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 sm:col-span-7">
                <dl className="grid grid-cols-2 gap-3 rounded-2xl border bg-porcelain-tint p-4 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Pack Format
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.packSize}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Depot Zone
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.storageZone}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Minimum Cases
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.moqCases} Trade Cases
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Pallet Layer Spec
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.palletCases} Cases / Pallet
                    </dd>
                  </div>
                </dl>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                    <LayersIcon className="size-3.5" />
                    Birmingham Staging &amp; Handling
                  </h4>
                  <ul className="mt-2.5 flex flex-col gap-2 text-sm text-foreground/90">
                    {activeProduct.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeProduct.ageRestricted && (
                  <div className="flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/8 px-3.5 py-2.5 text-xs font-medium text-primary">
                    <ShieldAlertIcon className="size-4 shrink-0" />
                    <span>
                      Strictly B2B Trade Only (SIC 46390). Verified outlet /
                      EO-FID details checked before dispatch.
                    </span>
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="mt-2 border-t pt-4 sm:justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <BoxIcon className="size-4 text-primary" />
                Fit: {activeProduct.channelFit}
              </span>
              <Button
                type="button"
                variant="default"
                onClick={() => {
                  updateBasket(activeProduct, 1)
                  setActiveProduct(null)
                }}
              >
                <PlusIcon data-icon="inline-start" />
                Add to Order Desk List (
                {basket[activeProduct.id]
                  ? `${basket[activeProduct.id] + 1} cs`
                  : `${activeProduct.moqCases} cs`}
                )
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      {/* Sticky Order Desk Basket Bar */}
      {basketEntries.length > 0 && (
        <div className="sticky bottom-4 z-30 mt-8">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-claret-deep p-4 text-claret-deep-foreground shadow-2xl sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-3.5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-citrus text-citrus-foreground">
                  <ShoppingBasketIcon className="size-5" />
                </div>
                <div>
                  <p className="font-heading text-base font-semibold text-white">
                    {basketEntries.length} Product Line
                    {basketEntries.length === 1 ? "" : "s"} Queued ({totalCases}{" "}
                    Cases)
                  </p>
                  <p className="text-xs text-claret-deep-foreground/75">
                    Send queued lines straight to our Birmingham B8 2TT Order
                    Desk
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Sheet>
                  <SheetTrigger
                    render={
                      <Button
                        type="button"
                        variant="outline"
                        size="default"
                        className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                      />
                    }
                  >
                    Review Lines
                  </SheetTrigger>
                  <SheetContent side="right" className="w-full sm:max-w-md">
                    <SheetHeader className="text-left">
                      <SheetTitle>Order Desk Queue</SheetTitle>
                      <SheetDescription>
                        Adjust case counts before opening your Birmingham Order
                        Desk brief.
                      </SheetDescription>
                    </SheetHeader>

                    <div className="flex-1 overflow-y-auto px-4 py-2">
                      <div className="flex flex-col gap-3">
                        {basketEntries.map(({ product, cases }) => (
                          <div
                            key={product.id}
                            className="flex items-start justify-between gap-3 rounded-xl border bg-card p-3.5"
                          >
                            <div className="flex flex-col gap-1">
                              <span className="font-mono text-[10px] font-semibold text-primary">
                                {product.sku}
                              </span>
                              <p className="text-sm font-semibold text-foreground">
                                {product.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {product.packSize}
                              </p>
                              <div className="mt-2 inline-flex w-fit items-center gap-1 rounded-lg border bg-muted/40 p-0.5">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => updateBasket(product, -1)}
                                >
                                  <MinusIcon />
                                </Button>
                                <span className="min-w-12 text-center font-mono text-xs font-bold">
                                  {cases} cs
                                </span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => updateBasket(product, 1)}
                                >
                                  <PlusIcon />
                                </Button>
                              </div>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Remove ${product.name}`}
                              onClick={() => removeItem(product.id)}
                            >
                              <Trash2Icon className="text-destructive" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <SheetFooter className="border-t">
                      <Button
                        variant="citrus"
                        size="lg"
                        className="w-full font-semibold"
                        render={<Link href={orderDeskHref} />}
                        nativeButton={false}
                      >
                        Send {totalCases} Cases to Order Desk
                        <ArrowRightIcon data-icon="inline-end" />
                      </Button>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>

                <Button
                  variant="citrus"
                  size="default"
                  className="font-semibold"
                  render={<Link href={orderDeskHref} />}
                  nativeButton={false}
                >
                  Open Order Desk
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
