"use client"

import * as React from "react"
import { MetricCard } from "../metric-card"
import { BreakdownBars } from "../Charts/breakdown-bars"

const breakdownData = [
  { label: "Online Payments", value: 26800, color: "#00C8DC" },
  { label: "Subscriptions", value: 10400, color: "#245E60" },
  { label: "In-Store Sales", value: 4340, color: "#415A77" },
]

export function GrossVolumeWidget() {
  return (
    <MetricCard
      title="Gross Volume"
      value="$41,540"
      change={{ value: "15%", isPositive: true }}
    >
      <BreakdownBars items={breakdownData} total={41540} />
    </MetricCard>
  )
}

