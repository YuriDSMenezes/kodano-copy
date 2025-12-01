"use client"

import * as React from "react"
import {
  getMockBankAccounts,
  getMockPayoutLimits,
  getMockAvailableBalance,
} from "@/lib/payout-mock"
import { useCurrentOrganization } from "@/hooks/use-current-organization"
import type { BankAccount, PayoutType } from "@/types/payout"

export function useWithdrawals() {
  const { getCurrentOrganizationId } = useCurrentOrganization()
  const orgId = React.useMemo(
    () => getCurrentOrganizationId() || "org-test",
    [getCurrentOrganizationId]
  )

  const [accounts, setAccounts] = React.useState(() =>
    getMockBankAccounts(orgId)
  )
  const limits = getMockPayoutLimits()
  const availableBalance = getMockAvailableBalance()

  const handleAddAccount = React.useCallback((account: Omit<BankAccount, "id" | "createdAt">) => {
    const newAccount: BankAccount = {
      ...account,
      id: `bank-${Date.now()}`,
      createdAt: new Date(),
    }
    setAccounts((prev) => [...prev, newAccount])
  }, [])

  const handleConfirm = React.useCallback(async (request: {
    amount: number
    bankAccountId: string
    payoutType: PayoutType
  }) => {
    console.log("Confirmando saque:", request)
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }, [])

  return {
    accounts,
    limits,
    availableBalance,
    organizationId: orgId,
    handleAddAccount,
    handleConfirm,
  }
}

