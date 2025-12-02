"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { RadarMultipleDataPoint } from "../../types/chart-types"
import type { ChartFormatterResult } from "../../types/chart-types"

interface RadarMultipleChartProps {
  data: ChartFormatterResult<RadarMultipleDataPoint[]>
  title?: string
  description?: string
}

export function RadarMultipleChart({
  data,
  title = "Radar Chart - Multiple",
  description = "Showing total visitors for the last 6 months",
}: RadarMultipleChartProps) {
  const chartConfig: ChartConfig = {
    desktop: {
      label: data.config.desktop?.label || "Desktop",
      color: data.config.desktop?.color || "var(--chart-1)",
    },
    mobile: {
      label: data.config.mobile?.label || "Mobile",
      color: data.config.mobile?.color || "var(--chart-2)",
    },
  }

  const percentage = React.useMemo(() => {
    const totalDesktop = data.data.reduce((acc, curr) => acc + curr.desktop, 0)
    const totalMobile = data.data.reduce((acc, curr) => acc + curr.mobile, 0)
    const total = totalDesktop + totalMobile
    if (total === 0) return 0
    const lastDesktop = data.data[data.data.length - 1]?.desktop || 0
    const lastMobile = data.data[data.data.length - 1]?.mobile || 0
    const previous = total - lastDesktop - lastMobile
    if (previous === 0) return 0
    return ((total - previous) / previous) * 100
  }, [data.data])

  return (
    <Card>
      <CardHeader className="items-center pb-4">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadarChart data={data.data}>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <PolarAngleAxis dataKey="month" />
            <PolarGrid />
            <Radar
              dataKey="desktop"
              fill="var(--color-desktop)"
              fillOpacity={0.6}
            />
            <Radar dataKey="mobile" fill="var(--color-mobile)" />
          </RadarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          Trending up by {percentage.toFixed(1)}% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground flex items-center gap-2 leading-none">
          {data.data[0]?.month} - {data.data[data.data.length - 1]?.month} 2024
        </div>
      </CardFooter>
    </Card>
  )
}

