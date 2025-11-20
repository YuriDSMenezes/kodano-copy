"use client"

import * as React from "react"
import { DashboardCard } from "./card"
import { TremorBarChartComponent } from "./Charts/tremor/tremor-bar-chart"
import { TremorLineChartComponent } from "./Charts/tremor/tremor-line-chart"
import { TremorAreaChartComponent } from "./Charts/tremor/tremor-area-chart"
import { TremorDonutChartComponent } from "./Charts/tremor/tremor-donut-chart"
import type { CustomChartConfig } from "@/types/dashboard"
import { getDataBySource } from "@/mock/dashboard"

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
  const chartData = React.useMemo(() => {
    if (!config.queries || config.queries.length === 0) {
      console.warn("No queries found in config:", config)
      return []
    }

    const dataBySource: Record<string, any[]> = {}

    config.queries.forEach((query) => {
      try {
        const sourceData = getDataBySource(query.dataSource, query)
        if (!dataBySource[query.dataSource]) {
          dataBySource[query.dataSource] = sourceData
        }
      } catch (error) {
        console.error(`Error getting data for source ${query.dataSource}:`, error)
      }
    })

    // Combinar dados de múltiplas fontes se necessário
    if (config.queries.length === 1) {
      const query = config.queries[0]
      const sourceData = dataBySource[query.dataSource] || []
      
      // Garantir que os dados tenham o campo da categoria (nome da query)
      const processedData = sourceData.map((item) => ({
        name: item.name || item.date || item.category || String(item.id),
        [query.name]: item.value || item.amount || 0,
      }))
      
      console.log("Single query processed data:", processedData)
      return processedData
    }

    // Para múltiplas queries, combinar os dados
    // Primeiro, coletar TODOS os índices únicos de todas as fontes
    const allIndexes = new Set<string>()
    
    config.queries.forEach((query) => {
      const sourceData = dataBySource[query.dataSource] || []
      sourceData.forEach((item) => {
        const index = item.name || item.date || item.category || String(item.id)
        allIndexes.add(index)
      })
    })

    // Criar estrutura combinada com todos os índices
    const combinedData: Record<string, any> = {}
    
    // Inicializar todos os índices
    allIndexes.forEach((index) => {
      combinedData[index] = { name: index }
      // Inicializar todas as categorias com 0
      config.queries.forEach((query) => {
        combinedData[index][query.name] = 0
      })
    })

    // Preencher os valores de cada query
    config.queries.forEach((query) => {
      const sourceData = dataBySource[query.dataSource] || []
      sourceData.forEach((item) => {
        const index = item.name || item.date || item.category || String(item.id)
        const value = item.value || item.amount || 0
        if (combinedData[index]) {
          combinedData[index][query.name] = value
        }
      })
    })

    const result = Object.values(combinedData).sort((a, b) => {
      // Ordenar por nome para manter consistência
      return String(a.name).localeCompare(String(b.name))
    })
    
    console.log("Combined data for multiple queries:", result)
    console.log("Categories:", config.queries.map(q => q.name))
    
    return result
  }, [config.queries])

  const categories = React.useMemo(() => {
    if (config.type === "donut") {
      return config.queries.map((q) => q.name)
    }
    return config.queries.map((q) => q.name)
  }, [config.queries, config.type])

  const normalizedColors = React.useMemo(() => {
    return config.style.colors.map((color) => {
      if (color.startsWith("var(") || color.startsWith("#")) {
        return color
      }
      if (color.startsWith("--")) {
        return `var(${color})`
      }
      return color
    })
  }, [config.style.colors])

  const renderChart = () => {
    if (chartData.length === 0) {
      console.warn("No chart data available for config:", config)
      return (
        <div className="flex items-center justify-center h-full text-[var(--dashboard-text-secondary)]">
          Sem dados disponíveis
        </div>
      )
    }

    console.log("Rendering chart:", {
      type: config.type,
      dataLength: chartData.length,
      categories,
      colors: normalizedColors,
      firstDataItem: chartData[0],
      allDataItems: chartData,
    })

    switch (config.type) {
      case "bar":
        return (
          <TremorBarChartComponent
            data={chartData}
            index="name"
            categories={categories}
            colors={normalizedColors}
            height={height}
          />
        )
      case "line":
        console.log("Line chart - data:", chartData)
        console.log("Line chart - categories:", categories)
        console.log("Line chart - checking if categories exist in data:", 
          chartData.map(item => ({
            name: item.name,
            hasCategories: categories.map(cat => ({ [cat]: item[cat] !== undefined }))
          }))
        )
        
        return (
          <TremorLineChartComponent
            data={chartData}
            index="name"
            categories={categories}
            colors={normalizedColors}
            height={height}
          />
        )
      case "area":
        return (
          <TremorAreaChartComponent
            data={chartData}
            index="name"
            categories={categories}
            colors={normalizedColors}
            height={height}
          />
        )
      case "donut":
        const donutData = chartData.map((item) => {
          if (item.name && (item.value !== undefined || item[categories[0]] !== undefined)) {
            return {
              name: item.name,
              value: item.value || item[categories[0]] || 0,
            }
          }
          const value = item.value || Object.values(item).find((v) => typeof v === "number") || 0
          return {
            name: item.name || String(value),
            value,
          }
        })
        return (
          <TremorDonutChartComponent
            data={donutData}
            category="name"
            value="value"
            colors={normalizedColors}
            height={height}
          />
        )
      default:
        console.warn("Unknown chart type:", config.type)
        return null
    }
  }

  const content = renderChart()

  if (showTitle) {
    return (
      <DashboardCard title={config.title} className="h-full">
        {content}
      </DashboardCard>
    )
  }

  return <div className="h-full">{content}</div>
}


