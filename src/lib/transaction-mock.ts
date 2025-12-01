import type {
  Transaction,
  TransactionDetails,
  TransactionFilters,
  PaymentData,
  Customer,
  OrderItem,
  SplitRecipient,
  TimelineEvent,
  RiskData,
  WebhookEvent,
} from "@/types/transaction"

export function getMockTransactions(
  organizationId: string,
  filters?: TransactionFilters
): Transaction[] {
  const allTransactions: Transaction[] = [
    {
      id: "TXN-001",
      organizationId,
      orderId: "ORD-12345",
      status: "captured",
      paymentMethod: "card",
      acquirer: "cielo",
      grossValue: 1500.0,
      totalFees: 45.0,
      netValue: 1455.0,
      createdAt: new Date("2025-11-15T10:30:00"),
      authorizedAt: new Date("2025-11-15T10:30:05"),
      capturedAt: new Date("2025-11-15T10:30:10"),
      settledAt: new Date("2025-11-20T08:00:00"),
      customer: {
        name: "João Silva",
        email: "joao.silva@example.com",
        document: "123.456.789-00",
        phone: "(11) 98765-4321",
      },
      paymentData: {
        type: "card",
        brand: "visa",
        last4: "1234",
        cardType: "credit",
        installments: 3,
        has3DS: true,
        eci: "05",
      },
      installments: "3x",
      internalIds: {
        tid: "TID123456789",
        nsu: "NSU987654321",
        acquirerId: "CIELO-001",
      },
      hasDispute: false,
      hasChargeback: false,
    },
    {
      id: "TXN-002",
      organizationId,
      orderId: "ORD-12346",
      status: "authorized",
      paymentMethod: "card",
      acquirer: "stone",
      grossValue: 3200.0,
      totalFees: 96.0,
      netValue: 3104.0,
      createdAt: new Date("2025-11-16T14:20:00"),
      authorizedAt: new Date("2025-11-16T14:20:03"),
      customer: {
        name: "Maria Santos",
        email: "maria.santos@example.com",
        document: "987.654.321-00",
        phone: "(21) 91234-5678",
      },
      paymentData: {
        type: "card",
        brand: "mastercard",
        last4: "5678",
        cardType: "debit",
        installments: 1,
      },
      installments: "1x à vista",
      internalIds: {
        tid: "STONE-001",
        nsu: "STONE-NSU-001",
        acquirerId: "STONE-001",
      },
      hasDispute: false,
      hasChargeback: false,
    },
    {
      id: "TXN-003",
      organizationId,
      orderId: "ORD-12347",
      status: "captured",
      paymentMethod: "pix",
      acquirer: "cielo",
      grossValue: 850.0,
      totalFees: 2.55,
      netValue: 847.45,
      createdAt: new Date("2025-11-17T09:15:00"),
      capturedAt: new Date("2025-11-17T09:15:30"),
      settledAt: new Date("2025-11-17T09:16:00"),
      customer: {
        name: "Pedro Oliveira",
        email: "pedro.oliveira@example.com",
        document: "456.789.123-00",
      },
      paymentData: {
        type: "pix",
        pixType: "dynamic_qr",
        key: "pedro.oliveira@example.com",
        status: "paid",
      },
      internalIds: {
        acquirerId: "CIELO-PIX-001",
      },
      hasDispute: false,
      hasChargeback: false,
    },
    {
      id: "TXN-004",
      organizationId,
      orderId: "ORD-12348",
      status: "pending",
      paymentMethod: "boleto",
      acquirer: "cielo",
      grossValue: 2500.0,
      totalFees: 5.0,
      netValue: 2495.0,
      createdAt: new Date("2025-11-18T11:00:00"),
      customer: {
        name: "Ana Costa",
        email: "ana.costa@example.com",
        document: "789.123.456-00",
        phone: "(11) 99876-5432",
      },
      paymentData: {
        type: "boleto",
        barcode: "34191.79001 01043.510047 91020.150008 1 12345678901234",
        dueDate: new Date("2025-11-25"),
        status: "issued",
      },
      internalIds: {
        acquirerId: "CIELO-BOL-001",
      },
      hasDispute: false,
      hasChargeback: false,
    },
    {
      id: "TXN-005",
      organizationId,
      orderId: "ORD-12349",
      status: "refused",
      paymentMethod: "card",
      acquirer: "stone",
      grossValue: 500.0,
      totalFees: 0,
      netValue: 0,
      createdAt: new Date("2025-11-19T16:45:00"),
      customer: {
        name: "Carlos Mendes",
        email: "carlos.mendes@example.com",
        document: "321.654.987-00",
      },
      paymentData: {
        type: "card",
        brand: "elo",
        last4: "9012",
        cardType: "credit",
        installments: 1,
      },
      installments: "1x à vista",
      internalIds: {
        tid: "STONE-002",
        acquirerId: "STONE-002",
      },
      hasDispute: false,
      hasChargeback: false,
    },
    {
      id: "TXN-006",
      organizationId,
      orderId: "ORD-12350",
      status: "chargeback",
      paymentMethod: "card",
      acquirer: "cielo",
      grossValue: 1800.0,
      totalFees: 54.0,
      netValue: 1746.0,
      createdAt: new Date("2025-10-20T08:30:00"),
      authorizedAt: new Date("2025-10-20T08:30:05"),
      capturedAt: new Date("2025-10-20T08:30:10"),
      settledAt: new Date("2025-10-25T08:00:00"),
      customer: {
        name: "Fernanda Lima",
        email: "fernanda.lima@example.com",
        document: "654.321.987-00",
      },
      paymentData: {
        type: "card",
        brand: "visa",
        last4: "3456",
        cardType: "credit",
        installments: 2,
      },
      installments: "2x",
      internalIds: {
        tid: "TID987654321",
        nsu: "NSU123456789",
        acquirerId: "CIELO-002",
      },
      hasDispute: true,
      hasChargeback: true,
    },
    {
      id: "TXN-007",
      organizationId,
      orderId: "ORD-12351",
      status: "refunded",
      paymentMethod: "card",
      acquirer: "stone",
      grossValue: 1200.0,
      totalFees: 36.0,
      netValue: 1164.0,
      createdAt: new Date("2025-11-10T12:00:00"),
      authorizedAt: new Date("2025-11-10T12:00:05"),
      capturedAt: new Date("2025-11-10T12:00:10"),
      settledAt: new Date("2025-11-15T08:00:00"),
      customer: {
        name: "Roberto Alves",
        email: "roberto.alves@example.com",
        document: "147.258.369-00",
      },
      paymentData: {
        type: "card",
        brand: "mastercard",
        last4: "7890",
        cardType: "credit",
        installments: 1,
      },
      installments: "1x à vista",
      internalIds: {
        tid: "STONE-003",
        acquirerId: "STONE-003",
      },
      hasDispute: false,
      hasChargeback: false,
    },
    {
      id: "TXN-008",
      organizationId,
      orderId: "ORD-12352",
      status: "captured",
      paymentMethod: "pix",
      acquirer: "stone",
      grossValue: 650.0,
      totalFees: 1.95,
      netValue: 648.05,
      createdAt: new Date("2025-11-20T15:30:00"),
      capturedAt: new Date("2025-11-20T15:30:15"),
      settledAt: new Date("2025-11-20T15:30:30"),
      customer: {
        name: "Juliana Ferreira",
        email: "juliana.ferreira@example.com",
        document: "258.369.147-00",
      },
      paymentData: {
        type: "pix",
        pixType: "copy_paste",
        key: "+5511998765432",
        status: "paid",
      },
      internalIds: {
        acquirerId: "STONE-PIX-001",
      },
      hasDispute: false,
      hasChargeback: false,
    },
    {
      id: "TXN-009",
      organizationId,
      orderId: "ORD-12353",
      status: "cancelled",
      paymentMethod: "card",
      acquirer: "cielo",
      grossValue: 900.0,
      totalFees: 0,
      netValue: 0,
      createdAt: new Date("2025-11-21T10:00:00"),
      customer: {
        name: "Lucas Souza",
        email: "lucas.souza@example.com",
        document: "369.147.258-00",
      },
      paymentData: {
        type: "card",
        brand: "elo",
        last4: "2345",
        cardType: "credit",
        installments: 1,
      },
      installments: "1x à vista",
      internalIds: {
        tid: "TID111222333",
        acquirerId: "CIELO-003",
      },
      hasDispute: false,
      hasChargeback: false,
    },
    {
      id: "TXN-010",
      organizationId,
      orderId: "ORD-12354",
      status: "captured",
      paymentMethod: "card",
      acquirer: "cielo",
      grossValue: 4500.0,
      totalFees: 135.0,
      netValue: 4365.0,
      createdAt: new Date("2025-11-22T09:00:00"),
      authorizedAt: new Date("2025-11-22T09:00:05"),
      capturedAt: new Date("2025-11-22T09:00:10"),
      customer: {
        name: "Patricia Rocha",
        email: "patricia.rocha@example.com",
        document: "741.852.963-00",
      },
      paymentData: {
        type: "card",
        brand: "visa",
        last4: "6789",
        cardType: "credit",
        installments: 6,
        has3DS: true,
      },
      installments: "6x",
      internalIds: {
        tid: "TID444555666",
        nsu: "NSU777888999",
        acquirerId: "CIELO-004",
      },
      hasDispute: false,
      hasChargeback: false,
    },
  ]

  return applyFilters(allTransactions, filters)
}

