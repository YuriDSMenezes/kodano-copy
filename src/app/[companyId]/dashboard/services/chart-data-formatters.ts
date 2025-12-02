import type { ChartQuery } from "@/types/dashboard"
import type { QueryResult as DataSourceQueryResult } from "@/types/data-source"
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

function findDataKey(
  item: Record<string, unknown>,
  measureKey: string,
  metadata: DataSourceQueryResult["metadata"]
): string {
  if (measureKey in item) {
    return measureKey
  }
  
  const measureMeta = metadata?.measures?.[measureKey]
  if (measureMeta) {
    const shortTitle = measureMeta.shortTitle
    const title = measureMeta.title
    
    if (shortTitle && shortTitle in item) {
      return shortTitle
    }
    if (title && title in item) {
      return title
    }
  }
  
  return measureKey
}

export function formatAreaGradientData(
  queryResult: DataSourceQueryResult,
  queries: ChartQuery[]
): ChartFormatterResult<AreaGradientDataPoint[]> {
  const data: AreaGradientDataPoint[] = []
  const categories: string[] = []
  const config: Record<string, { label: string; color: string }> = {}

  if (!queryResult.data || queryResult.data.length === 0) {
    return { data: [], categories: [], config: {} }
  }

  const firstItem = queryResult.data[0] as Record<string, unknown>
  const measureKeys = Object.keys(queryResult.metadata?.measures || {})
  
  if (measureKeys.length === 0) {
    return { data: [], categories: [], config: {} }
  }

  const firstMeasureKey = measureKeys[0]
  const secondMeasureKey = measureKeys[1] || measureKeys[0]
  
  const firstDataKey = findDataKey(firstItem, firstMeasureKey, queryResult.metadata)
  const secondDataKey = findDataKey(firstItem, secondMeasureKey, queryResult.metadata)

  const timeDimension = Object.keys(queryResult.metadata?.timeDimensions || {})[0]
  const dimension = Object.keys(queryResult.metadata?.dimensions || {})[0] || timeDimension
  const dateKey = timeDimension || dimension || "name"

  queryResult.data.forEach((item: any) => {
    const dateValue = item[dateKey] || item.name || item.date || `Item ${data.length + 1}`
    const month = formatMonth(dateValue)
    
    const desktopValue = Number(item[firstDataKey] || 0)
    const mobileValue = Number(item[secondDataKey] || (secondDataKey === firstDataKey ? 0 : item[firstDataKey] || 0))
    
    data.push({
      month,
      desktop: desktopValue,
      mobile: mobileValue,
    })
  })

  categories.push(firstDataKey, secondDataKey)
  config.desktop = {
    label: queryResult.metadata?.measures[firstMeasureKey]?.shortTitle || queries[0]?.name || firstMeasureKey,
    color: "var(--chart-1)",
  }
  config.mobile = {
    label: queryResult.metadata?.measures[secondMeasureKey]?.shortTitle || queries[1]?.name || secondMeasureKey,
    color: "var(--chart-2)",
  }

  return { data, categories, config }
}

export function formatLineMultipleData(
  queryResult: DataSourceQueryResult,
  queries: ChartQuery[]
): ChartFormatterResult<LineMultipleDataPoint[]> {
  return formatAreaGradientData(queryResult, queries) as ChartFormatterResult<LineMultipleDataPoint[]>
}

