export type CubeCloudQuery = {
  measures?: string[]
  dimensions?: string[]
  timeDimensions?: Array<{
    dimension: string
    granularity?: string
    dateRange?: string[]
  }>
  filters?: Array<{
    dimension?: string
    member?: string
    operator: string
    values: string[]
  }>
  order?: Record<string, "asc" | "desc">
  limit?: number
}

  export type CubeCloudMeasureMeta = {
  title: string
  shortTitle: string
  type: string
  [key: string]: unknown
}

export type CubeCloudDimensionMeta = {
  title: string
  shortTitle: string
  type: string
  [key: string]: unknown
}

export type CubeCloudResponse = {
  query: CubeCloudQuery
  data: Array<Record<string, unknown>>
  annotation: {
    measures: Record<string, CubeCloudMeasureMeta>
    dimensions: Record<string, CubeCloudDimensionMeta>
    timeDimensions?: Record<string, CubeCloudDimensionMeta>
  }
}

export type CubeCloudCube = {
  name: string
  title: string
  type: string
  measures: Array<{
    name: string
    title: string
    shortTitle: string
    type: string
  }>
  dimensions: Array<{
    name: string
    title: string
    shortTitle: string
    type: string
  }>
}

export type CubeCloudMetaResponse = {
  cubes: CubeCloudCube[]
}

export async function fetchCubeCloudMeta(
  options?: {
    cubeApiUrl?: string
    cubeApiToken?: string
  }
): Promise<CubeCloudMetaResponse> {
  const cubeApiUrl = options?.cubeApiUrl || process.env.NEXT_PUBLIC_CUBE_API_URL
  const cubeApiToken = options?.cubeApiToken || process.env.NEXT_PUBLIC_CUBE_API_TOKEN

  if (!cubeApiUrl) {
    throw new Error("Cube Cloud API URL not configured. Define NEXT_PUBLIC_CUBE_API_URL")
  }

  const baseUrl = cubeApiUrl.replace(/\/cubejs-api\/v1\/?$/, "").replace(/\/$/, "")
  const url = `${baseUrl}/cubejs-api/v1/meta`

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(cubeApiToken && { Authorization: cubeApiToken }),
    },
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Cube Cloud API error: ${response.status} - ${errorText}`)
  }

  const meta = await response.json()
  
  const cubes: CubeCloudCube[] = meta.cubes?.map((cube: CubeCloudCube) => ({
    name: cube.name,
    title: cube.title || cube.name,
    type: cube.type || "view",
    measures: cube.measures?.map((m: CubeCloudMeasureMeta) => ({
      name: m.name,
      title: m.title || m.name,
      shortTitle: m.shortTitle || m.title || m.name,
      type: m.type || "number",
    })) || [],
    dimensions: cube.dimensions?.map((d: CubeCloudDimensionMeta) => ({
      name: d.name,
      title: d.title || d.name,
      shortTitle: d.shortTitle || d.title || d.name,
      type: d.type || "string",
    })) || [],
  })) || []

  return { cubes }
}

export function convertToCubeQuery(
  dataSource: string,
  query: {
    aggregation?: string
    filters?: Record<string, unknown>
    groupBy?: string[]
    measureName?: string
    dimensionName?: string
  }
): CubeCloudQuery {
  const cubeQuery: CubeCloudQuery = {}

  if (query.measureName) {
    cubeQuery.measures = [query.measureName]
    
    if (query.dimensionName) {
      const isDateDimension = query.dimensionName.includes("created_at") || 
                              query.dimensionName.includes("date") ||
                              query.dimensionName.includes("Date")
      
      if (isDateDimension) {
        cubeQuery.timeDimensions = [{
          dimension: query.dimensionName,
          granularity: "day",
        }]
      } else {
        cubeQuery.dimensions = [query.dimensionName]
      }
    }
    
    return cubeQuery
  }

  const dataSourceMapping: Record<string, { measures: string[]; dimensions: string[] }> = {
    payout: {
      measures: ["orders.line_items_sum_price"],
      dimensions: ["orders.created_at"],
    },
    chargeback: {
      measures: ["orders.completed_count"],
      dimensions: ["orders.created_at"],
    },
    transactions: {
      measures: ["orders.count"],
      dimensions: ["orders.created_at"],
    },
    refunds: {
      measures: ["orders.count"],
      dimensions: ["orders.created_at"],
    },
    approval_rate: {
      measures: ["orders.completed_percentage"],
      dimensions: ["orders.created_at"],
    },
    sales_by_payment_type: {
      measures: ["orders.line_items_sum_price"],
      dimensions: ["orders.users_state"],
    },
  }

  const mapping = dataSourceMapping[dataSource] || {
    measures: ["customers.count"],
    dimensions: ["customers.created_at"],
  }

  cubeQuery.measures = mapping.measures

  if (query.groupBy && query.groupBy.length > 0) {
    cubeQuery.dimensions = query.groupBy
  } else {
    cubeQuery.dimensions = mapping.dimensions
  }

  const dateDimensions = cubeQuery.dimensions.filter((dim) => 
    dim.includes("created_at") || dim.includes("date") || dim.includes("Date") || dim.includes("time")
  )
  
  if (dateDimensions.length > 0) {
    cubeQuery.timeDimensions = dateDimensions.map((dim) => ({
      dimension: dim,
      granularity: "day",
    }))
    cubeQuery.dimensions = cubeQuery.dimensions.filter((dim) => 
      !dim.includes("created_at") && !dim.includes("date") && !dim.includes("Date") && !dim.includes("time")
    )
  }

  if (query.filters && Object.keys(query.filters).length > 0) {
    cubeQuery.filters = Object.entries(query.filters).map(([key, value]) => ({
      dimension: key,
      operator: "equals",
      values: Array.isArray(value) ? value.map(String) : [String(value)],
    }))
  }

  return cubeQuery
}

export async function fetchFromCubeCloud(
  cubeQuery: CubeCloudQuery,
  options?: {
    cubeApiUrl?: string
    cubeApiToken?: string
  }
): Promise<CubeCloudResponse> {
  const cubeApiUrl = options?.cubeApiUrl || process.env.NEXT_PUBLIC_CUBE_API_URL
  const cubeApiToken = options?.cubeApiToken || process.env.NEXT_PUBLIC_CUBE_API_TOKEN

  if (!cubeApiUrl) {
    throw new Error("Cube Cloud API URL not configured. Define NEXT_PUBLIC_CUBE_API_URL")
  }
  
  const baseUrl = cubeApiUrl.replace(/\/cubejs-api\/v1\/?$/, "").replace(/\/$/, "")
  const url = `${baseUrl}/cubejs-api/v1/load`
  
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(cubeApiToken && { Authorization: cubeApiToken }),
    },
    body: JSON.stringify({ query: cubeQuery }),
  })
  
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Cube Cloud API error: ${response.status} - ${errorText}`)
  }

  return response.json()
}

