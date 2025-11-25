import type { CustomChartConfig } from "@/types/dashboard"
import type { FetchedDataSource } from "./chart-data-fetcher"

export function extractCategories(
  config: CustomChartConfig,
  dataBySource?: Record<string, FetchedDataSource>
): string[] {
  if (!config.queries || config.queries.length === 0) {
    return []
  }

  if (dataBySource) {
    const categories: string[] = []
    config.queries.forEach((query) => {
      const sourceData = dataBySource[query.dataSource]
      if (sourceData?.categories && sourceData.categories.length > 0) {
        categories.push(...sourceData.categories)
      } else {
        categories.push(query.name)
      }
    })
    if (categories.length > 0) {
      return categories
    }
  }

  return config.queries.map((q) => q.name).filter(Boolean)
}

