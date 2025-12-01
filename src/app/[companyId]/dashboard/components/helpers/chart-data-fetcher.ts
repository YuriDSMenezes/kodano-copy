import type { ChartQuery } from "@/types/dashboard"
import { buildQuery, buildQueryConfig } from "@/lib/data-sources/query-builder"
import type { QueryResult } from "@/types/data-source"
import { getDataBySource } from "@/mock/dashboard"

const USE_CUBE_CLOUD = process.env.NEXT_PUBLIC_USE_CUBE_CLOUD === "true"

export type FetchedDataSource = {
  data: unknown[]
  categories?: string[]
  queryResult?: QueryResult
}

export async function fetchDataFromSources(
  queries: ChartQuery[],
  useCubeCloud: boolean = USE_CUBE_CLOUD
): Promise<Record<string, FetchedDataSource>> {
  const dataBySource: Record<string, FetchedDataSource> = {}

  if (useCubeCloud) {
    const queriesByCube = new Map<string, ChartQuery[]>()
    
    queries.forEach((query) => {
      if (query.cubeName) {
        const cubeKey = query.cubeName
        if (!queriesByCube.has(cubeKey)) {
          queriesByCube.set(cubeKey, [])
        }
        queriesByCube.get(cubeKey)!.push(query)
      } else {
        queriesByCube.set(query.dataSource, [query])
      }
    })

    await Promise.all(
      Array.from(queriesByCube.entries()).map(async ([cubeKey, cubeQueries]) => {
        try {
          const firstQuery = cubeQueries[0]
          
          if (cubeQueries.length > 1 && firstQuery.cubeName && firstQuery.measureName) {
            const allMeasures = cubeQueries
              .map((q) => q.measureName)
              .filter((m): m is string => !!m)
            
            const dimensionName = firstQuery.dimensionName || 
              (firstQuery.cubeName === "customers" ? "customers.created_at" : 
               firstQuery.cubeName === "orders" ? "orders.created_at" : undefined)

            const isTimeDimension = dimensionName?.includes("created_at") || 
                                   dimensionName?.includes("date") ||
                                   dimensionName?.includes("Date")

            const queryConfig = buildQueryConfig({
              measures: allMeasures,
              dimensions: isTimeDimension ? undefined : dimensionName ? [dimensionName] : undefined,
              timeDimensions: isTimeDimension && dimensionName ? [{
                dimension: dimensionName,
                granularity: "day",
              }] : undefined,
              filters: firstQuery.filters,
              aggregation: firstQuery.aggregation,
            })

            const dataQuery = buildQuery(queryConfig)

            const response = await fetch("/api/data-sources/query", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ query: dataQuery }),
            })

            if (response.ok) {
              const result: QueryResult = await response.json()
              
              dataBySource[cubeKey] = {
                data: result.data,
                categories: result.categories,
                queryResult: result,
              }

              cubeQueries.forEach((query) => {
                dataBySource[query.dataSource] = {
                  data: result.data,
                  categories: result.categories,
                  queryResult: result,
                }
              })
            } else {
              throw new Error("Failed to fetch query result")
            }
          } else {
            await Promise.all(
              cubeQueries.map(async (query) => {
                try {
                  if (!query.measureName) {
                    return null
                  }

                  const dimensionName = query.dimensionName
                  const isTimeDimension = dimensionName?.includes("created_at") || 
                                         dimensionName?.includes("date") ||
                                         dimensionName?.includes("Date")

                  const queryConfig = buildQueryConfig({
                    measures: [query.measureName],
                    dimensions: isTimeDimension ? undefined : dimensionName ? [dimensionName] : undefined,
                    timeDimensions: isTimeDimension && dimensionName ? [{
                      dimension: dimensionName,
                      granularity: "day",
                    }] : undefined,
                    filters: query.filters,
                    aggregation: query.aggregation,
                  })

                  const dataQuery = buildQuery(queryConfig)

                  const response = await fetch("/api/data-sources/query", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ query: dataQuery }),
                  })

                  if (response.ok) {
                    const result: QueryResult = await response.json()
                    dataBySource[query.dataSource] = {
                      data: result.data,
                      categories: result.categories,
                      queryResult: result,
                    }
                  } else {
                    throw new Error("Failed to fetch query result")
                  }
                } catch (error) {
                  console.error(`Error fetching from data source for ${query.dataSource}:`, error)
                  const fallbackData = getDataBySource(query.dataSource, query)
                  dataBySource[query.dataSource] = {
                    data: fallbackData,
                  }
                }
              })
            )
          }
        } catch (error) {
          console.error(`Error processing cube ${cubeKey}:`, error)
          cubeQueries.forEach((query) => {
            dataBySource[query.dataSource] = {
              data: [],
            }
          })
        }
      })
    )
  } else {
    await Promise.all(
      queries.map(async (query) => {
        try {
          const sourceData = getDataBySource(query.dataSource, query)
          dataBySource[query.dataSource] = {
            data: sourceData,
          }
        } catch (error) {
          console.error(`Error getting data for source ${query.dataSource}:`, error)
          dataBySource[query.dataSource] = {
            data: [],
          }
        }
      })
    )
  }
  return dataBySource
}

