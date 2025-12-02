"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Banknote } from "lucide-react"
import { formatCurrency } from "@/lib/payout-utils"
import type { PayoutLimits } from "@/types/payout"

interface WithdrawalBalanceBannerProps {
  availableBalance: number
  limits: PayoutLimits
}

export function WithdrawalBalanceBanner({
  availableBalance,
  limits,
}: WithdrawalBalanceBannerProps) {
  return (
    <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 border-green-200 dark:border-green-800">
      <CardContent className="py-4 px-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <Banknote className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Saldo Disponível para Saque</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {formatCurrency(availableBalance)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 flex-wrap">
            <div className="text-sm">
              <span className="text-muted-foreground">Limite mínimo por saque: </span>
              <span className="font-semibold">{formatCurrency(limits.minAmount)}</span>
            </div>
            {limits.dailyLimit && (
              <div className="text-sm">
                <span className="text-muted-foreground">Limite diário: </span>
                <span className="font-semibold">{formatCurrency(limits.dailyLimit)}</span>
              </div>
            )}
            {limits.monthlyLimit && (
              <div className="text-sm">
                <span className="text-muted-foreground">Limite mensal: </span>
                <span className="font-semibold">{formatCurrency(limits.monthlyLimit)}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}


