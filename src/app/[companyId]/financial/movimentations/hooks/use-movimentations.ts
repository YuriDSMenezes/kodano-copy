"use client"

import * as React from "react"
import type { TransactionGroup } from "../components/account-movements"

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

export function useMovimentations() {
  const [transactionType, setTransactionType] = React.useState<string>("all")
  const [period, setPeriod] = React.useState<string>("all")
  const [transactions] = React.useState<TransactionGroup[]>(defaultTransactions)

  const handleTypeChange = React.useCallback((value: string) => {
    setTransactionType(value)
  }, [])

  const handlePeriodChange = React.useCallback((value: string) => {
    setPeriod(value)
  }, [])

  const handleExport = React.useCallback(() => {
    // TODO: Implementar exportação
    console.log("Exportar movimentações", { transactionType, period })
  }, [transactionType, period])

  const handleAccessCalendar = React.useCallback(() => {
    // TODO: Navegar para calendário
    console.log("Acessar calendário")
  }, [])

  return {
    transactions,
    transactionType,
    period,
    handleTypeChange,
    handlePeriodChange,
    handleExport,
    handleAccessCalendar,
  }
}

