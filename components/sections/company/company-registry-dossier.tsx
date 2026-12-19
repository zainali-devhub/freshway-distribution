import Image from "next/image"
import { Building2Icon, FileCheck2Icon, MapPinIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { corporateRegistryDetails } from "@/data/freshway-phase3-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface RegistryRow {
  label: string
  value: string
}

interface CompanyRegistryDossierProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function CompanyRegistryDossier({
  data,
  settings,
}: CompanyRegistryDossierProps) {
  const companyName = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const sicCode = settings?.sicCode ?? siteConfig.sicCode
  const fullAddress = settings?.address.full ?? siteConfig.address.full

  const badge = String(data?.badge || "VERIFIED UK ENTITY")
  const subtitle = String(
    data?.subtitle ||
      "Publicly registered UK wholesale food, beverage & tobacco company incorporated in England & Wales."
  )
  const image = String(data?.image || "/images/fw-pallet-depot.jpg")
  const imageAlt = String(
    data?.imageAlt ||
      "Freshway Distribution organised wholesale racking and Birmingham picking floor"
  )
  const rows: RegistryRow[] =
    Array.isArray(data?.rows) && data.rows.length > 0
      ? (data.rows as RegistryRow[])
      : corporateRegistryDetails.map((r) => ({ ...r }))

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <Card className="gap-0 overflow-hidden border-primary/25 py-0 shadow-sm">
            <CardHeader className="border-b bg-claret-deep px-6 py-6 text-claret-deep-foreground">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="citrus" className="font-mono text-xs">
                  {badge}
                </Badge>
                <span className="font-mono text-xs text-claret-deep-foreground/75">
                  CO. NO. {companyNumber}
                </span>
              </div>
              <CardTitle className="pt-2 text-2xl text-white">
                {companyName}
              </CardTitle>
              <CardDescription className="text-claret-deep-foreground/80">
                {subtitle}
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6">
              <dl className="divide-y divide-border">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <dt className="font-mono text-xs text-muted-foreground uppercase">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-semibold text-foreground sm:text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="relative aspect-16/9 w-full overflow-hidden rounded-3xl border bg-muted shadow-md">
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

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5 rounded-2xl border bg-porcelain-tint p-5">
              <Building2Icon className="size-5 text-primary" />
              <span className="font-heading text-sm font-bold text-foreground">
                Registered Trade Hub
              </span>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {fullAddress}
              </p>
            </div>

            <div className="flex flex-col gap-1.5 rounded-2xl border bg-porcelain-tint p-5">
              <FileCheck2Icon className="size-5 text-primary" />
              <span className="font-heading text-sm font-bold text-foreground">
                SIC {sicCode} Scope
              </span>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Food, drinks &amp; licensed tobacco distribution.
              </p>
            </div>

            <div className="flex flex-col gap-1.5 rounded-2xl border bg-porcelain-tint p-5">
              <MapPinIcon className="size-5 text-primary" />
              <span className="font-heading text-sm font-bold text-foreground">
                Midlands &amp; UK Supply
              </span>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Collection &amp; wrapped pallet drop-offs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
