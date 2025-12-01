"use client"

import * as React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileSpreadsheet, FileDown } from "lucide-react"
import { TransactionFiltersPanel } from "./transaction-filters"
import { createTransactionColumns } from "./transaction-table-columns"
import { TransactionDetailsSheet } from "./transaction-details-sheet"
import { Table } from "@/components/Table/Table"
import {
  exportTransactionsToCSV,
  exportTransactionsToExcel,
} from "@/lib/transaction-utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { TransactionFilters } from "@/types/transaction"
import type { Transaction } from "@/types/transaction"

interface TransactionsContentProps {
  transactions: Transaction[]
  filters: TransactionFilters
  onFiltersChange: (filters: Partial<TransactionFilters>) => void
  onClearFilters: () => void
}

export function TransactionsContent({
  transactions,
  filters,
  onFiltersChange,
  onClearFilters,
}: TransactionsContentProps) {
  const [selectedTransactionId, setSelectedTransactionId] = React.useState<
    string | null
  >(null)
  const [isDetailsOpen, setIsDetailsOpen] = React.useState(false)
  const [exportFormat, setExportFormat] = React.useState<"csv" | "excel">("csv")

  const handleViewDetails = (id: string) => {
    setSelectedTransactionId(id)
    setIsDetailsOpen(true)
  }

  const handleExport = () => {
    if (transactions.length === 0) {
      alert("Não há transações para exportar")
      return
    }

    const timestamp = new Date().toISOString().split("T")[0]
    const filename = `transacoes-${timestamp}`

    if (exportFormat === "csv") {
      exportTransactionsToCSV(transactions, `${filename}.csv`)
    } else {
      exportTransactionsToExcel(transactions, `${filename}.xlsx`)
    }
  }

  const columns = React.useMemo(
    () => createTransactionColumns(handleViewDetails),
    []
  )

  return (
    <div className="space-y-4">
      <TransactionFiltersPanel
        filters={filters}
        onFiltersChange={onFiltersChange}
        onClear={onClearFilters}
      />

      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Select value={exportFormat} onValueChange={(v) => setExportFormat(v as "csv" | "excel")}>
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
        </div>

        <Table
          data={transactions}
          columns={columns}
          enableSorting={true}
          enableFiltering={true}
          emptyMessage="Nenhuma transação encontrada"
          initialSorting={[
            {
              id: "createdAt",
              desc: true,
            },
          ]}
        />
      </Card>

      <TransactionDetailsSheet
        transactionId={selectedTransactionId}
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false)
          setSelectedTransactionId(null)
        }}
      />
    </div>
  )
}
