"use client"

import { DashboardCard } from "../card"
import { RechartsBarChartComponent } from "../Charts/recharts-bar-chart"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Link } from "lucide-react"

const financialData = [
  { name: "Jan", value: 54, color: "#00C8DC" },
  { name: "Feb", value: 47, color: "#00C8DC" },
  { name: "March", value: 50, color: "#00C8DC" },
  { name: "Apr", value: 56, color: "#245E60" },
  { name: "May", value: 56, color: "#00C8DC" },
  { name: "June", value: 50, color: "#00C8DC" },
  { name: "Jul", value: 53, color: "#00C8DC" },
  { name: "Aug", value: 48, color: "#00C8DC" },
]

export function FinancialOverviewWidget() {
  return (
    <DashboardCard
      title="Financial Overview"
      headerActions={
        <a href="#" className="text-sm text-[#00C8DC] hover:underline flex items-center gap-1">
          View Detail
          <Link className="w-3 h-3" />
        </a>
      }
      className="col-span-2"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-[#415A77] mb-2">Total Balance ($)</p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#25313F]">$30,000</span>
              <span className="text-sm text-green-600 font-medium">+5% this month</span>
            </div>
          </div>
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
        </div>
        <RechartsBarChartComponent data={financialData} height={250} />
      </div>
    </DashboardCard>
  )
}

