"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import {
  CheckCircle2Icon,
  ClipboardCopyIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PrinterIcon,
  ShieldCheckIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  fulfilmentMethodOptions,
  orderDepartmentOptions,
  orderVolumeTiers,
  outletChannelOptions,
} from "@/data/freshway-phase3-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const validDeptIds = new Set(orderDepartmentOptions.map((d) => d.id))
const validTierIds = new Set(
  orderVolumeTiers.map((t) => t.value).filter((v): v is string => Boolean(v))
)

interface TradeOrderDeskProps {
  settings?: CmsSiteSettings
  data?: Record<string, unknown>
}

export function TradeOrderDesk({ settings, data }: TradeOrderDeskProps) {
  const activeName = settings?.name ?? siteConfig.name
  const activeCompanyNo = settings?.companyNumber ?? siteConfig.companyNumber
  const activeSic = settings?.sicCode ?? siteConfig.sicCode
  const activeAddress = settings?.address.full ?? siteConfig.address.full
  const activePostcode = settings?.address.postcode ?? siteConfig.address.postcode
  const activeEmail = settings?.contact.email ?? siteConfig.contact.email
  const activePhone = settings?.contact.phone ?? siteConfig.contact.phone
  const submitLabel = String(data?.submitLabel || "Prepare Trade Order Brief")

  const searchParams = useSearchParams()
  const rawDept = searchParams.get("dept")
  const rawDepts = searchParams.get("depts")
  const rawTier = searchParams.get("tier")
  const rawNotes = searchParams.get("notes") ?? ""

  const resolvedDepts = rawDepts
    ? rawDepts
        .split(",")
        .map((d) => d.trim())
        .filter((d) => validDeptIds.has(d))
    : rawDept && validDeptIds.has(rawDept)
      ? [rawDept]
      : ["beverages"]

  const initialDepts = resolvedDepts.length > 0 ? resolvedDepts : ["beverages"]
  const initialTier =
    rawTier && validTierIds.has(rawTier) ? rawTier : null

  const [selectedDepts, setSelectedDepts] =
    React.useState<string[]>(initialDepts)
  const [volumeTier, setVolumeTier] = React.useState<string | null>(initialTier)
  const [fulfilmentMethod, setFulfilmentMethod] = React.useState<string | null>(
    null
  )
  const [outletChannel, setOutletChannel] = React.useState<string | null>(null)
  const [companyName, setCompanyName] = React.useState("")
  const [contactName, setContactName] = React.useState("")
  const [buyerEmail, setBuyerEmail] = React.useState("")
  const [postcode, setPostcode] = React.useState("")
  const [vatOrLicenseNote, setVatOrLicenseNote] = React.useState("")
  const [lineNotes, setLineNotes] = React.useState(rawNotes)
  const [submitting, setSubmitting] = React.useState(false)
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null)
  const [submitMeta, setSubmitMeta] = React.useState<{
    savedToDb: boolean
    emailSent: boolean
  } | null>(null)
  const [submitted, setSubmitted] = React.useState(false)
  const [copied, setCopied] = React.useState(false)

  const currentQuery = `${rawDept ?? ""}|${rawDepts ?? ""}|${rawTier ?? ""}|${rawNotes}`
  const [prevQuery, setPrevQuery] = React.useState(currentQuery)
  if (currentQuery !== prevQuery) {
    setPrevQuery(currentQuery)
    if (rawDepts) {
      const next = rawDepts
        .split(",")
        .map((d) => d.trim())
        .filter((d) => validDeptIds.has(d))
      if (next.length > 0) setSelectedDepts(next)
    } else if (rawDept && validDeptIds.has(rawDept)) {
      setSelectedDepts((prev) =>
        prev.includes(rawDept) ? prev : [...prev, rawDept]
      )
    }
    if (rawTier && validTierIds.has(rawTier)) {
      setVolumeTier(rawTier)
    }
    if (rawNotes) {
      setLineNotes(rawNotes)
    }
  }

  function toggleDepartment(id: string, checked: boolean) {
    setSubmitted(false)
    setSelectedDepts((prev) =>
      checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((item) => item !== id)
    )
  }

  const volumeLabel =
    orderVolumeTiers.find((t) => t.value === volumeTier)?.label ?? "Not selected"
  const fulfilmentLabel =
    fulfilmentMethodOptions.find((f) => f.value === fulfilmentMethod)?.label ??
    "Not selected"
  const channelLabel =
    outletChannelOptions.find((c) => c.value === outletChannel)?.label ??
    "Not selected"
  const selectedDeptLabels = orderDepartmentOptions
    .filter((d) => selectedDepts.includes(d.id))
    .map((d) => d.label)

  const formattedBrief = [
    `WHOLESALE TRADE ENQUIRY — ${activeName} (Co. ${activeCompanyNo})`,
    `Depot: ${activeAddress}`,
    `--------------------------------------------------`,
    `Trading Name: ${companyName.trim() || "Not provided"}`,
    `Buyer Name: ${contactName.trim() || "Not provided"}`,
    `Business Email: ${buyerEmail.trim() || "Not provided"}`,
    `Delivery / Outlet Postcode: ${postcode.trim() || "Not provided"}`,
    `Outlet Channel: ${channelLabel}`,
    `Order Volume Tier: ${volumeLabel}`,
    `Fulfilment Preference: ${fulfilmentLabel}`,
    `Departments Selected: ${
      selectedDeptLabels.length > 0 ? selectedDeptLabels.join(", ") : "None selected"
    }`,
    `VAT / Licensing / Track-and-Trace Ref: ${
      vatOrLicenseNote.trim() || "None specified"
    }`,
    `Key SKU / Brand Requests: ${lineNotes.trim() || "None specified"}`,
  ].join("\n")

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(formattedBrief)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const refCode = `FW-${Math.floor(1000 + Math.random() * 9000)}`
    setSubmitting(true)
    try {
      const res = await fetch("/api/cms/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceCode: refCode,
          source: "trade-order-desk",
          customerName: contactName.trim() || "Trade Buyer",
          companyName: companyName.trim(),
          email: buyerEmail.trim(),
          subject: `Wholesale Order Desk (${postcode.trim().toUpperCase() || "UK"})`,
          summaryText: `Reference: ${refCode}\n${formattedBrief}`,
          payload: {
            departments: selectedDepts,
            volumeTier,
            fulfilmentMethod,
            outletChannel,
            postcode: postcode.trim().toUpperCase(),
          },
        }),
      })
      if (res.ok) {
        const data = (await res.json()) as {
          savedToDb?: boolean
          emailSent?: boolean
        }
        setSubmitMeta({
          savedToDb: Boolean(data.savedToDb),
          emailSent: Boolean(data.emailSent),
        })
      } else {
        setSubmitMeta(null)
      }
    } catch {
      setSubmitMeta(null)
    } finally {
      setSubmitting(false)
      setSubmittedRef(refCode)
      setSubmitted(true)
    }
  }

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left — Interactive Order Desk Form */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Step 1: Select Wholesale Departments */}
            <Card className="border-primary/25 shadow-sm">
              <CardHeader className="border-b">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="default" className="font-mono text-xs">
                    STEP 01 · DEPARTMENTS
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {selectedDepts.length} selected
                  </span>
                </div>
                <CardTitle className="pt-1 text-2xl">
                  Which Wholesale Divisions Are You Ordering From?
                </CardTitle>
                <CardDescription>
                  Select one or multiple categories to bundle onto your single
                  consolidated Birmingham trade quotation.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid gap-3.5 sm:grid-cols-2">
                {orderDepartmentOptions.map((dept) => {
                  const isChecked = selectedDepts.includes(dept.id)
                  return (
                    <label
                      key={dept.id}
                      htmlFor={`dept-${dept.id}`}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors",
                        isChecked
                          ? "border-primary bg-primary/5"
                          : "border-border bg-card hover:border-primary/35"
                      )}
                    >
                      <Checkbox
                        id={`dept-${dept.id}`}
                        checked={isChecked}
                        onCheckedChange={(checked) =>
                          toggleDepartment(dept.id, Boolean(checked))
                        }
                        className="mt-0.5"
                      />
                      <span className="flex flex-col gap-1">
                        <span className="font-mono text-[10px] font-bold text-primary">
                          {dept.code}
                        </span>
                        <span className="text-sm font-semibold text-foreground">
                          {dept.label}
                        </span>
                        <span className="text-xs leading-relaxed text-muted-foreground">
                          {dept.note}
                        </span>
                      </span>
                    </label>
                  )
                })}
              </CardContent>
            </Card>

            {/* Step 2: Business & Fulfilment Details */}
            <Card className="shadow-sm">
              <CardHeader className="border-b">
                <Badge variant="secondary" className="w-fit font-mono text-xs">
                  STEP 02 · ACCOUNT &amp; LOGISTICS
                </Badge>
                <CardTitle className="pt-1 text-2xl">
                  Business Verification &amp; Order Scale
                </CardTitle>
                <CardDescription>
                  Provide trading outlet details for compliance verification under
                  SIC {activeSic}.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <FieldGroup>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="fw-company">
                        Trading / Company Name *
                      </FieldLabel>
                      <Input
                        id="fw-company"
                        required
                        value={companyName}
                        onChange={(e) => {
                          setCompanyName(e.target.value)
                          setSubmitted(false)
                        }}
                        placeholder="e.g. Midlands Local Express Ltd"
                      />
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="fw-buyer">
                        Buyer / Director Name *
                      </FieldLabel>
                      <Input
                        id="fw-buyer"
                        required
                        value={contactName}
                        onChange={(e) => {
                          setContactName(e.target.value)
                          setSubmitted(false)
                        }}
                        placeholder="Full name of trade buyer"
                      />
                    </Field>
                  </div>

                  <Field>
                    <FieldLabel htmlFor="fw-email">
                      Business Email Address *
                    </FieldLabel>
                    <Input
                      id="fw-email"
                      type="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => {
                        setBuyerEmail(e.target.value)
                        setSubmitted(false)
                      }}
                      placeholder="buying@yourstore.co.uk"
                    />
                  </Field>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="fw-channel">
                        Outlet Channel Type *
                      </FieldLabel>
                      <Select
                        value={outletChannel}
                        onValueChange={(val) => {
                          setOutletChannel(val)
                          setSubmitted(false)
                        }}
                        items={outletChannelOptions}
                      >
                        <SelectTrigger id="fw-channel" className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {outletChannelOptions.map((opt) => (
                              <SelectItem key={opt.label} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="fw-postcode">
                        Premises Postcode *
                      </FieldLabel>
                      <Input
                        id="fw-postcode"
                        required
                        value={postcode}
                        onChange={(e) => {
                          setPostcode(e.target.value)
                          setSubmitted(false)
                        }}
                        placeholder="e.g. B8 2TT or destination postcode"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="fw-tier">Order Volume Tier</FieldLabel>
                      <Select
                        value={volumeTier}
                        onValueChange={(val) => {
                          setVolumeTier(val)
                          setSubmitted(false)
                        }}
                        items={orderVolumeTiers}
                      >
                        <SelectTrigger id="fw-tier" className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {orderVolumeTiers.map((opt) => (
                              <SelectItem key={opt.label} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="fw-fulfil">
                        Collection or Dispatch Preference
                      </FieldLabel>
                      <Select
                        value={fulfilmentMethod}
                        onValueChange={(val) => {
                          setFulfilmentMethod(val)
                          setSubmitted(false)
                        }}
                        items={fulfilmentMethodOptions}
                      >
                        <SelectTrigger id="fw-fulfil" className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {fulfilmentMethodOptions.map((opt) => (
                              <SelectItem key={opt.label} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>

                  <Field>
                    <FieldLabel htmlFor="fw-vat">
                      Company No. / VAT / EO-FID Reference (Optional)
                    </FieldLabel>
                    <Input
                      id="fw-vat"
                      value={vatOrLicenseNote}
                      onChange={(e) => {
                        setVatOrLicenseNote(e.target.value)
                        setSubmitted(false)
                      }}
                      placeholder="Required if requesting licensed spirits or tobacco stock"
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="fw-notes">
                      Required Lines, Pack Sizes &amp; Estimated Case Quantities
                    </FieldLabel>
                    <Textarea
                      id="fw-notes"
                      value={lineNotes}
                      onChange={(e) => {
                        setLineNotes(e.target.value)
                        setSubmitted(false)
                      }}
                      placeholder="Example: 20 trays 330ml carbonated cans, 10 outers impulse chocolate, 5 × 20L cooking oil drums..."
                    />
                  </Field>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button
                      type="submit"
                      variant="default"
                      size="lg"
                      disabled={submitting}
                    >
                      {submitting ? "Submitting Brief..." : submitLabel}
                    </Button>
                    {activeEmail && (
                      <Button
                        variant="citrus"
                        size="lg"
                        render={
                          <a
                            href={`mailto:${activeEmail}?subject=${encodeURIComponent(`Wholesale Order Brief - ${companyName || activeName}`)}&body=${encodeURIComponent(formattedBrief)}`}
                          />
                        }
                        nativeButton={false}
                      >
                        <MailIcon data-icon="inline-start" />
                        Send via Email
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={handleCopyBrief}
                    >
                      <ClipboardCopyIcon data-icon="inline-start" />
                      {copied ? "Brief Copied!" : "Copy Summary Text"}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="lg"
                      onClick={() => window.print()}
                    >
                      <PrinterIcon data-icon="inline-start" />
                      Print Brief
                    </Button>
                  </div>
                </FieldGroup>
              </CardContent>
            </Card>
          </form>

          {submitted && (
            <div className="flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/8 p-5 text-sm">
              <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-foreground">
                  Trade Order Brief Compiled for {companyName || "Your Outlet"}
                  {submittedRef ? ` (${submittedRef})` : ""}
                </p>
                <p className="text-muted-foreground">
                  {submitMeta?.emailSent
                    ? "Your trade order brief has been recorded and forwarded to our Birmingham dispatch desk."
                    : submitMeta?.savedToDb
                      ? "Saved securely to our Birmingham trade desk system."
                      : "Your structured brief is ready in the Order Summary panel."}{" "}
                  Use{" "}
                  <span className="font-medium text-foreground">Copy Summary Text</span>{" "}
                  or{" "}
                  <span className="font-medium text-foreground">Print Brief</span>{" "}
                  to retain a copy for account onboarding at our Birmingham{" "}
                  {activePostcode} desk.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right — Live Trade Summary & Birmingham Hub Sidebar */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4">
          <Card className="border-primary/20">
            <CardHeader className="border-b">
              <Badge variant="citrus" className="w-fit font-mono text-xs">
                LIVE ORDER BRIEF
              </Badge>
              <CardTitle className="pt-1 text-xl">
                Trade Quotation Summary
              </CardTitle>
              <CardDescription>
                Structured specification for {activeName}.
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-4 text-sm">
              <div>
                <span className="font-mono text-[11px] text-muted-foreground uppercase">
                  Selected Departments ({selectedDeptLabels.length})
                </span>
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedDeptLabels.length > 0 ? (
                    selectedDeptLabels.map((label) => (
                      <li key={label}>
                        <Badge variant="secondary" className="text-xs">
                          {label}
                        </Badge>
                      </li>
                    ))
                  ) : (
                    <li className="text-xs text-muted-foreground">
                      Select at least one department
                    </li>
                  )}
                </ul>
              </div>

              <div className="grid gap-3 border-t pt-3 text-xs">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-muted-foreground">Outlet Channel</span>
                  <span className="text-right font-semibold text-foreground">
                    {channelLabel}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-muted-foreground">Volume Tier</span>
                  <span className="text-right font-semibold text-foreground">
                    {volumeLabel}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-muted-foreground">Fulfilment</span>
                  <span className="text-right font-semibold text-foreground">
                    {fulfilmentLabel}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/15 bg-claret-deep text-claret-deep-foreground">
            <CardHeader className="border-b border-white/15">
              <CardTitle className="text-lg text-white">
                Registered Birmingham Depot
              </CardTitle>
              <CardDescription className="text-claret-deep-foreground/75">
                {activeName}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3.5 text-xs text-claret-deep-foreground/85">
              <div className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-citrus" />
                <span>{activeAddress}</span>
              </div>
              {activeEmail && (
                <a
                  href={`mailto:${activeEmail}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-citrus"
                >
                  <MailIcon className="size-4 shrink-0 text-citrus" />
                  <span>{activeEmail}</span>
                </a>
              )}
              {activePhone && (
                <a
                  href={`tel:${activePhone}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-citrus"
                >
                  <PhoneIcon className="size-4 shrink-0 text-citrus" />
                  <span>{activePhone}</span>
                </a>
              )}
              <div className="flex items-start gap-2.5">
                <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-citrus" />
                <span>
                  Company No. {activeCompanyNo} · UK SIC {activeSic}
                </span>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </section>
  )
}
