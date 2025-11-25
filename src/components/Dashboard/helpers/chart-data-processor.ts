import type { CustomChartConfig } from "@/types/dashboard"
import type { ChartDataItem } from "./types"
import { fetchDataFromSources } from "./chart-data-fetcher"
import { processSingleQueryData } from "./chart-data-processor-utils"
import { collectAllIndexes, combineMultipleQueriesData } from "./chart-data-combiner"

export async function processChartData(
  config: CustomChartConfig
): Promise<{ data: ChartDataItem[]; categories: string[] }> {
  if (!config.queries || config.queries.length === 0) {
    console.warn("No queries found in config:", config)
    return { data: [], categories: [] }
  }

  const dataBySource = await fetchDataFromSources(config.queries)

  const legacyDataBySource: Record<string, unknown[]> = {}
  Object.entries(dataBySource).forEach(([key, value]) => {
    legacyDataBySource[key] = value.data
  })

  let processedData: ChartDataItem[]

  if (config.queries.length === 1) {
    const query = config.queries[0]
    const sourceData = legacyDataBySource[query.dataSource] || []
    processedData = processSingleQueryData(query, sourceData)
  } else {
    const allIndexes = collectAllIndexes(config.queries, legacyDataBySource)
    processedData = combineMultipleQueriesData(config.queries, legacyDataBySource, allIndexes)
  }

  const categoriesSet = new Set<string>()
  
  if (processedData.length > 0) {
    const firstItem = processedData[0] as Record<string, unknown>
    const dataKeys = Object.keys(firstItem).filter((k) => k !== "name" && k !== "date")
    
    const formattedCategories = new Set<string>()
    const cubeCategories = new Set<string>()
    
    dataKeys.forEach((key) => {
      if (key.includes(".")) {
        cubeCategories.add(key)
      } else {
        formattedCategories.add(key)
      }
    })
    
    if (formattedCategories.size > 0) {
      formattedCategories.forEach((cat) => categoriesSet.add(cat))
    } else {
      cubeCategories.forEach((cat) => categoriesSet.add(cat))
    }
  } else {
    config.queries.forEach((query) => {
      const sourceData = dataBySource[query.dataSource]
      if (sourceData?.categories && sourceData.categories.length > 0) {
        sourceData.categories.forEach((cat) => {
          if (!cat.includes(".")) {
            categoriesSet.add(cat)
          }
        })
        
        if (categoriesSet.size === 0) {
          sourceData.categories.forEach((cat) => categoriesSet.add(cat))
        }
      } else {
        categoriesSet.add(query.name)
      }
    })
  }

  const categories = Array.from(categoriesSet)

  return { data: processedData, categories }
}

