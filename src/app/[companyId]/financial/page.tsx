"use client"

import { Title } from "@/components/Title"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BalanceCards } from "./components/balance-cards"
import { ExtractTableWithMock } from "./components/extract-table-mock"
import { SettlementsPage } from "./components/settlements-page"
import { WithdrawalsPage } from "./components/withdrawals-page"
import { useExtract } from "./hooks/use-extract"
import { FileText, Calendar, ArrowDown, ArrowUp, CreditCard } from "lucide-react"
import { AccountMovements } from "./components/account-movements"
import { LiquidationCalendar } from "./components/liquidation-calendar"
import { TransactionsPage } from "./components/transactions-page"

export default function FinancialPage() {
  const { filters } = useExtract()

  return (
    <div>
      <Title
        title="Financeiro"
        subtitle="Gerencie seus extratos, liquidações, saques e calendário de recebimentos"
      />
      <Tabs orientation="vertical" defaultValue="overview" className="space-y-0">
        <div className="w-full overflow-x-auto py-4">
          <TabsList>
            <TabsTrigger value="movimentations">
              <FileText className="h-4 w-4 mr-2" />
              Movimentações
            </TabsTrigger>
            <TabsTrigger value="overview">
              <FileText className="h-4 w-4 mr-2" />
              Extrato
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <ArrowUp className="h-4 w-4 mr-2" />
              Liquidações
            </TabsTrigger>
            <TabsTrigger value="reports">
              <ArrowDown className="h-4 w-4 mr-2" />
              Saques
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Calendar className="h-4 w-4 mr-2" />
              Calendário
            </TabsTrigger>
            <TabsTrigger value="transactions">
              <CreditCard className="h-4 w-4 mr-2" />
              Transações
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="movimentations" className="space-y-4">
          <AccountMovements />
        </TabsContent>
        <TabsContent value="overview" className="space-y-4">
          <BalanceCards />
          <Card className="space-y-4 p-4">
            <ExtractTableWithMock currentFilters={filters} />
          </Card>
        </TabsContent>
        <TabsContent value="analytics" className="space-y-4">
          <SettlementsPage />
        </TabsContent>
        <TabsContent value="reports" className="space-y-4">
          <WithdrawalsPage />
        </TabsContent>
        <TabsContent value="notifications" className="space-y-4">
          <LiquidationCalendar />
        </TabsContent>
        <TabsContent value="transactions" className="space-y-4">
          <TransactionsPage />
        </TabsContent>
      </Tabs>
    </div>
  )
}