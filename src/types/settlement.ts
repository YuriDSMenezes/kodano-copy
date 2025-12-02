export type SettlementStatus =
  | "scheduled"
  | "processing"
  | "settled"
  | "failed"
  | "cancelled"

export type SettlementType =
  | "automatic"
  | "manual"
  | "anticipation"

export interface Settlement {
  id: string
  organizationId: string
  expectedDate: Date
  effectiveDate?: Date
  salesPeriodStart: Date
  salesPeriodEnd: Date
  grossValue: number
  totalFees: number
  chargebacks: number
  netValue: number
  bank: string
  agency: string
  account: string
  accountHolder: string
  taxId: string
  type: SettlementType
  status: SettlementStatus
  createdAt: Date
  sentToBankAt?: Date
  confirmedAt?: Date
  proofUrl?: string
  transactionCount: number
}

export interface SettlementFilters {
  period?: {
    startDate?: Date
    endDate?: Date
  }
  status?: SettlementStatus[]
  bank?: string
  type?: SettlementType[]
}

export interface SettlementDetails extends Settlement {
  feesBreakdown: {
    mdr: number
    anticipation: number
    fixed: number
  }
  adjustments: number
  transactions: Array<{
    id: string
    date: Date
    value: number
  }>
}


