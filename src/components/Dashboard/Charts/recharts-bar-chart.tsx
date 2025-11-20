"use client"

import * as React from "react"
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"
import { cn } from "@/lib/utils"
import { useCSSVariable } from "@/hooks/use-css-variable"

type BarData = {
  name: string
  value: number
  color?: string
}

type RechartsBarChartProps = {
  data: BarData[]
  height?: number
  showGrid?: boolean
  barColor?: string
  className?: string
}

export function RechartsBarChartComponent({
  data,
  height = 300,
  showGrid = true,
  barColor,
  className,
}: RechartsBarChartProps) {
  const defaultBarColor = useCSSVariable("--dashboard-primary", "#00C8DC")
  const borderColor = useCSSVariable("--dashboard-border", "#E2E5E8")
  const textPrimary = useCSSVariable("--dashboard-text-primary", "#25313F")
  const textSecondary = useCSSVariable("--dashboard-text-secondary", "#415A77")
  const bgLight = useCSSVariable("--dashboard-bg-light", "#F5F7F8")
  const cardBg = useCSSVariable("--card", "#ffffff")

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          className="rounded-lg p-3 shadow-lg"
          style={{
            backgroundColor: cardBg,
            border: `1px solid ${borderColor}`,
          }}
        >
          <p
            className="text-sm font-semibold mb-1"
            style={{ color: textPrimary }}
          >
            {payload[0].payload.name}
          </p>
          <p className="text-sm" style={{ color: textSecondary }}>
            Top Balance: ${payload[0].value.toFixed(2)}
          </p>
        </div>
      )
    }
    return null
  }

  const finalBarColor = barColor || defaultBarColor

  return (
    <div className={cn("w-full", className)} style={{ height: `${height}px` }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart
          data={data}
          margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
        >
          {showGrid && (
            <CartesianGrid strokeDasharray="3 3" stroke={bgLight} />
          )}
          <XAxis
            dataKey="name"
            tick={{ fill: textSecondary, fontSize: 12 }}
            axisLine={{ stroke: borderColor }}
          />
          <YAxis
            tick={{ fill: textSecondary, fontSize: 12 }}
            axisLine={{ stroke: borderColor }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.color || finalBarColor}
              />
            ))}
          </Bar>
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  )
}

