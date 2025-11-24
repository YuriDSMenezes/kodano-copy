"use client"

import * as React from "react"
import { DashboardCard } from "./card"
import { TremorChart } from "./Charts/tremor/tremor-chart"
import { DynamicKPI } from "./dynamic-kpi"
import type { CustomChartConfig } from "@/types/dashboard"
import { processChartData } from "./helpers/chart-data-processor"
import { extractCategories } from "./helpers/chart-categories"
import { processDonutData } from "./helpers/chart-donut"
import type { ChartDataItem } from "./helpers/types"

type DynamicChartProps = {
  config: CustomChartConfig
  height?: number
  showTitle?: boolean
}

export function DynamicChart({
  config,
  height,
  showTitle = true,
}: DynamicChartProps) {
  const [chartData, setChartData] = React.useState<ChartDataItem[]>([])
  const [categories, setCategories] = React.useState<string[]>([])
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    async function loadData() {
      if (config.type === "kpi") {
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      try {
        const result = await processChartData(config)
        setChartData(result.data)
        setCategories(result.categories)
      } catch (error) {
        console.error("Error processing chart data:", error)
        setChartData([])
        setCategories([])
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [config])

  const finalCategories = React.useMemo(() => {
    if (categories.length > 0) {
      return categories
    }
    return extractCategories(config)
  }, [categories, config])

  const normalizedColors = React.useMemo(() => {
    if (config.type === "kpi" || !config.style?.colors) {
      return []
    }

    const colors = config.style.colors
    const categoriesCount = finalCategories.length

    if (colors.length < categoriesCount) {
      const defaultColors = [
        "#00C8DC",
        "#10b981",
        "#f59e0b",
        "#ef4444",
        "#8B5CF6",
        "#EC4899",
      ]
      
      const filledColors = [...colors]
      for (let i = colors.length; i < categoriesCount; i++) {
        filledColors.push(defaultColors[i % defaultColors.length])
      }
      return filledColors
    }

    return colors.slice(0, categoriesCount)
  }, [config, finalCategories.length])

  if (config.type === "kpi") {
    return <DynamicKPI config={config as CustomChartConfig & { type: "kpi" }} />
  }

  const renderChart = () => {
    if (chartData.length === 0) {
      console.warn("No chart data available for config:", config)
      return (
        <div className="flex items-center justify-center h-full text-[var(--dashboard-text-secondary)]">
          Sem dados disponíveis
        </div>
      )
    }

    if (config.type === "donut") {
      const donutData = processDonutData(chartData, finalCategories)
      return (
        <TremorChart
          type="donut"
          data={donutData}
          index="name"
          categories={finalCategories}
          colors={normalizedColors}
          height={height}
          category="name"
          value="value"
        />
      )
    }

    return (
      <TremorChart
        type={config.type}
        data={chartData}
        index="name"
        categories={finalCategories}
        colors={normalizedColors}
        height={height}
      />
    )
  }

  const content = renderChart()

  if (showTitle) {
    return (
      <DashboardCard title={config.title} className="h-full">
        {content}
      </DashboardCard>
    )
  }

  return <div className="h-full">{content}</div>
}


