"use client"

import * as React from "react"
import { MetricCard } from "../metric-card"
import { DotChart } from "../Charts/dot-chart"

const dailyCustomers = [38, 42, 45, 52, 48, 41, 44]

export function CustomersWidget() {
  return (
    <MetricCard
      title="Customers"
      value="1,284"
      change={{ value: "+320", isPositive: true }}
    >
      <div className="space-y-2">
        <DotChart
          data={dailyCustomers}
          height={60}
          color="#245E60"
          peakLabel="Highest: Thu"
        />
        <p className="text-xs text-[#415A77]">vs last period</p>
      </div>
    </MetricCard>
  )
}

