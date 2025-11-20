"use client"

import * as React from "react"
import { DashboardCard } from "../card"
import { Button } from "@/components/ui/button"
import { Link, Plus } from "lucide-react"

const cardData = [
  {
    name: "Hana Putri - Visa Platinum",
    number: "8462 **** **** ****",
    status: "Active",
    dailyLimit: "$5,000",
    expDate: "12 Dec 2026",
    cardColor: "bg-gradient-to-br from-blue-600 to-blue-800",
  },
]

export function MyCardListWidget() {
  return (
    <DashboardCard
      title="My Card List"
      headerActions={
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="border-[#E2E5E8] text-[#25313F] hover:bg-[#F5F7F8] text-xs"
          >
            Manage Card
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-[#E2E5E8] text-[#25313F] hover:bg-[#F5F7F8] text-xs"
          >
            <Plus className="w-3 h-3 mr-1" />
            Add Card
          </Button>
          <a href="#" className="text-sm text-[#00C8DC] hover:underline flex items-center gap-1">
            View Detail
            <Link className="w-3 h-3" />
          </a>
        </div>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#E2E5E8]">
              <th className="text-left py-3 px-2 text-xs font-semibold text-[#415A77] uppercase tracking-wider">
                CARD
              </th>
              <th className="text-left py-3 px-2 text-xs font-semibold text-[#415A77] uppercase tracking-wider">
                STATUS
              </th>
              <th className="text-left py-3 px-2 text-xs font-semibold text-[#415A77] uppercase tracking-wider">
                DAILY LIMIT
              </th>
              <th className="text-left py-3 px-2 text-xs font-semibold text-[#415A77] uppercase tracking-wider">
                EXP DATE
              </th>
            </tr>
          </thead>
          <tbody>
            {cardData.map((card, index) => (
              <tr
                key={index}
                className="border-b border-[#F5F7F8] hover:bg-[#F5F7F8] transition-colors"
              >
                <td className="py-3 px-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-8 rounded ${card.cardColor} shadow-sm`} />
                    <div>
                      <div className="text-sm font-medium text-[#25313F]">
                        {card.name}
                      </div>
                      <div className="text-xs text-[#415A77]">{card.number}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {card.status}
                  </span>
                </td>
                <td className="py-3 px-2 text-sm text-[#25313F] font-medium">
                  {card.dailyLimit}
                </td>
                <td className="py-3 px-2 text-sm text-[#25313F]">
                  {card.expDate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardCard>
  )
}

