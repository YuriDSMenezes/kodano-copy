import type { DataSource } from "@/types/dashboard"

export type TransactionStatus = "completed" | "pending" | "failed" | "refunded"

export type LiquidationStatus = "scheduled" | "processing" | "completed" | "failed"

export interface Transaction {
  id: string
  amount: number
  status: TransactionStatus
  merchant: string
  date: string
  paymentMethod: string
}

export interface Chargeback {
  id: string
  amount: number
  reason: string
  status: "open" | "won" | "lost"
  transactionId: string
  date: string
}

export interface PendingLiquidation {
  id: string
  amount: number
  scheduledDate: string
  merchant: string
  transactionCount: number
}

export interface LiquidationSchedule {
  date: string
  amount: number
  count: number
  status: LiquidationStatus
}

export interface Insight {
  id: string
  title: string
  description: string
  type: "success" | "warning" | "info"
  impact?: string
}

export interface Payout {
  id: string
  amount: number
  date: string
  status: "completed" | "pending" | "failed"
  merchant: string
}

export interface DashboardMetrics {
  totalTransactions: {
    value: number
    change: number
    isPositive: boolean
  }
  chargeback: {
    total: number
    rate: number
    change: number
    isPositive: boolean
  }
  pendingLiquidation: {
    total: number
    count: number
    change: number
    isPositive: boolean
  }
  payout: {
    total: number
    completed: number
    pending: number
    change: number
    isPositive: boolean
  }
}

export interface DashboardData {
  metrics: DashboardMetrics
  transactions: Transaction[]
  chargebacks: Chargeback[]
  pendingLiquidations: PendingLiquidation[]
  liquidationSchedule: LiquidationSchedule[]
  insights: Insight[]
  payouts: Payout[]
  transactionChartData: Array<{ name: string; value: number }>
  chargebackChartData: Array<{ name: string; value: number }>
}

export function getDataBySource(
  source: DataSource,
  query?: { filters?: Record<string, any>; aggregation?: string }
): Array<Record<string, any>> {
  switch (source) {
    case "payout":
      return mockDashboardData.payouts.map((payout) => {
        const date = new Date(payout.date)
        return {
          name: `${date.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short",
          })}`,
          value: payout.amount,
          date: payout.date,
        }
      })
    case "chargeback":
      return mockDashboardData.chargebackChartData.map((item) => ({
        name: item.name,
        value: item.value,
      }))
    case "transactions":
      return mockDashboardData.transactionChartData.map((item) => ({
        name: item.name,
        value: item.value,
      }))
    case "refunds":
      return [
        { name: "Jan", value: 1200 },
        { name: "Feb", value: 1500 },
        { name: "Mar", value: 1800 },
        { name: "Apr", value: 1400 },
        { name: "May", value: 1600 },
        { name: "Jun", value: 1700 },
      ]
    case "approval_rate":
      return [
        { name: "Jan", value: 95.5 },
        { name: "Feb", value: 96.2 },
        { name: "Mar", value: 95.8 },
        { name: "Apr", value: 97.1 },
        { name: "May", value: 96.5 },
        { name: "Jun", value: 97.3 },
      ]
    case "sales_by_payment_type":
      return [
        { name: "Cartão de Crédito", value: 45000 },
        { name: "PIX", value: 32000 },
        { name: "Boleto", value: 15000 },
        { name: "Cartão de Débito", value: 12000 },
      ]
    default:
      return []
  }
}

export const mockDashboardData: DashboardData = {
  metrics: {
    totalTransactions: {
      value: 125430,
      change: 12.5,
      isPositive: true,
    },
    chargeback: {
      total: 3420,
      rate: 2.7,
      change: -0.3,
      isPositive: true,
    },
    pendingLiquidation: {
      total: 485000,
      count: 1243,
      change: 8.2,
      isPositive: false,
    },
    payout: {
      total: 1250000,
      completed: 1180000,
      pending: 70000,
      change: 15.3,
      isPositive: true,
    },
  },
  transactions: [
    {
      id: "1",
      amount: 1250.5,
      status: "completed",
      merchant: "Loja ABC",
      date: "2025-01-15T10:30:00Z",
      paymentMethod: "credit_card",
    },
    {
      id: "2",
      amount: 890.0,
      status: "pending",
      merchant: "Loja XYZ",
      date: "2025-01-15T11:15:00Z",
      paymentMethod: "pix",
    },
    {
      id: "3",
      amount: 2340.75,
      status: "completed",
      merchant: "Loja DEF",
      date: "2025-01-15T12:00:00Z",
      paymentMethod: "credit_card",
    },
  ],
  chargebacks: [
    {
      id: "cb1",
      amount: 450.0,
      reason: "Produto não recebido",
      status: "open",
      transactionId: "tx123",
      date: "2025-01-10T09:00:00Z",
    },
    {
      id: "cb2",
      amount: 320.5,
      reason: "Cobrança duplicada",
      status: "won",
      transactionId: "tx456",
      date: "2025-01-08T14:30:00Z",
    },
  ],
  pendingLiquidations: [
    {
      id: "liq1",
      amount: 125000,
      scheduledDate: "2025-01-20T10:00:00Z",
      merchant: "Loja ABC",
      transactionCount: 342,
    },
    {
      id: "liq2",
      amount: 98000,
      scheduledDate: "2025-01-21T10:00:00Z",
      merchant: "Loja XYZ",
      transactionCount: 256,
    },
    {
      id: "liq3",
      amount: 152000,
      scheduledDate: "2025-01-22T10:00:00Z",
      merchant: "Loja DEF",
      transactionCount: 445,
    },
  ],
  liquidationSchedule: [
    { date: "2025-01-20", amount: 125000, count: 342, status: "scheduled" },
    { date: "2025-01-21", amount: 98000, count: 256, status: "scheduled" },
    { date: "2025-01-22", amount: 152000, count: 445, status: "scheduled" },
    { date: "2025-01-23", amount: 110000, count: 200, status: "scheduled" },
  ],
  insights: [
    {
      id: "ins1",
      title: "Taxa de chargeback reduzida",
      description: "A taxa de chargeback diminuiu 0.3% comparado ao mês anterior.",
      type: "success",
      impact: "Economia estimada de R$ 12.400",
    },
    {
      id: "ins2",
      title: "Aumento em transações pendentes",
      description: "Há um aumento de 8.2% em transações pendentes de liquidação.",
      type: "warning",
      impact: "Revisar processos de liquidação",
    },
  ],
  payouts: [
    {
      id: "p1",
      amount: 125000,
      date: "2025-01-15T10:00:00Z",
      status: "completed",
      merchant: "Loja ABC",
    },
    {
      id: "p2",
      amount: 98000,
      date: "2025-01-16T10:00:00Z",
      status: "pending",
      merchant: "Loja XYZ",
    },
  ],
  transactionChartData: [
    { name: "Jan", value: 98000 },
    { name: "Feb", value: 105000 },
    { name: "Mar", value: 112000 },
    { name: "Apr", value: 118000 },
    { name: "May", value: 120000 },
    { name: "Jun", value: 125430 },
  ],
  chargebackChartData: [
    { name: "Jan", value: 3800 },
    { name: "Feb", value: 3650 },
    { name: "Mar", value: 3520 },
    { name: "Apr", value: 3400 },
    { name: "May", value: 3450 },
    { name: "Jun", value: 3420 },
  ],
}

