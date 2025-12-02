export type PayoutType = "immediate" | "d1" | "d2"

export interface BankAccount {
  id: string
  organizationId: string
  bank: string
  agency: string
  account: string
  accountType: "checking" | "savings"
  accountHolder: string
  taxId: string
  isDefault: boolean
  createdAt: Date
}

export interface PayoutLimits {
  minAmount: number
  maxAmount: number
  dailyLimit?: number
  monthlyLimit?: number
}

export interface PayoutFee {
  immediate: number
  d1: number
  d2: number
}

export interface WithdrawalRequest {
  amount: number
  bankAccountId: string
  payoutType: PayoutType
  organizationId: string
}

export interface WithdrawalSummary {
  grossAmount: number
  fee: number
  netAmount: number
  estimatedSettlementDate: Date
  payoutType: PayoutType
}


