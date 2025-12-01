"use client"

import * as React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Save, FileSpreadsheet, FileDown } from "lucide-react"
import { useTransactions } from "../hooks/use-transactions"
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

export function TransactionsPage() {
  const { transactions, filters, updateFilters, clearFilters, applyFilters } =
    useTransactions()
  const [savedViews, setSavedViews] = React.useState<Array<{ id: string; name: string; filters: typeof filters }>>([])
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

  const handleSaveView = () => {
    const name = prompt("Nome da visão:")
    if (!name) return

    const newView = {
      id: `view-${Date.now()}`,
      name,
      filters: { ...filters },
    }

    setSavedViews((prev) => [...prev, newView])
    alert("Visão salva com sucesso!")
  }

  const columns = React.useMemo(
    () => createTransactionColumns(handleViewDetails),
    []
  )

  return (
    <div className="space-y-4">
      <TransactionFiltersPanel
        filters={filters}
        onFiltersChange={updateFilters}
        onClear={clearFilters}
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {savedViews.length > 0 && (
            <Select
              onValueChange={(value) => {
                const view = savedViews.find((v) => v.id === value)
                if (view) {
                  applyFilters(view.filters)
                }
              }}
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Carregar visão salva" />
              </SelectTrigger>
              <SelectContent>
                {savedViews.map((view) => (
                  <SelectItem key={view.id} value={view.id}>
                    {view.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Select value={exportFormat} onValueChange={(value: string) => setExportFormat(value as "csv" | "excel")}>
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

          <Button onClick={handleSaveView} variant="outline" size="sm">
            <Save className="h-4 w-4 mr-2" />
            Salvar visão
          </Button>
        </div>
      </div>

      <Card className="space-y-4 p-4">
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
          actions={{
            onExportCSV: handleExport,
            onExportExcel: () => {
              setExportFormat("excel")
              handleExport()
            },
          }}
        />
      </Card>

      {selectedTransactionId && (
        <TransactionDetailsSheet
          transactionId={selectedTransactionId}
          isOpen={isDetailsOpen}
          onClose={() => {
            setIsDetailsOpen(false)
            setSelectedTransactionId(null)
          }}
        />
      )}
    </div>
  )
}

