"use client"

import * as React from "react"
import { MetricCard } from "../metric-card"
import { RechartsLineChartComponent } from "../Charts/recharts-line-chart"

const incomeData = [
  { name: "W1", value: 10000 },
  { name: "W2", value: 11000 },
  { name: "W3", value: 12000 },
  { name: "W4", value: 12500 },
]

export function TotalIncomeWidget() {
  return (
    <MetricCard
      title="Total Income"
      value="$12,500"
      change={{ value: "+5% vs last month", isPositive: true }}
    >
      <RechartsLineChartComponent
        data={incomeData}
        height={80}
        color="#00C8DC"
      />
      <a
        href="#"
        className="text-xs text-[#00C8DC] hover:underline inline-block mt-2"
      >
        View Report
      </a>
    </MetricCard>
  )
}

