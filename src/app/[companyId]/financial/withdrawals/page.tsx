"use client"

import { Title } from "@/components/Title"
import { useWithdrawals } from "./hooks/use-withdrawals"
import { WithdrawalsContent } from "./components/withdrawals-content"

export default function WithdrawalsPage() {
  const {
    accounts,
    limits,
    availableBalance,
    organizationId,
    handleAddAccount,
    handleConfirm,
  } = useWithdrawals()

  return (
    <div>
      <Title
        title="Saques"
        subtitle="Gerencie seus saques e transferências"
      />
      <WithdrawalsContent
        availableBalance={availableBalance}
        limits={limits}
        accounts={accounts}
        organizationId={organizationId}
        onAddAccount={handleAddAccount}
        onConfirm={handleConfirm}
      />
    </div>
  )
}

