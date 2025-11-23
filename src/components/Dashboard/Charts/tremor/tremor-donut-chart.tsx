"use client"

import { DonutChart as TremorDonutChart } from "@tremor/react"
import { cn } from "@/lib/utils"

type TremorDonutChartProps = {
  data: Array<Record<string, unknown>>
  category: string
  value: string
  colors?: string[]
  valueFormatter?: (value: number) => string
  className?: string
  height?: number
}

export function TremorDonutChartComponent({
  data,
  category,
  value,
  colors,
  valueFormatter,
  className,
  height,
}: TremorDonutChartProps) {
  if (!category || !value) {
    return (
      <div className={cn("w-full h-full min-h-[200px] flex items-center justify-center", className)}>
        <div className="text-(--dashboard-text-secondary) text-sm">
          No category or value configured
        </div>
      </div>
    )
  }
  
  return (
    <div className={cn("w-full h-full", className)} style={height ? { height: `${height}px` } : undefined}>
      <TremorDonutChart
        data={data}
        category={category}
        index={value}
        colors={colors}
        valueFormatter={valueFormatter}
        className="h-full w-full"
      />
    </div>
  )
}

