/**
 * Tipos e interfaces para o módulo de Transações
 */

export type TransactionStatus =
  | "authorized"
  | "captured"
  | "pending"
  | "refused"
  | "refunded"
  | "chargeback"
  | "cancelled"

export type PaymentMethod = "card" | "pix" | "boleto" | "voucher"

export type Acquirer = "cielo" | "stone"

export type CardBrand =
  | "visa"
  | "mastercard"
  | "elo"
  | "amex"
  | "hipercard"
  | "diners"
  | "discover"
  | "jcb"

export type CardType = "credit" | "debit"

export type PixType = "dynamic_qr" | "copy_paste"

export interface Customer {
  name: string
  email: string
  document: string // CPF/CNPJ
  phone?: string
  billingAddress?: Address
  shippingAddress?: Address
}

export interface Address {
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface CardPaymentData {
  type: "card"
  brand: CardBrand
  last4: string
  cardType: CardType
  installments: number
  has3DS?: boolean
  eci?: string
  aav?: string
  cavv?: string
}

export interface PixPaymentData {
  type: "pix"
  pixType: PixType
  key: string
  expirationDate?: Date
  status?: "pending" | "paid" | "expired"
}

export interface BoletoPaymentData {
  type: "boleto"
  barcode: string
  dueDate: Date
  status: "issued" | "paid" | "cancelled" | "expired"
}

export interface VoucherPaymentData {
  type: "voucher"
  provider: string
  code?: string
}

export type PaymentData =
  | CardPaymentData
  | PixPaymentData
  | BoletoPaymentData
  | VoucherPaymentData

export interface OrderItem {
  sku: string
  name: string
  quantity: number
  unitPrice: number
  totalPrice: number
  category?: string
}

export interface SplitRecipient {
  receiverId: string
  receiverName: string
  percentage?: number
  fixedAmount?: number
  fees: number
  netValue: number
  isMarketplace?: boolean
  isSubAccount?: boolean
}

export interface TimelineEvent {
  id: string
  type:
    | "created"
    | "authorized"
    | "captured"
    | "settled"
    | "refunded"
    | "chargeback"
    | "cancelled"
  dateTime: Date
  origin: "api" | "dashboard" | "acquirer" | "risk_engine"
  metadata?: {
    responseCode?: string
    message?: string
    [key: string]: any
  }
}

export interface RiskData {
  score?: number
  rulesTriggered?: Array<{
    id: string
    name: string
    action: "approve" | "review" | "deny"
  }>
  decision?: "approve" | "review" | "deny"
  externalSystemUrl?: string
}

export interface WebhookEvent {
  id: string
  eventType: string // payment.created, payment.captured, etc.
  url: string
  httpStatus: number
  attempts: number
  lastAttemptAt: Date
  payload?: any
}

export interface Transaction {
  id: string
  organizationId: string
  orderId: string
  status: TransactionStatus
  paymentMethod: PaymentMethod
  acquirer: Acquirer
  grossValue: number
  totalFees: number
  netValue: number
  createdAt: Date
  authorizedAt?: Date
  capturedAt?: Date
  settledAt?: Date
  customer: Customer
  paymentData: PaymentData
  installments?: string // "3x", "1x à vista"
  internalIds: {
    tid?: string
    nsu?: string
    arn?: string
    acquirerId?: string
  }
  hasDispute?: boolean
  hasChargeback?: boolean
}

export interface TransactionDetails extends Transaction {
  orderItems: OrderItem[]
  splits?: SplitRecipient[]
  timeline: TimelineEvent[]
  riskData?: RiskData
  webhooks: WebhookEvent[]
  settlementId?: string
  disputeIds?: string[]
}

export interface TransactionFilters {
  period?: {
    type?: "creation" | "capture" | "settlement"
    preset?: "today" | "last7days" | "currentMonth" | "custom"
    startDate?: Date
    endDate?: Date
  }
  status?: TransactionStatus[]
  paymentMethod?: PaymentMethod[]
  acquirer?: Acquirer[]
  cardBrand?: CardBrand[]
  valueRange?: {
    min?: number
    max?: number
  }
  orderId?: string
  customer?: {
    email?: string
    name?: string
    document?: string
    phone?: string
  }
}

export interface SavedTransactionView {
  id: string
  name: string
  description?: string
  filters: TransactionFilters
  organizationId: string
  createdAt: Date
  updatedAt: Date
}

