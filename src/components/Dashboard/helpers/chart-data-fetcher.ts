import type { ChartQuery } from "@/types/dashboard"
import { getDataBySource } from "@/mock/dashboard"
import { transformCubeResponse, getCategoriesFromResponse, type CubeCloudResponse } from "@/lib/cube-cloud"
import { convertToCubeQuery, fetchFromCubeCloud } from "@/lib/cube-cloud"

const USE_CUBE_CLOUD = process.env.NEXT_PUBLIC_USE_CUBE_CLOUD === "true"

export type FetchedDataSource = {
  data: unknown[]
  categories?: string[]
  cubeResponse?: CubeCloudResponse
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

            const cubeQuery = convertToCubeQuery(firstQuery.dataSource, {
              aggregation: firstQuery.aggregation,
              filters: firstQuery.filters,
              groupBy: firstQuery.groupBy,
              measureName: allMeasures[0],
              dimensionName,
            })

            cubeQuery.measures = allMeasures

            const cubeResponse = await fetchFromCubeCloud(cubeQuery)
            const transformedData = transformCubeResponse(cubeResponse, firstQuery.dataSource)
            const categories = getCategoriesFromResponse(cubeResponse)

            dataBySource[cubeKey] = {
              data: transformedData,
              categories,
              cubeResponse,
            }

            cubeQueries.forEach((query) => {
              dataBySource[query.dataSource] = {
                data: transformedData,
                categories,
                cubeResponse,
              }
            })
          } else {
            await Promise.all(
              cubeQueries.map(async (query) => {
                try {
                  const cubeQuery = convertToCubeQuery(query.dataSource, {
                    aggregation: query.aggregation,
                    filters: query.filters,
                    groupBy: query.groupBy,
                    measureName: query.measureName,
                    dimensionName: query.dimensionName,
                  })

                  const cubeResponse = await fetchFromCubeCloud(cubeQuery)
                  const sourceData = transformCubeResponse(cubeResponse, query.dataSource)
                  const categories = getCategoriesFromResponse(cubeResponse)

                  dataBySource[query.dataSource] = {
                    data: sourceData,
                    categories,
                    cubeResponse,
                  }
                } catch (error) {
                  console.error(`Error fetching from Cube Cloud for ${query.dataSource}:`, error)
                  dataBySource[query.dataSource] = {
                    data: getDataBySource(query.dataSource, query),
                  }
                }
              })
            )
          }
        } catch (error) {
          console.error(`Error processing cube ${cubeKey}:`, error)
          cubeQueries.forEach((query) => {
            dataBySource[query.dataSource] = {
              data: getDataBySource(query.dataSource, query),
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
        }
      })
    )
  }

  return dataBySource
}

