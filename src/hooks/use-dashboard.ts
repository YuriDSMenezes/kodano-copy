"use client"

import * as React from "react"
import type {
  DashboardWidget,
  CustomChartConfig,
  WidgetLayout,
} from "@/types/dashboard"

type UseDashboardReturn = {
  widgets: DashboardWidget[]
  layouts: Record<string, WidgetLayout>
  isLoading: boolean
  addWidget: (config: CustomChartConfig) => Promise<void>
  updateWidget: (id: string, config: CustomChartConfig) => Promise<void>
  removeWidget: (id: string) => Promise<void>
  updateLayout: (layouts: Record<string, WidgetLayout>) => Promise<void>
  refresh: () => Promise<void>
}

export function useDashboard(): UseDashboardReturn {
  const [widgets, setWidgets] = React.useState<DashboardWidget[]>([])
  const [layouts, setLayouts] = React.useState<Record<string, WidgetLayout>>({})
  const [isLoading, setIsLoading] = React.useState(true)

  const fetchWidgets = React.useCallback(async () => {
    try {
      setIsLoading(true)
      const [widgetsResponse, layoutsResponse] = await Promise.all([
        fetch("/api/dashboard/widgets"),
        fetch("/api/dashboard/layout"),
      ])
      
      if (!widgetsResponse.ok) throw new Error("Failed to fetch widgets")
      const widgetsData = await widgetsResponse.json()
      
      if (layoutsResponse.ok) {
        const layoutsData = await layoutsResponse.json()
        setLayouts(layoutsData.layouts || {})
      }
      
      setWidgets(widgetsData.widgets || [])
    } catch (error) {
      console.error("Error fetching widgets:", error)
      setWidgets([])
      setLayouts({})
    } finally {
      setIsLoading(false)
    }
  }, [])

  const addWidget = React.useCallback(
    async (config: CustomChartConfig) => {
      try {
        const response = await fetch("/api/dashboard/widgets", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ config }),
        })
        if (!response.ok) throw new Error("Failed to add widget")
        await fetchWidgets()
      } catch (error) {
        console.error("Error adding widget:", error)
        throw error
      }
    },
    [fetchWidgets]
  )

  const updateWidget = React.useCallback(
    async (id: string, config: CustomChartConfig) => {
      try {
        const response = await fetch(`/api/dashboard/widgets/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ config }),
        })
        if (!response.ok) throw new Error("Failed to update widget")
        await fetchWidgets()
      } catch (error) {
        console.error("Error updating widget:", error)
        throw error
      }
    },
    [fetchWidgets]
  )

  const removeWidget = React.useCallback(
    async (id: string) => {
      try {
        const response = await fetch(`/api/dashboard/widgets/${id}`, {
          method: "DELETE",
        })
        if (!response.ok) throw new Error("Failed to remove widget")
        
        // Remover layout também
        const newLayouts = { ...layouts }
        delete newLayouts[id]
        setLayouts(newLayouts)
        
        await fetchWidgets()
      } catch (error) {
        console.error("Error removing widget:", error)
        throw error
      }
    },
    [fetchWidgets, layouts]
  )

  const updateLayout = React.useCallback(
    async (newLayouts: Record<string, WidgetLayout>) => {
      try {
        // Atualização otimista
        setLayouts(newLayouts)
        
        const response = await fetch("/api/dashboard/layout", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ layouts: newLayouts }),
        })
        
        if (!response.ok) {
          // Reverter em caso de erro
          await fetchWidgets()
          throw new Error("Failed to update layout")
        }
      } catch (error) {
        console.error("Error updating layout:", error)
        // Reverter para estado anterior
        await fetchWidgets()
        throw error
      }
    },
    [fetchWidgets]
  )

  React.useEffect(() => {
    fetchWidgets()
  }, [fetchWidgets])

  return {
    widgets,
    layouts,
    isLoading,
    addWidget,
    updateWidget,
    removeWidget,
    updateLayout,
    refresh: fetchWidgets,
  }
}

