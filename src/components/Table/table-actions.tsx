"use client"

import { Save, FileDown, FileSpreadsheet, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface TableActionsProps {
  onSaveView?: () => void
  onExportCSV?: () => void
  onExportExcel?: () => void
  exportFilename?: string
  className?: string
}

export function TableActions({
  onSaveView,
  onExportCSV,
  onExportExcel,
  className,
}: TableActionsProps) {
  const hasActions = onSaveView || onExportCSV || onExportExcel

  if (!hasActions) {
    return null
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className={className}>
          <MoreVertical className="h-4 w-4 mr-2" />
          Ações
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {onSaveView && (
          <DropdownMenuItem onClick={onSaveView}>
            <Save className="h-4 w-4 mr-2" />
            Salvar como visão
          </DropdownMenuItem>
        )}
        {(onExportCSV || onExportExcel) && onSaveView && <DropdownMenuSeparator />}
        {onExportCSV && (
          <DropdownMenuItem onClick={onExportCSV}>
            <FileDown className="h-4 w-4 mr-2" />
            Exportar CSV
          </DropdownMenuItem>
        )}
        {onExportExcel && (
          <DropdownMenuItem onClick={onExportExcel}>
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Exportar Excel
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}


