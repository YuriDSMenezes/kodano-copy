"use client"

import { Title } from "@/components/Title"
import { useTransactions } from "./hooks/use-transactions"
import { TransactionsContent } from "./components/transactions-content"

export default function TransactionsPage() {
  const { transactions, filters, updateFilters, clearFilters } = useTransactions()

  return (
    <div>
      <Title
        title="Transações"
        subtitle="Gerencie e visualize todas as transações"
      />
      <TransactionsContent
        transactions={transactions}
        filters={filters}
        onFiltersChange={updateFilters}
        onClearFilters={clearFilters}
      />
    </div>
  )
}

