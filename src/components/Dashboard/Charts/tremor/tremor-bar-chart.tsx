"use client"

import { BarChart as TremorBarChart } from "@tremor/react"
import { cn } from "@/lib/utils"
import * as React from "react"

type TremorBarChartProps = {
  data: Array<Record<string, unknown>>
  index: string
  categories: string[]
  colors?: string[]
  showLegend?: boolean
  showGridLines?: boolean
  valueFormatter?: (value: number) => string
  className?: string
  height?: number
}

export function TremorBarChartComponent({
  data,
  index,
  categories,
  colors,
  showLegend = true,
  showGridLines = true,
  valueFormatter,
  className,
  height,
}: TremorBarChartProps) {
  const chartId = React.useMemo(() => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return `chart-${crypto.randomUUID()}`
    }
    return `chart-${crypto.randomUUID()}`
  }, [])

  const chartColors = React.useMemo(() => {
    const DEFAULT_COLORS = [
      "#00C8DC",
      "#10b981",
      "#f59e0b",
      "#ef4444",
      "#8B5CF6",
      "#EC4899",
    ]
    
    if (!colors || colors.length === 0) {
      return DEFAULT_COLORS.slice(0, categories.length)
    }
    
    const filledColors = [...colors]
    while (filledColors.length < categories.length) {
      filledColors.push(DEFAULT_COLORS[filledColors.length % DEFAULT_COLORS.length])
    }
    
    return filledColors.slice(0, categories.length)
  }, [colors, categories.length])

  React.useEffect(() => {
    const styleId = `tremor-bar-colors-${chartId}`
    let styleElement = document.getElementById(styleId) as HTMLStyleElement

    if (!styleElement) {
      styleElement = document.createElement("style")
      styleElement.id = styleId
      document.head.appendChild(styleElement)
    }

    const cssRules = chartColors
      .map((color, index) => {
        return `
          .${chartId} .recharts-bar-rectangle:nth-child(${categories.length}n+${index + 1}) {
            fill: ${color} !important;
          }
        `
      })
      .join("\n")

    styleElement.textContent = cssRules

    return () => {
      const element = document.getElementById(styleId)
      if (element) {
        element.remove()
      }
    }
  }, [chartColors, categories.length, chartId])

  if (!categories || categories.length === 0) {
    return (
      <div className={cn("w-full h-full min-h-[200px] flex items-center justify-center", className)}>
        <div className="text-(--dashboard-text-secondary) text-sm">
          No categories configured
        </div>
      </div>
    )
  }

  return (
    <div 
      className={cn("w-full h-full", className, chartId)} 
      style={height ? { height: `${height}px` } : undefined}
    >
      <TremorBarChart
        data={data}
        index={index}
        categories={categories}
        colors={chartColors}
        showLegend={showLegend}
        showGridLines={showGridLines}
        valueFormatter={valueFormatter}
        yAxisWidth={60}
        className="h-full"
      />
    </div>
  )
}

