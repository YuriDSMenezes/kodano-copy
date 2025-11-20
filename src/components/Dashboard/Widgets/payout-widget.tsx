import { DashboardCard } from "../card"
import { TremorDonutChartComponent } from "../Charts/tremor/tremor-donut-chart"
import { Link } from "lucide-react"
import type { DashboardMetrics, Payout } from "@/mock/dashboard"

type PayoutWidgetProps = {
  metrics: DashboardMetrics["payout"]
  recentPayouts: Payout[]
}

export function PayoutWidget({ metrics, recentPayouts }: PayoutWidgetProps) {
  const donutData = [
    {
      name: "Completados",
      value: metrics.completed,
      color: "var(--dashboard-success)",
    },
    {
      name: "Pendentes",
      value: metrics.pending,
      color: "var(--dashboard-warning)",
    },
  ]

  return (
    <DashboardCard
      title="Payout"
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
      <div className="space-y-6">
        <div>
          <div className="text-3xl font-bold text-[var(--dashboard-text-primary)] mb-1">
            R$ {metrics.total.toLocaleString()}
          </div>
          <div
            className={`text-sm font-medium ${
              metrics.isPositive
                ? "text-[var(--dashboard-success)]"
                : "text-[var(--dashboard-error)]"
            }`}
          >
            {metrics.isPositive ? "+" : ""}
            {metrics.change}% vs período anterior
          </div>
        </div>
        <TremorDonutChartComponent
          data={donutData}
          category="name"
          value="value"
          height={200}
          colors={donutData.map((d) => d.color)}
          showLabel={true}
          valueFormatter={(value) => `R$ ${value.toLocaleString()}`}
        />
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[var(--dashboard-text-secondary)] uppercase mb-2">
            Recentes
          </div>
          {recentPayouts.slice(0, 3).map((payout) => (
            <div
              key={payout.id}
              className="flex items-center justify-between p-2 rounded border"
              style={{
                borderColor: "var(--dashboard-border)",
                backgroundColor: "var(--dashboard-bg-light)",
              }}
            >
              <div>
                <div className="text-sm font-medium text-[var(--dashboard-text-primary)]">
                  {payout.merchant}
                </div>
                <div className="text-xs text-[var(--dashboard-text-secondary)]">
                  {new Date(payout.date).toLocaleDateString("pt-BR")}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-[var(--dashboard-text-primary)]">
                  R$ {payout.amount.toLocaleString()}
                </div>
                <span
                  className={`text-xs ${
                    payout.status === "completed"
                      ? "text-[var(--dashboard-success)]"
                      : payout.status === "pending"
                        ? "text-[var(--dashboard-warning)]"
                        : "text-[var(--dashboard-error)]"
                  }`}
                >
                  {payout.status === "completed"
                    ? "Completo"
                    : payout.status === "pending"
                      ? "Pendente"
                      : "Falhou"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  )
}

