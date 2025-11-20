"use client"

import * as React from "react"
import { MetricCard } from "../metric-card"
import { DotChart } from "../Charts/dot-chart"

const dailyTransactions = [45, 52, 68, 55, 62, 48, 51]

export function TransactionsWidget() {
  return (
    <MetricCard
      title="Transactions"
      value="106k"
      change={{ value: "+34,002", isPositive: true }}
    >
      <div className="space-y-2">
        <DotChart
          data={dailyTransactions}
          height={60}
          color="#00C8DC"
          peakLabel="Peak: Wed"
        />
        <p className="text-xs text-[#415A77]">vs last period</p>
      </div>
    </MetricCard>
  )
}