export function formatLineInteractiveData(
  queryResult: DataSourceQueryResult,
  queries: ChartQuery[]
): ChartFormatterResult<LineInteractiveDataPoint[]> {
  const data: LineInteractiveDataPoint[] = []
  const categories: string[] = []
  const config: Record<string, { label: string; color: string }> = {}

  if (!queryResult.data || queryResult.data.length === 0) {
    return { data: [], categories: [], config: {} }
  }

  const firstItem = queryResult.data[0] as Record<string, unknown>
  const measureKeys = Object.keys(queryResult.metadata?.measures || {})
  
  if (measureKeys.length === 0) {
    return { data: [], categories: [], config: {} }
  }

  const firstMeasureKey = measureKeys[0]
  const secondMeasureKey = measureKeys[1] || measureKeys[0]
  
  const firstDataKey = findDataKey(firstItem, firstMeasureKey, queryResult.metadata)
  const secondDataKey = findDataKey(firstItem, secondMeasureKey, queryResult.metadata)

  const timeDimension = Object.keys(queryResult.metadata?.timeDimensions || {})[0]
  const dateKey = timeDimension || "name"

  queryResult.data.forEach((item: any) => {
    const dateValue = item[dateKey] || item.name || item.date || new Date().toISOString()
    const date = formatDate(dateValue)
    
    const desktopValue = Number(item[firstDataKey] || 0)
    const mobileValue = Number(item[secondDataKey] || (secondDataKey === firstDataKey ? 0 : item[firstDataKey] || 0))
    
    data.push({
      date,
      desktop: desktopValue,
      mobile: mobileValue,
    })
  })

  categories.push(firstDataKey, secondDataKey)
  config.desktop = {
    label: queryResult.metadata?.measures[firstMeasureKey]?.shortTitle || queries[0]?.name || firstMeasureKey,
    color: "var(--chart-1)",
  }
  config.mobile = {
    label: queryResult.metadata?.measures[secondMeasureKey]?.shortTitle || queries[1]?.name || secondMeasureKey,
    color: "var(--chart-2)",
  }

  return { data, categories, config }
}

export function formatPieLabelData(
  queryResult: DataSourceQueryResult,
  queries: ChartQuery[]
): ChartFormatterResult<PieLabelDataPoint[]> {
  const data: PieLabelDataPoint[] = []
  const categories: string[] = []
  const config: Record<string, { label: string; color: string }> = {}

  if (!queryResult.data || queryResult.data.length === 0) {
    return { data: [], categories: [], config: {} }
  }

  const firstItem = queryResult.data[0] as Record<string, unknown>
  const measureKeys = Object.keys(queryResult.metadata?.measures || {})
  
  if (measureKeys.length === 0) {
    return { data: [], categories: [], config: {} }
  }

  const measureKey = measureKeys[0]
  const measureDataKey = findDataKey(firstItem, measureKey, queryResult.metadata)
  const dimension = Object.keys(queryResult.metadata?.dimensions || {})[0] || queries[0]?.dimensionName || "browser"
  const dimensionKey = dimension in firstItem ? dimension : "name"

  const colors = [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
  ]

  queryResult.data.forEach((item: any, index: number) => {
    const browser = item[dimensionKey] || item.name || `Item ${index + 1}`
    const visitors = Number(item[measureDataKey] || 0)
    
    data.push({
      browser: String(browser),
      visitors,
      fill: colors[index % colors.length],
    })

    categories.push(String(browser))
    config[String(browser)] = {
      label: String(browser),
      color: colors[index % colors.length],
    }
  })

  return { data, categories, config }
}

export function formatRadarMultipleData(
  queryResult: DataSourceQueryResult,
  queries: ChartQuery[]
): ChartFormatterResult<RadarMultipleDataPoint[]> {
  return formatAreaGradientData(queryResult, queries) as ChartFormatterResult<RadarMultipleDataPoint[]>
}

