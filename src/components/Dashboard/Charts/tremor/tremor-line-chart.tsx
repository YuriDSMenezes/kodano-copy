"use client"

import * as React from "react"
import { LineChart as TremorLineChart } from "@tremor/react"
import { cn } from "@/lib/utils"

type TremorLineChartProps = {
  data: Array<Record<string, any>>
  index: string 
  categories: string[] 
  colors?: string[]
  showLegend?: boolean
  showGridLines?: boolean
  valueFormatter?: (value: number) => string
  className?: string
  height?: number
}

export function TremorLineChartComponent({
  data,
  index,
  categories,
  colors,
  showLegend = true,
  showGridLines = true,
  valueFormatter,
  className,
  height,
}: TremorLineChartProps) {
  const chartHeight = height || 300

  const safeCategories = categories || []
  const safeColors = colors || []
  
  if (safeCategories.length === 0) {
    return (
      <div className={cn("w-full h-full min-h-[300px] flex items-center justify-center", className)}>
        <div className="text-[var(--dashboard-text-secondary)] text-sm">
          Nenhuma categoria configurada
        </div>
      </div>
    )
  }
  
  return (
    <div className={cn("w-full h-full min-h-[300px]", className)} style={{ height: `${chartHeight}px` }}>
      <TremorLineChart
        data={data}
        index={index}
        categories={safeCategories}
        colors={colors}
        showLegend={showLegend}
        showGridLines={showGridLines}
        valueFormatter={valueFormatter}
        yAxisWidth={60}
        className="h-full"
      />
    </div>
  )
}

