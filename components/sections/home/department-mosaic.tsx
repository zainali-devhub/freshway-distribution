import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  departmentMosaicCards,
  type WholesaleDepartmentCard,
} from "@/data/freshway-data"

interface DepartmentMosaicProps {
  data?: Record<string, unknown>
}

export function DepartmentMosaic({ data }: DepartmentMosaicProps) {
  const eyebrow = String(data?.eyebrow || "Five Core Wholesale Divisions")
  const headline = String(
    data?.headline ||
      "Everything Fast-Moving Convenience & Catering Buyers Need."
  )
  const ctaLabel = String(data?.ctaLabel || "Browse All Products")
  const ctaHref = String(data?.ctaHref || "/products")
  const departments: WholesaleDepartmentCard[] =
    Array.isArray(data?.departments) && data.departments.length > 0
      ? (data.departments as WholesaleDepartmentCard[])
      : departmentMosaicCards

  const featured = departments[0]
  const others = departments.slice(1)
  if (!featured) return null

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="type-eyebrow text-primary">{eyebrow}</span>
            <h2 className="type-h2 text-foreground">{headline}</h2>
          </div>
          {ctaLabel && (
            <Button
              variant="outline"
              size="lg"
              render={<Link href={ctaHref} />}
              nativeButton={false}
            >
              {ctaLabel}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          )}
        </div>

        <div className="grid overflow-hidden rounded-3xl border bg-card shadow-sm lg:grid-cols-12">
          <div className="relative aspect-16/10 w-full bg-muted lg:col-span-7 lg:aspect-auto lg:min-h-88">
            {featured.image && (
              <Image
                src={featured.image}
                alt={featured.imageAlt || featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            )}
          </div>
          <div className="flex flex-col justify-between gap-6 p-7 md:p-9 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default" className="font-mono text-xs">
                  {featured.code}
                </Badge>
                <Badge variant="citrus" className="text-xs">
                  {featured.badge}
                </Badge>
              </div>
              <h3 className="type-h3 text-2xl text-foreground">
                {featured.title}
              </h3>
              <p className="type-body text-muted-foreground">
                {featured.summary}
              </p>
              <ul className="flex flex-col gap-2 pt-1 text-sm text-foreground/90">
                {(featured.highlights ?? []).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between gap-4 border-t pt-5 text-xs">
              <span className="font-mono text-muted-foreground">
                {featured.packNote}
              </span>
              <Link
                href={`/products?category=${featured.id}`}
                className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary hover:underline"
              >
                View Lines
                <ArrowRightIcon className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {others.map((dept) => (
            <div
              key={dept.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-md"
            >
              <div>
                <div className="relative aspect-16/9 w-full bg-muted">
                  {dept.image && (
                    <Image
                      src={dept.image}
                      alt={dept.imageAlt || dept.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex flex-col gap-3 p-6 md:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="font-mono text-xs">
                      {dept.code}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {dept.badge}
                    </Badge>
                  </div>
                  <h3 className="type-h3 text-foreground">{dept.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {dept.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t bg-porcelain-tint/55 px-6 py-4 text-xs md:px-7">
                <span className="font-mono text-muted-foreground">
                  {dept.packNote}
                </span>
                <Link
                  href={`/products?category=${dept.id}`}
                  className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-primary hover:underline"
                >
                  Inspect
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
