"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Banknote } from "lucide-react"
import { TrendingUp } from "lucide-react"
import { ShieldAlert } from "lucide-react"

export function BalanceCards() {

  return (
    <div className='grid gap-2 sm:grid-cols-2 lg:grid-cols-3'>
    <Card className='py-3 gap-2'>
      <CardHeader className='flex flex-row items-center justify-start space-y-0 pb-1 pt-0 px-4'>
        <Banknote className="h-5 w-5 text-financial-success-primary dark:text-financial-success-primary" />
        <CardTitle className='text-base font-medium ml-2 text-financial-success-primary dark:text-financial-success-primary'>
          Saldo disponível
        </CardTitle>
      </CardHeader>
      <CardContent className='px-4 pt-0 pb-2'>
        <div className='text-lg font-bold text-financial-success-primary dark:text-financial-success-primary'>$45,231.89</div>
        <span className='text-muted-foreground text-sm'>Disponível para saque</span>
      </CardContent>
    </Card>
    <Card className='py-3 gap-2'>
      <CardHeader className='flex flex-row items-center justify-start space-y-0 pb-1 pt-0 px-4'>
        <TrendingUp className="h-5 w-5 text-financial-warning-primary dark:text-financial-warning-primary" />
        <CardTitle className='text-base font-medium ml-2 text-financial-warning-primary dark:text-financial-warning-primary'>
          Saldo a liquidar
        </CardTitle>
      </CardHeader>
      <CardContent className='px-4 pt-0 pb-2'>
        <div className='text-lg font-bold text-financial-warning-primary dark:text-financial-warning-primary'>$50,231.89</div>
        <span className='text-muted-foreground text-sm'>Vendas futuras, D+X</span>
      </CardContent>
    </Card>
    <Card className='py-3 gap-2'>
      <CardHeader className='flex flex-row items-center justify-start space-y-0 pb-1 pt-0 px-4'>
        <ShieldAlert className="h-5 w-5 text-financial-error-primary dark:text-financial-error-primary" />
        <CardTitle className='text-base font-medium ml-2 text-financial-error-primary dark:text-financial-error-primary'>
          Valores bloqueados
        </CardTitle>
      </CardHeader>
      <CardContent className='px-4 pt-0 pb-2'>
        <div className='text-lg font-bold text-financial-error-primary dark:text-financial-error-primary'>$10,231.89</div>
        <span className='text-muted-foreground text-sm'>Risco, chargebacks, reservas</span>
      </CardContent>
    </Card>
  </div>
  )
}

