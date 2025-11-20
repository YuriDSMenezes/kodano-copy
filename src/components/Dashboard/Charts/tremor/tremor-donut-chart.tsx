"use client"

import { DonutChart as TremorDonutChart } from "@tremor/react"
import { cn } from "@/lib/utils"

type TremorDonutChartProps = {
  data: Array<Record<string, any>>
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
  const chartHeight = height || 300
  
  return (
    <div className={cn("w-full h-full flex items-center justify-center min-h-[300px]", className)} style={{ height: `${chartHeight}px` }}>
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

