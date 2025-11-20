"use client"

import * as React from "react"
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import { cn } from "@/lib/utils"
import { useCSSVariable } from "@/hooks/use-css-variable"

type LineDataPoint = {
  name: string
  value: number
}

type RechartsLineChartProps = {
  data: LineDataPoint[]
  height?: number
  color?: string
  strokeWidth?: number
  className?: string
}

export function RechartsLineChartComponent({
  data,
  height = 80,
  color,
  strokeWidth = 2,
  className,
}: RechartsLineChartProps) {
  const defaultColor = useCSSVariable("--dashboard-primary", "#00C8DC")
  const borderColor = useCSSVariable("--dashboard-border", "#E2E5E8")
  const textPrimary = useCSSVariable("--dashboard-text-primary", "#25313F")
  const cardBg = useCSSVariable("--card", "#ffffff")

  const finalColor = color || defaultColor

  return (
    <div className={cn("w-full", className)} style={{ height: `${height}px` }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <XAxis dataKey="name" hide />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              backgroundColor: cardBg,
              border: `1px solid ${borderColor}`,
              borderRadius: "8px",
              padding: "8px",
            }}
            labelStyle={{ color: textPrimary, fontSize: "12px" }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={finalColor}
            strokeWidth={strokeWidth}
            dot={false}
            activeDot={{ r: 4, fill: finalColor }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  )
}

