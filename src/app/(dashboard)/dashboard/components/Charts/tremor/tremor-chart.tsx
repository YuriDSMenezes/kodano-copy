"use client"

import { BarChart, LineChart, AreaChart, DonutChart } from "@tremor/react"
import { cn } from "@/lib/utils"
import * as React from "react"
import type { CustomChartType } from "@/types/dashboard"
import { chartColors, DEFAULT_HEX_COLORS, getTremorColorNames } from "@/lib/chartUtils"

type TremorChartProps = {
  type: CustomChartType
  data: Array<Record<string, unknown>>
  index: string
  categories: string[]
  colors?: string[]
  showLegend?: boolean
  showGridLines?: boolean
  valueFormatter?: (value: number) => string
  className?: string
  height?: number
  category?: string
  value?: string
}

export function TremorChart({
  type,
  data,
  index,
  categories,
  colors,
  showLegend = true,
  showGridLines = true,
  valueFormatter,
  className,
  height,
  category,
  value,
}: TremorChartProps) {
  const chartId = React.useMemo(() => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return `chart-${crypto.randomUUID()}`
    }
    return `chart-${crypto.randomUUID()}`
  }, [])


  React.useEffect(() => {
    const styleId = `tremor-chart-colors-${chartId}`
    let styleElement = document.getElementById(styleId) as HTMLStyleElement

    if (!styleElement) {
      styleElement = document.createElement("style")
      styleElement.id = styleId
      document.head.appendChild(styleElement)
    }

    const cssRules: string[] = []
    styleElement.textContent = cssRules.join("\n")

    return () => {
      const element = document.getElementById(styleId)
      if (element) {
        element.remove()
      }
    }
  }, [chartColors, chartId, type, categories.length])

  if (type === "donut") {
    if (!category || !value) {
      return (
        <div className={cn("w-full h-full min-h-[200px] flex items-center justify-center", className)}>
          <div className="text-(--dashboard-text-secondary) text-sm">
            No category or value configured
          </div>
        </div>
      )
    }
  } else {
    if (!categories || categories.length === 0) {
      return (
        <div className={cn("w-full h-full min-h-[200px] flex items-center justify-center", className)}>
          <div className="text-(--dashboard-text-secondary) text-sm">
            No categories configured
          </div>
        </div>
      )
    }
  }

  const chartColorsForTremor = React.useMemo(() => {
    if (!colors || colors.length === 0) {
      return getTremorColorNames(Array.from(DEFAULT_HEX_COLORS.slice(0, categories.length)))
    }
    
    return getTremorColorNames(colors)
  }, [colors, categories.length])

  const commonProps = {
    data,
    index,
    categories: type === "donut" ? [] : categories,
    colors: chartColorsForTremor,
    showLegend: type === "donut" ? false : showLegend,
    showGridLines: type === "donut" ? false : showGridLines,
    valueFormatter,
    yAxisWidth: 60,
    className: "h-full",
  }

  const containerClassName = cn("w-full h-full", className, chartId)
  const containerStyle = height ? { height: `${height}px` } : undefined

  switch (type) {
    case "bar":
      return (
        <div className={containerClassName} style={containerStyle}>
          <BarChart {...commonProps} />
        </div>
      )
    
    case "line":
      console.log(data, '### data')
      return (
        <div className={containerClassName} style={containerStyle}>
           <LineChart 
           connectNulls={true}
           curveType="linear"
              {...commonProps}
            />
        </div>
      )
    
    case "area":
      return (
        <div className={containerClassName} style={containerStyle}>
          <AreaChart {...commonProps} />
        </div>
      )
    
    case "donut":
      return (
        <div className={containerClassName} style={containerStyle}>
          <DonutChart
            data={data}
            category={category!}
            index={value!}
            colors={chartColorsForTremor}
            valueFormatter={valueFormatter}
            className="h-full w-full"
          />
        </div>
      )
    
    default:
      return (
        <div className={cn("w-full h-full min-h-[200px] flex items-center justify-center", className)}>
          <div className="text-(--dashboard-text-secondary) text-sm">
            Tipo de gráfico desconhecido
          </div>
        </div>
      )
  }
}

