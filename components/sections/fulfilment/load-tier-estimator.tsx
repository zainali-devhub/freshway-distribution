"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRightIcon, CheckCircle2Icon, LayersIcon, PackageIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { loadTierOptions, type LoadTierOption } from "@/data/freshway-phase2-data"
import { cn } from "@/lib/utils"

interface LoadTierEstimatorProps {
  data?: Record<string, unknown>
}

export function LoadTierEstimator({ data }: LoadTierEstimatorProps) {
  const eyebrow = String(data?.eyebrow || "Interactive Order Scale Selector")
  const headline = String(
    data?.headline ||
      "Compare Carton Picks, Mixed Half-Pallets & Full Pallet Formats."
  )
  const tiers: LoadTierOption[] =
    Array.isArray(data?.tiers) && data.tiers.length > 0
      ? (data.tiers as LoadTierOption[])
      : loadTierOptions

  const [selectedId, setSelectedId] = React.useState<string>(
    tiers[1]?.id ?? tiers[0]?.id ?? "half-pallet"
  )
  const activeTier =
    tiers.find((t) => t.id === selectedId) ?? tiers[1] ?? tiers[0]
  if (!activeTier) return null

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-10">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="type-eyebrow text-primary">{eyebrow}</span>
          <h2 className="type-h2 text-foreground">{headline}</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {tiers.map((tier) => {
            const isSelected = tier.id === selectedId
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedId(tier.id)}
                className={cn(
                  "flex flex-col items-start gap-3 rounded-2xl border p-6 text-left transition-all md:p-7",
                  isSelected
                    ? "border-primary bg-card shadow-md ring-2 ring-primary/15"
                    : "border-border bg-porcelain-tint/50 hover:border-primary/40 hover:bg-card"
                )}
              >
                <span className="font-mono text-[11px] font-bold text-primary">
                  {tier.badge}
                </span>
                <h3 className="type-h3 text-foreground">{tier.title}</h3>
                <div className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5 font-mono text-xs font-semibold text-foreground">
                  <LayersIcon className="size-3.5 text-primary" />
                  {tier.footprint}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {tier.summary}
                </p>
              </button>
            )
          })}
        </div>

        <div className="grid items-center gap-8 rounded-3xl border bg-porcelain-tint p-7 md:p-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <Badge variant="citrus" className="w-fit font-mono text-xs">
              ACTIVE SELECTION · {activeTier.footprint}
            </Badge>
            <h3 className="type-h2 text-foreground">{activeTier.title}</h3>
            <p className="type-body text-muted-foreground">
              Best fit for:{" "}
              <span className="font-semibold text-foreground">
                {activeTier.bestFor}
              </span>
              . {activeTier.summary}
            </p>
          </div>

          <div className="flex flex-col gap-5 rounded-2xl border bg-card p-6 lg:col-span-5">
            <div className="flex items-center gap-2 border-b pb-3 font-mono text-xs font-semibold text-primary">
              <PackageIcon className="size-4" />
              DEPOT STAGING DETAILS
            </div>
            <ul className="flex flex-col gap-3 text-sm text-foreground/90">
              {(activeTier.handling ?? []).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="default"
              size="lg"
              className="mt-1 w-full"
              render={<Link href={`/order-desk?tier=${activeTier.id}`} />}
              nativeButton={false}
            >
              Start Order Desk for This Tier
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