export function transformCubeResponse(
  cubeResponse: CubeCloudResponse,
  dataSource: string
): Array<Record<string, unknown>> {
  const { data, annotation } = cubeResponse

  if (!data || data.length === 0) {
    return []
  }

  const timeDimensionKeys = Object.keys(annotation.timeDimensions || {})
  const dimensionKeys = Object.keys(annotation.dimensions || {})
  const measureKeys = Object.keys(annotation.measures || {})

  return data.map((row) => {
    const result: Record<string, unknown> = {}

    let nameKey: string | null = null
    let nameValue: unknown = null

    if (timeDimensionKeys.length > 0) {
      nameKey = timeDimensionKeys[0]
      nameValue = row[nameKey]
    } else if (dimensionKeys.length > 0) {
      nameKey = dimensionKeys[0]
      nameValue = row[nameKey]
    }

    if (nameKey && nameValue !== null && nameValue !== undefined) {
      if (typeof nameValue === "string" && nameValue.match(/^\d{4}-\d{2}-\d{2}/)) {
        const date = new Date(nameValue)
        result.name = date.toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "short",
        })
      } else {
        result.name = String(nameValue)
      }
    }

    measureKeys.forEach((measureKey) => {
      const value = row[measureKey]
      const measureMeta = annotation.measures[measureKey]
      
      const categoryName = measureMeta?.shortTitle || measureMeta?.title || measureKey
      
      const numValue = typeof value === "number" ? value : parseFloat(String(value || 0))
      
      result[categoryName] = numValue
    })

    return result
  })
}

export function getChartTitleFromResponse(
  cubeResponse: CubeCloudResponse
): string {
  const { annotation } = cubeResponse
  const measureKeys = Object.keys(annotation.measures || {})
  
  if (measureKeys.length === 0) {
    return "Chart"
  }

  if (measureKeys.length === 1) {
    const measureMeta = annotation.measures[measureKeys[0]]
    return measureMeta?.title || measureMeta?.shortTitle || measureKeys[0]
  }

  const titles = measureKeys.map((key) => {
    const meta = annotation.measures[key]
    return meta?.shortTitle || meta?.title || key
  })
  
  return titles.join(" vs ")
}

export function getCategoriesFromResponse(
  cubeResponse: CubeCloudResponse
): string[] {
  const { annotation } = cubeResponse
  const measureKeys = Object.keys(annotation.measures || {})
  
  return measureKeys.map((key) => {
    const meta = annotation.measures[key]
    return meta?.shortTitle || meta?.title || key
  })
}
