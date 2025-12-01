import type {
  TransactionStatus,
  PaymentMethod,
  Acquirer,
  CardBrand,
  PaymentData,
} from "@/types/transaction"

/**
 * Formatação de valores monetários
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

/**
 * Formatação de data/hora
 */
export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date)
}

/**
 * Formatação de data
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date)
}

/**
 * Labels dos status
 */
export function getStatusLabel(status: TransactionStatus): string {
  const labels: Record<TransactionStatus, string> = {
    authorized: "Autorizado",
    captured: "Capturado",
    pending: "Pendente",
    refused: "Recusado",
    refunded: "Estornado",
    chargeback: "Chargeback",
    cancelled: "Cancelado",
  }
  return labels[status] || status
}

/**
 * Cores dos badges de status
 */
export function getStatusColor(status: TransactionStatus): string {
  const colors: Record<TransactionStatus, string> = {
    authorized: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-300",
    captured: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-300",
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-300",
    refused: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-300",
    refunded: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 border-orange-300",
    chargeback: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 border-purple-300",
    cancelled: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200 border-gray-300",
  }
  return colors[status] || ""
}

/**
 * Labels dos métodos de pagamento
 */
export function getPaymentMethodLabel(method: PaymentMethod): string {
  const labels: Record<PaymentMethod, string> = {
    card: "Cartão",
    pix: "PIX",
    boleto: "Boleto",
    voucher: "Voucher",
  }
  return labels[method] || method
}

/**
 * Labels dos adquirentes
 */
export function getAcquirerLabel(acquirer: Acquirer): string {
  const labels: Record<Acquirer, string> = {
    cielo: "Cielo",
    stone: "Stone",
  }
  return labels[acquirer] || acquirer
}

/**
 * Labels das bandeiras
 */
export function getCardBrandLabel(brand: CardBrand): string {
  const labels: Record<CardBrand, string> = {
    visa: "Visa",
    mastercard: "Mastercard",
    elo: "Elo",
    amex: "American Express",
    hipercard: "Hipercard",
    diners: "Diners Club",
    discover: "Discover",
    jcb: "JCB",
  }
  return labels[brand] || brand
}

/**
 * Mascarar número do cartão (mostrar apenas últimos 4 dígitos)
 */
export function maskCardNumber(last4: string): string {
  return `**** **** **** ${last4}`
}

/**
 * Mascarar email (mostrar apenas primeiras letras e domínio)
 */
export function maskEmail(email: string): string {
  const [local, domain] = email.split("@")
  if (!domain) return email

  if (local.length <= 2) {
    return `${local}***@${domain}`
  }

  const visible = local.substring(0, 2)
  return `${visible}***@${domain}`
}

/**
 * Mascarar documento (CPF/CNPJ)
 */
export function maskDocument(document: string): string {
  const cleaned = document.replace(/\D/g, "")

  if (cleaned.length === 11) {
    // CPF: 000.000.000-00
    return `${cleaned.substring(0, 3)}.***.***-${cleaned.substring(9)}`
  } else if (cleaned.length === 14) {
    // CNPJ: 00.000.000/0000-00
    return `${cleaned.substring(0, 2)}.***.***/****-${cleaned.substring(12)}`
  }

  return document
}

/**
 * Mascarar telefone
 */
export function maskPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, "")
  if (cleaned.length === 11) {
    return `(${cleaned.substring(0, 2)}) *****-${cleaned.substring(7)}`
  } else if (cleaned.length === 10) {
    return `(${cleaned.substring(0, 2)}) ****-${cleaned.substring(6)}`
  }
  return phone
}

/**
 * Obter descrição do método de pagamento para exibição
 */
export function getPaymentMethodDescription(paymentData: PaymentData): string {
  switch (paymentData.type) {
    case "card":
      return `${getCardBrandLabel(paymentData.brand)} •••• ${paymentData.last4}`
    case "pix":
      return `PIX ${paymentData.key.substring(0, 20)}...`
    case "boleto":
      return `Boleto ${paymentData.barcode.substring(0, 20)}...`
    case "voucher":
      return `Voucher ${paymentData.provider}`
    default:
      return ""
  }
}

/**
 * Exportar transações para CSV
 */
export function exportTransactionsToCSV(
  transactions: any[],
  filename: string = "transacoes.csv"
): void {
  const headers = [
    "ID",
    "Order ID",
    "Data/Hora",
    "Cliente",
    "Método",
    "Valor Bruto",
    "Taxas",
    "Valor Líquido",
    "Status",
    "Adquirente",
  ]

  const rows = transactions.map((t) => [
    t.id,
    t.orderId,
    formatDateTime(t.createdAt),
    t.customer.name || t.customer.email,
    getPaymentMethodLabel(t.paymentMethod),
    t.grossValue.toFixed(2),
    t.totalFees.toFixed(2),
    t.netValue.toFixed(2),
    getStatusLabel(t.status),
    getAcquirerLabel(t.acquirer),
  ])

  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(","))
    .join("\n")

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

/**
 * Exportar transações para Excel
 */
export async function exportTransactionsToExcel(
  transactions: any[],
  filename: string = "transacoes.xlsx"
): Promise<void> {
  try {
    const XLSX = await import("xlsx")

    const headers = [
      "ID",
      "Order ID",
      "Data/Hora",
      "Cliente",
      "Email",
      "Documento",
      "Método",
      "Bandeira",
      "Parcelas",
      "Valor Bruto",
      "Taxas",
      "Valor Líquido",
      "Status",
      "Adquirente",
      "Data Autorização",
      "Data Captura",
      "Data Liquidação",
    ]

    const rows = transactions.map((t) => [
      t.id,
      t.orderId,
      formatDateTime(t.createdAt),
      t.customer.name,
      t.customer.email,
      t.customer.document,
      getPaymentMethodLabel(t.paymentMethod),
      t.paymentData.type === "card" ? getCardBrandLabel(t.paymentData.brand) : "-",
      t.installments || "-",
      t.grossValue,
      t.totalFees,
      t.netValue,
      getStatusLabel(t.status),
      getAcquirerLabel(t.acquirer),
      t.authorizedAt ? formatDateTime(t.authorizedAt) : "-",
      t.capturedAt ? formatDateTime(t.capturedAt) : "-",
      t.settledAt ? formatDateTime(t.settledAt) : "-",
    ])

    const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows])
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transações")
    XLSX.writeFile(workbook, filename)
  } catch (error) {
    console.error("Erro ao exportar para Excel:", error)
    throw error
  }
}

