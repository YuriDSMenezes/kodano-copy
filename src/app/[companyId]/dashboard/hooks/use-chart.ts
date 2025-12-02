"use client"

import * as React from "react"
import type { CustomChartConfig } from "@/types/dashboard"
import { fetchDataFromSources } from "../components/helpers/chart-data-fetcher"
import {
  formatAreaGradientData,
  formatLineMultipleData,
  formatLineInteractiveData,
  formatPieLabelData,
  formatRadarMultipleData,
  formatRadialStackedData,
  formatBarAdvancedData,
} from "../services/chart-data-formatters"
import type { ChartFormatterResult } from "../types/chart-types"

export function useChart(config: CustomChartConfig) {
  const [data, setData] = React.useState<ChartFormatterResult | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    async function loadChartData() {
      if (!config.queries || config.queries.length === 0) {
        setData(null)
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        setError(null)

        const dataBySource = await fetchDataFromSources(config.queries)
        
        const firstSource = Object.keys(dataBySource)[0]
        const sourceData = dataBySource[firstSource]

        if (!sourceData?.queryResult) {
          throw new Error("No query result available")
        }

        let formattedData: ChartFormatterResult

        switch (config.type) {
          case "area-gradient":
            formattedData = formatAreaGradientData(sourceData.queryResult, config.queries)
            break
          case "line-multiple":
            formattedData = formatLineMultipleData(sourceData.queryResult, config.queries)
            break
          case "line-interactive":
            formattedData = formatLineInteractiveData(sourceData.queryResult, config.queries)
            break
          case "pie-label":
            formattedData = formatPieLabelData(sourceData.queryResult, config.queries)
            break
          case "radar-multiple":
            formattedData = formatRadarMultipleData(sourceData.queryResult, config.queries)
            break
          case "radial-stacked":
            formattedData = formatRadialStackedData(sourceData.queryResult, config.queries)
            break
          case "bar-advanced":
            formattedData = formatBarAdvancedData(sourceData.queryResult, config.queries)
            break
          case "bar-interactive":
            formattedData = formatBarAdvancedData(sourceData.queryResult, config.queries)
            break
          default:
            throw new Error(`Unsupported chart type: ${config.type}`)
        }

        setData(formattedData)
      } catch (err) {
        console.error("Error loading chart data:", err)
        setError(err instanceof Error ? err.message : "Erro ao carregar dados do gráfico")
        setData(null)
      } finally {
        setIsLoading(false)
      }
    }

    loadChartData()
  }, [config])

  return {
    data,
    isLoading,
    error,
  }
}

