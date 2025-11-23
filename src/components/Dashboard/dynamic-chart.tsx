"use client"

import * as React from "react"
import { DashboardCard } from "./card"
import { TremorBarChartComponent } from "./Charts/tremor/tremor-bar-chart"
import { TremorLineChartComponent } from "./Charts/tremor/tremor-line-chart"
import { TremorAreaChartComponent } from "./Charts/tremor/tremor-area-chart"
import { TremorDonutChartComponent } from "./Charts/tremor/tremor-donut-chart"
import { DynamicKPI } from "./dynamic-kpi"
import type { CustomChartConfig } from "@/types/dashboard"
import { processChartData } from "./helpers/chart-data-processor"
import { extractCategories } from "./helpers/chart-categories"
import { processDonutData } from "./helpers/chart-donut"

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
  const chartData = React.useMemo(() => {
    if (config.type === "kpi") {
      return []
    }
    return processChartData(config)
  }, [config])

  const categories = React.useMemo(() => {
    if (config.type === "kpi") {
      return []
    }
    return extractCategories(config)
  }, [config])

  const normalizedColors = React.useMemo(() => {
    if (config.type === "kpi" || !config.style?.colors) {
      return []
    }

    const colors = config.style.colors
    const categoriesCount = categories.length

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
  }, [config])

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

    switch (config.type) {
      case "bar":
        return (
          <TremorBarChartComponent
            data={chartData}
            index="name"
            categories={categories}
            colors={normalizedColors}
            height={height}
          />
        )
      case "line":
        return (
          <TremorLineChartComponent
            data={chartData}
            index="name"
            categories={categories}
            colors={normalizedColors}
            height={height}
          />
        )
      case "area":
        return (
          <TremorAreaChartComponent
            data={chartData}
            index="name"
            categories={categories}
            colors={normalizedColors}
            height={height}
          />
        )
      case "donut":
        const donutData = processDonutData(chartData, categories)
        return (
          <TremorDonutChartComponent
            data={donutData}
            category="name"
            value="value"
            colors={normalizedColors}
            height={height}
          />
        )
      default:
        console.warn("Unknown chart type:", config.type)
        return null
    }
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


