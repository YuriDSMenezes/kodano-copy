"use client"

import * as React from "react"
import { Download, FileDown, FileSpreadsheet } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { exportToCSV, exportToExcel } from "@/lib/extract-utils"
import type { Movement } from "@/types/extract"

interface ExtractActionsProps {
  movements: Movement[]
}

export function ExtractActions({ movements }: ExtractActionsProps) {
  const [exportFormat, setExportFormat] = React.useState<string>("csv")

  const handleExport = () => {
    if (movements.length === 0) {
      alert("Não há movimentações para exportar")
      return
    }

    const timestamp = new Date().toISOString().split("T")[0]
    const filename = `extrato-${timestamp}`

    if (exportFormat === "csv") {
      exportToCSV(movements, `${filename}.csv`)
    } else {
      exportToExcel(movements, `${filename}.xlsx`)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Select value={exportFormat} onValueChange={setExportFormat}>
        <SelectTrigger className="w-[140px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="csv">
            <div className="flex items-center gap-2">
              <FileDown className="h-4 w-4" />
              CSV
            </div>
          </SelectItem>
          <SelectItem value="excel">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-4 w-4" />
              Excel
            </div>
          </SelectItem>
        </SelectContent>
      </Select>

      <Button onClick={handleExport} variant="outline" size="sm">
        <Download className="h-4 w-4 mr-2" />
        Exportar
      </Button>
    </div>
  )
}

