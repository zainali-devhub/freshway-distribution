import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { TradeOrderDesk } from "@/components/sections/order-desk/trade-order-desk"
import { FreshwayPageBanner } from "@/components/sections/shared/freshway-page-banner"
import { Skeleton } from "@/components/ui/skeleton"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/order-desk")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

function OrderDeskSkeleton() {
  return (
    <section className="section-pad bg-background">
      <div className="site-container grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-8">
          <Skeleton className="h-72 w-full rounded-2xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-44 w-full rounded-2xl" />
        </div>
      </div>
    </section>
  )
}

export default async function OrderDeskPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/order-desk")
  if (page && !page.visible) notFound()

  const hdr = sections["orderDesk.header"]
  const ws = sections["orderDesk.workspace"]

  return (
    <main>
      {hdr?.visible !== false && (
        <FreshwayPageBanner
          breadcrumbLabel={String(hdr?.data?.breadcrumbLabel || "Order Desk")}
          eyebrow={String(
            hdr?.data?.eyebrow ||
              `BIRMINGHAM ${settings.address.postcode} · B2B QUOTATION BUILDER`
          )}
          title={String(
            hdr?.data?.title || "Build Your Wholesale Order Brief."
          )}
          description={String(
            hdr?.data?.description ||
              "Select your required product divisions, choose mixed-case or pallet tier, and generate a clean commercial brief for our Birmingham distribution desk."
          )}
        />
      )}

      {ws?.visible !== false && (
        <Suspense fallback={<OrderDeskSkeleton />}>
          <TradeOrderDesk data={ws?.data} settings={settings} />
        </Suspense>
      )}
    </main>
  )
}
