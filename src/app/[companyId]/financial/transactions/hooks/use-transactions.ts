"use client"

import * as React from "react"
import { getMockTransactions } from "@/lib/transaction-mock"
import { useCurrentOrganization } from "@/hooks/use-current-organization"
import type { TransactionFilters } from "@/types/transaction"

export function useTransactions() {
  const { getCurrentOrganizationId } = useCurrentOrganization()
  const [filters, setFilters] = React.useState<TransactionFilters>({})

  const orgId = React.useMemo(
    () => getCurrentOrganizationId() || "org-test",
    [getCurrentOrganizationId]
  )

  const transactions = React.useMemo(() => getMockTransactions(orgId, filters), [orgId, filters])

  const updateFilters = React.useCallback((newFilters: Partial<TransactionFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
  }, [])

  const clearFilters = React.useCallback(() => {
    setFilters({})
  }, [])

  const applyFilters = React.useCallback((newFilters: TransactionFilters) => {
    setFilters(newFilters)
  }, [])

  return {
    transactions,
    filters,
    updateFilters,
    clearFilters,
    applyFilters,
  }
}

