import { DashboardCard } from "../card"
import { Link } from "lucide-react"

const reportData = [
  { category: "Income", amount: 30000, change: 5, isPositive: true },
  { category: "Expenses", amount: 18500, change: -2, isPositive: false },
  { category: "Net Profit", amount: 11500, change: 8, isPositive: true },
  { category: "Investment", amount: 5000, change: -4, isPositive: false },
]

export function FinancialReportWidget() {
  return (
    <DashboardCard
      title="Financial Report"
      headerActions={
        <a href="#" className="text-sm text-[#00C8DC] hover:underline flex items-center gap-1">
          View Detail
          <Link className="w-3 h-3" />
        </a>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#E2E5E8]">
              <th className="text-left py-3 px-2 text-xs font-semibold text-[#415A77] uppercase tracking-wider">
                CATEGORY
              </th>
              <th className="text-right py-3 px-2 text-xs font-semibold text-[#415A77] uppercase tracking-wider">
                AMOUNT ($)
              </th>
              <th className="text-right py-3 px-2 text-xs font-semibold text-[#415A77] uppercase tracking-wider">
                NOTE
              </th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((item, index) => (
              <tr
                key={index}
                className="border-b border-[#F5F7F8] hover:bg-[#F5F7F8] transition-colors"
              >
                <td className="py-3 px-2 text-sm font-medium text-[#25313F]">
                  {item.category}
                </td>
                <td className="py-3 px-2 text-sm text-right font-semibold text-[#25313F]">
                  ${item.amount.toLocaleString()}
                </td>
                <td className="py-3 px-2 text-sm text-right">
                  <span
                    className={`font-medium ${
                      item.isPositive ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {item.isPositive ? "+" : ""}
                    {item.change}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardCard>
  )
}

