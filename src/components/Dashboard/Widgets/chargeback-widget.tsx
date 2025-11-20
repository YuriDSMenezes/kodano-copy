import { MetricCard } from "../metric-card"
import { TremorBarChartComponent } from "../Charts/tremor/tremor-bar-chart"
import type { DashboardMetrics } from "@/mock/dashboard"

type ChargebackWidgetProps = {
  data: DashboardMetrics["chargeback"]
  chartData: Array<{ name: string; value: number }>
}

export function ChargebackWidget({
  data,
  chartData,
}: ChargebackWidgetProps) {
  const tremorData = chartData.map((item) => ({
    name: item.name,
    value: item.value,
  }))

  return (
    <MetricCard
      title="Chargeback"
      value={`${data.rate}%`}
      change={{
        value: `${data.isPositive ? "+" : ""}${data.change}%`,
        isPositive: data.isPositive,
      }}
    >
      <div className="space-y-2">
        <div className="text-sm text-[var(--dashboard-text-secondary)]">
          Total: R$ {data.total.toLocaleString()}
        </div>
        <TremorBarChartComponent
          data={tremorData}
          index="name"
          categories={["value"]}
          showLegend={false}
          showGridLines={false}
          height={120}
          colors={["var(--dashboard-primary)"]}
        />
      </div>
    </MetricCard>
  )
}

