"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { tradeChannels, type TradeChannelItem } from "@/data/freshway-data"

interface ChannelSplitAccordionProps {
  data?: Record<string, unknown>
}

export function ChannelSplitAccordion({ data }: ChannelSplitAccordionProps) {
  const eyebrow = String(data?.eyebrow || "Commercial Channels Supported")
  const headline = String(
    data?.headline ||
      "Tailored Case Assortments for Every Type of Trade Outlet."
  )
  const ctaLabel = String(data?.ctaLabel || "Build Order for This Channel")
  const channels: TradeChannelItem[] =
    Array.isArray(data?.channels) && data.channels.length > 0
      ? (data.channels as TradeChannelItem[])
      : tradeChannels

  const [activeId, setActiveId] = React.useState(channels[0]?.id ?? "")
  const activeChannel =
    channels.find((ch) => ch.id === activeId) ?? channels[0]
  if (!activeChannel) return null

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-10">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="type-eyebrow text-primary">{eyebrow}</span>
          <h2 className="type-h2 text-foreground">{headline}</h2>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="rounded-2xl border bg-card p-4 sm:p-6 lg:col-span-6">
            <Accordion
              value={[activeId]}
              onValueChange={(next) => {
                if (next.length > 0) {
                  setActiveId(String(next[0]))
                }
              }}
            >
              {channels.map((channel) => (
                <AccordionItem key={channel.id} value={channel.id}>
                  <AccordionTrigger className="py-4 text-left text-base font-semibold hover:no-underline">
                    <span className="flex flex-col gap-1 pr-4">
                      <span className="font-mono text-[11px] font-semibold text-primary uppercase">
                        {channel.badge}
                      </span>
                      <span className="text-foreground">{channel.title}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {channel.description}
                    </p>
                    <ul className="mt-4 flex flex-col gap-2 text-sm text-foreground/90">
                      {(channel.supplyFocus ?? []).map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-4 border-t pt-5">
              <Button
                variant="outline"
                size="lg"
                render={<Link href="/order-desk" />}
                nativeButton={false}
              >
                {ctaLabel}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border bg-card shadow-lg lg:col-span-6">
            <div className="relative aspect-16/10 w-full bg-muted">
              {activeChannel.image && (
                <Image
                  src={activeChannel.image}
                  alt={activeChannel.imageAlt || activeChannel.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
            </div>
            <div className="flex flex-col gap-3 p-6 md:p-7">
              <Badge variant="citrus" className="w-fit font-mono text-xs">
                {activeChannel.badge}
              </Badge>
              <h3 className="type-h3 text-foreground">
                {activeChannel.headline}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {activeChannel.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
