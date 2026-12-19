import type { Metadata } from "next"

import { BirminghamHubDossier } from "@/components/sections/home/birmingham-hub-dossier"
import { ChannelSplitAccordion } from "@/components/sections/home/channel-split-accordion"
import { DepartmentMosaic } from "@/components/sections/home/department-mosaic"
import { DispatchCtaBand } from "@/components/sections/home/dispatch-cta-band"
import { FreshwayHero } from "@/components/sections/home/freshway-hero"
import { HorizontalOrderFlow } from "@/components/sections/home/horizontal-order-flow"
import { TradeMetricsStrip } from "@/components/sections/home/trade-metrics-strip"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function HomePage() {
  const { settings, sections } = await getCmsSnapshot()

  return (
    <main>
      {sections["home.hero"]?.visible !== false && (
        <FreshwayHero data={sections["home.hero"]?.data} settings={settings} />
      )}
      {sections["home.metrics"]?.visible !== false && (
        <TradeMetricsStrip data={sections["home.metrics"]?.data} />
      )}
      {sections["home.mosaic"]?.visible !== false && (
        <DepartmentMosaic data={sections["home.mosaic"]?.data} />
      )}
      {sections["home.flow"]?.visible !== false && (
        <HorizontalOrderFlow data={sections["home.flow"]?.data} />
      )}
      {sections["home.channels"]?.visible !== false && (
        <ChannelSplitAccordion data={sections["home.channels"]?.data} />
      )}
      {sections["home.dossier"]?.visible !== false && (
        <BirminghamHubDossier
          data={sections["home.dossier"]?.data}
          settings={settings}
        />
      )}
      {sections["home.cta"]?.visible !== false && (
        <DispatchCtaBand
          data={sections["home.cta"]?.data}
          settings={settings}
        />
      )}
    </main>
  )
}
