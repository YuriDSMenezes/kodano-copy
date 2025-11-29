"use client"

import { useState, useEffect, useCallback } from "react"
import { useCurrentOrganization } from "@/hooks/use-current-organization"
import { getMockMovements } from "@/lib/extract-mock"
import type { ExtractFilters, Movement } from "@/types/extract"

export function useExtract() {
  const { getCurrentOrganizationId } = useCurrentOrganization()
  const [movements, setMovements] = useState<Movement[]>([])
  const [filteredMovements, setFilteredMovements] = useState<Movement[]>([])
  const [filters, setFilters] = useState<ExtractFilters>({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadMovements = useCallback(async () => {
    const orgId = getCurrentOrganizationId()
    if (!orgId) {
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      
      // Simular chamada assíncrona
      await new Promise((resolve) => setTimeout(resolve, 300))
      
      const data = getMockMovements(orgId, filters)
      setMovements(data)
      setFilteredMovements(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar movimentações")
      setMovements([])
      setFilteredMovements([])
    } finally {
      setIsLoading(false)
    }
  }, [getCurrentOrganizationId, filters])

  useEffect(() => {
    loadMovements()
  }, [loadMovements])

  const updateFilters = useCallback((newFilters: ExtractFilters) => {
    setFilters(newFilters)
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({})
  }, [])

  return {
    movements: filteredMovements,
    filters,
    isLoading,
    error,
    updateFilters,
    clearFilters,
    refresh: loadMovements,
  }
}

