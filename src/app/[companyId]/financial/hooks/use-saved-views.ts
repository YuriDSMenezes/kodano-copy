"use client"

import { useState, useEffect, useCallback } from "react"
import { useCurrentOrganization } from "@/hooks/use-current-organization"
import type { ExtractFilters, SavedView } from "@/types/extract"

// Mock de visões salvas - será substituído por chamada de API
const MOCK_VIEWS: SavedView[] = [
  {
    id: "view-001",
    name: "Visão Financeiro",
    description: "Filtros padrão para análise financeira",
    filters: {
      movementTypes: ["credit", "debit"],
      origins: ["sale", "fee"],
    },
    organizationId: "org-001",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export function useSavedViews() {
  const { getCurrentOrganizationId } = useCurrentOrganization()
  const [views, setViews] = useState<SavedView[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadViews = useCallback(async () => {
    const orgId = getCurrentOrganizationId()
    if (!orgId) {
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      setError(null)

      // Simular chamada assíncrona
      await new Promise((resolve) => setTimeout(resolve, 200))

      // Filtrar visões por organização
      const filteredViews = MOCK_VIEWS.filter((v) => v.organizationId === orgId)
      setViews(filteredViews)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar visões")
      setViews([])
    } finally {
      setIsLoading(false)
    }
  }, [getCurrentOrganizationId])

  useEffect(() => {
    loadViews()
  }, [loadViews])

  const saveView = useCallback(
    async (name: string, description: string, filters: ExtractFilters) => {
      const orgId = getCurrentOrganizationId()
      if (!orgId) return

      try {
        const newView: SavedView = {
          id: `view-${Date.now()}`,
          name,
          description,
          filters,
          organizationId: orgId,
          createdAt: new Date(),
          updatedAt: new Date(),
        }

        // Simular chamada de API
        await new Promise((resolve) => setTimeout(resolve, 300))

        setViews((prev) => [...prev, newView])
        return newView
      } catch (err) {
        throw new Error(err instanceof Error ? err.message : "Erro ao salvar visão")
      }
    },
    [getCurrentOrganizationId]
  )

  const deleteView = useCallback(async (viewId: string) => {
    try {
      // Simular chamada de API
      await new Promise((resolve) => setTimeout(resolve, 200))

      setViews((prev) => prev.filter((v) => v.id !== viewId))
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : "Erro ao deletar visão")
    }
  }, [])

  const updateView = useCallback(
    async (viewId: string, updates: Partial<SavedView>) => {
      try {
        // Simular chamada de API
        await new Promise((resolve) => setTimeout(resolve, 300))

        setViews((prev) =>
          prev.map((v) =>
            v.id === viewId
              ? { ...v, ...updates, updatedAt: new Date() }
              : v
          )
        )
      } catch (err) {
        throw new Error(err instanceof Error ? err.message : "Erro ao atualizar visão")
      }
    },
    []
  )

  return {
    views,
    isLoading,
    error,
    saveView,
    deleteView,
    updateView,
    refresh: loadViews,
  }
}

