import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

export default function NotFound() {
  return (
    <main className="section-pad bg-background">
      <div className="site-container flex flex-col items-center gap-5 py-12 text-center">
        <Badge
          variant="secondary"
          className="border-primary/20 bg-primary/10 px-3.5 font-mono text-xs font-semibold text-primary"
        >
          404 · PAGE NOT FOUND
        </Badge>
        <h1 className="type-h1 text-foreground">
          That Distribution Page Could Not Be Located.
        </h1>
        <p className="type-lead max-w-xl text-muted-foreground">
          The link may have moved or expired. Return to the {siteConfig.shortName}{" "}
          homepage or browse our five wholesale departments.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button
            variant="default"
            size="lg"
            render={<Link href="/" />}
            nativeButton={false}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            Back to Home
          </Button>
          <Button
            variant="outline"
            size="lg"
            render={<Link href="/products" />}
            nativeButton={false}
          >
            Browse Wholesale Products
          </Button>
        </div>
      </div>
    </main>
  )
}
