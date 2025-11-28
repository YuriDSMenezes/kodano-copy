"use client"

import * as React from "react"
import { Eye, CheckCircle2, Clock, Calendar, XCircle, Ban } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  formatCurrency,
  formatDate,
  formatDateRange,
  getSettlementStatusLabel,
  getSettlementTypeLabel,
  getSettlementStatusColor,
  getSettlementTypeColor,
  maskAccount,
} from "@/lib/settlement-utils"
import type { Settlement } from "@/types/settlement"
import { Table } from "@/components/Table/Table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { SettlementDetailsModal } from "./settlement-details-modal"
import { Card } from "@/components/ui/card"

function getStatusIcon(status: Settlement["status"]) {
  const icons = {
    scheduled: Calendar,
    processing: Clock,
    settled: CheckCircle2,
    failed: XCircle,
    cancelled: Ban,
  }
  return icons[status] || Clock
}

export const settlementTableColumns: ColumnDef<Settlement>[] = [
  {
    accessorKey: "expectedDate",
    header: "Data Prevista",
    cell: ({ row }) => {
      return (
        <div className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
          {formatDate(row.original.expectedDate)}
        </div>
      )
    },
    meta: {
      filterVariant: "text",
    },
  },
  {
    accessorKey: "effectiveDate",
    header: "Data Efetiva",
    cell: ({ row }) => {
      const effectiveDate = row.original.effectiveDate
      if (!effectiveDate) {
        return <span className="text-sm text-muted-foreground">-</span>
      }
      return (
        <div className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
          {formatDate(effectiveDate)}
        </div>
      )
    },
  },
  {
    accessorKey: "salesPeriod",
    header: "Período de Vendas",
    cell: ({ row }) => {
      return (
        <div className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
          {formatDateRange(
            row.original.salesPeriodStart,
            row.original.salesPeriodEnd
          )}
        </div>
      )
    },
  },
  {
    accessorKey: "grossValue",
    header: "Valor Bruto",
    cell: ({ row }) => {
      return (
        <div className="text-sm font-medium text-[#25313F] dark:text-[#FFFFFF]">
          {formatCurrency(row.original.grossValue)}
        </div>
      )
    },
    meta: {
      filterVariant: "range",
    },
    accessorFn: (row) => row.grossValue,
  },
  {
    accessorKey: "totalFees",
    header: "Taxas",
    cell: ({ row }) => {
      return (
        <div className="text-sm font-medium text-red-600 dark:text-red-400">
          {formatCurrency(row.original.totalFees)}
        </div>
      )
    },
  },
  {
    accessorKey: "chargebacks",
    header: "Chargebacks",
    cell: ({ row }) => {
      const chargebacks = row.original.chargebacks
      if (chargebacks === 0) {
        return <span className="text-sm text-muted-foreground">-</span>
      }
      return (
        <div className="text-sm font-medium text-red-600 dark:text-red-400">
          {formatCurrency(chargebacks)}
        </div>
      )
    },
  },
  {
    accessorKey: "netValue",
    header: "Valor Líquido",
    cell: ({ row }) => {
      return (
        <div className="text-sm font-bold text-green-600 dark:text-green-400">
          {formatCurrency(row.original.netValue)}
        </div>
      )
    },
  },
  {
    accessorKey: "bank",
    header: "Banco",
    cell: ({ row }) => {
      const settlement = row.original
      const maskedAccount = maskAccount(settlement.account)
      return (
        <div className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
          <div>{settlement.bank}</div>
          <div className="text-xs text-muted-foreground">
            {settlement.agency}/{maskedAccount}
          </div>
        </div>
      )
    },
    meta: {
      filterVariant: "select",
    },
  },
  {
    accessorKey: "type",
    header: "Tipo",
    cell: ({ row }) => {
      const type = row.original.type
      return (
        <Badge
          variant="outline"
          className={getSettlementTypeColor(type)}
        >
          {getSettlementTypeLabel(type)}
        </Badge>
      )
    },
    meta: {
      filterVariant: "select",
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status
      const Icon = getStatusIcon(status)
      return (
        <Badge
          variant="outline"
          className={getSettlementStatusColor(status)}
        >
          <Icon className="h-3 w-3 mr-1" />
          {getSettlementStatusLabel(status)}
        </Badge>
      )
    },
    meta: {
      filterVariant: "select",
    },
  },
  {
    id: "actions",
    header: "Ações",
    cell: ({ row }) => {
      const settlement = row.original
      return <SettlementActionsButton settlementId={settlement.id} />
    },
    enableSorting: false,
    enableColumnFilter: false,
  },
]

function SettlementActionsButton({ settlementId }: { settlementId: string }) {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="h-8 w-8 p-0"
      >
        <Eye className="h-4 w-4" />
      </Button>
      <SettlementDetailsModal
        settlementId={settlementId}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  )
}

interface SettlementsTableProps {
  settlements: Settlement[]
  isLoading?: boolean
}

export function SettlementsTable({
  settlements,
  isLoading,
}: SettlementsTableProps) {
  if (isLoading) {
    return (
      <div className="rounded-lg border border-[#E2E5E8] dark:border-[#415A77] bg-white dark:bg-[#1E293B] p-8">
        <div className="text-center text-muted-foreground">
          Carregando liquidações...
        </div>
      </div>
    )
  }

  return (
    <Card className="space-y-4 p-4">
      <Table
        data={settlements}
        columns={settlementTableColumns}
        enableSorting={true}
        enableFiltering={true}
        emptyMessage="Nenhuma liquidação encontrada"
        initialSorting={[
          {
            id: "expectedDate",
            desc: true,
          },
        ]}
        />
    </Card>
  )
}

