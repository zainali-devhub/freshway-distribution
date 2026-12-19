import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { FreshwayProductsDirectory } from "@/components/sections/products/freshway-products-directory"
import { FreshwayCtaBanner } from "@/components/sections/shared/freshway-cta-banner"
import { FreshwayPageBanner } from "@/components/sections/shared/freshway-page-banner"
import { Skeleton } from "@/components/ui/skeleton"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/products")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

function ProductsDirectorySkeleton() {
  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-8">
        <Skeleton className="h-44 w-full rounded-3xl" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className="h-96 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function ProductsPage() {
  const { settings, pages, sections, products } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/products")
  if (page && !page.visible) notFound()

  const hdr = sections["products.header"]
  const dir = sections["products.directory"]
  const cta = sections["products.cta"]
  const visibleProducts = products.filter((p) => p.visible !== false)

  return (
    <main>
      {hdr?.visible !== false && (
        <FreshwayPageBanner
          breadcrumbLabel={String(hdr?.data?.breadcrumbLabel || "Products")}
          eyebrow={String(
            hdr?.data?.eyebrow ||
              `SIC ${settings.sicCode} · WHOLESALE SKU DIRECTORY`
          )}
          title={String(
            hdr?.data?.title ||
              "Search Case Packs, Pallet Capacities & Wholesale Stock."
          )}
          description={String(
            hdr?.data?.description ||
              "Filter across soft drinks, snacks, ambient pantry oils, foodservice catering, and verified licensed lines — then queue cases directly into our Order Desk."
          )}
        />
      )}

      {dir?.visible !== false && (
        <Suspense fallback={<ProductsDirectorySkeleton />}>
          <FreshwayProductsDirectory
            products={visibleProducts}
            data={dir?.data}
          />
        </Suspense>
      )}

      {cta?.visible !== false && (
        <FreshwayCtaBanner
          badge={String(cta?.data?.badge || "BIRMINGHAM TRADE DESK")}
          title={String(
            cta?.data?.title ||
              "Need Specific Case Pricing or Mixed-Pallet Availability?"
          )}
          description={String(
            cta?.data?.description ||
              `Submit your SKU queue directly at our Birmingham ${settings.address.postcode} Order Desk for a commercial quotation.`
          )}
        />
      )}
    </main>
  )
}
