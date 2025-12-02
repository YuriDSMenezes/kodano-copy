export type MovementType =
  | "credit"
  | "debit"
  | "adjustment"
  | "payout"
  | "anticipation"
  | "chargeback"

export type MovementOrigin =
  | "sale"
  | "fee"
  | "refund"
  | "chargeback"
  | "manual_adjustment"

export interface Movement {
  id: string
  organizationId: string
  dateTime: Date
  type: MovementType
  description: string
  reference?: {
    type: "transaction" | "settlement" | "dispute"
    id: string
  }
  amount: number
  balanceAfter: number
  origin: MovementOrigin
  originName?: string // Ex: "Cielo", "Stone", "Ajuste interno"
}

export interface ExtractFilters {
  period?: {
    preset?: "today" | "last7days" | "currentMonth" | "custom"
    startDate?: Date
    endDate?: Date
  }
  movementTypes?: MovementType[]
  origins?: MovementOrigin[]
  valueRange?: {
    min?: number
    max?: number
  }
  reference?: string // ID de transação, liquidação ou disputa
}

export interface SavedView {
  id: string
  name: string
  description?: string
  filters: ExtractFilters
  organizationId: string
  createdAt: Date
  updatedAt: Date
}

export interface BalanceData {
  available: number // Saldo disponível para saque imediato
  pending: number // Saldo a liquidar (vendas futuras, D+X)
  blocked: number // Valores bloqueados (risco, chargebacks, reservas)
  organizationId: string
}


