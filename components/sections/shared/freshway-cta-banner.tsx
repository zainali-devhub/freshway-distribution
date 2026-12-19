import Link from "next/link"
import { ArrowRightIcon, ShieldCheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface FreshwayCtaBannerProps {
  badge?: string
  title: string
  description: string
  queryParam?: string
}

export function FreshwayCtaBanner({
  badge = "BIRMINGHAM TRADE DESK",
  title,
  description,
  queryParam,
}: FreshwayCtaBannerProps) {
  const href = queryParam ? `/order-desk?${queryParam}` : "/order-desk"

  return (
    <section className="section-pad-sm bg-background">
      <div className="site-container">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-claret-deep p-8 text-claret-deep-foreground shadow-lg md:p-11 lg:flex-row lg:items-center">
          <div className="flex max-w-2xl flex-col gap-3">
            <Badge variant="citrus" className="w-fit font-mono text-xs">
              <ShieldCheckIcon />
              {badge}
            </Badge>
            <h2 className="type-h2 text-claret-deep-foreground">{title}</h2>
            <p className="type-lead text-claret-deep-foreground/80">
              {description}
            </p>
          </div>

          <Button
            variant="citrus"
            size="xl"
            render={<Link href={href} />}
            nativeButton={false}
          >
            Open Order Desk
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
