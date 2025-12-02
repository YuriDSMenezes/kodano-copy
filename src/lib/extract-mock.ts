import type {
  BalanceData,
  ExtractFilters,
  Movement,
  MovementOrigin,
  MovementType,
} from "@/types/extract"

export function getMockBalance(organizationId: string): BalanceData {
  return {
    available: 125000.50,
    pending: 45000.75,
    blocked: 8500.25,
    organizationId,
  }
}

export function getMockMovements(
  organizationId: string,
  filters?: ExtractFilters
): Movement[] {
  const allMovements: Movement[] = [
    // Movimentos de hoje
    {
      id: "mov-001",
      organizationId,
      dateTime: new Date(),
      type: "credit",
      description: "Venda #12345",
      reference: { type: "transaction", id: "12345" },
      amount: 1500.00,
      balanceAfter: 126500.50,
      origin: "sale",
      originName: "Cielo",
    },
    {
      id: "mov-002",
      organizationId,
      dateTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
      type: "debit",
      description: "Taxa MDR cartão crédito",
      reference: { type: "transaction", id: "12345" },
      amount: -45.00,
      balanceAfter: 126455.50,
      origin: "fee",
      originName: "Cielo",
    },
    {
      id: "mov-003",
      organizationId,
      dateTime: new Date(Date.now() - 4 * 60 * 60 * 1000),
      type: "payout",
      description: "Payout Banco Itaú",
      amount: -50000.00,
      balanceAfter: 125000.50,
      origin: "manual_adjustment",
      originName: "Banco Itaú",
    },
    // Movimentos de ontem
    {
      id: "mov-004",
      organizationId,
      dateTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
      type: "credit",
      description: "Venda #12340",
      reference: { type: "transaction", id: "12340" },
      amount: 2500.00,
      balanceAfter: 175000.50,
      origin: "sale",
      originName: "Stone",
    },
    {
      id: "mov-005",
      organizationId,
      dateTime: new Date(Date.now() - 25 * 60 * 60 * 1000),
      type: "debit",
      description: "Taxa MDR cartão débito",
      reference: { type: "transaction", id: "12340" },
      amount: -75.00,
      balanceAfter: 174925.50,
      origin: "fee",
      originName: "Stone",
    },
    {
      id: "mov-006",
      organizationId,
      dateTime: new Date(Date.now() - 26 * 60 * 60 * 1000),
      type: "chargeback",
      description: "Chargeback - Venda #12330",
      reference: { type: "dispute", id: "dispute-001" },
      amount: -800.00,
      balanceAfter: 174125.50,
      origin: "chargeback",
      originName: "Cielo",
    },
    {
      id: "mov-007",
      organizationId,
      dateTime: new Date(Date.now() - 27 * 60 * 60 * 1000),
      type: "adjustment",
      description: "Ajuste manual - Correção de saldo",
      amount: 500.00,
      balanceAfter: 174625.50,
      origin: "manual_adjustment",
      originName: "Ajuste interno",
    },
    {
      id: "mov-008",
      organizationId,
      dateTime: new Date(Date.now() - 28 * 60 * 60 * 1000),
      type: "credit",
      description: "Venda #12335",
      reference: { type: "transaction", id: "12335" },
      amount: 3200.00,
      balanceAfter: 174125.50,
      origin: "sale",
      originName: "Cielo",
    },
    // Movimentos de 2 dias atrás
    {
      id: "mov-009",
      organizationId,
      dateTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
      type: "anticipation",
      description: "Antecipação - Venda #12320",
      reference: { type: "settlement", id: "settle-001" },
      amount: 10000.00,
      balanceAfter: 170925.50,
      origin: "sale",
      originName: "Stone",
    },
    {
      id: "mov-010",
      organizationId,
      dateTime: new Date(Date.now() - 49 * 60 * 60 * 1000),
      type: "debit",
      description: "Taxa de antecipação",
      reference: { type: "settlement", id: "settle-001" },
      amount: -200.00,
      balanceAfter: 160925.50,
      origin: "fee",
      originName: "Stone",
    },
    {
      id: "mov-011",
      organizationId,
      dateTime: new Date(Date.now() - 50 * 60 * 60 * 1000),
      type: "credit",
      description: "Estorno - Venda #12310",
      reference: { type: "transaction", id: "12310" },
      amount: 1500.00,
      balanceAfter: 161125.50,
      origin: "refund",
      originName: "Cielo",
    },
    // Movimentos mais antigos
    {
      id: "mov-012",
      organizationId,
      dateTime: new Date(Date.now() - 72 * 60 * 60 * 1000),
      type: "credit",
      description: "Venda #12300",
      reference: { type: "transaction", id: "12300" },
      amount: 5000.00,
      balanceAfter: 159625.50,
      origin: "sale",
      originName: "Cielo",
    },
    {
      id: "mov-013",
      organizationId,
      dateTime: new Date(Date.now() - 96 * 60 * 60 * 1000),
      type: "payout",
      description: "Payout Banco Bradesco",
      amount: -30000.00,
      balanceAfter: 154625.50,
      origin: "manual_adjustment",
      originName: "Banco Bradesco",
    },
  ]

  return applyFilters(allMovements, filters)
}

function applyFilters(movements: Movement[], filters?: ExtractFilters): Movement[] {
  if (!filters) return movements

  let filtered = [...movements]

  // Filtro por período
  if (filters.period) {
    const now = new Date()
    let startDate: Date | null = null
    let endDate: Date | null = null

    if (filters.period.preset === "today") {
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59)
    } else if (filters.period.preset === "last7days") {
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      endDate = now
    } else if (filters.period.preset === "currentMonth") {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1)
      endDate = now
    } else if (filters.period.preset === "custom") {
      startDate = filters.period.startDate || null
      endDate = filters.period.endDate || null
    }

    if (startDate && endDate) {
      filtered = filtered.filter(
        (m) => m.dateTime >= startDate! && m.dateTime <= endDate!
      )
    }
  }

  // Filtro por tipo de movimento
  if (filters.movementTypes && filters.movementTypes.length > 0) {
    filtered = filtered.filter((m) => filters.movementTypes!.includes(m.type))
  }

  // Filtro por origem
  if (filters.origins && filters.origins.length > 0) {
    filtered = filtered.filter((m) => filters.origins!.includes(m.origin))
  }

  // Filtro por valor
  if (filters.valueRange) {
    if (filters.valueRange.min !== undefined) {
      filtered = filtered.filter((m) => Math.abs(m.amount) >= filters.valueRange!.min!)
    }
    if (filters.valueRange.max !== undefined) {
      filtered = filtered.filter((m) => Math.abs(m.amount) <= filters.valueRange!.max!)
    }
  }

  // Filtro por referência
  if (filters.reference) {
    const refLower = filters.reference.toLowerCase()
    filtered = filtered.filter((m) => {
      if (m.reference) {
        return (
          m.reference.id.toLowerCase().includes(refLower) ||
          m.description.toLowerCase().includes(refLower)
        )
      }
      return m.description.toLowerCase().includes(refLower)
    })
  }

  return filtered
}