function applyFilters(
  transactions: Transaction[],
  filters?: TransactionFilters
): Transaction[] {
  if (!filters) return transactions

  let filtered = [...transactions]

  if (filters.period) {
    const periodType = filters.period.type || "creation"
    const startDate = filters.period.startDate
    const endDate = filters.period.endDate

    if (startDate || endDate) {
      filtered = filtered.filter((t) => {
        let date: Date | undefined
        switch (periodType) {
          case "creation":
            date = t.createdAt
            break
          case "capture":
            date = t.capturedAt
            break
          case "settlement":
            date = t.settledAt
            break
        }

        if (!date) return false
        if (startDate && date < startDate) return false
        if (endDate && date > endDate) return false
        return true
      })
    }
  }

  if (filters.status && filters.status.length > 0) {
    filtered = filtered.filter((t) => filters.status!.includes(t.status))
  }

  if (filters.paymentMethod && filters.paymentMethod.length > 0) {
    filtered = filtered.filter((t) =>
      filters.paymentMethod!.includes(t.paymentMethod)
    )
  }

  if (filters.acquirer && filters.acquirer.length > 0) {
    filtered = filtered.filter((t) => filters.acquirer!.includes(t.acquirer))
  }

  if (filters.cardBrand && filters.cardBrand.length > 0) {
    filtered = filtered.filter((t) => {
      if (t.paymentData.type === "card") {
        return filters.cardBrand!.includes(t.paymentData.brand)
      }
      return false
    })
  }

  if (filters.valueRange) {
    filtered = filtered.filter((t) => {
      if (filters.valueRange!.min && t.grossValue < filters.valueRange!.min)
        return false
      if (filters.valueRange!.max && t.grossValue > filters.valueRange!.max)
        return false
      return true
    })
  }

  if (filters.orderId) {
    const searchTerm = filters.orderId.toLowerCase()
    filtered = filtered.filter((t) =>
      t.orderId.toLowerCase().includes(searchTerm)
    )
  }

  if (filters.customer) {
    filtered = filtered.filter((t) => {
      const customer = filters.customer!
      if (customer.email && !t.customer.email.toLowerCase().includes(customer.email.toLowerCase()))
        return false
      if (customer.name && !t.customer.name.toLowerCase().includes(customer.name.toLowerCase()))
        return false
      if (customer.document && !t.customer.document.includes(customer.document))
        return false
      if (customer.phone && !t.customer.phone?.includes(customer.phone))
        return false
      return true
    })
  }

  return filtered
}

