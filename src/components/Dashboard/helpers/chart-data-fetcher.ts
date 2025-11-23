import type { ChartQuery } from "@/types/dashboard"
import { getDataBySource } from "@/mock/dashboard"

export function fetchDataFromSources(queries: ChartQuery[]): Record<string, any[]> {
  const dataBySource: Record<string, any[]> = {}

  queries.forEach((query) => {
    try {
      const sourceData = getDataBySource(query.dataSource, query)
      if (!dataBySource[query.dataSource]) {
        dataBySource[query.dataSource] = sourceData
      }
    } catch (error) {
      console.error(`Error getting data for source ${query.dataSource}:`, error)
    }
  })

  return dataBySource
}

