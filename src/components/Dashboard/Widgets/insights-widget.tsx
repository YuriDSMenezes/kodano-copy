import { DashboardCard } from "../card"
import { Lightbulb, TrendingUp, AlertTriangle, Info } from "lucide-react"
import type { Insight } from "@/mock/dashboard"

type InsightsWidgetProps = {
  insights: Insight[]
}

const iconMap = {
  success: TrendingUp,
  warning: AlertTriangle,
  info: Info,
}

export function InsightsWidget({ insights }: InsightsWidgetProps) {
  return (
    <DashboardCard
      title="Insights"
      icon={<Lightbulb className="w-4 h-4" />}
      className="relative overflow-hidden"
    >
      <div className="space-y-4">
        {insights.map((insight) => {
          const Icon = iconMap[insight.type]
          const colorMap = {
            success: "var(--dashboard-success)",
            warning: "var(--dashboard-warning)",
            info: "var(--dashboard-primary)",
          }

          return (
            <div
              key={insight.id}
              className="p-4 rounded-lg border"
              style={{
                borderColor: "var(--dashboard-border)",
                backgroundColor: "var(--dashboard-bg-light)",
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${colorMap[insight.type]}20` }}
                >
                  <Icon
                    className="w-4 h-4"
                    style={{ color: colorMap[insight.type] }}
                  />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-[var(--dashboard-text-primary)] mb-1">
                    {insight.title}
                  </h4>
                  <p className="text-sm text-[var(--dashboard-text-secondary)] mb-2">
                    {insight.description}
                  </p>
                  {insight.impact && (
                    <p
                      className="text-xs font-medium"
                      style={{ color: colorMap[insight.type] }}
                    >
                      {insight.impact}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </DashboardCard>
  )
}
