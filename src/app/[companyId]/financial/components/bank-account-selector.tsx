"use client"

import * as React from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { maskAccount } from "@/lib/settlement-utils"
import type { BankAccount } from "@/types/payout"
import { AddBankAccountModal } from "./add-bank-account-modal"

interface BankAccountSelectorProps {
  accounts: BankAccount[]
  selectedAccountId?: string
  onSelectAccount: (accountId: string) => void
  onAddAccount: (account: Omit<BankAccount, "id" | "createdAt">) => void
  organizationId: string
}

export function BankAccountSelector({
  accounts,
  selectedAccountId,
  onSelectAccount,
  onAddAccount,
  organizationId,
}: BankAccountSelectorProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false)

  const selectedAccount = accounts.find((acc) => acc.id === selectedAccountId)
  const defaultAccount = accounts.find((acc) => acc.isDefault)

  React.useEffect(() => {
    if (!selectedAccountId && defaultAccount) {
      onSelectAccount(defaultAccount.id)
    }
  }, [selectedAccountId, defaultAccount, onSelectAccount])

  const formatAccountLabel = (account: BankAccount) => {
    const masked = maskAccount(account.account)
    const defaultLabel = account.isDefault ? " (Principal)" : ""
    return `${account.bank} - Ag: ${account.agency} / Conta: ${masked}${defaultLabel}`
  }

  return (
    <div className="space-y-2">
      <Select
        value={selectedAccountId || ""}
        onValueChange={onSelectAccount}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Selecione uma conta">
            {selectedAccount && formatAccountLabel(selectedAccount)}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {accounts.map((account) => (
            <SelectItem key={account.id} value={account.id}>
              {formatAccountLabel(account)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setIsModalOpen(true)}
        className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
      >
        <Plus className="h-4 w-4 mr-1" />
        Adicionar nova conta
      </Button>
      <AddBankAccountModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={onAddAccount}
        organizationId={organizationId}
      />
    </div>
  )
}


