"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowRightIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "lucide-react"

import { BrandLogo } from "@/components/layout/brand-logo"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { CmsPageConfig, CmsSiteSettings } from "@/lib/cms/types"
import { cn } from "@/lib/utils"

interface SiteHeaderProps {
  settings: CmsSiteSettings
  pages: CmsPageConfig[]
}

export function SiteHeader({ settings, pages }: SiteHeaderProps) {
  const pathname = usePathname()

  if (pathname.startsWith("/admin")) {
    return null
  }

  const visiblePages = pages.filter((p) => p.visible)
  const ctaHref = settings.branding.headerCtaHref || "/order-desk"
  const ctaVisible =
    Boolean(settings.branding.headerCtaLabel?.trim()) &&
    (ctaHref === "/" ||
      visiblePages.some((p) => p.slug === ctaHref) ||
      !ctaHref.startsWith("/"))

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-md">
      {/* Tier 1 — Compact Birmingham Commercial Utility Ribbon */}
      <div className="hidden border-b bg-porcelain-tint text-xs text-muted-foreground md:block">
        <div className="site-container flex h-9 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground/85">
              <MapPinIcon className="size-3.5 text-primary" />
              {settings.address.street}, {settings.address.city} ·{" "}
              {settings.address.postcode}
            </span>
            <span aria-hidden="true" className="text-border">
              |
            </span>
            <span>{settings.contact.hours}</span>
            {settings.contact.phone && (
              <>
                <span aria-hidden="true" className="text-border">
                  |
                </span>
                <a
                  href={`tel:${settings.contact.phone}`}
                  className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
                >
                  <PhoneIcon className="size-3 text-primary" />
                  {settings.contact.phone}
                </a>
              </>
            )}
            {settings.contact.email && (
              <>
                <span aria-hidden="true" className="text-border">
                  |
                </span>
                <a
                  href={`mailto:${settings.contact.email}`}
                  className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
                >
                  <MailIcon className="size-3 text-primary" />
                  {settings.contact.email}
                </a>
              </>
            )}
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-foreground/80">
              <ShieldCheckIcon className="size-3.5 text-primary" />
              CO. NO. {settings.companyNumber}
            </span>
            <span className="rounded bg-primary/10 px-2 py-0.5 font-semibold text-primary">
              SIC {settings.sicCode}
            </span>
          </div>
        </div>
      </div>

      {/* Tier 2 — Main Navigation Bar */}
      <div className="site-container flex h-20 items-center justify-between gap-6">
        <BrandLogo
          name={settings.name}
          logoLightUrl={settings.branding.logoLightUrl}
          logoDarkUrl={settings.branding.logoDarkUrl}
        />

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-2"
        >
          {visiblePages
            .filter((item) => item.slug !== ctaHref)
            .map((item) => {
              const isActive =
                item.slug === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.slug)

              return (
                <Link
                  key={item.slug}
                  href={item.slug}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors xl:px-3.5",
                    isActive
                      ? "font-semibold text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.navLabel}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-primary"
                    />
                  )}
                </Link>
              )
            })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {ctaVisible && (
            <Button
              variant="default"
              size="default"
              className="hidden sm:inline-flex"
              render={<Link href={ctaHref} />}
              nativeButton={false}
            >
              {settings.branding.headerCtaLabel}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 sm:w-96">
              <SheetHeader className="text-left">
                <SheetTitle>{settings.name}</SheetTitle>
                <SheetDescription>
                  {settings.tagline} ({settings.address.postcode})
                </SheetDescription>
              </SheetHeader>
              <Separator />
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col gap-1.5 px-4 py-4"
              >
                {visiblePages.map((item) => {
                  const isActive =
                    item.slug === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.slug)

                  return (
                    <SheetClose
                      key={item.slug}
                      render={
                        <Link
                          href={item.slug}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "text-foreground hover:bg-muted"
                          )}
                        />
                      }
                    >
                      <span>{item.navLabel}</span>
                      <ArrowRightIcon className="size-4 opacity-70" />
                    </SheetClose>
                  )
                })}
              </nav>
              <Separator />
              <div className="mt-auto flex flex-col gap-3 p-4">
                <div className="rounded-xl bg-muted p-4 text-xs text-muted-foreground">
                  <p className="font-mono font-semibold text-foreground">
                    Registered Depot
                  </p>
                  <p className="mt-1">{settings.address.full}</p>
                  <p className="mt-1 font-mono">
                    Co. No. {settings.companyNumber} · SIC {settings.sicCode}
                  </p>
                  {settings.contact.email && (
                    <p className="mt-1">{settings.contact.email}</p>
                  )}
                  {settings.contact.phone && (
                    <p className="mt-0.5">{settings.contact.phone}</p>
                  )}
                </div>
                {ctaVisible && (
                  <SheetClose
                    render={
                      <Button
                        variant="default"
                        size="lg"
                        className="w-full"
                        render={<Link href={ctaHref} />}
                        nativeButton={false}
                      />
                    }
                  >
                    {settings.branding.headerCtaLabel}
                  </SheetClose>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
