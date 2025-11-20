"use client"

import * as React from "react"
import { LineChart as TremorLineChart } from "@tremor/react"
import { cn } from "@/lib/utils"

type TremorLineChartProps = {
  data: Array<Record<string, any>>
  index: string // Campo usado como índice (eixo X)
  categories: string[] // Campos numéricos para as linhas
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
  // Garantir altura mínima quando não especificada
  const chartHeight = height || 300
  
  return (
    <div className={cn("w-full h-full min-h-[300px]", className)} style={{ height: `${chartHeight}px` }}>
      <TremorLineChart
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

