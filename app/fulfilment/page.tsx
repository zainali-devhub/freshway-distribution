import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { BirminghamDispatchGuide } from "@/components/sections/fulfilment/birmingham-dispatch-guide"
import { LoadTierEstimator } from "@/components/sections/fulfilment/load-tier-estimator"
import { FreshwayCtaBanner } from "@/components/sections/shared/freshway-cta-banner"
import { FreshwayPageBanner } from "@/components/sections/shared/freshway-page-banner"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/fulfilment")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function FulfilmentPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/fulfilment")
  if (page && !page.visible) notFound()

  const hdr = sections["fulfilment.header"]
  const est = sections["fulfilment.estimator"]
  const guide = sections["fulfilment.guide"]
  const cta = sections["fulfilment.cta"]

  return (
    <main>
      {hdr?.visible !== false && (
        <FreshwayPageBanner
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "Trade Fulfilment"
          )}
          eyebrow={String(
            hdr?.data?.eyebrow ||
              `BIRMINGHAM ${settings.address.postcode} · MIXED CASE TO PALLET`
          )}
          title={String(
            hdr?.data?.title ||
              "Flexible Trade Fulfilment from Mixed Cartons to Wrapped Pallets."
          )}
          description={String(
            hdr?.data?.description ||
              "See how we pack, combine, and stage soft drinks, confectionery, ambient groceries, and licensed cases for Birmingham collection or UK commercial dispatch."
          )}
        />
      )}

      {est?.visible !== false && <LoadTierEstimator data={est?.data} />}

      {guide?.visible !== false && (
        <BirminghamDispatchGuide data={guide?.data} settings={settings} />
      )}

      {cta?.visible !== false && (
        <FreshwayCtaBanner
          badge={String(cta?.data?.badge || "PALLET & CASE STAGING")}
          title={String(
            cta?.data?.title || "Ready to Build a Consolidated Trade Order?"
          )}
          description={String(
            cta?.data?.description ||
              `Specify whether you want Birmingham ${settings.address.postcode} collection or commercial delivery when submitting your department list.`
          )}
        />
      )}
    </main>
  )
}
