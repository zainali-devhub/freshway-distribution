import Link from "next/link"
import { ArrowRightIcon, ShieldCheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface DispatchCtaBandProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function DispatchCtaBand({ data, settings }: DispatchCtaBandProps) {
  const name = settings?.name ?? siteConfig.name
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode

  const badge = String(data?.badge || `BIRMINGHAM ORDER DESK · ${postcode}`)
  const headline = String(
    data?.headline || "Need Mixed Cases or Full Pallets Quoted Today?"
  )
  const description = String(
    data?.description ||
      `Select the departments your shop or outlet carries and send your itemised trade enquiry directly to ${name}.`
  )
  const primaryLabel = String(data?.primaryLabel || "Open Trade Order Desk")
  const primaryHref = String(data?.primaryHref || "/order-desk")
  const secondaryLabel = String(
    data?.secondaryLabel || "Pallet & Fulfilment Info"
  )
  const secondaryHref = String(data?.secondaryHref || "/fulfilment")

  return (
    <section className="section-pad-sm bg-background">
      <div className="site-container">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-claret-deep p-8 text-claret-deep-foreground shadow-lg md:p-12 lg:flex-row lg:items-center">
          <div className="flex max-w-2xl flex-col gap-3">
            <Badge variant="citrus" className="w-fit font-mono text-xs">
              <ShieldCheckIcon />
              {badge}
            </Badge>
            <h2 className="type-h2 text-claret-deep-foreground">{headline}</h2>
            <p className="type-lead text-claret-deep-foreground/80">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {primaryLabel && (
              <Button
                variant="citrus"
                size="xl"
                render={<Link href={primaryHref} />}
                nativeButton={false}
              >
                {primaryLabel}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            )}
            {secondaryLabel && (
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 bg-transparent text-claret-deep-foreground hover:bg-white/10 hover:text-white"
                render={<Link href={secondaryHref} />}
                nativeButton={false}
              >
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
