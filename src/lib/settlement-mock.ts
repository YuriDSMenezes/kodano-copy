import type { Settlement, SettlementFilters, SettlementDetails } from "@/types/settlement"

export function getMockSettlements(
  organizationId: string,
  filters?: SettlementFilters
): Settlement[] {
  const allSettlements: Settlement[] = [
    {
      id: "LIQ-001",
      organizationId,
      expectedDate: new Date("2025-11-30"),
      effectiveDate: new Date("2025-11-30"),
      salesPeriodStart: new Date("2025-11-23"),
      salesPeriodEnd: new Date("2025-11-27"),
      grossValue: 15420.50,
      totalFees: 578.90,
      chargebacks: 0,
      netValue: 14841.60,
      bank: "Itaú",
      agency: "1234",
      account: "5678",
      accountHolder: "Empresa XYZ Ltda",
      taxId: "12.345.678/0001-90",
      type: "automatic",
      status: "settled",
      createdAt: new Date("2025-11-23"),
      sentToBankAt: new Date("2025-11-29"),
      confirmedAt: new Date("2025-11-30"),
      transactionCount: 45,
    },
    {
      id: "LIQ-002",
      organizationId,
      expectedDate: new Date("2025-12-01"),
      salesPeriodStart: new Date("2025-11-28"),
      salesPeriodEnd: new Date("2025-11-30"),
      grossValue: 8750.00,
      totalFees: 328.50,
      chargebacks: 0,
      netValue: 8421.50,
      bank: "Bradesco",
      agency: "5678",
      account: "9012",
      accountHolder: "Empresa XYZ Ltda",
      taxId: "12.345.678/0001-90",
      type: "automatic",
      status: "processing",
      createdAt: new Date("2025-11-28"),
      sentToBankAt: new Date("2025-11-30"),
      transactionCount: 32,
    },
    {
      id: "LIQ-003",
      organizationId,
      expectedDate: new Date("2025-12-02"),
      salesPeriodStart: new Date("2025-12-01"),
      salesPeriodEnd: new Date("2025-12-02"),
      grossValue: 12300.00,
      totalFees: 461.25,
      chargebacks: 0,
      netValue: 10988.75,
      bank: "Itaú",
      agency: "1234",
      account: "5678",
      accountHolder: "Empresa XYZ Ltda",
      taxId: "12.345.678/0001-90",
      type: "automatic",
      status: "scheduled",
      createdAt: new Date("2025-12-01"),
      transactionCount: 28,
    },
    {
      id: "LIQ-004",
      organizationId,
      expectedDate: new Date("2025-11-25"),
      effectiveDate: new Date("2025-11-25"),
      salesPeriodStart: new Date("2025-11-15"),
      salesPeriodEnd: new Date("2025-11-20"),
      grossValue: 5000.00,
      totalFees: 187.50,
      chargebacks: 0,
      netValue: 4812.50,
      bank: "Santander",
      agency: "3456",
      account: "7890",
      accountHolder: "Empresa XYZ Ltda",
      taxId: "12.345.678/0001-90",
      type: "manual",
      status: "failed",
      createdAt: new Date("2025-11-20"),
      sentToBankAt: new Date("2025-11-24"),
      transactionCount: 15,
    },
    {
      id: "LIQ-005",
      organizationId,
      expectedDate: new Date("2025-11-20"),
      effectiveDate: new Date("2025-11-20"),
      salesPeriodStart: new Date("2025-11-10"),
      salesPeriodEnd: new Date("2025-11-15"),
      grossValue: 3200.00,
      totalFees: 480.00,
      chargebacks: 0,
      netValue: 2720.00,
      bank: "Nubank",
      agency: "0001",
      account: "3456",
      accountHolder: "Empresa XYZ Ltda",
      taxId: "12.345.678/0001-90",
      type: "anticipation",
      status: "settled",
      createdAt: new Date("2025-11-10"),
      sentToBankAt: new Date("2025-11-19"),
      confirmedAt: new Date("2025-11-20"),
      transactionCount: 12,
    },
    {
      id: "LIQ-006",
      organizationId,
      expectedDate: new Date("2025-12-05"),
      salesPeriodStart: new Date("2025-12-03"),
      salesPeriodEnd: new Date("2025-12-04"),
      grossValue: 9800.00,
      totalFees: 367.50,
      chargebacks: 150.00,
      netValue: 9282.50,
      bank: "Itaú",
      agency: "1234",
      account: "5678",
      accountHolder: "Empresa XYZ Ltda",
      taxId: "12.345.678/0001-90",
      type: "automatic",
      status: "scheduled",
      createdAt: new Date("2025-12-03"),
      transactionCount: 38,
    },
    {
      id: "LIQ-007",
      organizationId,
      expectedDate: new Date("2025-11-18"),
      salesPeriodStart: new Date("2025-11-05"),
      salesPeriodEnd: new Date("2025-11-10"),
      grossValue: 2500.00,
      totalFees: 93.75,
      chargebacks: 0,
      netValue: 2406.25,
      bank: "Bradesco",
      agency: "5678",
      account: "9012",
      accountHolder: "Empresa XYZ Ltda",
      taxId: "12.345.678/0001-90",
      type: "manual",
      status: "cancelled",
      createdAt: new Date("2025-11-05"),
      transactionCount: 8,
    },
  ]

  return applyFilters(allSettlements, filters)
}

function applyFilters(
  settlements: Settlement[],
  filters?: SettlementFilters
): Settlement[] {
  if (!filters) return settlements

  let filtered = [...settlements]

  if (filters.period) {
    if (filters.period.startDate) {
      filtered = filtered.filter(
        (s) => s.expectedDate >= filters.period!.startDate!
      )
    }
    if (filters.period.endDate) {
      filtered = filtered.filter(
        (s) => s.expectedDate <= filters.period!.endDate!
      )
    }
  }

  if (filters.status && filters.status.length > 0) {
    filtered = filtered.filter((s) => filters.status!.includes(s.status))
  }

  if (filters.bank) {
    filtered = filtered.filter((s) =>
      s.bank.toLowerCase().includes(filters.bank!.toLowerCase())
    )
  }

  if (filters.type && filters.type.length > 0) {
    filtered = filtered.filter((s) => filters.type!.includes(s.type))
  }

  return filtered
}

export function getMockSettlementDetails(id: string): SettlementDetails | null {
  const settlement = getMockSettlements("org-test").find((s) => s.id === id)
  if (!settlement) return null

  return {
    ...settlement,
    feesBreakdown: {
      mdr: settlement.totalFees * 0.7,
      anticipation: settlement.type === "anticipation" ? settlement.totalFees * 0.2 : 0,
      fixed: settlement.totalFees * 0.1,
    },
    adjustments: 0,
    transactions: Array.from({ length: settlement.transactionCount }, (_, i) => ({
      id: `TXN-${i + 1}`,
      date: new Date(
        settlement.salesPeriodStart.getTime() +
          (i * 24 * 60 * 60 * 1000)
      ),
      value: settlement.grossValue / settlement.transactionCount,
    })),
  }
}

