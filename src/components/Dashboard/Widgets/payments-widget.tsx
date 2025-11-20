"use client"

import * as React from "react"
import { DashboardCard } from "../card"
import { BarChart } from "../Charts/bar-chart"
import { Input } from "@/components/ui/input"

const paymentsData = [
  { label: "Initiated Payments", value: 65200 },
  { label: "Authorized Payments", value: 54800 },
  { label: "Successful Payments", value: 48600 },
  { label: "Payouts to Merchants", value: 38300 },
  { label: "Completed Transactions", value: 32900 },
]

export function PaymentsWidget() {
  return (
    <DashboardCard title="Payments">
      <div className="space-y-4">
        <BarChart data={paymentsData} height={180} />
        <div className="pt-4 border-t border-[#E2E5E8]">
          <Input
            placeholder="What would you like to explore next?"
            defaultValue="I want to know what caused the drop-off from authorized to /successful payments"
            className="w-full border-[#E2E5E8] focus:border-[#00C8DC] focus:ring-[#00C8DC]/40"
          />
        </div>
      </div>
    </DashboardCard>
  )
}

