"use client"

import { useState } from "react"
import { useCurrentOrganization } from "@/hooks/use-current-organization"
import { getMockMovements } from "@/lib/extract-mock"
import type { ExtractFilters, Movement } from "@/types/extract"

export function useExtract() {
  const { getCurrentOrganizationId } = useCurrentOrganization()
  const [movements, setMovements] = useState<Movement[]>([])
  const [filteredMovements, setFilteredMovements] = useState<Movement[]>([])
  const [filters, setFilters] = useState<ExtractFilters>({})
  const [error, setError] = useState<string | null>(null)

  const loadMovements = async () => {
    const orgId = getCurrentOrganizationId()
    if (!orgId) {
      return
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 300))
      
      const data = getMockMovements(orgId, filters)
      setMovements(data)
      setFilteredMovements(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar movimentações")
      setMovements([])
      setFilteredMovements([])
    }
  }
  const updateFilters = (newFilters: ExtractFilters) => {
    setFilters(newFilters)
  }

  const clearFilters = () => {
    setFilters({})
  }
  
  return {
    movements: filteredMovements,
    filters,
    error,
    updateFilters,
    clearFilters,
    refresh: loadMovements,
  }
}
