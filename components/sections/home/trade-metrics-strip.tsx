import { tradeMetrics, type TradeMetricItem } from "@/data/freshway-data"

interface TradeMetricsStripProps {
  data?: Record<string, unknown>
}

export function TradeMetricsStrip({ data }: TradeMetricsStripProps) {
  const items: TradeMetricItem[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as TradeMetricItem[])
      : tradeMetrics

  return (
    <section
      aria-label="Freshway Distribution Operational Highlights"
      className="border-b bg-porcelain-tint"
    >
      <div className="site-container">
        <div className="grid divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {items.map((metric) => (
            <div
              key={metric.value}
              className="flex flex-col gap-1.5 py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0"
            >
              <span className="font-mono text-base font-bold text-primary md:text-lg">
                {metric.value}
              </span>
              <span className="font-heading text-sm font-semibold text-foreground">
                {metric.label}
              </span>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
