import { MetricCard } from "../metric-card"
import { TremorLineChartComponent } from "../Charts/tremor/tremor-line-chart"
import type { DashboardMetrics } from "@/mock/dashboard"

type TotalTransactionsWidgetProps = {
  data: DashboardMetrics["totalTransactions"]
  chartData: Array<{ name: string; value: number }>
}

export function TotalTransactionsWidget({
  data,
  chartData,
}: TotalTransactionsWidgetProps) {
  const tremorData = chartData.map((item) => ({
    name: item.name,
    value: item.value,
  }))

  return (
    <MetricCard
      title="Transações Totais"
      value={data.value.toLocaleString()}
      change={{
        value: `${data.isPositive ? "+" : ""}${data.change}%`,
        isPositive: data.isPositive,
      }}
    >
      <TremorLineChartComponent
        data={tremorData}
        index="name"
        categories={["value"]}
        showLegend={false}
        showGridLines={false}
        colors={["var(--dashboard-primary)"]}
      />
    </MetricCard>
  )
}

