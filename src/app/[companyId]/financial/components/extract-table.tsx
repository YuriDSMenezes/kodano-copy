"use client"

import * as React from "react"
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table"
import { ArrowUp, ArrowDown, RefreshCw, Banknote, Zap, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, formatDateTime, getMovementTypeLabel, getOriginLabel } from "@/lib/extract-utils"
import type { Movement, MovementType } from "@/types/extract"
import Link from "next/link"
import { useTableFilters } from "@/hooks/use-table-filters"
import { movementFiltersConfig } from "./movement-filters-config"

interface ExtractTableProps {
  movements: Movement[]
  isLoading?: boolean
}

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

const columns: ColumnDef<Movement>[] = [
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
  },
]

export function ExtractTable({ movements, isLoading }: ExtractTableProps) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = React.useState("")

  const {
    filterValues,
    setFilterValue,
    clearFilters,
    applyFilters,
  } = useTableFilters(movementFiltersConfig)

  const filteredMovements = React.useMemo(() => {
    return applyFilters(movements)
  }, [movements, applyFilters])

  const table = useReactTable({
    data: filteredMovements,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      globalFilter,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  })

  if (isLoading) {
    return (
      <div className="rounded-lg border border-[#E2E5E8] dark:border-[#415A77] bg-white dark:bg-[#1E293B] p-8">
        <div className="text-center text-muted-foreground">Carregando movimentações...</div>
      </div>
    )
  }

  if (movements.length === 0) {
    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-[#E2E5E8] dark:border-[#415A77] bg-white dark:bg-[#1E293B] p-8">
          <div className="text-center text-muted-foreground">
            Nenhuma movimentação encontrada
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-sm">
          <input
            type="text"
            value={globalFilter ?? ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Buscar movimentações..."
            className="w-full px-4 py-2 border rounded-lg text-sm"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          {table.getFilteredRowModel().rows.length} de {filteredMovements.length} movimentações
        </div>
      </div>

      <div className="rounded-lg border border-[#E2E5E8] dark:border-[#415A77] bg-white dark:bg-[#1E293B] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E2E5E8] dark:divide-[#415A77]">
            <thead className="bg-[#F5F7F8] dark:bg-[#1E293B]">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-6 py-3 text-left text-xs font-medium text-[#415A77] dark:text-[#9CA3AF] uppercase tracking-wider"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="bg-white dark:bg-[#1E293B] divide-y divide-[#E2E5E8] dark:divide-[#415A77]">
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-[#F5F7F8] dark:hover:bg-[#2D3748] transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 border-t border-[#E2E5E8] dark:border-[#415A77]">
          <div className="flex items-center gap-2">
            <button
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
              className="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {"<<"}
            </button>
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {"<"}
            </button>
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {">"}
            </button>
            <button
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
              className="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {">>"}
            </button>
          </div>

          <span className="text-sm text-[#415A77] dark:text-[#9CA3AF]">
            Página {table.getState().pagination.pageIndex + 1} de{" "}
            {table.getPageCount()}
          </span>

          <select
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
            className="px-2 py-1 border rounded text-sm"
          >
            {[10, 20, 30, 50, 100].map((pageSize) => (
              <option key={pageSize} value={pageSize}>
                Mostrar {pageSize}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

