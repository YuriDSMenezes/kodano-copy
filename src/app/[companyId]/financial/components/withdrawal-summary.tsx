"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"
import {
  formatCurrency,
  formatDate,
  formatPayoutType,
} from "@/lib/payout-utils"
import type { BankAccount, PayoutLimits } from "@/types/payout"
import { maskAccount } from "@/lib/settlement-utils"

interface WithdrawalSummaryProps {
  amount: number
  selectedAccount?: BankAccount
  payoutType: "immediate" | "d1" | "d2"
  fee: number
  netAmount: number
  estimatedDate: Date
  limits: PayoutLimits
  onConfirm: () => void
  isLoading?: boolean
}

export function WithdrawalSummary({
  amount,
  selectedAccount,
  payoutType,
  fee,
  netAmount,
  estimatedDate,
  limits,
  onConfirm,
  isLoading,
}: WithdrawalSummaryProps) {
  const isValid = amount >= limits.minAmount && amount <= limits.maxAmount && selectedAccount
  const showMinWarning = amount > 0 && amount < limits.minAmount

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Resumo do Saque</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {selectedAccount && (
          <div>
            <h3 className="text-sm font-semibold mb-3">Dados Bancários</h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-muted-foreground">Banco: </span>
                <span className="font-medium">{selectedAccount.bank}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Agência: </span>
                <span className="font-medium">{selectedAccount.agency}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Conta: </span>
                <span className="font-medium">****{selectedAccount.account.slice(-4)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Titular: </span>
                <span className="font-medium">{selectedAccount.accountHolder}</span>
              </div>
            </div>
          </div>
        )}

        <div>
          <h3 className="text-sm font-semibold mb-3">Valores</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Valor bruto solicitado:</span>
              <span className="font-medium">{formatCurrency(amount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tarifa ({formatPayoutType(payoutType)}):</span>
              <span className="font-medium text-red-600 dark:text-red-400">
                - {formatCurrency(fee)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t font-semibold text-base">
              <span>Valor líquido a receber:</span>
              <span className="text-green-600 dark:text-green-400">
                {formatCurrency(netAmount)}
              </span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-3">Previsão</h3>
          <div className="text-sm">
            <span className="text-muted-foreground">Data estimada de liquidação: </span>
            <span className="font-medium">{formatDate(estimatedDate)}</span>
          </div>
        </div>

        {showMinWarning && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              O valor mínimo para saque é {formatCurrency(limits.minAmount)}
            </AlertDescription>
          </Alert>
        )}

        <Button
          onClick={onConfirm}
          disabled={!isValid || isLoading}
          className="w-full"
          size="lg"
        >
          {isLoading ? "Processando..." : "Confirmar Saque"}
        </Button>
      </CardContent>
    </Card>
  )
}


