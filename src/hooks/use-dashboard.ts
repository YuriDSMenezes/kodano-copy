"use client"

import * as React from "react"
import type {
  DashboardWidget,
  CustomChartConfig,
} from "@/types/dashboard"

type UseDashboardReturn = {
  widgets: DashboardWidget[]
  isLoading: boolean
  addWidget: (config: CustomChartConfig) => Promise<void>
  updateWidget: (id: string, config: CustomChartConfig) => Promise<void>
  removeWidget: (id: string) => Promise<void>
  refresh: () => Promise<void>
}

export function useDashboard(): UseDashboardReturn {
  const [widgets, setWidgets] = React.useState<DashboardWidget[]>([])
  const [isLoading, setIsLoading] = React.useState(true)

  const fetchWidgets = React.useCallback(async () => {
    try {
      setIsLoading(true)
      const response = await fetch("/api/dashboard/widgets")
      if (!response.ok) throw new Error("Failed to fetch widgets")
      const data = await response.json()
      setWidgets(data.widgets || [])
    } catch (error) {
      console.error("Error fetching widgets:", error)
      setWidgets([])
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
        await fetchWidgets()
      } catch (error) {
        console.error("Error removing widget:", error)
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
    isLoading,
    addWidget,
    updateWidget,
    removeWidget,
    refresh: fetchWidgets,
  }
}

