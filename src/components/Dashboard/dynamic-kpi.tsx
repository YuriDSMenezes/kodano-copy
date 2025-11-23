"use client"

import * as React from "react"
import { KPICard } from "./kpi-card"
import type { CustomChartConfig } from "@/types/dashboard"
import { getDataBySource } from "@/mock/dashboard"

type DynamicKPIProps = {
  config: CustomChartConfig & { type: "kpi" }
}

export function DynamicKPI({ config }: DynamicKPIProps) {
  const kpiValue = React.useMemo(() => {
    if (!config.queries || config.queries.length === 0) {
      return "0"
    }

    const query = config.queries[0]
    try {
      const sourceData = getDataBySource(query.dataSource, query)

      if (sourceData.length === 0) {
        return "0"
      }

      // Calcular valor baseado na agregação
      const values = sourceData.map((item) => item.value || item.amount || 0)

      switch (query.aggregation || "sum") {
        case "sum":
          return values.reduce((acc, val) => acc + val, 0).toLocaleString("pt-BR")
        case "avg":
          return (values.reduce((acc, val) => acc + val, 0) / values.length).toLocaleString("pt-BR", {
            maximumFractionDigits: 2,
          })
        case "count":
          return values.length.toString()
        case "min":
          return Math.min(...values).toLocaleString("pt-BR")
        case "max":
          return Math.max(...values).toLocaleString("pt-BR")
        default:
          return values.reduce((acc, val) => acc + val, 0).toLocaleString("pt-BR")
      }
    } catch (error) {
      console.error(`Error getting KPI value for source ${query.dataSource}:`, error)
      return "0"
    }
  }, [config.queries])

  // Status deve vir da configuração do KPI
  const status = (config as any).status || "within"
  const range = (config as any).range

  return (
    <KPICard
      title={config.title}
      value={kpiValue}
      status={status}
      range={range}
    />
  )
}

