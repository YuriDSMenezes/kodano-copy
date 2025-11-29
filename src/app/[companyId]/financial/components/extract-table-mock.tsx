"use client"

import * as React from "react"
import { ArrowUp, ArrowDown, RefreshCw, Banknote, Zap, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, formatDateTime, getMovementTypeLabel, getOriginLabel, exportToCSV, exportToExcel } from "@/lib/extract-utils"
import type { Movement, MovementType, ExtractFilters } from "@/types/extract"
import Link from "next/link"
import { Table } from "@/components/Table/Table"
import type { ColumnDef } from "@tanstack/react-table"
import { useSavedViews } from "../hooks/use-saved-views"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export const MOCK_MOVEMENTS_FOR_TABLE: Movement[] = [
  {
    id: "mov-001",
    organizationId: "org-test",
    dateTime: new Date(),
    type: "credit",
    description: "Venda #12345",
    reference: { type: "transaction", id: "12345" },
    amount: 1500.00,
    balanceAfter: 126500.50,
    origin: "sale",
    originName: "Cielo",
  },
  {
    id: "mov-002",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
    type: "debit",
    description: "Taxa MDR cartão crédito",
    reference: { type: "transaction", id: "12345" },
    amount: -45.00,
    balanceAfter: 126455.50,
    origin: "fee",
    originName: "Cielo",
  },
  {
    id: "mov-003",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12346",
    reference: { type: "transaction", id: "12346" },
    amount: 3200.00,
    balanceAfter: 129655.50,
    origin: "sale",
    originName: "Stone",
  },
  {
    id: "mov-004",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 3 * 60 * 60 * 1000),
    type: "debit",
    description: "Taxa MDR cartão débito",
    reference: { type: "transaction", id: "12346" },
    amount: -96.00,
    balanceAfter: 129559.50,
    origin: "fee",
    originName: "Stone",
  },
  {
    id: "mov-005",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 4 * 60 * 60 * 1000),
    type: "payout",
    description: "Payout Banco Itaú",
    amount: -50000.00,
    balanceAfter: 125000.50,
    origin: "manual_adjustment",
    originName: "Banco Itaú",
  },
  {
    id: "mov-006",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 5 * 60 * 60 * 1000),
    type: "adjustment",
    description: "Ajuste manual - Correção de saldo",
    amount: 500.00,
    balanceAfter: 125500.50,
    origin: "manual_adjustment",
    originName: "Ajuste interno",
  },
  // Movimentos de ontem
  {
    id: "mov-007",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12340",
    reference: { type: "transaction", id: "12340" },
    amount: 2500.00,
    balanceAfter: 128000.50,
    origin: "sale",
    originName: "Cielo",
  },
  {
    id: "mov-008",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 25 * 60 * 60 * 1000),
    type: "debit",
    description: "Taxa MDR cartão crédito",
    reference: { type: "transaction", id: "12340" },
    amount: -75.00,
    balanceAfter: 127925.50,
    origin: "fee",
    originName: "Cielo",
  },
  {
    id: "mov-009",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 26 * 60 * 60 * 1000),
    type: "chargeback",
    description: "Chargeback - Venda #12330",
    reference: { type: "dispute", id: "dispute-001" },
    amount: -800.00,
    balanceAfter: 127125.50,
    origin: "chargeback",
    originName: "Cielo",
  },
  {
    id: "mov-010",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 27 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12335",
    reference: { type: "transaction", id: "12335" },
    amount: 3200.00,
    balanceAfter: 130325.50,
    origin: "sale",
    originName: "Stone",
  },
  {
    id: "mov-011",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 28 * 60 * 60 * 1000),
    type: "credit",
    description: "Estorno - Venda #12310",
    reference: { type: "transaction", id: "12310" },
    amount: 1500.00,
    balanceAfter: 131825.50,
    origin: "refund",
    originName: "Cielo",
  },
  // Movimentos de 2 dias atrás
  {
    id: "mov-012",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
    type: "anticipation",
    description: "Antecipação - Venda #12320",
    reference: { type: "settlement", id: "settle-001" },
    amount: 10000.00,
    balanceAfter: 141825.50,
    origin: "sale",
    originName: "Stone",
  },
  {
    id: "mov-013",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 49 * 60 * 60 * 1000),
    type: "debit",
    description: "Taxa de antecipação",
    reference: { type: "settlement", id: "settle-001" },
    amount: -200.00,
    balanceAfter: 141625.50,
    origin: "fee",
    originName: "Stone",
  },
  {
    id: "mov-014",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 50 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12300",
    reference: { type: "transaction", id: "12300" },
    amount: 5000.00,
    balanceAfter: 146625.50,
    origin: "sale",
    originName: "Cielo",
  },
  {
    id: "mov-015",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 51 * 60 * 60 * 1000),
    type: "payout",
    description: "Payout Banco Bradesco",
    amount: -30000.00,
    balanceAfter: 116625.50,
    origin: "manual_adjustment",
    originName: "Banco Bradesco",
  },
  // Movimentos de 3 dias atrás
  {
    id: "mov-016",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 72 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12290",
    reference: { type: "transaction", id: "12290" },
    amount: 750.00,
    balanceAfter: 117375.50,
    origin: "sale",
    originName: "Stone",
  },
  {
    id: "mov-017",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 73 * 60 * 60 * 1000),
    type: "debit",
    description: "Taxa MDR",
    reference: { type: "transaction", id: "12290" },
    amount: -22.50,
    balanceAfter: 117353.00,
    origin: "fee",
    originName: "Stone",
  },
  {
    id: "mov-018",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 74 * 60 * 60 * 1000),
    type: "chargeback",
    description: "Chargeback - Venda #12280",
    reference: { type: "dispute", id: "dispute-002" },
    amount: -1200.00,
    balanceAfter: 116153.00,
    origin: "chargeback",
    originName: "Cielo",
  },
  {
    id: "mov-019",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 75 * 60 * 60 * 1000),
    type: "adjustment",
    description: "Ajuste manual - Reembolso",
    amount: 300.00,
    balanceAfter: 116453.00,
    origin: "manual_adjustment",
    originName: "Ajuste interno",
  },
  // Movimentos de 4 dias atrás
  {
    id: "mov-020",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 96 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12270",
    reference: { type: "transaction", id: "12270" },
    amount: 1800.00,
    balanceAfter: 118253.00,
    origin: "sale",
    originName: "Cielo",
  },
  {
    id: "mov-021",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 97 * 60 * 60 * 1000),
    type: "anticipation",
    description: "Antecipação - Venda #12260",
    reference: { type: "settlement", id: "settle-002" },
    amount: 5000.00,
    balanceAfter: 123253.00,
    origin: "sale",
    originName: "Stone",
  },
  {
    id: "mov-022",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 98 * 60 * 60 * 1000),
    type: "debit",
    description: "Taxa de antecipação",
    reference: { type: "settlement", id: "settle-002" },
    amount: -100.00,
    balanceAfter: 123153.00,
    origin: "fee",
    originName: "Stone",
  },
  {
    id: "mov-023",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 99 * 60 * 60 * 1000),
    type: "credit",
    description: "Estorno - Venda #12250",
    reference: { type: "transaction", id: "12250" },
    amount: 900.00,
    balanceAfter: 124053.00,
    origin: "refund",
    originName: "Cielo",
  },
  // Movimentos de 5 dias atrás
  {
    id: "mov-024",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 120 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12240",
    reference: { type: "transaction", id: "12240" },
    amount: 4200.00,
    balanceAfter: 128253.00,
    origin: "sale",
    originName: "Stone",
  },
  {
    id: "mov-025",
    organizationId: "org-test",
    dateTime: new Date(Date.now() - 121 * 60 * 60 * 1000),
    type: "payout",
    description: "Payout Banco Santander",
    amount: -25000.00,
    balanceAfter: 103253.00,
    origin: "manual_adjustment",
    originName: "Banco Santander",
  },
]

