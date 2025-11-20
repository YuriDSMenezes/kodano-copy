"use client"

import * as React from "react"
import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChartBuilderDrawer } from "./chart-builder-drawer"
import { DynamicChart } from "./dynamic-chart"
import { TotalTransactionsWidget } from "./Widgets/total-transactions-widget"
import { ChargebackWidget } from "./Widgets/chargeback-widget"
import { PendingLiquidationWidget } from "./Widgets/pending-liquidation-widget"
import { LiquidationCalendarWidget } from "./Widgets/liquidation-calendar-widget"
import { InsightsWidget } from "./Widgets/insights-widget"
import { PayoutWidget } from "./Widgets/payout-widget"
import { useDashboard } from "@/hooks/use-dashboard"
import { mockDashboardData } from "@/mock/dashboard"
import type { DashboardWidget, CustomChartConfig } from "@/types/dashboard"

const DEFAULT_WIDGETS: DashboardWidget[] = [
  {
    id: "total-transactions",
    type: "default",
    config: null,
    widgetComponent: "TotalTransactions",
  },
  {
    id: "chargeback",
    type: "default",
    config: null,
    widgetComponent: "Chargeback",
  },
  {
    id: "pending-liquidation",
    type: "default",
    config: null,
    widgetComponent: "PendingLiquidation",
  },
  {
    id: "liquidation-calendar",
    type: "default",
    config: null,
    widgetComponent: "LiquidationCalendar",
  },
  {
    id: "insights",
    type: "default",
    config: null,
    widgetComponent: "Insights",
  },
  {
    id: "payout",
    type: "default",
    config: null,
    widgetComponent: "Payout",
  },
]

export function DashboardContent() {
  const { widgets, isLoading, addWidget, removeWidget } = useDashboard()
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false)
  const [editingConfig, setEditingConfig] =
    React.useState<CustomChartConfig | null>(null)

  const allWidgets = React.useMemo(() => {
    return [...DEFAULT_WIDGETS, ...widgets]
  }, [widgets])

  const handleSaveChart = async (config: CustomChartConfig) => {
    try {
      if (editingConfig) {
        await addWidget(config)
      } else {
        await addWidget(config)
      }
      setEditingConfig(null)
    } catch (error) {
      console.error("Error saving chart:", error)
    }
  }

  const renderWidget = (widget: DashboardWidget) => {
    if (widget.type === "default") {
      switch (widget.widgetComponent) {
        case "TotalTransactions":
          return (
            <TotalTransactionsWidget
              data={mockDashboardData.metrics.totalTransactions}
              chartData={mockDashboardData.transactionChartData}
            />
          )
        case "Chargeback":
          return (
            <ChargebackWidget
              data={mockDashboardData.metrics.chargeback}
              chartData={mockDashboardData.chargebackChartData}
            />
          )
        case "PendingLiquidation":
          return (
            <PendingLiquidationWidget
              data={mockDashboardData.metrics.pendingLiquidation}
              transactions={mockDashboardData.pendingLiquidations}
            />
          )
        case "LiquidationCalendar":
          return (
            <LiquidationCalendarWidget
              schedule={mockDashboardData.liquidationSchedule}
            />
          )
        case "Insights":
          return <InsightsWidget insights={mockDashboardData.insights} />
        case "Payout":
          return (
            <PayoutWidget
              metrics={mockDashboardData.metrics.payout}
              recentPayouts={mockDashboardData.payouts}
            />
          )
        default:
          return null
      }
    } else if (widget.config) {
      return (
        <div className="relative group">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 hover:bg-background"
            onClick={() => removeWidget(widget.id)}
            aria-label="Remover widget"
          >
            <X className="w-4 h-4" />
          </Button>
          <DynamicChart config={widget.config} />
        </div>
      )
    }
    return null
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-(--dashboard-text-secondary)">
          Carregando dashboard...
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-(--dashboard-text-primary)">
          Dashboard
        </h1>
        <Button
          onClick={() => {
            setEditingConfig(null)
            setIsDrawerOpen(true)
          }}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Adicionar Gráfico
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allWidgets.map((widget) => (
          <div key={widget.id} className="h-full">
            {renderWidget(widget)}
          </div>
        ))}
      </div>

      <ChartBuilderDrawer
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        onSave={handleSaveChart}
        editingConfig={editingConfig}
      />
    </div>
  )
}

