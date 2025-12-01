"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, AlertTriangle } from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"
import type { Transaction } from "@/types/transaction"
import {
  formatCurrency,
  formatDateTime,
  getStatusLabel,
  getStatusColor,
  getPaymentMethodLabel,
  getPaymentMethodDescription,
  getAcquirerLabel,
  maskEmail,
} from "@/lib/transaction-utils"
import { CreditCard, Wallet, Receipt, Gift } from "lucide-react"
import { cn } from "@/lib/utils"

function getPaymentMethodIcon(method: string) {
  switch (method) {
    case "card":
      return CreditCard
    case "pix":
      return Wallet
    case "boleto":
      return Receipt
    case "voucher":
      return Gift
    default:
      return CreditCard
  }
}

export const transactionTableColumns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "orderId",
    header: "Order ID",
    cell: ({ row }) => {
      return (
        <div className="text-sm font-medium text-[#25313F] dark:text-[#FFFFFF]">
          {row.original.orderId}
        </div>
      )
    },
    meta: {
      filterVariant: "text",
    },
  },
  {
    accessorKey: "customer",
    header: "Cliente",
    cell: ({ row }) => {
      const customer = row.original.customer
      return (
        <div className="text-sm">
          <div className="font-medium text-[#25313F] dark:text-[#FFFFFF]">
            {customer.name || maskEmail(customer.email)}
          </div>
          <div className="text-xs text-muted-foreground">
            {maskEmail(customer.email)}
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: "paymentMethod",
    header: "Método",
    cell: ({ row }) => {
      const method = row.original.paymentMethod
      const Icon = getPaymentMethodIcon(method)
      return (
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
            {getPaymentMethodLabel(method)}
          </span>
        </div>
      )
    },
  },
  {
    accessorKey: "paymentData",
    header: "Detalhes",
    cell: ({ row }) => {
      const paymentData = row.original.paymentData
      if (paymentData.type === "card") {
        return (
          <div className="text-sm">
            <div className="text-[#25313F] dark:text-[#FFFFFF]">
              {getPaymentMethodDescription(paymentData)}
            </div>
            {row.original.installments && (
              <div className="text-xs text-muted-foreground">
                {row.original.installments}
              </div>
            )}
          </div>
        )
      }
      return (
        <div className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
          {getPaymentMethodDescription(paymentData)}
        </div>
      )
    },
  },
  {
    accessorKey: "installments",
    header: "Parcelas",
    cell: ({ row }) => {
      return (
        <div className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
          {row.original.installments || "-"}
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
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status
      return (
        <Badge variant="outline" className={cn("text-xs", getStatusColor(status))}>
          {getStatusLabel(status)}
        </Badge>
      )
    },
    meta: {
      filterVariant: "select",
    },
  },
  {
    accessorKey: "acquirer",
    header: "Adquirente",
    cell: ({ row }) => {
      return (
        <div className="text-sm text-[#25313F] dark:text-[#FFFFFF]">
          {getAcquirerLabel(row.original.acquirer)}
        </div>
      )
    },
    meta: {
      filterVariant: "select",
    },
  },
  {
    id: "dispute",
    header: "Disputa",
    cell: ({ row }) => {
      const hasDispute = row.original.hasDispute || row.original.hasChargeback
      if (!hasDispute) {
        return <span className="text-sm text-muted-foreground">-</span>
      }
      return (
        <div className="flex items-center gap-1">
          <AlertTriangle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          <span className="text-xs text-orange-600 dark:text-orange-400">
            {row.original.hasChargeback ? "Chargeback" : "Disputa"}
          </span>
        </div>
      )
    },
  },
]

export function createTransactionColumns(
  onViewDetails: (id: string) => void
): ColumnDef<Transaction>[] {
  return [
    ...transactionTableColumns.slice(0, -1),
    {
      id: "actions",
      header: "Ações",
      cell: ({ row }) => {
        return <TransactionActionsButton transactionId={row.original.id} onViewDetails={onViewDetails} />
      },
      enableSorting: false,
      enableColumnFilter: false,
    },
  ]
}

export function TransactionActionsButton({ 
  transactionId,
  onViewDetails 
}: { 
  transactionId: string
  onViewDetails: (id: string) => void 
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onViewDetails(transactionId)}
      className="h-8 w-8 p-0"
    >
      <Eye className="h-4 w-4" />
    </Button>
  )
}

