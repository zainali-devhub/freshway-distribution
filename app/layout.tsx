import type { Metadata } from "next"
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Public_Sans } from "next/font/google"

import { SiteChrome } from "@/components/layout/site-chrome"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { getCmsSnapshot } from "@/lib/cms/db"
import { cn } from "@/lib/utils"

import "./globals.css"

export const revalidate = 3600

const fontSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

const fontHeading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
})

const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
})

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getCmsSnapshot()
  return {
    title: {
      default: `${settings.name} | Birmingham FMCG Food, Beverage & Trade Wholesale`,
      template: `%s | ${settings.name}`,
    },
    description: settings.description,
    keywords: [
      "Birmingham Food Wholesale",
      "UK Beverage and Confectionery Distributor",
      "FMCG Cash and Carry West Midlands",
      "Licensed Trade Wholesale UK",
      "SIC 46390 Wholesale Supplier",
      settings.name,
    ],
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { settings, pages } = await getCmsSnapshot()

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-sans antialiased",
        fontSans.variable,
        fontHeading.variable,
        fontMono.variable
      )}
    >
      <body className="flex min-h-svh flex-col bg-background text-foreground selection:bg-citrus/30 selection:text-foreground">
        <ThemeProvider defaultTheme="light">
          <SiteChrome
            header={<SiteHeader settings={settings} pages={pages} />}
            footer={<SiteFooter settings={settings} pages={pages} />}
          >
            {children}
          </SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  )
}
