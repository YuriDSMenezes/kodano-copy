"use client"

import * as React from "react"
import { DashboardCard } from "../card"
import { RechartsDonutChartComponent } from "../Charts/recharts-donut-chart"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Link } from "lucide-react"

const transactionData = [
  { name: "Transfer", value: 18000, color: "#00C8DC" },
  { name: "Online Payment", value: 8000, color: "#245E60" },
  { name: "Subscription", value: 4000, color: "#E2E5E8" },
]

export function TransactionHistoryWidget() {
  const totalSpent = transactionData.reduce((sum, item) => sum + item.value, 0)

  return (
    <DashboardCard
      title="Transaction History"
      headerActions={
        <div className="flex items-center gap-3">
          <Select defaultValue="monthly">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
          <a href="#" className="text-sm text-[#00C8DC] hover:underline flex items-center gap-1">
            View Detail
            <Link className="w-3 h-3" />
          </a>
        </div>
      }
    >
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#415A77] mb-1">Spent</p>
          <p className="text-2xl font-bold text-[#25313F]">
            ${(totalSpent / 1000).toFixed(0)},000
          </p>
        </div>
        <RechartsDonutChartComponent
          data={transactionData}
          height={250}
          innerRadius={70}
          outerRadius={100}
          centerValue={`$${(totalSpent / 1000).toFixed(0)},000`}
          centerLabel="Total Spent"
        />
        <div className="flex flex-wrap gap-4 justify-center">
          {transactionData.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-[#415A77]">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  )
}

