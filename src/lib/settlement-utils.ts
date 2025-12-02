import type { SettlementStatus, SettlementType } from "@/types/settlement"

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date)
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

export function formatDateRange(start: Date, end: Date): string {
  const startStr = formatDate(start)
  const endStr = formatDate(end)
  return `${startStr} - ${endStr}`
}

export function getSettlementStatusLabel(status: SettlementStatus): string {
  const labels: Record<SettlementStatus, string> = {
    scheduled: "Agendada",
    processing: "Processando",
    settled: "Liquidada",
    failed: "Falhada",
    cancelled: "Cancelada",
  }
  return labels[status] || status
}

export function getSettlementTypeLabel(type: SettlementType): string {
  const labels: Record<SettlementType, string> = {
    automatic: "Automática",
    manual: "Manual",
    anticipation: "Antecipação",
  }
  return labels[type] || type
}

export function getSettlementStatusColor(status: SettlementStatus): string {
  const colors: Record<SettlementStatus, string> = {
    scheduled: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    processing: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    settled: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    failed: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    cancelled: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  }
  return colors[status] || "bg-gray-100 text-gray-800"
}

export function getSettlementTypeColor(type: SettlementType): string {
  const colors: Record<SettlementType, string> = {
    automatic: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    manual: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
    anticipation: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  }
  return colors[type] || "bg-gray-100 text-gray-800"
}

export function maskAccount(account: string): string {
  if (account.length <= 4) return account
  const last4 = account.slice(-4)
  return `****${last4}`
}


