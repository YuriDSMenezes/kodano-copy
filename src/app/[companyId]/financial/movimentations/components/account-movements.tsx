"use client"

import { RetainedBalanceCard } from "./retained-balance-card"
import { UpcomingLiquidationsCard } from "./upcoming-liquidations-card"

export type TransactionType = "deposit" | "withdrawal"

export interface Transaction {
  id: string
  type: TransactionType
  description: string
  time: string
  amount: number
  netAmount?: number
  destination?: string
}

export interface TransactionGroup {
  date: string
  transactions: Transaction[]
}

interface AccountMovementsProps {
  transactions: TransactionGroup[]
  transactionType: string
  period: string
  onTypeChange: (value: string) => void
  onPeriodChange: (value: string) => void
  onExport: () => void
  onAccessCalendar: () => void
}

export function AccountMovements({
  onAccessCalendar,
}: AccountMovementsProps) {

  return (
    <div className="bg-white rounded-xl mt-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <RetainedBalanceCard />
        <UpcomingLiquidationsCard onAccessCalendar={onAccessCalendar} />
      </div>
    </div>
  )
}

