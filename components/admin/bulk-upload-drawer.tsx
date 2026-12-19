"use client"

import * as React from "react"
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  DownloadIcon,
  FileSpreadsheetIcon,
  Loader2Icon,
  UploadCloudIcon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { CmsProductRecord } from "@/lib/cms/types"

interface BulkUploadDrawerProps {
  open: boolean
  dbConnected: boolean
  onOpenChange: (open: boolean) => void
  onCompleted: () => Promise<void>
}

const CHUNK_SIZE = 25

const CATEGORY_MAP: Record<
  string,
  { category: CmsProductRecord["category"]; label: string }
> = {
  beverages: { category: "beverages", label: "Soft Drinks & Energy" },
  snacks: { category: "snacks", label: "Snacks & Confectionery" },
  licensed: { category: "licensed", label: "Licensed & Tobacco" },
  pantry: { category: "pantry", label: "Ambient Pantry & Oils" },
  catering: { category: "catering", label: "Catering & Kitchen" },
}

const SAMPLE_ROWS = [
  {
    sku: "FW-BEV-199",
    name: "Sparkling Fruit Drink 500ml Trade Pack",
    category: "beverages",
    packSize: "12 × 500ml Shrink-Wrapped Tray",
    unitsPerCase: 12,
    moqCases: 10,
    palletCases: 84,
    availability: "In Stock",
    storageZone: "Birmingham Bay A · Ambient Beverage",
    channelFit: "Convenience & Forecourts",
    image: "/images/fw-beverages-cooler.jpg",
    imageAlt: "Bottled beverages staged in trade distribution bay",
    description:
      "Fast-moving 500ml fruit soda multipacks tailored for chilled convenience display.",
    specs:
      "12 bottles per tray|Barcode-ready shrink outer|Compatible with mixed drink pallets",
    ageRestricted: "false",
    visible: "true",
  },
]

function normalizeCategory(raw: string) {
  const clean = raw.trim().toLowerCase()
  if (clean in CATEGORY_MAP) return CATEGORY_MAP[clean]
  if (clean.includes("snack") || clean.includes("conf")) return CATEGORY_MAP.snacks
  if (clean.includes("licen") || clean.includes("tob")) return CATEGORY_MAP.licensed
  if (clean.includes("pant") || clean.includes("oil")) return CATEGORY_MAP.pantry
  if (clean.includes("cat") || clean.includes("kit")) return CATEGORY_MAP.catering
  return CATEGORY_MAP.beverages
}

function normalizeAvailability(raw: string): CmsProductRecord["availability"] {
  const clean = raw.trim().toLowerCase()
  if (clean.includes("order")) return "Trade Order"
  if (clean.includes("alloc")) return "Allocation"
  return "In Stock"
}

