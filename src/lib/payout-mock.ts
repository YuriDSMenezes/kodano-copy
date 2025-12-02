import type { BankAccount, PayoutLimits, PayoutFee } from "@/types/payout"

export function getMockBankAccounts(organizationId: string): BankAccount[] {
  return [
    {
      id: "bank-001",
      organizationId,
      bank: "Itaú",
      agency: "1234",
      account: "5678",
      accountType: "checking",
      accountHolder: "Empresa LTDA",
      taxId: "12.345.678/0001-90",
      isDefault: true,
      createdAt: new Date("2025-01-01"),
    },
    {
      id: "bank-002",
      organizationId,
      bank: "Bradesco",
      agency: "5678",
      account: "9012",
      accountType: "checking",
      accountHolder: "Empresa LTDA",
      taxId: "12.345.678/0001-90",
      isDefault: false,
      createdAt: new Date("2025-02-01"),
    },
    {
      id: "bank-003",
      organizationId,
      bank: "Santander",
      agency: "3456",
      account: "7890",
      accountType: "savings",
      accountHolder: "Empresa LTDA",
      taxId: "12.345.678/0001-90",
      isDefault: false,
      createdAt: new Date("2025-03-01"),
    },
  ]
}

export function getMockPayoutLimits(): PayoutLimits {
  return {
    minAmount: 50.0,
    maxAmount: 50000.0,
    dailyLimit: 50000.0,
    monthlyLimit: 200000.0,
  }
}

export function getMockPayoutFees(): PayoutFee {
  return {
    immediate: 25.0,
    d1: 10.0,
    d2: 5.0,
  }
}

export function getMockAvailableBalance(): number {
  return 15750.0
}


