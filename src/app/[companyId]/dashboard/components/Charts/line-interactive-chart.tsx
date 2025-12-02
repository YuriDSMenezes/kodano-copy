"use client"

import * as React from "react"
import { CartesianGrid, Line, LineChart, XAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { LineInteractiveDataPoint } from "../../types/chart-types"
import type { ChartFormatterResult } from "../../types/chart-types"

interface LineInteractiveChartProps {
  data: ChartFormatterResult<LineInteractiveDataPoint[]>
  title?: string
  description?: string
}

export function LineInteractiveChart({
  data,
  title = "Line Chart - Interactive",
  description = "Showing total visitors for the last 3 months",
}: LineInteractiveChartProps) {
  const [activeChart, setActiveChart] = React.useState<"desktop" | "mobile">("desktop")

  const chartConfig: ChartConfig = {
    views: {
      label: "Page Views",
    },
    desktop: {
      label: data.config.desktop?.label || "Desktop",
      color: data.config.desktop?.color || "var(--chart-1)",
    },
    mobile: {
      label: data.config.mobile?.label || "Mobile",
      color: data.config.mobile?.color || "var(--chart-2)",
    },
  }

  const total = React.useMemo(
    () => ({
      desktop: data.data.reduce((acc, curr) => acc + curr.desktop, 0),
      mobile: data.data.reduce((acc, curr) => acc + curr.mobile, 0),
    }),
    [data.data]
  )

  return (
    <Card className="py-4 sm:py-0">
      <CardHeader className="flex flex-col items-stretch border-b !p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pb-3 sm:pb-0">
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        <div className="flex">
          {(["desktop", "mobile"] as const).map((key) => (
            <button
              key={key}
              data-active={activeChart === key}
              className="data-[active=true]:bg-muted/50 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-8 sm:py-6"
              onClick={() => setActiveChart(key)}
            >
              <span className="text-muted-foreground text-xs">
                {chartConfig[key].label}
              </span>
              <span className="text-lg leading-none font-bold sm:text-3xl">
                {total[key].toLocaleString()}
              </span>
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <LineChart
            accessibilityLayer
            data={data.data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="views"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  }}
                />
              }
            />
            <Line
              dataKey={activeChart}
              type="monotone"
              stroke={`var(--color-${activeChart})`}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

