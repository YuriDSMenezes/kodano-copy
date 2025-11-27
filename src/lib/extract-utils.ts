import type { Movement } from "@/types/extract"
import * as XLSX from "xlsx"

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date)
}

export function exportToCSV(movements: Movement[], filename: string = "extrato.csv") {
  const headers = [
    "Data/Hora",
    "Tipo",
    "Descrição",
    "Referência",
    "Valor",
    "Saldo Após",
    "Origem",
  ]

  const rows = movements.map((movement) => [
    formatDateTime(movement.dateTime),
    getMovementTypeLabel(movement.type),
    movement.description,
    movement.reference
      ? `${movement.reference.type}#${movement.reference.id}`
      : "",
    formatCurrency(movement.amount),
    formatCurrency(movement.balanceAfter),
    movement.originName || getOriginLabel(movement.origin),
  ])

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n")

  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)
  link.setAttribute("href", url)
  link.setAttribute("download", filename)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export function exportToExcel(movements: Movement[], filename: string = "extrato.xlsx") {
  const data = movements.map((movement) => ({
    "Data/Hora": formatDateTime(movement.dateTime),
    Tipo: getMovementTypeLabel(movement.type),
    Descrição: movement.description,
    Referência: movement.reference
      ? `${movement.reference.type}#${movement.reference.id}`
      : "",
    Valor: movement.amount,
    "Saldo Após": movement.balanceAfter,
    Origem: movement.originName || getOriginLabel(movement.origin),
  }))

  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, "Extrato")
  XLSX.writeFile(workbook, filename)
}

export function getMovementTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    credit: "Crédito",
    debit: "Débito",
    adjustment: "Ajuste",
    payout: "Payout",
    anticipation: "Antecipação",
    chargeback: "Chargeback",
  }
  return labels[type] || type
}

export function getOriginLabel(origin: string): string {
  const labels: Record<string, string> = {
    sale: "Venda",
    fee: "Taxa",
    refund: "Estorno",
    chargeback: "Chargeback",
    manual_adjustment: "Ajuste manual",
  }
  return labels[origin] || origin
}

export function getMovementTypeIcon(type: string): {
  icon: string
  color: string
} {
  const icons: Record<string, { icon: string; color: string }> = {
    credit: { icon: "arrow-up", color: "text-green-600" },
    debit: { icon: "arrow-down", color: "text-red-600" },
    adjustment: { icon: "refresh-cw", color: "text-blue-600" },
    payout: { icon: "bank", color: "text-purple-600" },
    anticipation: { icon: "zap", color: "text-yellow-600" },
    chargeback: { icon: "alert-circle", color: "text-orange-600" },
  }
  return icons[type] || { icon: "circle", color: "text-gray-600" }
}

