"use client"

import * as React from "react"
import { WithdrawalBalanceBanner } from "./withdrawal-balance-banner"
import { WithdrawalRequestForm } from "./withdrawal-request-form"
import {
  getMockBankAccounts,
  getMockPayoutLimits,
  getMockAvailableBalance,
} from "@/lib/payout-mock"
import { useCurrentOrganization } from "@/hooks/use-current-organization"
import type { BankAccount, PayoutType } from "@/types/payout"

export function WithdrawalsPage() {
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

  const handleAddAccount = (account: Omit<BankAccount, "id" | "createdAt">) => {
    const newAccount: BankAccount = {
      ...account,
      id: `bank-${Date.now()}`,
      createdAt: new Date(),
    }
    setAccounts((prev) => [...prev, newAccount])
  }

  const handleConfirm = async (request: {
    amount: number
    bankAccountId: string
    payoutType: PayoutType
  }) => {
    console.log("Confirmando saque:", request)
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  return (
    <div className="space-y-6">
      <WithdrawalBalanceBanner
        availableBalance={availableBalance}
        limits={limits}
      />
      <WithdrawalRequestForm
        availableBalance={availableBalance}
        limits={limits}
        accounts={accounts}
        onAddAccount={handleAddAccount}
        onConfirm={handleConfirm}
        organizationId={orgId}
      />
    </div>
  )
}


