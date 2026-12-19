import { CheckCircle2Icon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  tradeGovernancePillars,
  type TradeGovernancePillar,
} from "@/data/freshway-phase3-data"

interface TradeStandardsGridProps {
  data?: Record<string, unknown>
}

export function TradeStandardsGrid({ data }: TradeStandardsGridProps) {
  const eyebrow = String(
    data?.eyebrow || "Quality, Compliance & Trade Integrity"
  )
  const headline = String(
    data?.headline || "Four Governance Controls Backing Every Dispatch."
  )
  const pillars: TradeGovernancePillar[] =
    Array.isArray(data?.pillars) && data.pillars.length > 0
      ? (data.pillars as TradeGovernancePillar[])
      : tradeGovernancePillars

  return (
    <section className="section-pad border-t bg-porcelain-tint">
      <div className="site-container flex flex-col gap-10">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="type-eyebrow text-primary">{eyebrow}</span>
          <h2 className="type-h2 text-foreground">{headline}</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <div
              key={pillar.code}
              className="flex flex-col justify-between gap-5 rounded-2xl border bg-card p-7 shadow-xs"
            >
              <div className="flex flex-col gap-3">
                <Badge
                  variant="outline"
                  className="w-fit font-mono text-xs text-primary"
                >
                  {pillar.code}
                </Badge>
                <h3 className="type-h3 text-foreground">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pillar.summary}
                </p>
              </div>

              <ul className="flex flex-col gap-2.5 border-t pt-4 text-sm text-foreground/90">
                {(pillar.checks ?? []).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
