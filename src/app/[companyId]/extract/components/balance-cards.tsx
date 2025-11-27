"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCurrentOrganization } from "@/hooks/use-current-organization"
import { getMockBalance } from "@/lib/extract-mock"
import { formatCurrency } from "@/lib/extract-utils"
import { Wallet, Clock, Shield } from "lucide-react"
import { useEffect, useState } from "react"
import type { BalanceData } from "@/types/extract"

export function BalanceCards() {
  const { getCurrentOrganizationId } = useCurrentOrganization()
  const [balance, setBalance] = useState<BalanceData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const orgId = getCurrentOrganizationId()
    if (orgId) {
      setIsLoading(true)
      // Simular chamada assíncrona
      setTimeout(() => {
        const balanceData = getMockBalance(orgId)
        setBalance(balanceData)
        setIsLoading(false)
      }, 300)
    } else {
      setIsLoading(false)
    }
  }, [getCurrentOrganizationId])

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Carregando...</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">---</div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!balance) {
    return null
  }

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Saldo disponível</CardTitle>
          <Wallet className="h-4 w-4 text-green-600 dark:text-green-400" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {formatCurrency(balance.available)}
          </div>
          <p className="text-muted-foreground text-xs mt-1">
            Para saque imediato
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Saldo a liquidar</CardTitle>
          <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {formatCurrency(balance.pending)}
          </div>
          <p className="text-muted-foreground text-xs mt-1">
            Vendas futuras, D+X
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Valores bloqueados</CardTitle>
          <Shield className="h-4 w-4 text-orange-600 dark:text-orange-400" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
            {formatCurrency(balance.blocked)}
          </div>
          <p className="text-muted-foreground text-xs mt-1">
            Risco, chargebacks, reservas
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