export function getMockTransactionDetails(id: string): TransactionDetails | null {
  const transaction = getMockTransactions("org-test").find((t) => t.id === id)
  if (!transaction) return null

  const orderItems: OrderItem[] = [
    {
      sku: "PROD-001",
      name: "Produto Exemplo 1",
      quantity: 2,
      unitPrice: transaction.grossValue / 2,
      totalPrice: transaction.grossValue,
      category: "Eletrônicos",
    },
  ]

  const timeline: TimelineEvent[] = [
    {
      id: "evt-1",
      type: "created",
      dateTime: transaction.createdAt,
      origin: "api",
      metadata: {
        responseCode: "200",
        message: "Transação criada com sucesso",
      },
    },
  ]

  if (transaction.authorizedAt) {
    timeline.push({
      id: "evt-2",
      type: "authorized",
      dateTime: transaction.authorizedAt,
      origin: transaction.acquirer === "cielo" ? "acquirer" : "acquirer",
      metadata: {
        responseCode: "00",
        message: "Transação autorizada",
      },
    })
  }

  if (transaction.capturedAt) {
    timeline.push({
      id: "evt-3",
      type: "captured",
      dateTime: transaction.capturedAt,
      origin: "api",
      metadata: {
        responseCode: "200",
        message: "Transação capturada",
      },
    })
  }

  if (transaction.settledAt) {
    timeline.push({
      id: "evt-4",
      type: "settled",
      dateTime: transaction.settledAt,
      origin: "acquirer",
      metadata: {
        responseCode: "00",
        message: "Transação liquidada",
      },
    })
  }

  if (transaction.status === "refunded") {
    timeline.push({
      id: "evt-5",
      type: "refunded",
      dateTime: new Date(transaction.settledAt!.getTime() + 24 * 60 * 60 * 1000),
      origin: "dashboard",
      metadata: {
        responseCode: "200",
        message: "Estorno realizado",
      },
    })
  }

  if (transaction.status === "chargeback") {
    timeline.push({
      id: "evt-6",
      type: "chargeback",
      dateTime: new Date(transaction.settledAt!.getTime() + 7 * 24 * 60 * 60 * 1000),
      origin: "acquirer",
      metadata: {
        responseCode: "CB",
        message: "Chargeback recebido",
      },
    })
  }

  const webhooks: WebhookEvent[] = [
    {
      id: "wh-1",
      eventType: "payment.created",
      url: "https://merchant.com/webhooks/payment",
      httpStatus: 200,
      attempts: 1,
      lastAttemptAt: transaction.createdAt,
    },
  ]

  if (transaction.authorizedAt) {
    webhooks.push({
      id: "wh-2",
      eventType: "payment.authorized",
      url: "https://merchant.com/webhooks/payment",
      httpStatus: 200,
      attempts: 1,
      lastAttemptAt: transaction.authorizedAt,
    })
  }

  if (transaction.capturedAt) {
    webhooks.push({
      id: "wh-3",
      eventType: "payment.captured",
      url: "https://merchant.com/webhooks/payment",
      httpStatus: 200,
      attempts: 1,
      lastAttemptAt: transaction.capturedAt,
    })
  }

  const riskData: RiskData | undefined =
    transaction.status === "refused"
      ? {
          score: 85,
          rulesTriggered: [
            {
              id: "rule-1",
              name: "Valor acima do limite",
              action: "deny",
            },
          ],
          decision: "deny",
        }
      : transaction.status === "pending"
      ? {
          score: 45,
          rulesTriggered: [
            {
              id: "rule-2",
              name: "Revisão manual necessária",
              action: "review",
            },
          ],
          decision: "review",
        }
      : {
          score: 15,
          decision: "approve",
        }

  return {
    ...transaction,
    orderItems,
    timeline,
    riskData,
    webhooks,
    settlementId: transaction.settledAt ? "LIQ-001" : undefined,
    disputeIds: transaction.hasDispute ? ["DSP-001"] : undefined,
  }
}

