"use client"

import * as React from "react"
import { DashboardCard } from "./card"
import type { CustomChartConfig } from "@/types/dashboard"
import { useChart } from "../hooks/use-chart"
import { AreaGradientChart } from "./Charts/area-gradient-chart"
import { LineMultipleChart } from "./Charts/line-multiple-chart"
import { LineInteractiveChart } from "./Charts/line-interactive-chart"
import { PieLabelChart } from "./Charts/pie-label-chart"
import { RadarMultipleChart } from "./Charts/radar-multiple-chart"
import { RadialStackedChart } from "./Charts/radial-stacked-chart"
import { BarAdvancedChart } from "./Charts/bar-advanced-chart"
import { BarInteractiveChart } from "./Charts/bar-interactive-chart"
import { Loader2 } from "lucide-react"
import type {
  AreaGradientDataPoint,
  LineMultipleDataPoint,
  LineInteractiveDataPoint,
  PieLabelDataPoint,
  RadarMultipleDataPoint,
  RadialStackedDataPoint,
  BarAdvancedDataPoint,
  ChartFormatterResult,
} from "../types/chart-types"

type DynamicChartProps = {
  config: CustomChartConfig
  height?: number
  showTitle?: boolean
}

export function DynamicChart({
  config,
  height,
  showTitle = true,
}: DynamicChartProps) {
  const { data, isLoading, error } = useChart(config)

  if (config.type === "kpi") {
    return (
      <DashboardCard title={config.title} className="h-full">
        <div className="flex items-center justify-center h-full text-[var(--dashboard-text-secondary)]">
          KPI Chart
        </div>
      </DashboardCard>
    )
  }

  if (isLoading) {
    return (
      <DashboardCard title={config.title} className="h-full">
        <div className="flex items-center justify-center h-full">
          <Loader2 className="h-6 w-6 animate-spin text-[var(--dashboard-primary)]" />
        </div>
      </DashboardCard>
    )
  }

  if (error || !data || !data.data || data.data.length === 0) {
    return (
      <DashboardCard title={config.title} className="h-full">
        <div className="flex items-center justify-center h-full text-[var(--dashboard-text-secondary)]">
          {error || "Sem dados disponíveis"}
        </div>
      </DashboardCard>
    )
  }

  const renderChart = () => {
    switch (config.type) {
      case "area-gradient":
        return (
          <AreaGradientChart
            data={data as ChartFormatterResult<AreaGradientDataPoint[]>}
            title={config.title}
            description={config.range}
          />
        )
      case "line-multiple":
        return (
          <LineMultipleChart
            data={data as ChartFormatterResult<LineMultipleDataPoint[]>}
            title={config.title}
            description={config.range}
          />
        )
      case "line-interactive":
        return (
          <LineInteractiveChart
            data={data as ChartFormatterResult<LineInteractiveDataPoint[]>}
            title={config.title}
            description={config.range}
          />
        )
      case "pie-label":
        return (
          <PieLabelChart
            data={data as ChartFormatterResult<PieLabelDataPoint[]>}
            title={config.title}
            description={config.range}
          />
        )
      case "radar-multiple":
        return (
          <RadarMultipleChart
            data={data as ChartFormatterResult<RadarMultipleDataPoint[]>}
            title={config.title}
            description={config.range}
          />
        )
      case "radial-stacked":
        return (
          <RadialStackedChart
            data={data as ChartFormatterResult<RadialStackedDataPoint[]>}
            title={config.title}
            description={config.range}
          />
        )
      case "bar-advanced":
        return (
          <BarAdvancedChart
            data={data as ChartFormatterResult<BarAdvancedDataPoint[]>}
            title={config.title}
            description={config.range}
          />
        )
      case "bar-interactive":
        return (
          <BarInteractiveChart
            data={data as ChartFormatterResult<BarAdvancedDataPoint[]>}
            title={config.title}
            description={config.range}
          />
        )
      default:
        return (
          <div className="flex items-center justify-center h-full text-[var(--dashboard-text-secondary)]">
            Tipo de gráfico não suportado: {config.type}
          </div>
        )
    }
  }

  const content = renderChart()

  return <div className="h-full">{content}</div>
}
