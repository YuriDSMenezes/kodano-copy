"use client"

import * as React from "react"
import { BarChart as TremorBarChart } from "@tremor/react"
import { cn } from "@/lib/utils"

type TremorBarChartProps = {
  data: Array<Record<string, any>>
  index: string // Campo usado como índice (eixo X)
  categories: string[] // Campos numéricos para as barras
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
  const chartHeight = height || 300

  console.log({
    data ,index ,categories, colors, showLegend, showGridLines
  }, '###')
  
  return (
    <div className={cn("w-full h-full min-h-[300px]", className)} style={{ height: `${chartHeight}px` }}>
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

