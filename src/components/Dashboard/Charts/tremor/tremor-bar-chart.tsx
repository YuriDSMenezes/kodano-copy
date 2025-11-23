"use client"

import { BarChart as TremorBarChart } from "@tremor/react"
import { cn } from "@/lib/utils"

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
    <div className={cn("w-full h-full", className)} style={height ? { height: `${height}px` } : undefined}>
      <TremorBarChart
        data={data}
        index={index}
        categories={categories}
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

