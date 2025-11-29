import type { ChartQuery } from "@/types/dashboard"
import type { ChartDataItem } from "./types"

export function collectAllIndexes(
  queries: ChartQuery[],
  dataBySource: Record<string, unknown[]>
): Set<string> {
  const allIndexes = new Set<string>()

  queries.forEach((query) => {
    const sourceData = dataBySource[query.dataSource] || []
    sourceData.forEach((item) => {
      const index = (item as Record<string, unknown>).name || (item as Record<string, unknown>).date || (item as Record<string, unknown>).category || String((item as Record<string, unknown>).id)
      if (index) {
        allIndexes.add(String(index))
      }
    })
  })

  return allIndexes
}

export function combineMultipleQueriesData(
  queries: ChartQuery[],
  dataBySource: Record<string, unknown[]>,
  allIndexes: Set<string>
): ChartDataItem[] {
  const combinedData: Record<string, ChartDataItem> = {}

  allIndexes.forEach((index) => {
    combinedData[index] = { name: index }
    queries.forEach((query) => {
      const sourceData = dataBySource[query.dataSource] || []
      if (sourceData.length > 0) {
        const firstItem = sourceData[0] as Record<string, unknown>
        const dataKeys = Object.keys(firstItem).filter((k) => k !== "name")
        
        if (dataKeys.length === 1) {
          combinedData[index][dataKeys[0]] = 0
        } else {
          combinedData[index][query.name] = 0
        }
      } else {
        combinedData[index][query.name] = 0
      }
    })
  })

  queries.forEach((query) => {
    const sourceData = dataBySource[query.dataSource] || []
    sourceData.forEach((item) => {
      const index = String((item as Record<string, unknown>).name || (item as Record<string, unknown>).date || (item as Record<string, unknown>).category || (item as Record<string, unknown>).id || "")
      if (!index || !combinedData[index]) return

      const itemKeys = Object.keys(item as Record<string, unknown>).filter((k) => k !== "name")
      itemKeys.forEach((key) => {
        const value = (item as Record<string, unknown>)[key]
        const numValue = typeof value === "number" ? value : parseFloat(String(value || 0))
        combinedData[index][key] = numValue
      })
    })
  })

  const filteredData = Object.values(combinedData).filter((item) => {
    const keys = Object.keys(item).filter((k) => k !== "name")
    return keys.some((key) => {
      const value = item[key]
      return typeof value === "number" && value !== 0
    })
  })

  return filteredData.sort((a, b) => {
    return String(a.name).localeCompare(String(b.name))
  })
}

