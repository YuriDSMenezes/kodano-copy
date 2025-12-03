"use client"

import React from "react"
import { Title } from "@/components/Title"
import { useMovimentations } from "./hooks/use-movimentations"
import { AccountMovements, TransactionType } from "./components/account-movements"
import { AccountCard } from "./components/account-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { ArrowDown, ArrowUp, Download } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

function TransactionIcon({ type }: { type: TransactionType }) {
  const Icon = type === "deposit" ? ArrowUp : ArrowDown
  const bgColor = type === "deposit" ? "bg-emerald-600" : "bg-gray-600"

  return (
    <div
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
        bgColor
      )}
    >
      <Icon className="h-5 w-5 text-white" />
    </div>
  )
}


function TransactionItem({ transaction }: { transaction: any }) {
  return (
    <div className="flex items-start gap-4 py-4">
      <TransactionIcon type={transaction.type} />
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-1 flex-col gap-1">
            <p className="text-sm font-medium text-gray-900">
              {transaction.description}
            </p>
            {transaction.destination && (
              <p className="text-xs text-gray-500">
                {transaction.destination}
              </p>
            )}
            <p className="text-xs text-gray-400">
              {transaction.time}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <p className="text-sm font-medium text-gray-900">
              {formatCurrency(transaction.amount)}
            </p>
            {transaction.netAmount !== undefined && (
              <p className="text-sm font-medium text-emerald-600">
                {formatCurrency(transaction.netAmount)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MovimentationsPage() {
  const {
    transactions,
    transactionType,
    period,
    handleTypeChange,
    handlePeriodChange,
    handleExport,
    handleAccessCalendar,
  } = useMovimentations()
  

  const handleAccessCalendarWithNavigation = () => {
    handleAccessCalendar()
    // TODO: Navegar para a página de calendário quando a rota estiver pronta
    // router.push(`/${params.companyId}/financial/calendar`)
  }

  return (
    <div>
      <Title
        title="Movimentações"
        subtitle="Acompanhe todas as movimentações da sua conta"
      />

      <div className="grid grid-cols-3 gap-4 my-6">
        <AccountCard
          icon="building"
          title="Saldo disponível"
          amount="R$ 8,672.20"
          percentage="160% ↑"
          subtitle="vs. 7120.64 Last Period"
          period="Last 30 days"
        />
        <AccountCard
          icon="piggy-bank"
          title="Saldo a liquidar"
          amount="R$ 3,765.35"
          percentage="-1.28% ↓"
          subtitle="vs. 4176.50 Last Period"
          period="Last 30 days"
        />
        <AccountCard
          icon="receipt"
          title="Valores bloqueados"
          amount="R$ 14,376.16"
          percentage="+5.32% ↑"
          subtitle="vs. 12236.46 Last Period"
          period="Last 30 days"
        />
      </div>

      <Tabs defaultValue="General">
        <TabsList>
          <TabsTrigger value="General">Geral</TabsTrigger>
          <TabsTrigger value="Movimentations">Movimentações</TabsTrigger>
        </TabsList>

        <TabsContent value="General">
          <AccountMovements
            transactions={transactions}
            transactionType={transactionType}
            period={period}
            onTypeChange={handleTypeChange}
            onPeriodChange={handlePeriodChange}
            onExport={handleExport}
            onAccessCalendar={handleAccessCalendarWithNavigation}
          />
        </TabsContent>

        <TabsContent value="Movimentations">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#25313F] dark:text-[#FFFFFF]">
              Movimentações da conta
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="flex gap-3 sm:flex-row sm:items-center justify-between p-6">
              <div className="flex gap-4">
                <Select>
                  <SelectTrigger className="w-full sm:w-[200px]">
                    <SelectValue placeholder="Tipo de Transação" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="deposit">Depósitos</SelectItem>
                    <SelectItem value="withdrawal">Saques</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-full sm:w-[200px]">
                    <SelectValue placeholder="Período" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="today">Hoje</SelectItem>
                    <SelectItem value="week">Esta semana</SelectItem>
                    <SelectItem value="month">Este mês</SelectItem>
                    <SelectItem value="year">Este ano</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Button
                  variant="outline"
                  onClick={handleExport}
                  className="w-full sm:w-auto"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Exportar
                </Button>
              </div>
            </div>
            {transactions.map((group, groupIndex) => (
              <React.Fragment key={group.date}>
                {groupIndex > 0 && (
                  <Separator className="bg-gray-200" />
                )}
                <div className="px-6 py-4">
                  <h2 className="mb-4 text-sm font-semibold text-gray-600">
                    {group.date}
                  </h2>
                  <div className="space-y-1">
                    {group.transactions.map((transaction) => (
                      <TransactionItem
                        key={transaction.id}
                        transaction={transaction}
                      />
                    ))}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

