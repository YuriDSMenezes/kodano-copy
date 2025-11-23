"use client"

import * as React from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChartBuilderDrawer } from "./chart-builder-drawer"
import { DynamicChart } from "./dynamic-chart"
import { DraggableDashboard } from "./draggable-dashboard"
import { TotalTransactionsWidget } from "./Widgets/total-transactions-widget"
import { ChargebackWidget } from "./Widgets/chargeback-widget"
import { PendingLiquidationWidget } from "./Widgets/pending-liquidation-widget"
import { LiquidationCalendarWidget } from "./Widgets/liquidation-calendar-widget"
import { InsightsWidget } from "./Widgets/insights-widget"
import { PayoutWidget } from "./Widgets/payout-widget"
import { useDashboard } from "@/hooks/use-dashboard"
import { mockDashboardData } from "@/mock/dashboard"
import type { DashboardWidget, CustomChartConfig, WidgetLayout } from "@/types/dashboard"
import { initializeWidgetLayout, calculateNextPosition } from "./helpers/layout-initializer"
import type { Layout } from "react-grid-layout"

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
  const { widgets, layouts, isLoading, addWidget, removeWidget, updateLayout } = useDashboard()
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false)
  const [editingConfig, setEditingConfig] =
    React.useState<CustomChartConfig | null>(null)

  const allWidgets = React.useMemo(() => {
    const combined = [...DEFAULT_WIDGETS, ...widgets]
    
    // Aplicar layouts aos widgets
    return combined.map((widget, index) => {
      const widgetLayout = layouts[widget.id] || initializeWidgetLayout(widget, index, widget.layout)
      return {
        ...widget,
        layout: widgetLayout,
      }
    })
  }, [widgets, layouts])

  const handleSaveChart = async (config: CustomChartConfig) => {
    try {
      // Se for um novo widget, calcular posição inicial
      if (!editingConfig) {
        const allWidgetsForPosition = [...DEFAULT_WIDGETS, ...widgets]
        const widgetSize = config.type === "kpi" ? { w: 3, h: 2 } : { w: 6, h: 4 }
        const nextPos = calculateNextPosition(allWidgetsForPosition, widgetSize.w, widgetSize.h)
        
        config.layout = {
          ...config.layout,
          x: nextPos.x,
          y: nextPos.y,
          w: widgetSize.w,
          h: widgetSize.h,
        }
      }
      
      await addWidget(config)
      
      // Salvar layout do novo widget
      if (config.layout) {
        await updateLayout({
          [config.id]: config.layout,
        })
      }
      
      setEditingConfig(null)
    } catch (error) {
      console.error("Error saving chart:", error)
    }
  }

  const handleLayoutChange = React.useCallback(
    (layout: Layout[], allLayouts: Record<string, Layout[]>) => {
      // Usar layout do breakpoint atual (lg por padrão)
      const currentLayout = allLayouts.lg || layout
      
      // Converter Layout do react-grid-layout para WidgetLayout
      const newLayouts: Record<string, WidgetLayout> = {}
      currentLayout.forEach((item) => {
        newLayouts[item.i] = {
          x: item.x,
          y: item.y,
          w: item.w,
          h: item.h,
          minW: item.minW,
          minH: item.minH,
        }
      })
      
      // Atualizar layout no backend
      updateLayout(newLayouts).catch((error) => {
        console.error("Error updating layout:", error)
      })
    },
    [updateLayout]
  )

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
      return <DynamicChart config={widget.config} />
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

      <DraggableDashboard
        widgets={allWidgets}
        onLayoutChange={handleLayoutChange}
        renderWidget={renderWidget}
        onRemoveWidget={removeWidget}
      />

      <ChartBuilderDrawer
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        onSave={handleSaveChart}
        editingConfig={editingConfig}
      />
    </div>
  )
}

