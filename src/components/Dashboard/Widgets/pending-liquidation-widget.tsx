import { DashboardCard } from "../card"
import { Link } from "lucide-react"
import type { PendingLiquidation } from "@/mock/dashboard"

type PendingLiquidationWidgetProps = {
  data: {
    total: number
    count: number
    change: number
    isPositive: boolean
  }
  transactions: PendingLiquidation[]
}

export function PendingLiquidationWidget({
  data,
  transactions,
}: PendingLiquidationWidgetProps) {
  return (
    <DashboardCard
      title="Transações a Liquidar"
      headerActions={
        <a
          href="#"
          className="text-sm text-[var(--dashboard-primary)] hover:underline flex items-center gap-1"
        >
          View Detail
          <Link className="w-3 h-3" />
        </a>
      }
    >
      <div className="space-y-4">
        <div>
          <div className="text-3xl font-bold text-[var(--dashboard-text-primary)] mb-1">
            R$ {data.total.toLocaleString()}
          </div>
          <div className="text-sm text-[var(--dashboard-text-secondary)]">
            {data.count} transações pendentes
          </div>
          <div
            className={`text-sm font-medium mt-2 ${
              data.isPositive
                ? "text-[var(--dashboard-success)]"
                : "text-[var(--dashboard-warning)]"
            }`}
          >
            {data.isPositive ? "+" : ""}
            {data.change}% vs período anterior
          </div>
        </div>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {transactions.slice(0, 5).map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-3 rounded-lg border"
              style={{
                borderColor: "var(--dashboard-border)",
                backgroundColor: "var(--dashboard-bg-light)",
              }}
            >
              <div>
                <div className="text-sm font-medium text-[var(--dashboard-text-primary)]">
                  {transaction.merchant}
                </div>
                <div className="text-xs text-[var(--dashboard-text-secondary)]">
                  {new Date(transaction.scheduledDate).toLocaleDateString("pt-BR")}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-[var(--dashboard-text-primary)]">
                  R$ {transaction.amount.toLocaleString()}
                </div>
                <div className="text-xs text-[var(--dashboard-text-secondary)]">
                  {transaction.transactionCount} transações
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  )
}