export function formatRadialStackedData(
  queryResult: DataSourceQueryResult,
  queries: ChartQuery[]
): ChartFormatterResult<RadialStackedDataPoint[]> {
  const data: RadialStackedDataPoint[] = []
  const categories: string[] = []
  const config: Record<string, { label: string; color: string }> = {}

  if (!queryResult.data || queryResult.data.length === 0) {
    return { data: [], categories: [], config: {} }
  }

  const firstItem = queryResult.data[0] as Record<string, unknown>
  const measureKeys = Object.keys(queryResult.metadata?.measures || {})
  
  if (measureKeys.length === 0) {
    return { data: [], categories: [], config: {} }
  }

  const firstMeasureKey = measureKeys[0]
  const secondMeasureKey = measureKeys[1] || measureKeys[0]
  
  const firstDataKey = findDataKey(firstItem, firstMeasureKey, queryResult.metadata)
  const secondDataKey = findDataKey(firstItem, secondMeasureKey, queryResult.metadata)

  let totalDesktop = 0
  let totalMobile = 0

  queryResult.data.forEach((item: any) => {
    totalDesktop += Number(item[firstDataKey] || 0)
    totalMobile += Number(item[secondDataKey] || (secondDataKey === firstDataKey ? 0 : item[firstDataKey] || 0))
  })

  data.push({
    month: "january",
    desktop: totalDesktop,
    mobile: totalMobile,
  })

  categories.push(firstDataKey, secondDataKey)
  config.desktop = {
    label: queryResult.metadata?.measures[firstMeasureKey]?.shortTitle || queries[0]?.name || firstMeasureKey,
    color: "var(--chart-1)",
  }
  config.mobile = {
    label: queryResult.metadata?.measures[secondMeasureKey]?.shortTitle || queries[1]?.name || secondMeasureKey,
    color: "var(--chart-2)",
  }

  return { data, categories, config }
}

export function formatBarAdvancedData(
  queryResult: DataSourceQueryResult,
  queries: ChartQuery[]
): ChartFormatterResult<BarAdvancedDataPoint[]> {
  const data: BarAdvancedDataPoint[] = []
  const categories: string[] = []
  const config: Record<string, { label: string; color: string }> = {}

  if (!queryResult.data || queryResult.data.length === 0) {
    return { data: [], categories: [], config: {} }
  }

  const firstItem = queryResult.data[0] as Record<string, unknown>
  const measureKeys = Object.keys(queryResult.metadata?.measures || {})
  
  if (measureKeys.length === 0) {
    return { data: [], categories: [], config: {} }
  }

  const firstMeasureKey = measureKeys[0]
  const secondMeasureKey = measureKeys[1] || measureKeys[0]
  
  const firstDataKey = findDataKey(firstItem, firstMeasureKey, queryResult.metadata)
  const secondDataKey = findDataKey(firstItem, secondMeasureKey, queryResult.metadata)

  const timeDimension = Object.keys(queryResult.metadata?.timeDimensions || {})[0]
  const dateKey = timeDimension || "name"

  queryResult.data.forEach((item: any) => {
    const dateValue = item[dateKey] || item.name || item.date || new Date().toISOString()
    const date = formatDate(dateValue)
    
    const runningValue = Number(item[firstDataKey] || 0)
    const swimmingValue = Number(item[secondDataKey] || (secondDataKey === firstDataKey ? 0 : item[firstDataKey] || 0))
    
    data.push({
      date,
      running: runningValue,
      swimming: swimmingValue,
    })
  })

  categories.push(firstDataKey, secondDataKey)
  config.running = {
    label: queryResult.metadata?.measures[firstMeasureKey]?.shortTitle || queries[0]?.name || firstMeasureKey,
    color: "var(--chart-1)",
  }
  config.swimming = {
    label: queryResult.metadata?.measures[secondMeasureKey]?.shortTitle || queries[1]?.name || secondMeasureKey,
    color: "var(--chart-2)",
  }

  return { data, categories, config }
}

function formatMonth(value: string | Date): string {
  if (!value) return "Unknown"
  
  const date = typeof value === "string" ? new Date(value) : value
  if (isNaN(date.getTime())) {
    return String(value).slice(0, 3)
  }
  
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]
  
  return months[date.getMonth()] || String(value).slice(0, 3)
}

function formatDate(value: string | Date): string {
  if (!value) return new Date().toISOString().split("T")[0]
  
  const date = typeof value === "string" ? new Date(value) : value
  if (isNaN(date.getTime())) {
    return typeof value === "string" ? value : new Date().toISOString().split("T")[0]
  }
  
  return date.toISOString().split("T")[0]
}

