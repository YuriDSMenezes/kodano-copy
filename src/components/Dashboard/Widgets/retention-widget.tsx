"use client"

import * as React from "react"
import { DashboardCard } from "../card"
import { LineChart } from "../Charts/line-chart"

const retentionData = [
  { month: "Jan", value: 35 },
  { month: "Feb", value: 38 },
  { month: "Mar", value: 40 },
  { month: "Apr", value: 39 },
  { month: "May", value: 41 },
  { month: "Jun", value: 42 },
]

export function RetentionWidget() {
  return (
    <DashboardCard title="Retention">
      <LineChart
        data={retentionData}
        height={150}
        color="#00C8DC"
        highlightValue={42}
      />
    </DashboardCard>
  )
}

