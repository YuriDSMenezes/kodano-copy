"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { BankAccountSelector } from "./bank-account-selector"
import { WithdrawalSummary } from "./withdrawal-summary"
import {
  calculatePayoutFee,
  calculateNetAmount,
  getEstimatedSettlementDate,
  formatCurrency,
  getPayoutTypeColor,
  formatPayoutType,
  getPayoutTypeDescription,
} from "@/lib/payout-utils"
import type { BankAccount, PayoutType, PayoutLimits } from "@/types/payout"

interface WithdrawalRequestFormProps {
  availableBalance: number
  limits: PayoutLimits
  accounts: BankAccount[]
  onAddAccount: (account: Omit<BankAccount, "id" | "createdAt">) => void
  onConfirm: (request: {
    amount: number
    bankAccountId: string
    payoutType: PayoutType
  }) => Promise<void>
  organizationId: string
}

export function WithdrawalRequestForm({
  availableBalance,
  limits,
  accounts,
  onAddAccount,
  onConfirm,
  organizationId,
}: WithdrawalRequestFormProps) {
  const [amount, setAmount] = React.useState("")
  const [selectedAccountId, setSelectedAccountId] = React.useState<string>("")
  const [payoutType, setPayoutType] = React.useState<PayoutType>("d1")
  const [isLoading, setIsLoading] = React.useState(false)

  const numericAmount = React.useMemo(() => {
    if (!amount) return 0
    const value = parseFloat(amount.replace(/\./g, "").replace(",", "."))
    return isNaN(value) ? 0 : value
  }, [amount])

  const fee = React.useMemo(
    () => calculatePayoutFee(numericAmount, payoutType),
    [numericAmount, payoutType]
  )

  const netAmount = React.useMemo(
    () => calculateNetAmount(numericAmount, fee),
    [numericAmount, fee]
  )

  const estimatedDate = React.useMemo(
    () => getEstimatedSettlementDate(payoutType),
    [payoutType]
  )

  const selectedAccount = accounts.find((acc) => acc.id === selectedAccountId)

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const numeric = value.replace(/[^\d,]/g, "").replace(",", ".")
    const numValue = parseFloat(numeric)
    if (isNaN(numValue)) {
      setAmount("")
      return
    }
    setAmount(numValue.toFixed(2).replace(".", ","))
  }

  const handleWithdrawAll = () => {
    setAmount(availableBalance.toFixed(2).replace(".", ","))
  }

  const handleConfirm = async () => {
    if (!selectedAccountId || numericAmount < limits.minAmount || numericAmount > limits.maxAmount) {
      return
    }

    setIsLoading(true)
    try {
      await onConfirm({
        amount: numericAmount,
        bankAccountId: selectedAccountId,
        payoutType,
      })
      setAmount("")
    } catch (error) {
      console.error("Erro ao confirmar saque:", error)
    } finally {
      setIsLoading(false)
    }
  }


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Solicitar Saque</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="amount">Valor do Saque</Label>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    R$
                  </span>
                  <Input
                    id="amount"
                    type="text"
                    value={amount}
                    onChange={handleAmountChange}
                    placeholder="0,00"
                    className="pl-8 text-lg font-semibold h-12"
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleWithdrawAll}
                  className="whitespace-nowrap"
                >
                  Sacar Tudo
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Conta Bancária</Label>
              <BankAccountSelector
                accounts={accounts}
                selectedAccountId={selectedAccountId}
                onSelectAccount={setSelectedAccountId}
                onAddAccount={onAddAccount}
                organizationId={organizationId}
              />
            </div>

            <div className="space-y-3">
              <Label>Tipo de Saque</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(["immediate", "d1", "d2"] as PayoutType[]).map((type) => {
                  const isSelected = payoutType === type
                  const colorClass = getPayoutTypeColor(type)
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPayoutType(type)}
                      className={`p-5 rounded-xl border-2 text-left transition-all hover:shadow-md ${
                        isSelected
                          ? `${colorClass} border-opacity-100 shadow-sm`
                          : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-900"
                      }`}
                    >
                      <div className={`font-bold text-base mb-2 ${
                        isSelected 
                          ? (type === "immediate" 
                            ? "text-yellow-700 dark:text-yellow-300"
                            : type === "d1" 
                            ? "text-blue-700 dark:text-blue-300"
                            : "text-green-700 dark:text-green-300")
                          : "text-foreground"
                      }`}>
                        {formatPayoutType(type)}
                      </div>
                      <div className="text-xs text-muted-foreground mb-3">
                        {getPayoutTypeDescription(type)}
                      </div>
                      <div className={`text-sm font-semibold ${
                        isSelected
                          ? (type === "immediate" 
                            ? "text-yellow-600 dark:text-yellow-400"
                            : type === "d1" 
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-green-600 dark:text-green-400")
                          : "text-foreground"
                      }`}>
                        Tarifa: {formatCurrency(calculatePayoutFee(1000, type))}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <WithdrawalSummary
          amount={numericAmount}
          selectedAccount={selectedAccount}
          payoutType={payoutType}
          fee={fee}
          netAmount={netAmount}
          estimatedDate={estimatedDate}
          limits={limits}
          onConfirm={handleConfirm}
          isLoading={isLoading}
        />
      </div>
    </div>
  )
}

