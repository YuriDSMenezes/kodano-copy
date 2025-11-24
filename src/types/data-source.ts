/**
 * Tipos unificados para fontes de dados
 * Desacoplados de implementação específica (Cube Cloud, etc)
 */

export type Cube = {
  name: string
  title: string
  type: string
  measures: Measure[]
  dimensions: Dimension[]
}

export type Measure = {
  name: string
  title: string
  shortTitle: string
  type: string
  cubeName: string
  [key: string]: unknown
}

export type Dimension = {
  name: string
  title: string
  shortTitle: string
  type: string
  cubeName: string
  [key: string]: unknown
}

export type TimeDimension = Dimension & {
  granularity?: string
  dateRange?: string[]
}

export type DataQuery = {
  measures: string[]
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

export type QueryConfig = {
  cubeName?: string
  measures: string[]
  dimensions?: string[]
  timeDimensions?: Array<{
    dimension: string
    granularity?: string
    dateRange?: string[]
  }>
  filters?: Record<string, unknown>
  aggregation?: string
  groupBy?: string[]
}

export type QueryResult = {
  data: Array<Record<string, unknown>>
  categories: string[]
  metadata: {
    measures: Record<string, MeasureMetadata>
    dimensions: Record<string, DimensionMetadata>
    timeDimensions?: Record<string, DimensionMetadata>
  }
}

export type MeasureMetadata = {
  title: string
  shortTitle: string
  type: string
  [key: string]: unknown
}

export type DimensionMetadata = {
  title: string
  shortTitle: string
  type: string
  [key: string]: unknown
}

export type ChartPreset = {
  id: string
  title: string
  description?: string
  chartType: "bar" | "line" | "area" | "donut" | "kpi"
  queryConfig: QueryConfig
  style?: {
    colors?: string[]
  }
  createdAt?: string
  updatedAt?: string
}

