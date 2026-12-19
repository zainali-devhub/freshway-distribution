import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CompanyRegistryDossier } from "@/components/sections/company/company-registry-dossier"
import { TradeStandardsGrid } from "@/components/sections/company/trade-standards-grid"
import { FreshwayCtaBanner } from "@/components/sections/shared/freshway-cta-banner"
import { FreshwayPageBanner } from "@/components/sections/shared/freshway-page-banner"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/company")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function CompanyPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/company")
  if (page && !page.visible) notFound()

  const hdr = sections["company.header"]
  const reg = sections["company.registry"]
  const std = sections["company.standards"]
  const cta = sections["company.cta"]

  return (
    <main>
      {hdr?.visible !== false && (
        <FreshwayPageBanner
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "Company & Compliance"
          )}
          eyebrow={String(
            hdr?.data?.eyebrow ||
              `CO. NO. ${settings.companyNumber} · ${settings.address.city.toUpperCase()}`
          )}
          title={String(
            hdr?.data?.title ||
              "UK Corporate Accountability & Responsible Trade Controls."
          )}
          description={String(
            hdr?.data?.description ||
              `${settings.name} operates exclusively as a registered B2B wholesaler from ${settings.address.full} under UK SIC ${settings.sicCode}.`
          )}
        />
      )}

      {reg?.visible !== false && (
        <CompanyRegistryDossier data={reg?.data} settings={settings} />
      )}

      {std?.visible !== false && <TradeStandardsGrid data={std?.data} />}

      {cta?.visible !== false && (
        <FreshwayCtaBanner
          badge={String(cta?.data?.badge || "NEW TRADE ACCOUNTS")}
          title={String(
            cta?.data?.title ||
              "Register Your Retail or Catering Business for Wholesale Supply."
          )}
          description={String(
            cta?.data?.description ||
              "Submit your business profile and department requirements at the Order Desk to prepare your initial trade quotation."
          )}
        />
      )}
    </main>
  )
}