export function BulkUploadDrawer({
  open,
  dbConnected,
  onOpenChange,
  onCompleted,
}: BulkUploadDrawerProps) {
  const fileRef = React.useRef<HTMLInputElement>(null)
  const [parsedItems, setParsedItems] = React.useState<CmsProductRecord[]>([])
  const [skippedCount, setSkippedCount] = React.useState(0)
  const [fileName, setFileName] = React.useState("")
  const [mode, setMode] = React.useState<"upsert" | "skip-existing">("upsert")
  const [uploading, setUploading] = React.useState(false)
  const [progress, setProgress] = React.useState(0)
  const [statusLog, setStatusLog] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const [resultSummary, setResultSummary] = React.useState<{
    inserted: number
    updated: number
    skipped: number
  } | null>(null)

  async function handleDownloadTemplate(format: "xlsx" | "csv") {
    const XLSX = await import("xlsx")
    const ws = XLSX.utils.json_to_sheet(SAMPLE_ROWS)
    if (format === "csv") {
      const csv = XLSX.utils.sheet_to_csv(ws)
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "freshway-products-sample.csv"
      a.click()
      URL.revokeObjectURL(url)
      return
    }
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Products")
    XLSX.writeFile(wb, "freshway-products-sample.xlsx")
  }

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return

    setError(null)
    setResultSummary(null)
    setProgress(0)
    setStatusLog("")
    setFileName(file.name)

    try {
      const XLSX = await import("xlsx")
      const buffer = await file.arrayBuffer()
      const workbook = XLSX.read(buffer, { type: "array" })
      const firstSheet = workbook.SheetNames[0]
      if (!firstSheet) throw new Error("Spreadsheet has no readable sheets.")

      const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(
        workbook.Sheets[firstSheet],
        { defval: "" }
      )

      const valid: CmsProductRecord[] = []
      let invalid = 0

      rawRows.forEach((row, idx) => {
        const lowerRow: Record<string, string> = {}
        for (const [k, v] of Object.entries(row)) {
          lowerRow[k.trim().toLowerCase()] = String(v ?? "").trim()
        }

        const sku = lowerRow.sku || lowerRow["sku code"] || ""
        const name = lowerRow.name || lowerRow["product name"] || ""
        if (!sku || !name) {
          invalid += 1
          return
        }

        const catInfo = normalizeCategory(lowerRow.category || "beverages")
        const rawSpecs = lowerRow.specs || ""
        const specs = rawSpecs
          ? rawSpecs
              .split(/[|;\n]/)
              .map((s) => s.trim())
              .filter(Boolean)
          : []

        valid.push({
          id: `${sku.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
          sku,
          name,
          category: catInfo.category,
          categoryLabel: catInfo.label,
          packSize: lowerRow.packsize || lowerRow["pack size"] || "Trade Case",
          unitsPerCase: Math.max(1, Number(lowerRow.unitspercase) || 1),
          moqCases: Math.max(1, Number(lowerRow.moqcases || lowerRow.moq) || 1),
          palletCases: Math.max(
            1,
            Number(lowerRow.palletcases || lowerRow.pallet) || 20
          ),
          availability: normalizeAvailability(
            lowerRow.availability || "In Stock"
          ),
          storageZone: lowerRow.storagezone || "Birmingham Bay A · Ambient",
          channelFit: lowerRow.channelfit || "UK Convenience & Retail",
          image:
            lowerRow.image || lowerRow.imageurl || "/images/fw-beverages-cooler.jpg",
          imageAlt: lowerRow.imagealt || name,
          description: lowerRow.description || name,
          specs,
          ageRestricted:
            lowerRow.agerestricted === "true" ||
            lowerRow.agerestricted === "1" ||
            catInfo.category === "licensed",
          visible: lowerRow.visible !== "false" && lowerRow.visible !== "0",
          sortOrder: idx,
        })
      })

      setParsedItems(valid)
      setSkippedCount(invalid)
      if (valid.length === 0) {
        setError("Every row requires non-empty 'sku' and 'name' columns.")
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to read spreadsheet."
      )
      setParsedItems([])
    }
  }

  async function handleChunkedImport() {
    if (parsedItems.length === 0) return
    setUploading(true)
    setError(null)
    setResultSummary(null)

    const totalChunks = Math.ceil(parsedItems.length / CHUNK_SIZE)
    let inserted = 0
    let updated = 0
    let skipped = 0

    try {
      for (let i = 0; i < totalChunks; i += 1) {
        const chunk = parsedItems.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE)
        setStatusLog(
          `Uploading batch ${i + 1} of ${totalChunks} (${chunk.length} SKUs)...`
        )

        const res = await fetch("/api/cms/products/bulk", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items: chunk, mode }),
        })
        const data = (await res.json()) as {
          inserted?: number
          updated?: number
          skipped?: number
          error?: string
        }
        if (!res.ok) {
          throw new Error(data.error || `Batch ${i + 1} failed.`)
        }

        inserted += Number(data.inserted ?? 0)
        updated += Number(data.updated ?? 0)
        skipped += Number(data.skipped ?? 0)
        setProgress(Math.round(((i + 1) / totalChunks) * 100))
      }

      setStatusLog("Import finished cleanly.")
      setResultSummary({ inserted, updated, skipped })
      await onCompleted()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Chunk upload failed.")
    } finally {
      setUploading(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[96vw] gap-0 p-0 sm:max-w-5xl"
      >
        <SheetHeader className="border-b px-6 py-4">
          <div className="flex items-center gap-2">
            <FileSpreadsheetIcon className="size-5 text-primary" />
            <SheetTitle>Bulk SKU Sheet Importer</SheetTitle>
          </div>
          <SheetDescription>
            Uploads Excel (.xlsx) or CSV sheets in batches of {CHUNK_SIZE} SKUs.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 overflow-y-auto px-6 py-5">
          <div className="flex flex-col gap-5 pb-8">
            <Alert>
              <AlertTitle>Step 1: Download Sample Template</AlertTitle>
              <AlertDescription className="flex flex-col gap-3">
                <p>
                  Valid category keys:{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">
                    beverages | snacks | licensed | pantry | catering
                  </code>
                  . Paste image URLs directly or upload product photos after
                  import.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadTemplate("xlsx")}
                  >
                    <DownloadIcon className="size-3.5" />
                    Sample Excel (.xlsx)
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadTemplate("csv")}
                  >
                    <DownloadIcon className="size-3.5" />
                    Sample CSV (.csv)
                  </Button>
                </div>
              </AlertDescription>
            </Alert>

            <div className="flex flex-col gap-3 rounded-2xl border border-dashed bg-muted/20 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">
                    Step 2: Choose Sheet (.xlsx / .csv)
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {fileName || "No sheet selected yet."}
                  </p>
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <Button
                  type="button"
                  size="sm"
                  disabled={uploading}
                  onClick={() => fileRef.current?.click()}
                >
                  <UploadCloudIcon className="size-4" />
                  Choose Sheet File
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Label className="text-xs text-muted-foreground">
                  Duplicate SKUs:
                </Label>
                <Select
                  value={mode}
                  onValueChange={(v) =>
                    setMode((v as "upsert" | "skip-existing") || "upsert")
                  }
                >
                  <SelectTrigger className="h-8 w-56 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upsert">
                      Update existing & insert new
                    </SelectItem>
                    <SelectItem value="skip-existing">
                      Skip existing SKUs
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {parsedItems.length > 0 && (
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{parsedItems.length} Valid SKUs Ready</Badge>
                  {skippedCount > 0 && (
                    <Badge variant="destructive">
                      {skippedCount} Rows Skipped
                    </Badge>
                  )}
                </div>

                <div className="overflow-x-auto rounded-xl border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>SKU</TableHead>
                        <TableHead>Product</TableHead>
                        <TableHead>Category</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {parsedItems.slice(0, 8).map((row) => (
                        <TableRow key={row.sku}>
                          <TableCell className="font-mono text-xs">
                            {row.sku}
                          </TableCell>
                          <TableCell className="text-xs font-medium">
                            {row.name}
                          </TableCell>
                          <TableCell className="text-xs">
                            {row.category}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}

            {(uploading || progress > 0) && (
              <div className="flex flex-col gap-2 rounded-xl border bg-muted/30 p-4">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span>{statusLog}</span>
                  <span className="font-mono">{progress}%</span>
                </div>
                <Progress value={progress} />
              </div>
            )}

            {resultSummary && (
              <Alert>
                <CheckCircle2Icon className="size-4 text-primary" />
                <AlertTitle>Import Complete</AlertTitle>
                <AlertDescription>
                  Inserted: <strong>{resultSummary.inserted}</strong> · Updated:{" "}
                  <strong>{resultSummary.updated}</strong> · Skipped:{" "}
                  <strong>{resultSummary.skipped}</strong>
                </AlertDescription>
              </Alert>
            )}

            {error && (
              <Alert variant="destructive">
                <AlertCircleIcon className="size-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </div>
        </ScrollArea>

        <SheetFooter className="border-t bg-muted/20 px-6 py-4">
          <div className="flex w-full justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
            <Button
              type="button"
              disabled={!dbConnected || uploading || parsedItems.length === 0}
              onClick={handleChunkedImport}
            >
              {uploading ? (
                <Loader2Icon className="size-4 animate-spin" />
              ) : (
                <UploadCloudIcon className="size-4" />
              )}
              Import {parsedItems.length} SKUs
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
