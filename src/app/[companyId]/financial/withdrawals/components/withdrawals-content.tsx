"use client"

import * as React from "react"
import { WithdrawalBalanceBanner } from "./withdrawal-balance-banner"
import { WithdrawalRequestForm } from "./withdrawal-request-form"
import type { BankAccount, PayoutType, PayoutLimits, AvailableBalance } from "@/types/payout"

interface WithdrawalsContentProps {
  availableBalance: AvailableBalance
  limits: PayoutLimits
  accounts: BankAccount[]
  organizationId: string
  onAddAccount: (account: Omit<BankAccount, "id" | "createdAt">) => void
  onConfirm: (request: {
    amount: number
    bankAccountId: string
    payoutType: PayoutType
  }) => Promise<void>
}

export function WithdrawalsContent({
  availableBalance,
  limits,
  accounts,
  organizationId,
  onAddAccount,
  onConfirm,
}: WithdrawalsContentProps) {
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
        onAddAccount={onAddAccount}
        onConfirm={onConfirm}
        organizationId={organizationId}
      />
    </div>
  )
}

