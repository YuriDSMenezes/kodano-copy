"use client"

import { Title } from "@/components/Title";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Main } from '@/components/layout/main'
import { BalanceCards } from "./components/balance-cards"
import { ExtractTableWithMock } from "./components/extract-table-mock"
import { SavedViews } from "./components/saved-views"
import { ExtractActions } from "./components/extract-actions"
import { useExtract } from "@/hooks/use-extract"
import { Banknote } from "lucide-react"
import { TrendingUp } from "lucide-react"
import { ShieldAlert } from "lucide-react"

export default function ExtractPage() {
  const {
    movements,
    filters,
    isLoading,
    updateFilters,
    clearFilters,
  } = useExtract()

  return (
    <Main>
      <Title title="Financeiro" subtitle="Gerencie seus saldos, saques e movimentações" />
      <Tabs
          orientation='vertical'
          defaultValue='overview'
          className='space-y-4'
        >
          <div className='w-full overflow-x-auto pb-2'>
            <TabsList>
              <TabsTrigger value='overview'>Extrato</TabsTrigger>
              <TabsTrigger value='analytics'>Liquidações</TabsTrigger>
              <TabsTrigger value='reports'> Saques </TabsTrigger>
              <TabsTrigger value='notifications'> Calendário </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value='overview' className='space-y-4'>
            <BalanceCards />

            <div className='grid gap-2 sm:grid-cols-2 lg:grid-cols-3'>
              <Card>
                <CardHeader className='flex flex-row items-center justify-start space-y-0 pb-2'>
                  <Banknote className="h-6 w-6 text-green-600 dark:text-green-400" />
                  <CardTitle className='text-lg font-medium'>
                    Saldo disponível
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className='text-lg font-bold text-green-600 dark:text-green-400'>$45,231.89</div>
                  <span className='text-muted-foreground text-md'>Disponível para saque</span>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className='flex flex-row items-center justify-start space-y-0 pb-2'>
                  <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  <CardTitle className='text-lg font-medium'>
                    Saldo a liquidar
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className='text-lg font-bold text-blue-600 dark:text-blue-400'>$50,231.89</div>
                  <span className='text-muted-foreground text-md'>Vendas futuras, D+X</span>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className='flex flex-row items-center justify-start space-y-0 pb-2'>
                  <ShieldAlert className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  <CardTitle className='text-lg font-medium'>
                    Valores bloqueados
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className='text-lg font-bold text-orange-600 dark:text-orange-400'>$10,231.89</div>
                  <span className='text-muted-foreground text-md'>Risco, chargebacks, reservas</span>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SavedViews
                    currentFilters={filters}
                    onViewSelect={updateFilters}
                  />
                  <ExtractActions movements={[]} />
                </div>
              </div>

              <ExtractTableWithMock />
            </div>
          </TabsContent>
        </Tabs>
    </Main>
  );
}