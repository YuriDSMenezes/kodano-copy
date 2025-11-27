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
import { ExtractTable } from "./components/extract-table"
import { SavedViews } from "./components/saved-views"
import { ExtractActions } from "./components/extract-actions"
import { useExtract } from "@/hooks/use-extract"
import { Banknote } from "lucide-react"
import { TrendingUp } from "lucide-react"
import { ShieldAlert } from "lucide-react"

const MOCK_MOVEMENTS_FOR_TEST = [
  {
    id: "mov-test-001",
    organizationId: "test-org",
    dateTime: new Date(),
    type: "credit",
    description: "Venda #12345 - Cliente Premium",
    reference: { type: "transaction", id: "12345" },
    amount: 1500.00,
    balanceAfter: 126500.50,
    origin: "sale",
    originName: "Cielo",
  },
  {
    id: "mov-test-002",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
    type: "debit",
    description: "Taxa MDR cartão crédito",
    reference: { type: "transaction", id: "12345" },
    amount: -45.00,
    balanceAfter: 126455.50,
    origin: "fee",
    originName: "Cielo",
  },
  {
    id: "mov-test-003",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 4 * 60 * 60 * 1000),
    type: "payout",
    description: "Payout Banco Itaú",
    amount: -50000.00,
    balanceAfter: 125000.50,
    origin: "manual_adjustment",
    originName: "Banco Itaú",
  },
  {
    id: "mov-test-004",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12340 - E-commerce",
    reference: { type: "transaction", id: "12340" },
    amount: 2500.00,
    balanceAfter: 175000.50,
    origin: "sale",
    originName: "Stone",
  },
  {
    id: "mov-test-005",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 25 * 60 * 60 * 1000),
    type: "debit",
    description: "Taxa MDR cartão débito",
    reference: { type: "transaction", id: "12340" },
    amount: -75.00,
    balanceAfter: 174925.50,
    origin: "fee",
    originName: "Stone",
  },
  {
    id: "mov-test-006",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 26 * 60 * 60 * 1000),
    type: "chargeback",
    description: "Chargeback - Venda #12330",
    reference: { type: "dispute", id: "dispute-001" },
    amount: -800.00,
    balanceAfter: 174125.50,
    origin: "chargeback",
    originName: "Cielo",
  },
  {
    id: "mov-test-007",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 27 * 60 * 60 * 1000),
    type: "adjustment",
    description: "Ajuste manual - Correção de saldo",
    amount: 500.00,
    balanceAfter: 174625.50,
    origin: "manual_adjustment",
    originName: "Ajuste interno",
  },
  {
    id: "mov-test-008",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 28 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12335 - Marketplace",
    reference: { type: "transaction", id: "12335" },
    amount: 3200.00,
    balanceAfter: 174125.50,
    origin: "sale",
    originName: "Cielo",
  },
  {
    id: "mov-test-009",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
    type: "anticipation",
    description: "Antecipação - Venda #12320",
    reference: { type: "settlement", id: "settle-001" },
    amount: 10000.00,
    balanceAfter: 170925.50,
    origin: "sale",
    originName: "Stone",
  },
  {
    id: "mov-test-010",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 49 * 60 * 60 * 1000),
    type: "debit",
    description: "Taxa de antecipação",
    reference: { type: "settlement", id: "settle-001" },
    amount: -200.00,
    balanceAfter: 160925.50,
    origin: "fee",
    originName: "Stone",
  },
  {
    id: "mov-test-011",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 50 * 60 * 60 * 1000),
    type: "credit",
    description: "Estorno - Venda #12310",
    reference: { type: "transaction", id: "12310" },
    amount: 1500.00,
    balanceAfter: 161125.50,
    origin: "refund",
    originName: "Cielo",
  },
  {
    id: "mov-test-012",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 72 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12300 - B2B",
    reference: { type: "transaction", id: "12300" },
    amount: 5000.00,
    balanceAfter: 159625.50,
    origin: "sale",
    originName: "Cielo",
  },
  {
    id: "mov-test-013",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 96 * 60 * 60 * 1000),
    type: "payout",
    description: "Payout Banco Bradesco",
    amount: -30000.00,
    balanceAfter: 154625.50,
    origin: "manual_adjustment",
    originName: "Banco Bradesco",
  },
  {
    id: "mov-test-014",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 120 * 60 * 60 * 1000),
    type: "credit",
    description: "Venda #12290",
    reference: { type: "transaction", id: "12290" },
    amount: 750.00,
    balanceAfter: 154375.50,
    origin: "sale",
    originName: "Stone",
  },
  {
    id: "mov-test-015",
    organizationId: "test-org",
    dateTime: new Date(Date.now() - 144 * 60 * 60 * 1000),
    type: "debit",
    description: "Taxa MDR",
    reference: { type: "transaction", id: "12290" },
    amount: -22.50,
    balanceAfter: 154353.00,
    origin: "fee",
    originName: "Stone",
  },
]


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

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SavedViews
                    currentFilters={filters}
                    onViewSelect={updateFilters}
                  />
                  <ExtractActions movements={MOCK_MOVEMENTS_FOR_TEST} />
                </div>
              </div>

              <ExtractTable movements={MOCK_MOVEMENTS_FOR_TEST} isLoading={isLoading} />
            </div>
          </TabsContent>
        </Tabs>
    </Main>
  );
}