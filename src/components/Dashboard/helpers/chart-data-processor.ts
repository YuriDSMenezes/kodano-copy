import type { CustomChartConfig, ChartQuery } from "@/types/dashboard"
import type { ChartDataItem } from "./types"
import { fetchDataFromSources } from "./chart-data-fetcher"
import { processSingleQueryData } from "./chart-data-processor-utils"
import { collectAllIndexes, combineMultipleQueriesData } from "./chart-data-combiner"

export function processChartData(config: CustomChartConfig): ChartDataItem[] {
  if (!config.queries || config.queries.length === 0) {
    console.warn("No queries found in config:", config)
    return []
  }

  const dataBySource = fetchDataFromSources(config.queries)

  if (config.queries.length === 1) {
    const query = config.queries[0]
    const sourceData = dataBySource[query.dataSource] || []
    return processSingleQueryData(query, sourceData)
  }

  const allIndexes = collectAllIndexes(config.queries, dataBySource)
  return combineMultipleQueriesData(config.queries, dataBySource, allIndexes)
}

