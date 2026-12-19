import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, MapPinIcon, ShieldCheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { complianceHighlights } from "@/data/freshway-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface HighlightItem {
  code: string
  title: string
  description: string
}

interface BirminghamHubDossierProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function BirminghamHubDossier({
  data,
  settings,
}: BirminghamHubDossierProps) {
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const sicCode = settings?.sicCode ?? siteConfig.sicCode
  const name = settings?.name ?? siteConfig.name
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode

  const badge = String(data?.badge || "BIRMINGHAM TRADE ACCOUNTABILITY")
  const headline = String(
    data?.headline || "Verified UK Wholesaler Operating from East Birmingham."
  )
  const description = String(
    data?.description ||
      `${name} operates exclusively for commercial trade buyers under UK SIC ${sicCode}, ensuring transparent business documentation, clean date rotation, and dependable stock staging.`
  )
  const image = String(data?.image || "/images/fw-pallet-depot.jpg")
  const imageAlt = String(
    data?.imageAlt ||
      "Organized high-bay picking bins and pallet racks inside commercial distribution depot"
  )
  const ctaLabel = String(data?.ctaLabel || "View Company & Compliance")
  const ctaHref = String(data?.ctaHref || "/company")
  const highlights: HighlightItem[] =
    Array.isArray(data?.highlights) && data.highlights.length > 0
      ? (data.highlights as HighlightItem[])
      : complianceHighlights

  return (
    <section className="section-pad border-t bg-porcelain-tint">
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="relative aspect-16/10 w-full overflow-hidden rounded-3xl border bg-muted shadow-lg lg:col-span-6">
          {image && (
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="flex flex-col gap-5 lg:col-span-6">
          <Badge variant="default" className="w-fit font-mono text-xs">
            {badge}
          </Badge>

          <h2 className="type-h2 text-foreground">{headline}</h2>

          <p className="type-body text-muted-foreground">{description}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item.code}
                className="flex flex-col gap-1.5 rounded-2xl border bg-card p-5"
              >
                <span className="font-mono text-[11px] font-bold text-primary">
                  {item.code}
                </span>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {ctaLabel && (
              <Button
                variant="default"
                size="lg"
                render={<Link href={ctaHref} />}
                nativeButton={false}
              >
                {ctaLabel}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            )}
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <MapPinIcon className="size-4 text-primary" />
              {postcode} ·{" "}
              <ShieldCheckIcon className="size-4 text-primary" />
              Co. {companyNumber}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
