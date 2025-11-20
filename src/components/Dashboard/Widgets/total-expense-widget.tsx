"use client"

import * as React from "react"
import { MetricCard } from "../metric-card"
import { RechartsLineChartComponent } from "../Charts/recharts-line-chart"

const expenseData = [
  { name: "W1", value: 8000 },
  { name: "W2", value: 8500 },
  { name: "W3", value: 9000 },
  { name: "W4", value: 9230 },
]

export function TotalExpenseWidget() {
  return (
    <MetricCard
      title="Total Expense"
      value="$9,230"
      change={{ value: "+2% vs last month", isPositive: true }}
    >
      <RechartsLineChartComponent
        data={expenseData}
        height={80}
        color="#245E60"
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

