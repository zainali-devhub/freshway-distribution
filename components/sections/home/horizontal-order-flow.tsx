"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { orderFlowSteps, type OrderStepItem } from "@/data/freshway-data"
import { cn } from "@/lib/utils"

interface HorizontalOrderFlowProps {
  data?: Record<string, unknown>
}

export function HorizontalOrderFlow({ data }: HorizontalOrderFlowProps) {
  const eyebrow = String(data?.eyebrow || "Streamlined Wholesale Process")
  const headline = String(
    data?.headline ||
      "From Trade Verification to Mixed-Pallet Dispatch in Three Clear Steps."
  )
  const ctaLabel = String(data?.ctaLabel || "Fulfilment & Pallet Guide")
  const ctaHref = String(data?.ctaHref || "/fulfilment")
  const steps: OrderStepItem[] =
    Array.isArray(data?.steps) && data.steps.length > 0
      ? (data.steps as OrderStepItem[])
      : orderFlowSteps

  const [selectedStep, setSelectedStep] = React.useState(0)
  const current = steps[selectedStep] ?? steps[0]
  if (!current) return null

  return (
    <section className="section-pad border-y bg-porcelain-tint">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="type-eyebrow text-primary">{eyebrow}</span>
            <h2 className="type-h2 text-foreground">{headline}</h2>
          </div>
          {ctaLabel && (
            <Button
              variant="citrus"
              size="lg"
              render={<Link href={ctaHref} />}
              nativeButton={false}
            >
              {ctaLabel}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          )}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {steps.map((item, idx) => {
            const isSelected = idx === selectedStep
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setSelectedStep(idx)}
                className={cn(
                  "flex flex-col items-start gap-3 rounded-2xl border p-6 text-left transition-all md:p-7",
                  isSelected
                    ? "border-primary bg-card shadow-md ring-2 ring-primary/15"
                    : "border-border bg-card/70 hover:border-primary/40 hover:bg-card"
                )}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex size-10 items-center justify-center rounded-xl font-mono text-sm font-bold",
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {item.step}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[11px] uppercase",
                      isSelected
                        ? "font-semibold text-primary"
                        : "text-muted-foreground"
                    )}
                  >
                    {isSelected ? "Active Step" : "Inspect"}
                  </span>
                </div>
                <h3 className="type-h3 pt-1 text-foreground">{item.title}</h3>
                <p className="text-sm font-medium text-foreground/85">
                  {item.summary}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </button>
            )
          })}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border bg-card px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 text-sm">
            <span className="rounded-lg bg-primary/10 px-2.5 py-1 font-mono text-xs font-bold text-primary">
              STEP {current.step}
            </span>
            <span className="font-medium text-foreground">{current.summary}</span>
          </div>
          <Link
            href="/order-desk"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Start this order at Order Desk
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
