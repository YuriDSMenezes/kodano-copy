"use client"

import * as React from "react"
import { ArrowUp, ArrowDown, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { RetainedBalanceCard } from "./retained-balance-card"
import { UpcomingLiquidationsCard } from "./upcoming-liquidations-card"

export type TransactionType = "deposit" | "withdrawal"

export interface Transaction {
  id: string
  type: TransactionType
  description: string
  time: string
  amount: number
  netAmount?: number
  destination?: string
}

export interface TransactionGroup {
  date: string
  transactions: Transaction[]
}

interface AccountMovementsProps {
  transactions?: TransactionGroup[]
  onExport?: () => void
  onFilterChange?: (type: string, period: string) => void
}

const defaultTransactions: TransactionGroup[] = [
  {
    date: "Hoje",
    transactions: [
      {
        id: "1",
        type: "deposit",
        description: "Disponibilização de saldo",
        time: "08:00pm",
        amount: 1000.0,
      },
      {
        id: "2",
        type: "withdrawal",
        description: "Saque realizado",
        time: "08:00pm",
        amount: -1000.0,
        netAmount: -999.0,
        destination: "To N26 Bank Account Number 376498",
      },
    ],
  },
  {
    date: "Ontem",
    transactions: [
      {
        id: "3",
        type: "withdrawal",
        description: "Saque realizado",
        time: "08:00pm",
        amount: -1000.0,
        netAmount: -990.0,
        destination: "To N26 Bank Account Number 376498",
      },
      {
        id: "4",
        type: "withdrawal",
        description: "Saque realizado",
        time: "08:00pm",
        amount: -1000.0,
        netAmount: -990.0,
        destination: "To N26 Bank Account Number 376498",
      },
      {
        id: "5",
        type: "deposit",
        description: "Disponibilização de saldo",
        time: "08:00pm",
        amount: 1000.0,
      },
      {
        id: "6",
        type: "deposit",
        description: "Disponibilização de saldo",
        time: "08:00pm",
        amount: 1000.0,
      },
      {
        id: "7",
        type: "deposit",
        description: "Disponibilização de saldo",
        time: "08:00pm",
        amount: 1000.0,
      },
      {
        id: "8",
        type: "deposit",
        description: "Disponibilização de saldo",
        time: "08:00pm",
        amount: 1000.0,
      },
      {
        id: "9",
        type: "deposit",
        description: "Disponibilização de saldo",
        time: "08:00pm",
        amount: 1000.0,
      },
    ],
  },
  {
    date: "12 de outubro",
    transactions: [
      {
        id: "10",
        type: "withdrawal",
        description: "Saque realizado",
        time: "08:00pm",
        amount: -1000.0,
        netAmount: -990.0,
        destination: "To N26 Bank Account Number 376498",
      },
      {
        id: "11",
        type: "withdrawal",
        description: "Saque realizado",
        time: "08:00pm",
        amount: -1000.0,
        netAmount: -999.0,
        destination: "To N26 Bank Account Number 376498",
      },
    ],
  },
  {
    date: "07 de setembro",
    transactions: [
      {
        id: "12",
        type: "deposit",
        description: "Disponibilização de saldo",
        time: "08:00pm",
        amount: 1000.0,
      },
      {
        id: "13",
        type: "deposit",
        description: "Disponibilização de saldo",
        time: "08:00pm",
        amount: 1000.0,
      },
      {
        id: "14",
        type: "deposit",
        description: "Disponibilização de saldo",
        time: "08:00pm",
        amount: 1000.0,
      },
      {
        id: "15",
        type: "deposit",
        description: "Disponibilização de saldo",
        time: "08:00pm",
        amount: 1000.0,
      },
    ],
  },
]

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
  const bgColor =
    type === "deposit"
      ? "bg-[#10b981] dark:bg-[#34d399]"
      : "bg-[#6B7280] dark:bg-[#9CA3AF]"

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

function TransactionItem({ transaction }: { transaction: Transaction }) {
  const isDeposit = transaction.type === "deposit"
  const amountColor = isDeposit
    ? "text-[#25313F] dark:text-[#FFFFFF]"
    : "text-[#25313F] dark:text-[#FFFFFF]"
  const netAmountColor = "text-[#10b981] dark:text-[#34d399]"

  return (
    <div className="flex items-start gap-4 py-4">
      <TransactionIcon type={transaction.type} />
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-1 flex-col gap-1">
            <p className="text-sm font-medium text-[#25313F] dark:text-[#FFFFFF]">
              {transaction.description}
            </p>
            {transaction.destination && (
              <p className="text-xs text-[#415A77] dark:text-[#9CA3AF]">
                {transaction.destination}
              </p>
            )}
            <p className="text-xs text-[#415A77] dark:text-[#9CA3AF]">
              {transaction.time}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <p className={cn("text-sm font-medium", amountColor)}>
              {formatCurrency(transaction.amount)}
            </p>
            {transaction.netAmount !== undefined && (
              <p className={cn("text-sm font-medium", netAmountColor)}>
                {formatCurrency(transaction.netAmount)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function AccountMovements({
  transactions = defaultTransactions,
  onExport,
  onFilterChange,
}: AccountMovementsProps) {
  const [transactionType, setTransactionType] = React.useState<string>("all")
  const [period, setPeriod] = React.useState<string>("all")

  const handleTypeChange = (value: string) => {
    setTransactionType(value)
    onFilterChange?.(value, period)
  }

  const handlePeriodChange = (value: string) => {
    setPeriod(value)
    onFilterChange?.(transactionType, value)
  }

  return (
    <div className="w-full space-y-6">
      {/* Substituir o gráfico pelos dois cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RetainedBalanceCard />
        <UpcomingLiquidationsCard 
          onAccessCalendar={() => console.log("Acessar calendário")}
        />
      </div>
      
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-[#25313F] dark:text-[#FFFFFF]">
          Movimentações da conta
        </h1>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Select value={transactionType} onValueChange={handleTypeChange}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Tipo de Transação" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="deposit">Depósitos</SelectItem>
                <SelectItem value="withdrawal">Saques</SelectItem>
              </SelectContent>
            </Select>

            <Select value={period} onValueChange={handlePeriodChange}>
              <SelectTrigger className="w-full sm:w-[180px]">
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

          <Button
            variant="outline"
            onClick={onExport}
            className="w-full sm:w-auto"
          >
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      <div className="rounded-lg border border-[#E2E5E8] dark:border-[#415A77] bg-white dark:bg-[#1E293B]">
        {transactions.map((group, groupIndex) => (
          <React.Fragment key={group.date}>
            {groupIndex > 0 && (
              <Separator className="bg-[#E2E5E8] dark:bg-[#415A77]" />
            )}
            <div className="px-6 py-4">
              <h2 className="mb-4 text-sm font-semibold text-[#415A77] dark:text-[#9CA3AF]">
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
    </div>
  )
}

