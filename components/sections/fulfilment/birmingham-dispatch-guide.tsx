import Image from "next/image"
import { MapPinIcon, TruckIcon } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { fulfilmentFaqs, type FulfilmentFaqItem } from "@/data/freshway-phase2-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface BirminghamDispatchGuideProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function BirminghamDispatchGuide({
  data,
  settings,
}: BirminghamDispatchGuideProps) {
  const street = settings?.address.street ?? siteConfig.address.street
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode

  const image = String(data?.image || "/images/fw-warehouse-aisle.jpg")
  const imageAlt = String(
    data?.imageAlt ||
      "Clean wholesale distribution aisles prepared for mixed case and pallet loading"
  )
  const collectionTitle = String(
    data?.collectionTitle || `Depot Collection (${postcode})`
  )
  const collectionDetail = String(
    data?.collectionDetail ||
      `Confirmed trade orders can be pre-picked and staged for fast van loading at ${street}, Birmingham.`
  )
  const dispatchTitle = String(
    data?.dispatchTitle || "Midlands & UK Pallet Dispatch"
  )
  const dispatchDetail = String(
    data?.dispatchDetail ||
      "Wrapped mixed-case and full-pallet orders dispatched to commercial premises once account details are verified."
  )
  const faqBadge = String(data?.faqBadge || "TRADE FULFILMENT FAQ")
  const faqHeadline = String(
    data?.faqHeadline || "Common Ordering & Collection Questions."
  )
  const faqs: FulfilmentFaqItem[] =
    Array.isArray(data?.faqs) && data.faqs.length > 0
      ? (data.faqs as FulfilmentFaqItem[])
      : fulfilmentFaqs

  return (
    <section className="section-pad border-t bg-porcelain-tint">
      <div className="site-container grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="relative aspect-16/10 w-full overflow-hidden rounded-3xl border bg-muted shadow-md">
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-2xl border bg-card p-5">
              <MapPinIcon className="size-5 text-primary" />
              <h3 className="font-heading text-base font-bold text-foreground">
                {collectionTitle}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {collectionDetail}
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border bg-card p-5">
              <TruckIcon className="size-5 text-primary" />
              <h3 className="font-heading text-base font-bold text-foreground">
                {dispatchTitle}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {dispatchDetail}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 rounded-3xl border bg-card p-6 sm:p-8 lg:col-span-6">
          <Badge variant="outline" className="w-fit font-mono text-xs">
            {faqBadge}
          </Badge>
          <h2 className="type-h2 text-foreground">{faqHeadline}</h2>

          <Accordion defaultValue={faqs[0]?.id ? [faqs[0].id] : []}>
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="py-4 text-left text-base font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
