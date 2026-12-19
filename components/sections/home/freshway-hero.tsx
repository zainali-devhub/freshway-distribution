import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, BoxesIcon, MapPinIcon, ShieldCheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { quickCategoryLinks } from "@/data/freshway-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface JumpLink {
  label: string
  href: string
}

interface FreshwayHeroProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function FreshwayHero({ data, settings }: FreshwayHeroProps) {
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const sicCode = settings?.sicCode ?? siteConfig.sicCode
  const name = settings?.name ?? siteConfig.name
  const city = settings?.address.city ?? siteConfig.address.city
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode
  const fullAddress = settings?.address.full ?? siteConfig.address.full

  const badgePrimary = String(
    data?.badgePrimary || `SIC ${sicCode} · BIRMINGHAM WHOLESALE HUB`
  )
  const badgeSecondary = String(
    data?.badgeSecondary || "B2B TRADE ACCOUNTS ONLY"
  )
  const headline = String(
    data?.headline || "Fast-Moving Food, Drinks & Licensed Trade Stock."
  )
  const description = String(
    data?.description ||
      `${name} distributes commercial beverages, impulse snacks, ambient pantry staples, and compliant licensed lines from ${city} (${postcode}) for UK retail and foodservice buyers.`
  )
  const primaryCtaLabel = String(
    data?.primaryCtaLabel || "Browse Wholesale Products"
  )
  const primaryCtaHref = String(data?.primaryCtaHref || "/products")
  const secondaryCtaLabel = String(
    data?.secondaryCtaLabel || "Request Trade Quote"
  )
  const secondaryCtaHref = String(data?.secondaryCtaHref || "/order-desk")
  const heroImage = String(data?.heroImage || "/images/fw-warehouse-aisle.jpg")
  const heroImageAlt = String(
    data?.heroImageAlt ||
      "High-bay commercial wholesale warehouse aisle stacked with boxed goods and pallet racking"
  )
  const bannerMetaRight = String(
    data?.bannerMetaRight || "Mixed Cases → Full Pallets"
  )
  const jumpLinks: JumpLink[] =
    Array.isArray(data?.jumpLinks) && data.jumpLinks.length > 0
      ? (data.jumpLinks as JumpLink[])
      : [...quickCategoryLinks]

  return (
    <section className="border-b bg-background pt-12 pb-14 md:pt-16 md:pb-20">
      <div className="site-container flex flex-col gap-10 lg:gap-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Badge
              variant="secondary"
              className="border-primary/20 bg-primary/10 px-3.5 font-mono text-xs font-semibold text-primary"
            >
              {badgePrimary}
            </Badge>
            <Badge variant="citrus" className="font-mono text-xs">
              {badgeSecondary}
            </Badge>
          </div>

          <h1 className="type-display text-balance text-foreground">
            {headline}
          </h1>

          <p className="type-lead max-w-2xl text-muted-foreground">
            {description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            {primaryCtaLabel && (
              <Button
                variant="default"
                size="lg"
                render={<Link href={primaryCtaHref} />}
                nativeButton={false}
              >
                {primaryCtaLabel}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            )}
            {secondaryCtaLabel && (
              <Button
                variant="outline"
                size="lg"
                render={<Link href={secondaryCtaHref} />}
                nativeButton={false}
              >
                {secondaryCtaLabel}
              </Button>
            )}
          </div>

          {jumpLinks.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className="mr-1 font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                Jump to:
              </span>
              {jumpLinks.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="rounded-full border bg-porcelain-tint px-3.5 py-1.5 text-xs font-medium text-foreground/85 transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="relative aspect-16/10 w-full overflow-hidden rounded-3xl border bg-muted shadow-xl md:aspect-21/9">
          {heroImage && (
            <Image
              src={heroImage}
              alt={heroImageAlt}
              fill
              priority
              sizes="(max-width: 1536px) 100vw, 1440px"
              className="object-cover object-center"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
          />
          <div className="relative z-10 flex h-full items-end justify-between p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/95 sm:text-sm">
              <span className="inline-flex items-center gap-2 font-medium">
                <MapPinIcon className="size-4 text-citrus" />
                {fullAddress}
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-white/85">
                <ShieldCheckIcon className="size-4 text-citrus" />
                Co. No. {companyNumber}
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-white/85">
                <BoxesIcon className="size-4 text-citrus" />
                {bannerMetaRight}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
