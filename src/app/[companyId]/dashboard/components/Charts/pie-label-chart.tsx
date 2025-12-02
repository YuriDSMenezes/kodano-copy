"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { Pie, PieChart } from "recharts"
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
import type { PieLabelDataPoint } from "../../types/chart-types"
import type { ChartFormatterResult } from "../../types/chart-types"

interface PieLabelChartProps {
  data: ChartFormatterResult<PieLabelDataPoint[]>
  title?: string
  description?: string
}

export function PieLabelChart({
  data,
  title = "Pie Chart - Label",
  description = "January - June 2024",
}: PieLabelChartProps) {
  const chartConfig: ChartConfig = {
    visitors: {
      label: "Visitors",
    },
    ...Object.fromEntries(
      data.data.map((item, index) => [
        item.browser,
        {
          label: item.browser,
          color: item.fill,
        },
      ])
    ),
  }

  const percentage = React.useMemo(() => {
    const total = data.data.reduce((acc, curr) => acc + curr.visitors, 0)
    if (total === 0) return 0
    const last = data.data[data.data.length - 1]?.visitors || 0
    const previous = total - last
    if (previous === 0) return 0
    return ((last - previous) / previous) * 100
  }, [data.data])

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="[&_.recharts-pie-label-text]:fill-foreground mx-auto aspect-square max-h-[250px] pb-0"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie data={data.data} dataKey="visitors" label nameKey="browser" />
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          Trending up by {percentage.toFixed(1)}% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Showing total visitors for the last 6 months
        </div>
      </CardFooter>
    </Card>
  )
}

