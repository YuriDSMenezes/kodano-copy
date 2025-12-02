"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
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
import type { AreaGradientDataPoint } from "../../types/chart-types"
import type { ChartFormatterResult } from "../../types/chart-types"

interface AreaGradientChartProps {
  data: ChartFormatterResult<AreaGradientDataPoint[]>
  title?: string
  description?: string
}

export function AreaGradientChart({
  data,
  title = "Area Chart - Gradient",
  description = "Showing total visitors for the last 6 months",
}: AreaGradientChartProps) {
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

  const totalDesktop = React.useMemo(
    () => data.data.reduce((acc, curr) => acc + curr.desktop, 0),
    [data.data]
  )
  const totalMobile = React.useMemo(
    () => data.data.reduce((acc, curr) => acc + curr.mobile, 0),
    [data.data]
  )

  const percentage = React.useMemo(() => {
    const previous = totalDesktop + totalMobile - (data.data[data.data.length - 1]?.desktop || 0) - (data.data[data.data.length - 1]?.mobile || 0)
    const current = totalDesktop + totalMobile
    if (previous === 0) return 0
    return ((current - previous) / previous) * 100
  }, [data.data, totalDesktop, totalMobile])

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={data.data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-desktop)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-desktop)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="mobile"
              type="natural"
              fill="url(#fillMobile)"
              fillOpacity={0.4}
              stroke="var(--color-mobile)"
              stackId="a"
            />
            <Area
              dataKey="desktop"
              type="natural"
              fill="url(#fillDesktop)"
              fillOpacity={0.4}
              stroke="var(--color-desktop)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              Trending up by {percentage.toFixed(1)}% this month <TrendingUp className="h-4 w-4" />
            </div>
            <div className="text-muted-foreground flex items-center gap-2 leading-none">
              {data.data[0]?.month} - {data.data[data.data.length - 1]?.month} 2024
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}

