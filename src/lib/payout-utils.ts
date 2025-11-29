import type { PayoutType } from "@/types/payout"

export function calculatePayoutFee(amount: number, type: PayoutType): number {
  const fees: Record<PayoutType, number> = {
    immediate: 25.0,
    d1: 10.0,
    d2: 5.0,
  }
  return fees[type] || 0
}

export function calculateNetAmount(amount: number, fee: number): number {
  return Math.max(0, amount - fee)
}

export function getEstimatedSettlementDate(type: PayoutType): Date {
  const today = new Date()
  const date = new Date(today)

  switch (type) {
    case "immediate":
      return date
    case "d1":
      date.setDate(date.getDate() + 1)
      while (date.getDay() === 0 || date.getDay() === 6) {
        date.setDate(date.getDate() + 1)
      }
      return date
    case "d2":
      date.setDate(date.getDate() + 2)
      while (date.getDay() === 0 || date.getDay() === 6) {
        date.setDate(date.getDate() + 1)
      }
      return date
    default:
      return date
  }
}

export function formatPayoutType(type: PayoutType): string {
  const labels: Record<PayoutType, string> = {
    immediate: "Imediato",
    d1: "D+1",
    d2: "D+2",
  }
  return labels[type] || type
}

export function getPayoutTypeDescription(type: PayoutType): string {
  const descriptions: Record<PayoutType, string> = {
    immediate: "Crédito em minutos",
    d1: "Crédito no próximo dia útil",
    d2: "Crédito em 2 dias úteis",
  }
  return descriptions[type] || ""
}

export function getPayoutTypeColor(type: PayoutType): string {
  const colors: Record<PayoutType, string> = {
    immediate: "border-yellow-500 bg-yellow-50 dark:bg-yellow-950",
    d1: "border-blue-500 bg-blue-50 dark:bg-blue-950",
    d2: "border-green-500 bg-green-50 dark:bg-green-950",
  }
  return colors[type] || "border-gray-200 bg-gray-50 dark:bg-gray-950"
}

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

