"use client"

import * as React from "react"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts"
import { cn } from "@/lib/utils"
import { useCSSVariable } from "@/hooks/use-css-variable"

type DonutData = {
  name: string
  value: number
  color: string
}

type RechartsDonutChartProps = {
  data: DonutData[]
  height?: number
  innerRadius?: number
  outerRadius?: number
  centerValue?: string
  centerLabel?: string
  className?: string
}

export function RechartsDonutChartComponent({
  data,
  height = 300,
  innerRadius = 60,
  outerRadius = 100,
  centerValue,
  centerLabel,
  className,
}: RechartsDonutChartProps) {
  const borderColor = useCSSVariable("--dashboard-border", "#E2E5E8")
  const textPrimary = useCSSVariable("--dashboard-text-primary", "#25313F")
  const textSecondary = useCSSVariable("--dashboard-text-secondary", "#415A77")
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
          <p className="text-sm font-semibold" style={{ color: textPrimary }}>
            {payload[0].name}: ${payload[0].value.toLocaleString()}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className={cn("w-full relative", className)} style={{ height: `${height}px` }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      {centerValue && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-2xl font-bold" style={{ color: textPrimary }}>
            {centerValue}
          </div>
          {centerLabel && (
            <div className="text-sm mt-1" style={{ color: textSecondary }}>
              {centerLabel}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