function getMovementIcon(type: MovementType) {
  const icons = {
    credit: ArrowUp,
    debit: ArrowDown,
    adjustment: RefreshCw,
    payout: Banknote,
    anticipation: Zap,
    chargeback: AlertCircle,
  }
  return icons[type] || ArrowUp
}

function getMovementColor(type: MovementType) {
  const colors = {
    credit: "text-green-600 dark:text-green-400",
    debit: "text-red-600 dark:text-red-400",
    adjustment: "text-blue-600 dark:text-blue-400",
    payout: "text-purple-600 dark:text-purple-400",
    anticipation: "text-yellow-600 dark:text-yellow-400",
    chargeback: "text-orange-600 dark:text-orange-400",
  }
  return colors[type] || "text-gray-600"
}

export const movementTableColumns: ColumnDef<Movement>[] = [
  {
    accessorKey: "dateTime",
    header: "Data/Hora",
    cell: ({ row }) => {
      return (
        <div className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
          {formatDateTime(row.original.dateTime)}
        </div>
      )
    },
    enableColumnFilter: false,
  },
  {
    accessorKey: "type",
    header: "Tipo",
    cell: ({ row }) => {
      const type = row.original.type
      const Icon = getMovementIcon(type)
      const color = getMovementColor(type)
      return (
        <div className="flex items-center gap-2">
          <Icon className={`h-4 w-4 ${color}`} />
          <span className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
            {getMovementTypeLabel(type)}
          </span>
        </div>
      )
    },
    meta: {
      filterVariant: "select",
    },
    filterFn: (row, id, filterValue) => {
      return row.getValue(id) === filterValue
    },
  },
  {
    accessorKey: "description",
    header: "Descrição",
    cell: ({ row }) => {
      return (
        <div className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
          {row.original.description}
        </div>
      )
    },
    meta: {
      filterVariant: "text",
    },
  },
  {
    accessorKey: "reference",
    header: "Referência",
    cell: ({ row }) => {
      const ref = row.original.reference
      if (!ref) return <span className="text-sm text-muted-foreground">-</span>

      const href = `/${ref.type}/${ref.id}`
      return (
        <Link
          href={href}
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          {ref.type}#{ref.id}
        </Link>
      )
    },
    meta: {
      filterVariant: "text",
    },
    accessorFn: (row) => {
      if (row.reference) {
        return `${row.reference.type}#${row.reference.id}`
      }
      return row.description
    },
  },
  {
    accessorKey: "amount",
    header: "Valor",
    cell: ({ row }) => {
      const amount = row.original.amount
      const isPositive = amount >= 0
      return (
        <div
          className={`text-sm font-medium ${
            isPositive
              ? "text-green-600 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {formatCurrency(amount)}
        </div>
      )
    },
    meta: {
      filterVariant: "range",
    },
    accessorFn: (row) => Math.abs(row.amount),
  },
  {
    accessorKey: "balanceAfter",
    header: "Saldo após",
    cell: ({ row }) => {
      return (
        <div className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
          {formatCurrency(row.original.balanceAfter)}
        </div>
      )
    },
  },
  {
    accessorKey: "origin",
    header: "Origem",
    cell: ({ row }) => {
      const origin = row.original.origin
      const originName = row.original.originName || getOriginLabel(origin)
      
      const badgeVariants: Record<string, string> = {
        sale: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
        fee: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
        refund: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
        chargeback: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
        manual_adjustment: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      }

      return (
        <Badge
          variant="outline"
          className={badgeVariants[origin] || "bg-gray-100 text-gray-800"}
        >
          {originName}
        </Badge>
      )
    },
    meta: {
      filterVariant: "select",
    },
    accessorFn: (row) => row.origin,
  },
]

interface ExtractTableWithMockProps {
  currentFilters?: ExtractFilters
}

export function ExtractTableWithMock({ currentFilters }: ExtractTableWithMockProps) {
  const { saveView } = useSavedViews()
  const [isSheetOpen, setIsSheetOpen] = React.useState(false)
  const [viewName, setViewName] = React.useState("")
  const [viewDescription, setViewDescription] = React.useState("")
  const [isSaving, setIsSaving] = React.useState(false)

  const handleSaveView = async () => {
    if (!viewName.trim() || !currentFilters) return

    try {
      setIsSaving(true)
      await saveView(viewName, viewDescription, currentFilters)
      setViewName("")
      setViewDescription("")
      setIsSheetOpen(false)
    } catch (error) {
      console.error("Erro ao salvar visão:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleExportCSV = () => {
    const timestamp = new Date().toISOString().split("T")[0]
    const filename = `extrato-${timestamp}.csv`
    exportToCSV(MOCK_MOVEMENTS_FOR_TABLE, filename)
  }

  const handleExportExcel = () => {
    const timestamp = new Date().toISOString().split("T")[0]
    const filename = `extrato-${timestamp}.xlsx`
    exportToExcel(MOCK_MOVEMENTS_FOR_TABLE, filename)
  }

  const handleOpenSaveView = () => {
    setIsSheetOpen(true)
  }

  return (
    <>
      <Table
        data={MOCK_MOVEMENTS_FOR_TABLE}
        columns={movementTableColumns}
        enableSorting={true}
        enableFiltering={true}
        emptyMessage="Nenhuma movimentação encontrada"
        initialSorting={[
          {
            id: "dateTime",
            desc: true,
          },
        ]}
        actions={{
          onSaveView: currentFilters ? handleOpenSaveView : undefined,
          onExportCSV: handleExportCSV,
          onExportExcel: handleExportExcel,
        }}
      />
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Salvar Visão</SheetTitle>
            <SheetDescription>
              Salve os filtros atuais como uma visão para uso futuro
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="view-name">Nome da visão</Label>
              <Input
                id="view-name"
                value={viewName}
                onChange={(e) => setViewName(e.target.value)}
                placeholder="Ex: Visão Financeiro"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="view-description">Descrição (opcional)</Label>
              <Input
                id="view-description"
                value={viewDescription}
                onChange={(e) => setViewDescription(e.target.value)}
                placeholder="Descrição da visão"
              />
            </div>
            <Button
              onClick={handleSaveView}
              disabled={!viewName.trim() || isSaving}
              className="w-full"
            >
              {isSaving ? "Salvando..." : "Salvar"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
