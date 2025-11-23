import type { ChartQuery } from "@/types/dashboard"
import type { ChartDataItem } from "./types"

export function collectAllIndexes(
  queries: ChartQuery[],
  dataBySource: Record<string, any[]>
): Set<string> {
  const allIndexes = new Set<string>()

  queries.forEach((query) => {
    const sourceData = dataBySource[query.dataSource] || []
    sourceData.forEach((item) => {
      const index = item.name || item.date || item.category || String(item.id)
      allIndexes.add(index)
    })
  })

  return allIndexes
}

export function combineMultipleQueriesData(
  queries: ChartQuery[],
  dataBySource: Record<string, any[]>,
  allIndexes: Set<string>
): ChartDataItem[] {
  const combinedData: Record<string, ChartDataItem> = {}

  allIndexes.forEach((index) => {
    combinedData[index] = { name: index }
    queries.forEach((query) => {
      combinedData[index][query.name] = 0
    })
  })

  queries.forEach((query) => {
    const sourceData = dataBySource[query.dataSource] || []
    sourceData.forEach((item) => {
      const index = item.name || item.date || item.category || String(item.id)
      const value = item.value || item.amount || 0
      if (combinedData[index]) {
        combinedData[index][query.name] = value
      }
    })
  })

  return Object.values(combinedData).sort((a, b) => {
    return String(a.name).localeCompare(String(b.name))
  })
}

